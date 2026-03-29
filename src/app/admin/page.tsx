'use client';

import { useState, useEffect } from 'react';
import { PASSWORD } from '@/lib/config';
import AuthOverlay from '@/components/AuthOverlay';

interface WaitlistEntry {
  id: number;
  email: string;
  created_at: string;
}

export default function AdminPage() {
  const [emails, setEmails] = useState<WaitlistEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEmails();
  }, []);

  const fetchEmails = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/emails?password=${PASSWORD}`);
      if (res.ok) {
        const data = await res.json();
        setEmails(data);
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const exportCSV = () => {
    window.open(`/api/admin/export?password=${PASSWORD}`, '_blank');
  };

  return (
    <>
      <AuthOverlay />
      <div className="min-h-screen bg-gray-950 text-white p-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold">Waitlist Admin</h1>
            <button
              onClick={exportCSV}
              className="px-4 py-2 bg-indigo-600 rounded-lg hover:bg-indigo-500 transition-colors"
            >
              Export CSV
            </button>
          </div>
          
          <div className="bg-gray-900 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-400">
                Total signups: <span className="text-white font-bold">{emails.length}</span>
              </p>
              <button
                onClick={fetchEmails}
                className="text-indigo-400 hover:text-indigo-300"
              >
                Refresh
              </button>
            </div>
            
            {loading ? (
              <p className="text-gray-400">Loading...</p>
            ) : emails.length === 0 ? (
              <p className="text-gray-400">No signups yet</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-800">
                      <th className="text-left py-3 px-4 text-gray-400 font-medium">#</th>
                      <th className="text-left py-3 px-4 text-gray-400 font-medium">Email</th>
                      <th className="text-left py-3 px-4 text-gray-400 font-medium">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {emails.map((entry, i) => (
                      <tr key={entry.id} className="border-b border-gray-800/50">
                        <td className="py-3 px-4 text-gray-400">{i + 1}</td>
                        <td className="py-3 px-4">{entry.email}</td>
                        <td className="py-3 px-4 text-gray-400">
                          {new Date(entry.created_at).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
