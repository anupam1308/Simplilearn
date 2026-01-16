'use client';

import { useState } from 'react';
import { submitRSVP } from '@/app/actions/rsvpAction';

export default function RSVPForm() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await submitRSVP(email);
    setMessage(result.message);
    if (result.success) setEmail('');
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 flex-col md:flex-row">
      <input
        type="email"
        placeholder="Enter your work email to confirm your attendance"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        disabled={loading}
        className="px-4 py-3 border border-gray-300 rounded flex-1 text-black placeholder-gray-500"
      />
      <button
        type="submit"
        disabled={loading}
        className="px-8 py-3 bg-yellow-400 text-white font-semibold rounded hover:bg-yellow-500 disabled:opacity-50"
      >
        {loading ? 'Sending...' : 'RSVP Now'}
      </button>
      {message && (
        <p className={`text-sm ${message.includes('wrong') ? 'text-red-600' : 'text-green-600'}`}>
          {message}
        </p>
      )}
    </form>
  );
}
