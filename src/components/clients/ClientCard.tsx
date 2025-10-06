import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Client, ClientStatus } from '../../types/client.types';

interface ClientCardProps {
  client: Client;
  onViewDetails: (clientId: string) => void;
  className?: string;
}

const ClientCard: React.FC<ClientCardProps> = ({
  client,
  onViewDetails,
  className = '',
}) => {
  const getStatusConfig = (status: ClientStatus) => {
    switch (status) {
      case 'active':
        return {
          bgColor: 'bg-green-500',
          textColor: 'text-green-400',
          label: 'Active',
        };
      case 'in-progress':
        return {
          bgColor: 'bg-yellow-500',
          textColor: 'text-yellow-400',
          label: 'In Progress',
        };
      case 'completed':
        return {
          bgColor: 'bg-gray-500',
          textColor: 'text-gray-400',
          label: 'Completed',
        };
      case 'overdue':
        return {
          bgColor: 'bg-red-500',
          textColor: 'text-red-400',
          label: 'Overdue',
        };
      case 'inactive':
        return {
          bgColor: 'bg-gray-600',
          textColor: 'text-gray-400',
          label: 'Inactive',
        };
      default:
        return {
          bgColor: 'bg-gray-500',
          textColor: 'text-gray-400',
          label: 'Unknown',
        };
    }
  };

  const getPendingTasksConfig = (count: number) => {
    if (count === 0) {
      return {
        bgColor: 'bg-green-500',
        textColor: 'text-green-400',
      };
    } else if (count <= 5) {
      return {
        bgColor: 'bg-yellow-500',
        textColor: 'text-yellow-400',
      };
    } else {
      return {
        bgColor: 'bg-red-500',
        textColor: 'text-red-400',
      };
    }
  };

  const statusConfig = getStatusConfig(client.status);
  const tasksConfig = getPendingTasksConfig(client.pendingTasks);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getLastProjectLabel = () => {
    if (client.status === 'completed') {
      return 'Completed:';
    } else if (client.status === 'overdue') {
      return 'Overdue:';
    } else {
      return 'Last Project:';
    }
  };

  const getLastProjectColor = () => {
    if (client.status === 'overdue') {
      return 'text-red-400';
    }
    return 'text-navy-300';
  };

  return (
    <div className={`bg-navy-800 border border-navy-700 rounded-xl p-6 hover:border-navy-600 transition-all duration-200 hover:shadow-lg ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <img
            src={client.avatar}
            alt={client.name}
            className="w-12 h-12 rounded-full"
          />
          <div>
            <h4 className="text-white font-semibold">{client.name}</h4>
            <p className="text-navy-300 text-sm">{client.company}</p>
          </div>
        </div>
        <span className={`${statusConfig.bgColor} bg-opacity-20 ${statusConfig.textColor} px-2 py-1 rounded-full text-xs font-medium`}>
          {statusConfig.label}
        </span>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex items-center justify-between">
          <span className="text-navy-300 text-sm">Projects</span>
          <span className="text-white font-medium">{client.projects}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-navy-300 text-sm">Total Income</span>
          <span className="text-green-400 font-semibold">{formatCurrency(client.totalIncome)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-navy-300 text-sm">Total Profit</span>
          <span className="text-blue-400 font-semibold">{formatCurrency(client.totalProfit)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-navy-300 text-sm">Pending Tasks</span>
          <span className={`${tasksConfig.bgColor} bg-opacity-20 ${tasksConfig.textColor} px-2 py-1 rounded-full text-xs font-medium`}>
            {client.pendingTasks}
          </span>
        </div>
      </div>

      <div className="pt-4 border-t border-navy-700">
        <div className="flex items-center justify-between mb-3">
          <span className={`text-xs ${getLastProjectColor()}`}>
            {getLastProjectLabel()} {client.lastProject}
          </span>
          <div className="flex items-center space-x-1">
            <FontAwesomeIcon icon="star" className="text-yellow-400" />
            <span className="text-white text-sm">{client.rating}</span>
          </div>
        </div>
        <button
          onClick={() => onViewDetails(client.id)}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-colors"
        >
          View Client Details
        </button>
      </div>
    </div>
  );
};

export default ClientCard;