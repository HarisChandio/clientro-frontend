import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { ClientFilters as ClientFiltersType, ClientStatus, Industry, SortOption } from '../../types/client.types';

interface ClientFiltersProps {
  filters: ClientFiltersType;
  onFiltersChange: (filters: ClientFiltersType) => void;
  onClearFilters: () => void;
  className?: string;
}

const ClientFilters: React.FC<ClientFiltersProps> = ({
  filters,
  onFiltersChange,
  onClearFilters,
  className = '',
}) => {
  const handleFilterChange = (key: keyof ClientFiltersType, value: string) => {
    onFiltersChange({
      ...filters,
      [key]: value,
    });
  };

  const statusOptions: Array<{ value: ClientStatus | ''; label: string }> = [
    { value: '', label: 'All Status' },
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'completed', label: 'Completed' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'overdue', label: 'Overdue' },
  ];

  const industryOptions: Array<{ value: Industry | ''; label: string }> = [
    { value: '', label: 'All Industries' },
    { value: 'technology', label: 'Technology' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'finance', label: 'Finance' },
    { value: 'ecommerce', label: 'E-commerce' },
    { value: 'creative', label: 'Creative' },
  ];

  const incomeOptions: Array<{ value: SortOption | ''; label: string }> = [
    { value: '', label: 'Default' },
    { value: 'income-high', label: 'Highest Income' },
    { value: 'income-low', label: 'Lowest Income' },
  ];

  const dateOptions: Array<{ value: SortOption | ''; label: string }> = [
    { value: '', label: 'Default' },
    { value: 'date-newest', label: 'Newest First' },
    { value: 'date-oldest', label: 'Oldest First' },
  ];

  const taskOptions: Array<{ value: SortOption | ''; label: string }> = [
    { value: '', label: 'Default' },
    { value: 'tasks-high', label: 'Most Tasks' },
    { value: 'tasks-low', label: 'Fewest Tasks' },
  ];

  return (
    <section className={`mb-8 ${className}`}>
      <div className="bg-navy-800 border border-navy-700 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Filter & Sort Clients</h3>
          <button
            onClick={onClearFilters}
            className="text-blue-400 hover:text-blue-300 text-sm transition-colors"
          >
            <FontAwesomeIcon icon="refresh" className="mr-1" />
            Clear All
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Status Filter */}
          <div>
            <label className="block text-navy-300 text-sm mb-2">Status</label>
            <select
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              className="w-full bg-navy-700 border border-navy-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
            >
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Industry Filter */}
          <div>
            <label className="block text-navy-300 text-sm mb-2">Industry</label>
            <select
              value={filters.industry}
              onChange={(e) => handleFilterChange('industry', e.target.value)}
              className="w-full bg-navy-700 border border-navy-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
            >
              {industryOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Sort by Income */}
          <div>
            <label className="block text-navy-300 text-sm mb-2">Sort by Income</label>
            <select
              value={filters.sortBy}
              onChange={(e) => handleFilterChange('sortBy', e.target.value)}
              className="w-full bg-navy-700 border border-navy-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
            >
              {incomeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Sort by Date */}
          <div>
            <label className="block text-navy-300 text-sm mb-2">Sort by Date</label>
            <select
              value={filters.sortByDate}
              onChange={(e) => handleFilterChange('sortByDate', e.target.value)}
              className="w-full bg-navy-700 border border-navy-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
            >
              {dateOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Sort by Tasks */}
          <div>
            <label className="block text-navy-300 text-sm mb-2">Sort by Tasks</label>
            <select
              value={filters.sortByTasks}
              onChange={(e) => handleFilterChange('sortByTasks', e.target.value)}
              className="w-full bg-navy-700 border border-navy-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
            >
              {taskOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientFilters;