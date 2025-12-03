import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { TrendingDown } from 'lucide-react';
import { useState } from 'react';

const data = [
  { date: '18 Oct', income: 2500, expense: -1800 },
  { date: '19 Oct', income: 3200, expense: -2100 },
  { date: '20 Oct', income: 2800, expense: -1500 },
  { date: '21 Oct', income: 1800, expense: -1200 },
  { date: '22 Oct', income: 2200, expense: -900 },
  { date: '23 Oct', income: 4200, expense: -1600 },
  { date: '24 Oct', income: 4800, expense: -2000 },
  { date: '25 Oct', income: 3500, expense: -1400 },
  { date: '26 Oct', income: 2900, expense: -1100 },
  { date: '27 Oct', income: 3800, expense: -1300 },
  { date: '28 Oct', income: 3200, expense: -1700 },
  { date: '29 Oct', income: 2100, expense: -800 },
  { date: '30 Oct', income: 1900, expense: -1000 },
  { date: '31 Oct', income: 3400, expense: -1400 },
  { date: '1 Nov', income: 4100, expense: -1900 },
  { date: '2 Nov', income: 2700, expense: -1200 },
  { date: '3 Nov', income: 3100, expense: -1100 },
  { date: '4 Nov', income: 5200, expense: -2200 },
  { date: '5 Nov', income: 2400, expense: -900 },
  { date: '6 Nov', income: 2800, expense: -1300 },
];

export function CashFlowChart() {
  const [view, setView] = useState<'weekly' | 'daily' | 'manage'>('weekly');
  
  return (
    <div className="bg-white rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <TrendingDown className="w-5 h-5 text-[var(--financial-gray-600)]" />
          <span className="text-[var(--financial-gray-900)]">Cash Flow</span>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setView('weekly')}
            className={`px-3 py-1 rounded-lg text-sm transition-colors ${
              view === 'weekly' 
                ? 'bg-[var(--financial-primary)] text-white' 
                : 'text-[var(--financial-gray-600)] hover:bg-[var(--financial-hover-bg)]'
            }`}
          >
            Weekly
          </button>
          <button 
            onClick={() => setView('daily')}
            className={`px-3 py-1 rounded-lg text-sm transition-colors ${
              view === 'daily' 
                ? 'bg-[var(--financial-primary)] text-white' 
                : 'text-[var(--financial-gray-600)] hover:bg-[var(--financial-hover-bg)]'
            }`}
          >
            Daily
          </button>
          <button 
            onClick={() => setView('manage')}
            className={`px-3 py-1 rounded-lg text-sm transition-colors ${
              view === 'manage' 
                ? 'bg-[var(--financial-primary)] text-white' 
                : 'text-[var(--financial-gray-600)] hover:bg-[var(--financial-hover-bg)]'
            }`}
          >
            ⚙ Manage
          </button>
        </div>
      </div>
      
      <div className="flex gap-8">
        <div className="flex-1">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={data} barGap={0}>
              <CartesianGrid 
                strokeDasharray="3 3" 
                vertical={false} 
                stroke="var(--financial-chart-grid)" 
              />
              <XAxis 
                dataKey="date" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'var(--financial-chart-tick)', fontSize: 12 }}
                interval={Math.floor(data.length / 4)}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'var(--financial-chart-tick)', fontSize: 12 }}
                tickFormatter={(value) => `€ ${Math.abs(value / 1000)}k`}
              />
              <Bar 
                dataKey="expense" 
                fill="var(--financial-chart-expense)" 
                radius={[4, 4, 0, 0]} 
              />
              <Bar 
                dataKey="income" 
                fill="var(--financial-chart-income)" 
                radius={[4, 4, 0, 0]} 
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        <div className="w-48 space-y-4">
          <div className="bg-[var(--financial-gray-50)] rounded-lg p-4">
            <div className="text-xs text-[var(--financial-gray-500)] mb-1">Income</div>
            <div className="text-xl text-[var(--financial-gray-900)]">€ 12,378.20</div>
            <div className="text-xs text-[var(--color-financial-success-primary)] mt-1">+60% ↑</div>
          </div>
          
          <div className="bg-[var(--financial-gray-50)] rounded-lg p-4">
            <div className="text-xs text-[var(--financial-gray-500)] mb-1">Expense</div>
            <div className="text-xl text-[var(--financial-gray-900)]">€ 5,788.21</div>
            <div className="text-xs text-[var(--color-financial-error-primary)] mt-1">-2.56% ↓</div>
          </div>
        </div>
      </div>
    </div>
  );
}
