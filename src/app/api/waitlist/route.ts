import { NextRequest, NextResponse } from 'next/server';
import { addToWaitlist, getWaitlistCount } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();
    
    if (!email || !email.includes('@')) {
      return NextResponse.json({ success: false, error: 'Invalid email' }, { status: 400 });
    }
    
    const result = addToWaitlist(email);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ success: false, error: 'Server error' }, { status: 500 });
  }
}

export async function GET() {
  const count = getWaitlistCount();
  return NextResponse.json({ count });
}
