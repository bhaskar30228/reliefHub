import { ReactNode } from 'react';
import { StatsData } from '../lib/types';

interface StatsCardProps extends Omit<StatsData, 'icon'> {
  icon: ReactNode; // redefine icon as ReactNode
}

export default function StatsCard({ title, value, trend, color, icon }: StatsCardProps) {
  const colorClasses: Record<StatsCardProps['color'], string> = {
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    purple: 'from-purple-500 to-purple-600',
    orange: 'from-orange-500 to-orange-600',
  };

  const bgClasses: Record<StatsCardProps['color'], string> = {
    blue: 'bg-blue-50',
    green: 'bg-green-50',
    purple: 'bg-purple-50',
    orange: 'bg-orange-50',
  };

  return (
    <div className={`p-6 rounded-xl shadow-lg hover-lift border border-gray-100 ${bgClasses[color]}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-900">{value.toLocaleString()}</p>
          <p className={`text-xs font-medium ${trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
            {trend} from yesterday
          </p>
        </div>
        <div
          className={`w-14 h-14 bg-gradient-to-r ${colorClasses[color]} rounded-full flex items-center justify-center text-2xl text-white`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}
