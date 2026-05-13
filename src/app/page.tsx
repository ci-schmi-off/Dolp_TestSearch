'use client';

import { useState } from 'react';
import InputForm from '@/components/InputForm';
import AnalysisDashboard from '@/components/AnalysisDashboard';
import { DolpAnalysisResult } from '@/modules/types';

export default function Home() {
  const [result, setResult] = useState<DolpAnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (content: string, context: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, context }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || 'Fehler bei der Analyse');
      }

      const data = await response.json();
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unbekannter Fehler');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#030712] text-gray-100 pb-20">
      <header className="sticky top-0 z-30 border-b border-yellow-500/25 bg-black/80 backdrop-blur-xl shadow-[0_0_35px_rgba(234,179,8,0.08)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-4">
            <img
              src="/brand/golden-dolphin-label.jpg"
              alt="Goldener Delfin Label"
              className="h-14 w-14 rounded-2xl border border-yellow-400/40 object-cover shadow-[0_0_24px_rgba(234,179,8,0.35)]"
            />
            <div>
              <h1 className="text-xl font-black tracking-tight sm:text-3xl">
                <span className="text-yellow-300">Dolp Anomaliesearch Core©</span>{' '}
                <span className="text-gray-300">|</span>{' '}
                <span className="text-yellow-100">DOLP Framework™</span>
              </h1>
              <p className="mt-1 text-xs uppercase tracking-[0.28em] text-gray-400">
                Resonanz · Druck · Anomalie · menschliche Konsequenz
              </p>
            </div>
          </div>
        </div>
      </header>

      <section className="border-b border-gray-800 bg-[radial-gradient(circle_at_top_left,rgba(234,179,8,0.16),transparent_32%),linear-gradient(135deg,#030712,#07111f_45%,#030712)]">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1.4fr_0.8fr] lg:items-center">
          <div className="space-y-4">
            <p className="inline-flex rounded-full border border-yellow-500/30 bg-yellow-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-yellow-200">
              Core Brain · Modularer Analyseprototyp
            </p>
            <h2 className="max-w-4xl text-3xl font-black leading-tight text-white sm:text-5xl">
              Nicht Wahrheit behaupten — sondern unstimmige Dynamiken sichtbar machen.
            </h2>
            <p className="max-w-3xl text-base leading-7 text-gray-300">
              DOLP trennt Oberfläche, Resonanz, Druck, Anomalie und menschliche Konsequenz.
              Der goldene Delfin bleibt das visuelle Label; der Leitgedanke der Begreiflichkeit
              rahmt die Analyse als edles, intelligentes Orientierungssystem.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-yellow-500/25 bg-black/35 p-3 shadow-2xl shadow-yellow-950/20">
            <img
              src="/brand/einstein-comprehensibility.jpg"
              alt="Leitbild Begreiflichkeit"
              className="w-full rounded-2xl object-cover opacity-90"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <InputForm onSubmit={handleAnalyze} loading={loading} />

        {error && (
          <div className="mt-4 rounded-lg border border-red-700 bg-red-900/30 p-4 text-red-300">
            {error}
          </div>
        )}

        {result && <AnalysisDashboard result={result} />}
      </div>

      <footer className="fixed bottom-0 left-0 right-0 z-40 border-t border-yellow-500/25 bg-black/85 px-4 py-3 text-center text-xs font-semibold tracking-wide text-yellow-100 backdrop-blur-xl">
        Dolp Anomaliesearch Core© | DOLP Framework™ by Cindy Schmidt 2026
      </footer>
    </main>
  );
}
