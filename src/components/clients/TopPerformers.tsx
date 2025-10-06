import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { TopClient } from '../../types/client.types';

interface TopPerformersProps {
  topClients: TopClient[];
  className?: string;
}

const TopPerformers: React.FC<TopPerformersProps> = ({
  topClients,
  className = '',
}) => {
  const getRankConfig = (rank: number) => {
    switch (rank) {
      case 1:
        return {
          bgColor: 'bg-yellow-500',
          textColor: 'text-yellow-400',
          icon: '1',
        };
      case 2:
        return {
          bgColor: 'bg-gray-400',
          textColor: 'text-gray-400',
          icon: '2',
        };
      case 3:
        return {
          bgColor: 'bg-orange-400',
          textColor: 'text-orange-400',
          icon: '3',
        };
      default:
        return {
          bgColor: 'bg-navy-600',
          textColor: 'text-navy-300',
          icon: rank.toString(),
        };
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className={`bg-navy-800 border border-navy-700 rounded-xl p-6 ${className}`}>
      <h3 className="text-xl font-semibold text-white mb-6">Top Performing Clients</h3>
      <div className="space-y-4">
        {topClients.map((topClient) => {
          const rankConfig = getRankConfig(topClient.rank);

          return (
            <div key={topClient.client.id} className="flex items-center justify-between p-4 bg-navy-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 ${rankConfig.bgColor} bg-opacity-20 rounded-full flex items-center justify-center`}>
                  <span className={`${rankConfig.textColor} font-bold text-sm`}>
                    {rankConfig.icon}
                  </span>
                </div>
                <img
                  src={topClient.client.avatar}
                  alt={topClient.client.name}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <div className="text-white font-medium">{topClient.client.name}</div>
                  <div className="text-navy-300 text-sm">{topClient.client.company}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-green-400 font-semibold">
                  {formatCurrency(topClient.client.totalIncome)}
                </div>
                <div className="text-navy-300 text-xs">
                  {topClient.client.projects} project{topClient.client.projects !== 1 ? 's' : ''}
                </div>
              </div>
            </div>
          );
        })}

        {/* Empty State */}
        {topClients.length === 0 && (
          <div className="text-center py-8">
            <div className="w-12 h-12 bg-navy-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <FontAwesomeIcon icon="trophy" className="text-navy-400 text-lg" />
            </div>
            <p className="text-navy-300 text-sm">No top performers data available</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TopPerformers;