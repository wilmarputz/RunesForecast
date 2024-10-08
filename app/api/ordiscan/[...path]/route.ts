import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest, { params }: { params: { path: string[] } }) {
  const path = params.path.join('/');
  const apiKey = process.env.ORDISCAN_API_KEY;

  if (!apiKey) {
    console.error('API key not configured');
    return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
  }

  try {
    console.log(`Fetching from Ordiscan: https://api.ordiscan.com/v1/${path}`);
    const response = await fetch(`https://api.ordiscan.com/v1/${path}`, {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
      }
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`Ordiscan API responded with status ${response.status}: ${errorText}`);
      return NextResponse.json({ error: `Ordiscan API error: ${errorText}` }, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error proxying request to Ordiscan:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}


