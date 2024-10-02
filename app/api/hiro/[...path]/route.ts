import { NextRequest, NextResponse } from 'next/server';

const HIRO_API_BASE_URL = 'https://api.hiro.so';

export async function GET(
  request: NextRequest,
  { params }: { params: { path: string[] } }
) {
  const path = params.path.join('/');
  const apiUrl = `${HIRO_API_BASE_URL}/${path}`;

  try {
    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching from Hiro API:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
