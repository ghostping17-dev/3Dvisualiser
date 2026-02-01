
'use client';
import { useEffect, useRef, useState } from 'react';

export default function Process() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [frames, setFrames] = useState([]);

  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true }).then(stream => {
      videoRef.current.srcObject = stream;
    });
  }, []);

  const captureFrame = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    const img = canvas.toDataURL('image/jpeg');
    setFrames(f => [...f, img]);
  };

  const sendToAI = async () => {
    const res = await fetch('/api/create-job', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ images: frames })
    });
    const data = await res.json();
    localStorage.setItem('taskId', data.taskId);
    window.location.href = '/viewer';
  };

  return (
    <div>
      <video ref={videoRef} autoPlay playsInline width="300" />
      <canvas ref={canvasRef} style={{display:'none'}} />
      <br/>
      <button onClick={captureFrame}>Capture</button>
      <button onClick={sendToAI} disabled={frames.length < 3}>Generate 3D</button>
      <p>Captured frames: {frames.length}</p>
    </div>
  );
}
