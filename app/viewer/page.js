
'use client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';

export default function Viewer(){
  const params = useSearchParams();
  const shared = params.get('model');
  const [model, setModel] = useState(shared);
  const [status, setStatus] = useState('processing');

  useEffect(() => {
    if (shared) return;
    const id = localStorage.getItem('taskId');
    const i = setInterval(async () => {
      const r = await fetch('/api/check-status', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ taskId: id })
      });
      const d = await r.json();
      setStatus(d.status);
      if(d.modelUrl){
        setModel(d.modelUrl);
        clearInterval(i);
      }
    }, 5000);
    return () => clearInterval(i);
  }, [shared]);

  if(!model) return <p>Generating... {status}</p>;

  const shareUrl = `${window.location.origin}/viewer?model=${encodeURIComponent(model)}`;

  return (
    <div>
      <script type="module" src="https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js"></script>
      <model-viewer src={model} ar camera-controls auto-rotate style={{width:'100%',height:'70vh'}}></model-viewer>
      <a href={`/share?url=${encodeURIComponent(shareUrl)}`}>Share via QR</a>
    </div>
  );
}
