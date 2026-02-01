
import { NextResponse } from 'next/server';

export async function POST(req){
  const { taskId } = await req.json();
  const res = await fetch(`https://api.meshy.ai/v1/tasks/${taskId}`, {
    headers:{ Authorization:`Bearer ${process.env.MESHY_API_KEY}` }
  });
  const data = await res.json();
  return NextResponse.json({
    status: data.status,
    modelUrl: data.output?.model_url || null
  });
}
