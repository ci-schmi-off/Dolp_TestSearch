import { UncertaintyLevel, DolpAnalysisResult } from './types';

export function calculateUncertainty(result: Omit<DolpAnalysisResult, 'uncertainty' | 'evidenceLevel'>): {
  uncertainty: UncertaintyLevel;
  evidenceLevel: 'hoch' | 'mittel' | 'gering';
} {
  let uncertaintyScore = 0;
  let evidenceCount = 0;

  if (result.anomalies.discrepancyCount === 0) uncertaintyScore += 2;
  if (result.anomalies.discrepancyCount === 1) uncertaintyScore += 1;
  evidenceCount += result.anomalies.discrepancyCount;

  if (result.pressure.manipulationIndicators.length === 0) uncertaintyScore += 1;
  evidenceCount += result.pressure.manipulationIndicators.length;

  if (result.resonance.organicScore > 0.3 && result.resonance.organicScore < 0.7) uncertaintyScore += 1;
  if (result.resonance.dynamicShiftDetected) evidenceCount += 1;

  if (Math.abs(result.surface.sentimentScore) > 0.8) uncertaintyScore += 1;

  let uncertainty: UncertaintyLevel;
  if (uncertaintyScore >= 3) uncertainty = 'stark';
  else if (uncertaintyScore >= 1) uncertainty = 'mittel';
  else uncertainty = 'gering';

  if (evidenceCount === 0) uncertainty = 'unbestätigt';

  let evidenceLevel: 'hoch' | 'mittel' | 'gering';
  if (evidenceCount >= 5) evidenceLevel = 'hoch';
  else if (evidenceCount >= 2) evidenceLevel = 'mittel';
  else evidenceLevel = 'gering';

  return { uncertainty, evidenceLevel };
}
