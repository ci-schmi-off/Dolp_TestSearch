import { DolpAnalysisResult } from './types';
import { scanSurface } from './surface-scanner';
import { analyzeResonance } from './resonance-engine';
import { mapPressure } from './pressure-mapping';
import { searchAnomalies } from './anomaly-search';
import { assessHumanConsequence } from './human-consequence';
import { calculateUncertainty } from './uncertainty';
import { clamp01 } from '@/utils/helpers';

export async function runDolpAnalysis(
  content: string,
  context?: string
): Promise<DolpAnalysisResult> {
  const surface = await scanSurface(content, context);
  const resonance = await analyzeResonance(content, surface);
  const pressure = await mapPressure(content, surface);
  const anomalies = await searchAnomalies(content, surface, resonance, pressure);
  const humanConsequence = await assessHumanConsequence(content, anomalies, pressure);

  const overallAnomalyScore = clamp01(
    anomalies.discrepancyCount * 0.3 +
      pressure.pressureScore * 0.25 +
      (1 - resonance.organicScore) * 0.25 +
      humanConsequence.impactScore * 0.2
  );

  const { uncertainty, evidenceLevel } = calculateUncertainty({
    surface,
    resonance,
    pressure,
    anomalies,
    humanConsequence,
    overallAnomalyScore,
    summary: '',
    timestamp: '',
  });

  const summary = generateSummary(surface, anomalies, humanConsequence, overallAnomalyScore);

  return {
    surface,
    resonance,
    pressure,
    anomalies,
    humanConsequence,
    overallAnomalyScore,
    uncertainty,
    evidenceLevel,
    summary,
    timestamp: new Date().toISOString(),
  };
}

function generateSummary(
  surface: DolpAnalysisResult['surface'],
  anomalies: DolpAnalysisResult['anomalies'],
  humanConsequence: DolpAnalysisResult['humanConsequence'],
  score: number
): string {
  const anomalyText =
    anomalies.discrepancyCount > 0
      ? `${anomalies.discrepancyCount} Anomalie(n) gefunden`
      : 'Keine Anomalien gefunden';

  return `DOLP-Analyse: ${anomalyText}. Dominantes Narrativ: "${
    surface.dominantNarratives[0] || 'Keines'
  }". Human Impact: ${humanConsequence.trustLoss}. Anomalie-Score: ${(
    score * 100
  ).toFixed(0)}%.`;
}
