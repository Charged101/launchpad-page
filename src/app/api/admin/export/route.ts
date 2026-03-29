import { NextRequest, NextResponse } from 'next/server';
import { getAllEmails } from '@/lib/db';

export async function GET(request: NextRequest) {
  const password = request.nextUrl.searchParams.get('password');
  
  if (password !== 'ambrogio') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  
  const emails: Array<{id: number; email: string; created_at: string}> = getAllEmails();
  
  const csv = 'ID,Email,Created At\n' + 
    emails.map((e) => `${e.id},"${e.email}","${e.created_at}"`).join('\n');
  
  return new NextResponse(csv, {
    headers: {
      'Content-Type': 'text/csv',
      'Content-Disposition': 'attachment; filename=waitlist.csv',
    },
  });
}
