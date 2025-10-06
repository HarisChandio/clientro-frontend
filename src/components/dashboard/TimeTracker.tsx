import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

interface TimeEntry {
  id: string;
  project: string;
  duration: string;
  date: string;
  type: string;
}

interface TimeTrackerProps {
  currentTask: string;
  currentTime: string;
  isRunning: boolean;
  todayTotal: string;
  weekTotal: string;
  hourlyRate: string;
  onPause: () => void;
  onStop: () => void;
  className?: string;
}

const TimeTracker: React.FC<TimeTrackerProps> = ({
  currentTask,
  currentTime,
  isRunning,
  todayTotal,
  weekTotal,
  hourlyRate,
  onPause,
  onStop,
  className = ''
}) => {
  return (
    <div className={`bg-navy-800 border border-navy-700 rounded-xl p-6 ${className}`}>
      <h3 className="text-xl font-semibold text-white mb-6">Active Timer</h3>
      <div className="text-center mb-6">
        <div className="text-4xl font-mono font-bold text-white mb-2">{currentTime}</div>
        <div className="text-navy-300 text-sm mb-4">Working on: {currentTask}</div>

        <div className="flex items-center justify-center space-x-4">
          <button
            onClick={onPause}
            className={`w-12 h-12 ${isRunning ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'} rounded-full flex items-center justify-center text-white transition-colors`}
          >
            <FontAwesomeIcon icon={isRunning ? "pause" : "play"} />
          </button>
          <button
            onClick={onStop}
            className="w-12 h-12 bg-gray-600 hover:bg-gray-700 rounded-full flex items-center justify-center text-white transition-colors"
          >
            <FontAwesomeIcon icon="stop" />
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-navy-300">Today's Total</span>
          <span className="text-white font-medium">{todayTotal}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-navy-300">This Week</span>
          <span className="text-white font-medium">{weekTotal}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-navy-300">Billable Rate</span>
          <span className="text-green-400 font-medium">{hourlyRate}</span>
        </div>
      </div>
    </div>
  );
};

interface MetricCardProps {
  title: string;
  value: string;
  subtitle?: string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  className?: string;
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  change,
  changeType = 'neutral',
  className = ''
}) => {
  const getChangeColor = () => {
    switch (changeType) {
      case 'positive': return 'text-green-400';
      case 'negative': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className={`bg-navy-700 rounded-lg p-4 ${className}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-navy-300 text-sm">{title}</span>
        {/* Icon could be added here based on metric type */}
      </div>
      <div className="text-2xl font-bold text-white">{value}</div>
      {subtitle && <div className="text-navy-300 text-xs">{subtitle}</div>}
      {change && <div className={`${getChangeColor()} text-sm`}>{change}</div>}
    </div>
  );
};

export { TimeTracker, MetricCard };