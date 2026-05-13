import { analyzeStructured } from '@/utils/openai';
import { extractJson } from '@/utils/helpers';
import { SurfaceResult } from './types';

const SYSTEM_PROMPT = `Du bist der Surface Scanner des DOLP Frameworks.
Analysiere den folgenden Text auf sichtbare Narrative, offizielle Darstellung und öffentliche Dynamik.
Liefere eine strukturierte Analyse zurück.

Antworte AUSSCHLIESSLICH als valides JSON-Objekt mit diesen Feldern:
{
  "dominantNarratives": ["string array - 2-4 dominante Narrative"],
  "keyEntities": ["string array - wichtige Akteure/Entitäten"],
  "sentimentScore": number (-1 negativ, 0 neutral, 1 positiv),
  "topicClusters": ["string array - Themen-Cluster"],
  "publicPortrayal": "string - Zusammenfassung der offiziellen Darstellung"
}`;

function parseSurfaceResult(raw: string): SurfaceResult {
  return JSON.parse(extractJson(raw));
}

export async function scanSurface(content: string, context?: string): Promise<SurfaceResult> {
  const userPrompt = context
    ? `Kontext: ${context}\n\nZu analysierender Text:\n${content}`
    : `Zu analysierender Text:\n${content}`;

  return analyzeStructured(SYSTEM_PROMPT, userPrompt, parseSurfaceResult);
}
