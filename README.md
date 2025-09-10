# MERN Screen Recorder App

## Project Description
A web app built using the MERN stack to record the active browser tab’s screen and microphone audio. Users can preview, download, upload recordings to a backend, and view a list of uploaded recordings.

## Features
- Record screen and mic audio (max 3 minutes).
- Preview and download recordings.
- Upload recordings to backend.
- List uploaded recordings with inline playback.

## Technologies Used
- React (frontend)
- Node.js + Express (backend)
- PostgreSQL (database)
- Multer (upload middleware)
- Axios (HTTP requests)
- Vercel/Netlify (frontend deployment)
- Render (backend hosting)

## Setup Instructions

### Backend
1. Open terminal or command line.
2. Navigate to the backend folder:

cd backend
3. Install backend dependencies:

npm install
4. Set up PostgreSQL and configure database connection in `db.js`.
5. Start the backend server:

node server.js

### Frontend
1. Open a new terminal window.
2. Navigate to the frontend folder:

cd frontend
3. Install frontend dependencies:

npm install
4. Start the frontend app:

npm start
5. Open your browser at [http://localhost:3000](http://localhost:3000).

## Deployment URLs
- Frontend: [Insert your deployed frontend URL here]
- Backend: [Insert your deployed backend URL here]

## Known Limitations
- Supports only Chrome browser.
- Recordings limited to 3 minutes max.
- No user authentication.
- Files stored locally (can improve with cloud storage).



