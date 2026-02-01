
import { NextResponse } from 'next/server';

export async function POST(req){
  const { images } = await req.json();
  const res = await fetch('https://api.meshy.ai/v1/image-to-3d', {
    method:'POST',
    headers:{
      Authorization:`Bearer ${process.env.MESHY_API_KEY}`,
      'Content-Type':'application/json'
    },
    body: JSON.stringify({ images, format:'glb' })
  });
  const data = await res.json();
  return NextResponse.json({ taskId: data.task_id });
}
