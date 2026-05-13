import { ReactNode } from 'react';

interface Props {
  title: string;
  color: 'blue' | 'green' | 'red';
  children: ReactNode;
}

const colorClasses = {
  blue: 'border-blue-800 bg-blue-950/20',
  green: 'border-green-800 bg-green-950/20',
  red: 'border-red-800 bg-red-950/20',
};

export default function ModuleCard({ title, color, children }: Props) {
  return (
    <div className={`border rounded-lg p-4 ${colorClasses[color]}`}>
      <h3 className="font-semibold mb-3">{title}</h3>
      <div className="space-y-2">{children}</div>
    </div>
  );
}
