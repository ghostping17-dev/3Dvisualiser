
'use client';
import { useSearchParams } from 'next/navigation';
import QRCode from 'react-qr-code';

export default function Share(){
  const p = useSearchParams();
  const url = p.get('url');
  return (
    <div>
      <h2>Scan QR</h2>
      <QRCode value={url} />
      <p>{url}</p>
    </div>
  );
}
