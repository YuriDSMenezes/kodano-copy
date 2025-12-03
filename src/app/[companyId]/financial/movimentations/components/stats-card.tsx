interface StatsCardProps {
  label: string;
  amount: string;
  percentage: string;
  isPositive: boolean;
}

export function StatsCard({ label, amount, percentage, isPositive }: StatsCardProps) {
  return (
    <div className="bg-gray-50 rounded-lg p-4">
      <div className="text-xs text-gray-500 mb-1">{label}</div>
      <div className="text-xl text-gray-900">{amount}</div>
      <div className={`text-xs mt-1 ${isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
        {percentage}
      </div>
    </div>
  );
}
