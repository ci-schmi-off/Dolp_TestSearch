import { HumanConsequenceResult } from '@/modules/types';

interface Props {
  consequence: HumanConsequenceResult;
}

const impactColor = {
  niedrig: 'text-green-400',
  moderat: 'text-yellow-400',
  kritisch: 'text-red-400',
};

export default function ImpactGauge({ consequence }: Props) {
  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
      <h3 className="text-lg font-semibold mb-4">
        E) Human Consequence Layer <span className="text-red-400">♥</span>
      </h3>

      <p className="text-sm text-gray-400 mb-4">{consequence.explanation}</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <ImpactBox label="Vertrauensverlust" value={consequence.trustLoss} />
        <ImpactBox label="Psych. Druck" value={consequence.psychologicalPressure} />
        <ImpactBox label="Eskalationsrisiko" value={consequence.escalationRisk} />
        <ImpactBox label="Systemstress" value={consequence.systemStress} />
      </div>

      {consequence.affectedGroups.length > 0 && (
        <p className="mt-4 text-sm text-gray-400">Betroffene Gruppen: {consequence.affectedGroups.join(', ')}</p>
      )}
    </div>
  );
}

function ImpactBox({ label, value }: { label: string; value: keyof typeof impactColor }) {
  return (
    <div className="text-center p-3 bg-gray-900 rounded-lg">
      <p className="text-sm text-gray-400">{label}</p>
      <p className={`text-lg font-bold ${impactColor[value]}`}>{value}</p>
    </div>
  );
}
