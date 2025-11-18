import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  const { name, email, message } = body;

  if (!name || !email || !message) {
    return NextResponse.json({ success: false, error: 'Missing required fields' }, { status: 400 });
  }

  // In a real deployment, integrate with SendGrid, Resend, or SES.
  console.log('Contact submission', { name, email, message });

  return NextResponse.json({ success: true });
}
