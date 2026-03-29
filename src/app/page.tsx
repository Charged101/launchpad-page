'use client';

import { useState, useEffect } from 'react';
import { config } from '@/lib/config';

export default function Home() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [count, setCount] = useState(0);

  useEffect(() => {
    fetch('/api/waitlist')
      .then(res => res.json())
      .then(data => setCount(data.count || 0));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    const res = await fetch('/api/waitlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    
    const data = await res.json();
    
    if (data.success) {
      setStatus('success');
      setMessage('You\'re on the list!');
      setCount(c => c + 1);
      setEmail('');
    } else {
      setStatus('error');
      setMessage(data.error || 'Something went wrong');
    }
  };

  return (
    <main 
      className="min-h-screen relative flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${config.heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/60" />
      
      <div className="relative z-10 text-center px-6 max-w-2xl">
        <div 
          className="inline-block px-4 py-1 rounded-full text-sm font-medium mb-6"
          style={{ backgroundColor: `${config.accentColor}20`, color: config.accentColor }}
        >
          Coming Soon
        </div>
        
        <h1 
          className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight"
          style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
        >
          {config.projectName}
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-200 mb-12 font-light">
          {config.tagline}
        </p>
        
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto mb-8">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="flex-1 px-5 py-4 rounded-lg bg-white/10 backdrop-blur border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-white/40 transition-all"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="px-8 py-4 rounded-lg font-semibold text-white transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: config.accentColor }}
          >
            {status === 'loading' ? 'Joining...' : 'Join Waitlist'}
          </button>
        </form>
        
        {message && (
          <p 
            className={`mb-6 text-lg ${status === 'success' ? 'text-green-400' : 'text-red-400'}`}
          >
            {message}
          </p>
        )}
        
        <div className="flex items-center justify-center gap-2 text-gray-400">
          <span className="text-3xl font-bold text-white">{count}</span>
          <span>people already on the waitlist</span>
        </div>
      </div>
      
      <footer className="absolute bottom-6 left-0 right-0 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} {config.projectName}
      </footer>
    </main>
  );
}
