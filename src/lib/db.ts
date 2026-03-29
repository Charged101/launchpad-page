import fs from 'fs';
import path from 'path';

interface WaitlistEntry {
  id: number;
  email: string;
  created_at: string;
}

const dbPath = path.join(process.cwd(), 'waitlist.json');

function loadData(): WaitlistEntry[] {
  try {
    if (fs.existsSync(dbPath)) {
      return JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
    }
  } catch (e) {
    console.error('Error loading data:', e);
  }
  return [];
}

function saveData(data: WaitlistEntry[]) {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
  } catch (e) {
    console.error('Error saving data:', e);
  }
}

export function addToWaitlist(email: string) {
  const data = loadData();
  
  if (data.some(e => e.email.toLowerCase() === email.toLowerCase())) {
    return { success: false, error: 'Email already registered' };
  }
  
  const newEntry: WaitlistEntry = {
    id: data.length > 0 ? Math.max(...data.map(e => e.id)) + 1 : 1,
    email,
    created_at: new Date().toISOString(),
  };
  
  data.push(newEntry);
  saveData(data);
  
  return { success: true };
}

export function getWaitlistCount() {
  return loadData().length;
}

export function getAllEmails() {
  return loadData().sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
}
