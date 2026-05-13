import { analyzeStructured } from '@/utils/openai';
import { extractJson } from '@/utils/helpers';
import { ResonanceResult, SurfaceResult } from './types';

const SYSTEM_PROMPT = `Du bist die Resonance Engine des DOLP Frameworks.
Analysiere Verhalten, Reaktionen und Konsistenz in Bezug auf den Text.
Fokussiere auf: organische vs. künstliche Reaktionen, Dynamikwechsel, Stimmungs-Konsistenz.

Antworte AUSSCHLIESSLICH als valides JSON:
{
  "organicScore": number (0=künstlich/gesteuert, 1=natürlich/organisch),
  "dynamicShiftDetected": boolean (plötzlicher Dynamikwechsel erkennbar?),
  "consistencyScore": number (0=inkonsistent, 1=hoch konsistent),
  "reactionProfile": "string - Beschreibung des Reaktionsmusters",
  "variancePattern": "string - Beschreibung der Varianz"
}`;

function parseResonanceResult(raw: string): ResonanceResult {
  return JSON.parse(extractJson(raw));
}

export async function analyzeResonance(
  content: string,
  surfaceResult: SurfaceResult
): Promise<ResonanceResult> {
  const userPrompt = `
Oberflächenanalyse:
- Narrative: ${surfaceResult.dominantNarratives.join(', ')}
- Sentiment: ${surfaceResult.sentimentScore}
- Themen: ${surfaceResult.topicClusters.join(', ')}

Originaltext:
${content}

Analysiere die Resonanz-Muster.`;

  return analyzeStructured(SYSTEM_PROMPT, userPrompt, parseResonanceResult);
}
