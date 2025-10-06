import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { IconName } from '@fortawesome/fontawesome-svg-core';

interface StatsCardProps {
  icon: IconName;
  iconColor: string;
  title: string;
  value: string | number;
  subtitle: string;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  className?: string;
}

const StatsCard: React.FC<StatsCardProps> = ({
  icon,
  iconColor,
  title,
  value,
  subtitle,
  trend,
  className = ''
}) => {
  return (
    <div className={`bg-navy-800 border border-navy-700 rounded-xl p-6 hover:border-navy-600 transition-colors ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 ${iconColor} bg-opacity-20 rounded-lg flex items-center justify-center`}>
          <FontAwesomeIcon icon={icon} className={`${iconColor.replace('bg-', 'text-')} text-xl`} />
        </div>
        {trend && (
          <div className={`flex items-center space-x-1 text-sm ${trend.isPositive ? 'text-green-400' : 'text-red-400'}`}>
            <FontAwesomeIcon icon={trend.isPositive ? 'arrow-up' : 'arrow-down'} />
            <span>{trend.value}</span>
          </div>
        )}
      </div>
      <div>
        <h3 className="text-3xl font-bold text-white mb-1">{value}</h3>
        <p className="text-navy-300 text-sm">{title}</p>
        <p className="text-xs text-navy-400 mt-2">{subtitle}</p>
      </div>
    </div>
  );
};

export default StatsCard;