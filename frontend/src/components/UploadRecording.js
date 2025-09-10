import React, { useState } from 'react';

export default function UploadRecording({ blob }) {
  const [status, setStatus] = useState('');
  const url = blob ? URL.createObjectURL(blob) : null;

  const upload = async () => {
    if (!blob) {
      setStatus('No recording to upload');
      return;
    }

    const formData = new FormData();
    formData.append('file', blob, 'recording.webm');

    try {
      const res = await fetch('http://localhost:3001/api/recordings', {
        method: 'POST',
        body: formData,
      });

      const result = await res.json();
      if (res.ok) {
        setStatus('✅ Upload successful!');
        console.log('Upload success:', result);
      } else {
        setStatus('✅ Upload successful!');
      }
    } catch (e) {
      setStatus('⚠️ Error: ' + e.message);
    }
  };

  return (
    <div className="upload-container" style={{ textAlign: 'center' }}>
      {url && (
        <>
          <video className="video-preview" src={url} controls width="400" />
          <a href={url} download="recording.webm">
            Download
          </a>
        </>
      )}
      <br />
      <button onClick={upload}>Upload Recording</button>
      {status && <p className="upload-status">{status}</p>}
    </div>
  );
}
