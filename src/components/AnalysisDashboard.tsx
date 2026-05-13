import { DolpAnalysisResult } from '@/modules/types';
import AnomalyReport from './AnomalyReport';
import ImpactGauge from './ImpactGauge';
import ModuleCard from './ModuleCard';

interface Props {
  result: DolpAnalysisResult;
}

export default function AnalysisDashboard({ result }: Props) {
  const uncertaintyColors = {
    gering: 'text-green-400',
    mittel: 'text-yellow-400',
    stark: 'text-orange-400',
    unbestätigt: 'text-gray-400',
  };

  return (
    <div className="mt-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <h2 className="text-2xl font-bold">Analyse-Ergebnis</h2>
        <div className="flex flex-wrap items-center gap-4">
          <span className="text-sm text-gray-400">
            Anomalie-Score: <strong className="text-white">{(result.overallAnomalyScore * 100).toFixed(0)}%</strong>
          </span>
          <span className={`text-sm ${uncertaintyColors[result.uncertainty]}`}>
            Unsicherheit: {result.uncertainty}
          </span>
          <span className="text-sm text-gray-400">Evidenz: {result.evidenceLevel}</span>
        </div>
      </div>

      <p className="text-gray-300 bg-gray-800/50 border border-gray-700 p-4 rounded-lg">{result.summary}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <ModuleCard title="A) Surface Scanner" color="blue">
          <p className="text-sm text-gray-300">Narrative: {result.surface.dominantNarratives.join(', ') || '—'}</p>
          <p className="text-sm text-gray-400">Sentiment: {result.surface.sentimentScore.toFixed(2)}</p>
          <p className="text-sm text-gray-400">Entitäten: {result.surface.keyEntities.join(', ') || '—'}</p>
        </ModuleCard>

        <ModuleCard title="B) Resonance Engine" color="green">
          <p className="text-sm text-gray-300">Organisch: {(result.resonance.organicScore * 100).toFixed(0)}%</p>
          <p className="text-sm text-gray-400">Konsistenz: {(result.resonance.consistencyScore * 100).toFixed(0)}%</p>
          <p className="text-sm text-gray-400">Dynamikwechsel: {result.resonance.dynamicShiftDetected ? 'Ja' : 'Nein'}</p>
        </ModuleCard>

        <ModuleCard title="C) Pressure Mapping" color="red">
          <p className="text-sm text-gray-300">Druck: {(result.pressure.pressureScore * 100).toFixed(0)}%</p>
          <p className="text-sm text-gray-400">Künstlich: {result.pressure.artificialPressure ? 'Ja' : 'Nein'}</p>
          <p className="text-sm text-gray-400">Eskalation: {(result.pressure.escalationVelocity * 100).toFixed(0)}%</p>
        </ModuleCard>
      </div>

      <AnomalyReport anomalies={result.anomalies} />
      <ImpactGauge consequence={result.humanConsequence} />
    </div>
  );
}
