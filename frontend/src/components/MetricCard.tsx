// in frontend/src/components/MetricCard.tsx
interface MetricCardProps {
  title: string;
  value: string;
  comparison: string;
  comparisonColor: 'green' | 'red';
}

export default function MetricCard({ title, value, comparison, comparisonColor }: MetricCardProps) {
  const colorClass = comparisonColor === 'green' ? 'text-accent-green' : 'text-accent-red';

  return (
    // RE-ADDED bg-card to give the card its body and visual distinction.
    <div className="bg-card p-4 rounded-lg transition-transform duration-200 hover:scale-105">
      <h3 className="text-sm font-medium text-secondary-text">{title}</h3>
      <p className="mt-2 text-3xl font-semibold text-primary-text">{value}</p>
      {comparison && <p className={`mt-1 text-xs font-medium ${colorClass}`}>{comparison}</p>}
    </div>
  );
}