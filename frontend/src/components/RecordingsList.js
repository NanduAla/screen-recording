import React, { useEffect, useState } from 'react';

export default function RecordingsList() {
  const [recordings, setRecordings] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRecordings = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/recordings');

        if (!response.ok) {
          throw new Error('Invalid response from server');
        }

        const data = await response.json();
        console.log('Fetched recordings:', data);

        if (Array.isArray(data)) {
          setRecordings(data);
        } else {
          throw new Error('Invalid data format');
        }
      } catch (err) {
        setError(err.message);
      }
    };

    fetchRecordings();
  }, []);

  return (
    <div>
      {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

      {recordings.length === 0 ? (
        <p style={{ textAlign: 'center' }}>No recordings found.</p>
      ) : (
        <table className="recordings-list">
          <thead>
            <tr>
              <th>Title</th>
              <th>Size (bytes)</th>
              <th>Created At</th>
              <th>Play</th>
            </tr>
          </thead>
          <tbody>
            {recordings.map((rec) => (
              <tr key={rec.id}>
                <td>{rec.filename}</td>
                <td>{rec.size}</td>
                <td>{new Date(rec.created_at).toLocaleString()}</td>
                <td>
                  <video className="video-preview" controls width="200" src={rec.url} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
