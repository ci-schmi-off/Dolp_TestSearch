import { analyzeStructured } from '@/utils/openai';
import { extractJson } from '@/utils/helpers';
import {
  HumanConsequenceResult,
  AnomalyResult,
  PressureResult,
} from './types';

const SYSTEM_PROMPT = `Du bist der Human Consequence Layer des DOLP Frameworks – das "Herz".
Bewerte menschliche Auswirkungen: Vertrauensverlust, psychologischer Druck, Systemstress, Eskalationsrisiko, Authentizitätsverlust.
KEINE Gefühle simulieren, sondern menschliche Relevanz und Konsequenzen sachlich bewerten.

Antworte AUSSCHLIESSLICH als valides JSON:
{
  "impactScore": number (0=keine Auswirkung, 1=maximale negative Auswirkung),
  "trustLoss": "niedrig | moderat | kritisch",
  "psychologicalPressure": "niedrig | moderat | kritisch",
  "escalationRisk": "niedrig | moderat | kritisch",
  "systemStress": "niedrig | moderat | kritisch",
  "authenticityLoss": boolean,
  "affectedGroups": ["string array"],
  "explanation": "string - sachliche Begründung der Bewertung"
}`;

function parseHumanConsequence(raw: string): HumanConsequenceResult {
  return JSON.parse(extractJson(raw));
}

export async function assessHumanConsequence(
  content: string,
  anomalies: AnomalyResult,
  pressure: PressureResult
): Promise<HumanConsequenceResult> {
  const userPrompt = `
Gefundene Anomalien: ${JSON.stringify(anomalies)}
Druck-Analyse: ${JSON.stringify(pressure)}

Originaltext:
${content}

Bewerte die menschlichen Konsequenzen.`;

  return analyzeStructured(SYSTEM_PROMPT, userPrompt, parseHumanConsequence);
}
