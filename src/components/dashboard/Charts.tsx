import React from 'react';
import { Button } from '../common/Button';

interface ChartContainerProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}

const ChartContainer: React.FC<ChartContainerProps> = ({
  title,
  subtitle,
  children,
  actions,
  className = ''
}) => {
  return (
    <div className={`bg-navy-800 border border-navy-700 rounded-xl p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
          {subtitle && <p className="text-navy-300 text-sm">{subtitle}</p>}
        </div>
        {actions && <div className="flex items-center space-x-2">{actions}</div>}
      </div>
      <div>{children}</div>
    </div>
  );
};

interface RevenueSourcesProps {
  sources: {
    name: string;
    amount: string;
    percentage: string;
    color: string;
  }[];
  total: string;
  className?: string;
}

const RevenueSources: React.FC<RevenueSourcesProps> = ({ sources, total, className = '' }) => {
  return (
    <ChartContainer
      title="Revenue Sources"
      className={className}
    >
      <div className="space-y-4">
        {sources.map((source, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-navy-700 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className={`w-3 h-3 ${source.color} rounded-full`}></div>
              <span className="text-white font-medium">{source.name}</span>
            </div>
            <div className="text-right">
              <div className="text-white font-semibold">{source.amount}</div>
              <div className="text-navy-300 text-xs">{source.percentage}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-navy-700">
        <div className="flex items-center justify-between">
          <span className="text-navy-300 font-medium">Total Revenue</span>
          <span className="text-white font-bold text-lg">{total}</span>
        </div>
      </div>
    </ChartContainer>
  );
};

interface PlaceholderChartProps {
  height?: string;
  message?: string;
}

const PlaceholderChart: React.FC<PlaceholderChartProps> = ({
  height = 'h-80',
  message = 'Chart will be rendered here'
}) => {
  return (
    <div className={`${height} bg-navy-700 rounded-lg flex items-center justify-center`}>
      <div className="text-center">
        <div className="text-navy-400 text-lg mb-2">📊</div>
        <p className="text-navy-300 text-sm">{message}</p>
        <p className="text-navy-400 text-xs mt-1">
          Use libraries like Recharts, Chart.js, or D3.js to implement actual charts
        </p>
      </div>
    </div>
  );
};

export { ChartContainer, RevenueSources, PlaceholderChart };