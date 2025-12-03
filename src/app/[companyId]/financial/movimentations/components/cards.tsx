import { ArrowRight } from 'lucide-react';

export function MyCards() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-gray-900">My Cards</span>
        <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900">
          <span>See All</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
      
      <div className="bg-gradient-to-br from-teal-800 to-teal-900 rounded-2xl p-6 text-white h-48 relative overflow-hidden">
        {/* Card decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-teal-700 rounded-full opacity-20 -mr-16 -mt-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-teal-700 rounded-full opacity-20 -ml-12 -mb-12"></div>
        
        <div className="relative h-full flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="text-xs text-teal-200">VISA</div>
            <div className="flex gap-1">
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
              <span className="ml-1 text-sm">2304</span>
            </div>
          </div>
          
          <div>
            <div className="text-2xl mb-1">€ 4,540.20</div>
          </div>
        </div>
      </div>
    </div>
  );
}
