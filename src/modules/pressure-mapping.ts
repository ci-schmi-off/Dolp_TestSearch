import { analyzeStructured } from '@/utils/openai';
import { extractJson } from '@/utils/helpers';
import { PressureResult, SurfaceResult } from './types';

const SYSTEM_PROMPT = `Du bist das Pressure Mapping des DOLP Frameworks.
Erkenne künstlichen Druck, Manipulationsmuster und narrative Steuerung.
Achte auf: Themenverdichtung, koordinierten Sprachgebrauch, Eskalationsgeschwindigkeit.

Antworte AUSSCHLIESSLICH als valides JSON:
{
  "pressureScore": number (0=kein Druck, 1=extremer künstlicher Druck),
  "artificialPressure": boolean,
  "manipulationIndicators": ["string array - konkrete Hinweise"],
  "coordinationPatterns": ["string array - Koordinationsmuster"],
  "escalationVelocity": number (0=stabil, 1=rasant eskalierend)
}`;

function parsePressureResult(raw: string): PressureResult {
  return JSON.parse(extractJson(raw));
}

export async function mapPressure(
  content: string,
  surfaceResult: SurfaceResult
): Promise<PressureResult> {
  const userPrompt = `
Oberflächenanalyse:
- Narrative: ${surfaceResult.dominantNarratives.join(', ')}
- Entitäten: ${surfaceResult.keyEntities.join(', ')}

Text:
${content}

Identifiziere Druck- und Manipulationsmuster.`;

  return analyzeStructured(SYSTEM_PROMPT, userPrompt, parsePressureResult);
}
