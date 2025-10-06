import React from 'react';
import { StatusDistribution as StatusDistributionType } from '../../types/client.types';

interface StatusDistributionProps {
  distribution: StatusDistributionType;
  className?: string;
}

const StatusDistribution: React.FC<StatusDistributionProps> = ({
  distribution,
  className = '',
}) => {
  const statusItems = [
    {
      label: 'Active Clients',
      color: 'bg-green-500',
      data: distribution.active,
    },
    {
      label: 'In Progress',
      color: 'bg-yellow-500',
      data: distribution.inProgress,
    },
    {
      label: 'Completed',
      color: 'bg-gray-500',
      data: distribution.completed,
    },
    {
      label: 'Overdue',
      color: 'bg-red-500',
      data: distribution.overdue,
    },
  ];

  const getTextColor = (color: string) => {
    return color.replace('bg-', 'text-');
  };

  return (
    <div className={`bg-navy-800 border border-navy-700 rounded-xl p-6 ${className}`}>
      <h3 className="text-xl font-semibold text-white mb-6">Client Status Distribution</h3>
      <div className="space-y-4">
        {statusItems.map((item, index) => (
          <div key={index}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-3">
                <div className={`w-4 h-4 ${item.color} rounded-full`}></div>
                <span className="text-navy-300">{item.label}</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-white font-semibold">{item.data.count}</span>
                <span className={`text-sm ${getTextColor(item.color)}`}>
                  {item.data.percentage}%
                </span>
              </div>
            </div>
            <div className="w-full bg-navy-700 rounded-full h-2">
              <div
                className={`${item.color} h-2 rounded-full transition-all duration-300`}
                style={{ width: `${item.data.percentage}%` }}
              ></div>
            </div>
          </div>
        ))}

        {/* Summary */}
        <div className="pt-4 mt-6 border-t border-navy-700">
          <div className="flex items-center justify-between text-sm">
            <span className="text-navy-300">Total Clients</span>
            <span className="text-white font-semibold">
              {distribution.active.count +
                distribution.inProgress.count +
                distribution.completed.count +
                distribution.overdue.count}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatusDistribution;