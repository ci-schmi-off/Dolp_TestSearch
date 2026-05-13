'use client';

import { useState, FormEvent } from 'react';

interface Props {
  onSubmit: (content: string, context: string) => void;
  loading: boolean;
}

export default function InputForm({ onSubmit, loading }: Props) {
  const [content, setContent] = useState('');
  const [context, setContext] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (content.trim().length < 10) return;
    onSubmit(content, context);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-gray-900/60 border border-gray-800 rounded-2xl p-5 shadow-xl">
      <div>
        <label className="block text-sm font-medium mb-2">Text zur Analyse</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full h-36 bg-gray-800 border border-gray-700 rounded-lg p-4 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none"
          placeholder="Füge hier einen Text ein – Nachricht, Tweet, Artikel, Statement..."
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">Kontext optional</label>
        <input
          type="text"
          value={context}
          onChange={(e) => setContext(e.target.value)}
          className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none"
          placeholder="Thema, Region, Hintergrund..."
        />
      </div>
      <button
        type="submit"
        disabled={loading || content.trim().length < 10}
        className="bg-yellow-500 hover:bg-yellow-400 text-black disabled:bg-gray-700 disabled:text-gray-500 px-6 py-3 rounded-lg font-semibold transition-colors"
      >
        {loading ? 'Analysiere...' : 'DOLP-Analyse starten'}
      </button>
    </form>
  );
}
