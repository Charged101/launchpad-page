import { NextRequest, NextResponse } from 'next/server';
import { getAllEmails } from '@/lib/db';

export async function GET(request: NextRequest) {
  const password = request.nextUrl.searchParams.get('password');
  
  if (password !== 'ambrogio') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  
  const emails = getAllEmails();
  return NextResponse.json(emails);
}
