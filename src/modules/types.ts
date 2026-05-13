export type UncertaintyLevel = 'gering' | 'mittel' | 'stark' | 'unbestätigt';
export type ImpactLevel = 'niedrig' | 'moderat' | 'kritisch';
export type SeverityLevel = 'schwach' | 'mittel' | 'stark';

export interface SurfaceResult {
  dominantNarratives: string[];
  keyEntities: string[];
  sentimentScore: number;
  topicClusters: string[];
  publicPortrayal: string;
}

export interface ResonanceResult {
  organicScore: number;
  dynamicShiftDetected: boolean;
  consistencyScore: number;
  reactionProfile: string;
  variancePattern: string;
}

export interface PressureResult {
  pressureScore: number;
  artificialPressure: boolean;
  manipulationIndicators: string[];
  coordinationPatterns: string[];
  escalationVelocity: number;
}

export interface AnomalyItem {
  type: 'narrative_discrepancy' | 'resonance_deviation' | 'structural_break' | 'missing_element';
  severity: SeverityLevel;
  description: string;
  affectedEntities: string[];
}

export interface AnomalyResult {
  anomalies: AnomalyItem[];
  discrepancyCount: number;
  organicVsArtificial: string;
  contradictionPairs: string[][];
}

export interface HumanConsequenceResult {
  impactScore: number;
  trustLoss: ImpactLevel;
  psychologicalPressure: ImpactLevel;
  escalationRisk: ImpactLevel;
  systemStress: ImpactLevel;
  authenticityLoss: boolean;
  affectedGroups: string[];
  explanation: string;
}

export interface DolpAnalysisResult {
  surface: SurfaceResult;
  resonance: ResonanceResult;
  pressure: PressureResult;
  anomalies: AnomalyResult;
  humanConsequence: HumanConsequenceResult;
  overallAnomalyScore: number;
  uncertainty: UncertaintyLevel;
  evidenceLevel: 'hoch' | 'mittel' | 'gering';
  summary: string;
  timestamp: string;
}
