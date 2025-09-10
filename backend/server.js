const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const pool = require('./db');

const app = express();
const PORT = 3001;

// ======== MIDDLEWARE ========
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ======== MULTER STORAGE ========
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, 'uploads')); // Save files to "backend/uploads"
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, `${uniqueSuffix}-${file.originalname}`);
  },
});
const upload = multer({ storage });

// ======== ROUTES ========

// **Upload a Recording**
app.post('/api/recordings', upload.single('file'), async (req, res) => {
  try {
    console.log('Incoming file:', req.file); // <-- Debugging log

    if (!req.file) {
      console.error('No file uploaded');
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const { filename, size } = req.file;
    const fileUrl = `http://localhost:${PORT}/uploads/${filename}`;
    console.log('Saving file to DB with URL:', fileUrl);

    const result = await pool.query(
      `INSERT INTO recordings (filename, size, created_at, url) 
       VALUES ($1, $2, NOW(), $3) RETURNING *`,
      [filename, size, fileUrl]
    );

    console.log('DB Insert Success:', result.rows[0]);

    res.json({
      message: 'Recording uploaded successfully',
      recording: result.rows[0],
    });
  } catch (err) {
    console.error('Upload Error Stack:', err); // Detailed error logging
    res.status(500).json({ error: 'Upload failed', details: err.message });
  }
});


// **Fetch All Recordings**
app.get('/api/recordings', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM recordings ORDER BY created_at DESC');
    console.log('Fetched recordings:', result.rows); // Debugging log

    res.json(result.rows);
  } catch (err) {
    console.error('Fetch Error:', err.message);
    res.status(500).json({ error: 'Failed to fetch recordings' });
  }
});

// **Stream a Specific Recording by ID**
app.get('/api/recordings/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM recordings WHERE id = $1', [id]);

    if (!result.rows.length) {
      return res.status(404).json({ error: 'Recording not found' });
    }

    const filePath = path.join(__dirname, 'uploads', result.rows[0].filename);
    res.sendFile(filePath);
  } catch (err) {
    console.error('Stream Error:', err.message);
    res.status(500).json({ error: 'Failed to fetch recording' });
  }
});

// ======== START SERVER ========
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
