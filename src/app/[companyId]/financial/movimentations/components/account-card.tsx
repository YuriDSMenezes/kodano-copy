import { Building2, PiggyBank, Receipt } from 'lucide-react';

interface AccountCardProps {
  icon: 'building' | 'piggy-bank' | 'receipt';
  title: string;
  amount: string;
  percentage: string;
  subtitle: string;
  period: string;
}

export function AccountCard({ icon, title, amount, percentage, subtitle, period }: AccountCardProps) {
  const IconComponent = icon === 'building' ? Building2 : icon === 'piggy-bank' ? PiggyBank : Receipt;
  const isPositive = percentage.includes('↑');
  
  return (
    <div className="bg-white rounded-xl p-5 border border-gray-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          <IconComponent className="w-4 h-4 text-gray-600" />
          <span className="text-sm text-gray-600">{title}</span>
        </div>
        <span className="text-xs text-gray-400">{period}</span>
      </div>
      
      <div className="mb-1">
        <span className="text-2xl text-gray-900">{amount}</span>
      </div>
      
      <div className="flex items-center gap-2">
        <span className={`text-xs ${isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
          {percentage}
        </span>
        <span className="text-xs text-gray-400">{subtitle}</span>
      </div>
    </div>
  );
}
