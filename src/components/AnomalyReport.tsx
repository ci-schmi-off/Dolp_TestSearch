import { AnomalyResult } from '@/modules/types';

interface Props {
  anomalies: AnomalyResult;
}

const severityColors = {
  schwach: 'bg-yellow-900/30 text-yellow-400 border-yellow-800',
  mittel: 'bg-orange-900/30 text-orange-400 border-orange-800',
  stark: 'bg-red-900/30 text-red-400 border-red-800',
};

export default function AnomalyReport({ anomalies }: Props) {
  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
      <h3 className="text-lg font-semibold mb-4">D) Anomaly Search Layer</h3>
      <p className="text-sm text-gray-400 mb-4">Gefunden: {anomalies.discrepancyCount} Diskrepanz(en)</p>

      {anomalies.anomalies.length === 0 ? (
        <p className="text-gray-500">Keine Anomalien gefunden.</p>
      ) : (
        <div className="space-y-3">
          {anomalies.anomalies.map((a, i) => (
            <div key={`${a.type}-${i}`} className={`p-4 rounded-lg border ${severityColors[a.severity]}`}>
              <p className="font-medium">{a.type.replaceAll('_', ' ')}</p>
              <p className="text-sm mt-1">{a.description}</p>
              {a.affectedEntities.length > 0 && (
                <p className="text-xs mt-2 opacity-80">Betroffen: {a.affectedEntities.join(', ')}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {anomalies.contradictionPairs.length > 0 && (
        <div className="mt-4">
          <p className="text-sm font-medium mb-2">Widersprüche:</p>
          {anomalies.contradictionPairs.map((pair, i) => (
            <p key={i} className="text-sm text-gray-400">
              &ldquo;{pair[0]}&rdquo; ↔ &ldquo;{pair[1]}&rdquo;
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
