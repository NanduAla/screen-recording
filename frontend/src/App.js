import React, { useState } from 'react';
import './App.css';
import ScreenRecorder from './components/ScreenRecorder';
import UploadRecording from './components/UploadRecording';
import RecordingsList from './components/RecordingsList';

function App() {
  const [blob, setBlob] = useState(null);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🎥 Screen Recorder App</h1>
        <p className="subtitle">
          Record, save, and review your screen recordings effortlessly
        </p>
      </header>

      <main className="main-section">
        <section className="card">
          <h2>Start Recording</h2>
          <ScreenRecorder onRecordingComplete={setBlob} />
        </section>

        {blob && (
          <section className="card">
            <h2>Upload Recording</h2>
            <UploadRecording blob={blob} />
          </section>
        )}

        <section className="card">
          <h2>Saved Recordings</h2>
          <RecordingsList />
        </section>
      </main>

      <footer className="footer">
      </footer>
    </div>
  );
}

export default App;
