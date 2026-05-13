import { analyzeStructured } from '@/utils/openai';
import { extractJson } from '@/utils/helpers';
import {
  AnomalyResult,
  SurfaceResult,
  ResonanceResult,
  PressureResult,
} from './types';

const SYSTEM_PROMPT = `Du bist der Anomaly Search Layer des DOLP Frameworks.
Suche nach unstimmigen Mustern, Brüchen, Diskrepanzen zwischen organisch/künstlich und Resonanzabweichungen.

Antworte AUSSCHLIESSLICH als valides JSON:
{
  "anomalies": [
    {
      "type": "narrative_discrepancy | resonance_deviation | structural_break | missing_element",
      "severity": "schwach | mittel | stark",
      "description": "string",
      "affectedEntities": ["string array"]
    }
  ],
  "discrepancyCount": number,
  "organicVsArtificial": "string - Zusammenfassung des Kontrasts",
  "contradictionPairs": [["string", "string"]]
}`;

function parseAnomalyResult(raw: string): AnomalyResult {
  return JSON.parse(extractJson(raw));
}

export async function searchAnomalies(
  content: string,
  surfaceResult: SurfaceResult,
  resonanceResult: ResonanceResult,
  pressureResult: PressureResult
): Promise<AnomalyResult> {
  const userPrompt = `
Surface: ${JSON.stringify(surfaceResult)}
Resonance: ${JSON.stringify(resonanceResult)}
Pressure: ${JSON.stringify(pressureResult)}

Originaltext:
${content}

Finde Anomalien und Widersprüche.`;

  return analyzeStructured(SYSTEM_PROMPT, userPrompt, parseAnomalyResult);
}
