import { Filter, ArrowUpDown, MoreHorizontal } from 'lucide-react';

const activities = [
  {
    id: 1,
    name: 'Theo Lawrence',
    date: 'Aug 1 - Oct 16 2024',
    amount: '€ 500.00',
    status: 'Complete',
    method: 'Credit Card',
    cardNumber: '**** 1004',
    statusColor: 'emerald'
  },
  {
    id: 2,
    name: 'Amy March',
    date: 'Sept 4 - May 24 2024',
    amount: '€ 250.00',
    status: 'Pending',
    method: 'Bank Transfer',
    cardNumber: '**** 2386',
    statusColor: 'gray'
  }
];

export function RecentActivity() {
  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <span className="text-gray-900">Recent Activity</span>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 rounded-lg border border-gray-200">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 rounded-lg border border-gray-200">
            <ArrowUpDown className="w-4 h-4" />
            <span>Sort</span>
          </button>
          <button className="p-1.5 text-gray-600 hover:bg-gray-50 rounded-lg">
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left text-xs text-gray-500 pb-3 px-4">TYPE</th>
              <th className="text-left text-xs text-gray-500 pb-3 px-4">AMOUNT</th>
              <th className="text-left text-xs text-gray-500 pb-3 px-4">STATUS</th>
              <th className="text-left text-xs text-gray-500 pb-3 px-4">METHOD</th>
            </tr>
          </thead>
          <tbody>
            {activities.map((activity) => (
              <tr key={activity.id} className="border-b border-gray-100 last:border-0">
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                      <span className="text-sm text-gray-600">T</span>
                    </div>
                    <div>
                      <div className="text-sm text-gray-900">{activity.name}</div>
                      <div className="text-xs text-gray-500">{activity.date}</div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="text-sm text-gray-900">{activity.amount}</div>
                  <div className="text-xs text-gray-500">USD 660</div>
                </td>
                <td className="py-4 px-4">
                  <span className={`inline-flex px-2.5 py-1 rounded-full text-xs ${
                    activity.statusColor === 'emerald' 
                      ? 'bg-emerald-50 text-emerald-700' 
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {activity.status}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <div className="text-sm text-gray-900">{activity.method}</div>
                  <div className="text-xs text-gray-500">{activity.cardNumber}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
