import React, { useState, useRef } from 'react';

export default function ScreenRecorder({ onRecordingComplete }) {
  const [recording, setRecording] = useState(false);
  const [timer, setTimer] = useState(0);
  const [error, setError] = useState('');
  const mediaRecorderRef = useRef(null);
  const chunks = useRef([]);
  const intervalId = useRef(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);

      mediaRecorderRef.current.ondataavailable = (e) => chunks.current.push(e.data);

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunks.current, { type: 'video/webm' });
        onRecordingComplete(blob);
        chunks.current = [];
      };

      mediaRecorderRef.current.start();
      setRecording(true);
      setTimer(0);

      let seconds = 0;
      intervalId.current = setInterval(() => {
        seconds++;
        setTimer(seconds);
        if (seconds >= 180) {
          stopRecording();
        }
      }, 1000);
    } catch (err) {
      setError('Failed to start recording. Please allow screen share permissions.');
      console.error('Error starting recording:', err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
    }
    setRecording(false);
    clearInterval(intervalId.current);
  };

  return (
    <div className="recorder-container">
      {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

      <div style={{ textAlign: 'center', marginBottom: '10px' }}>
        <button onClick={startRecording} disabled={recording}>
          Start Recording
        </button>
        <button onClick={stopRecording} disabled={!recording}>
          Stop Recording
        </button>
      </div>

      <div className="timer-display" style={{ textAlign: 'center', fontWeight: 'bold' }}>
        {recording ? (
          <span style={{ color: '#e74c3c' }}>Recording... ⏱ {timer}s</span>
        ) : (
          <span>Not Recording</span>
        )}
      </div>
    </div>
  );
}
