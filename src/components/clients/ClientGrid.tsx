import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import ClientCard from './ClientCard';
import { Client } from '../../types/client.types';

type ViewType = 'grid' | 'list';
type ItemsPerPage = 12 | 24 | 48;

interface ClientGridProps {
  clients: Client[];
  viewType: ViewType;
  itemsPerPage: ItemsPerPage;
  onViewTypeChange: (viewType: ViewType) => void;
  onItemsPerPageChange: (itemsPerPage: ItemsPerPage) => void;
  onViewClientDetails: (clientId: string) => void;
  className?: string;
}

const ClientGrid: React.FC<ClientGridProps> = ({
  clients,
  viewType,
  itemsPerPage,
  onViewTypeChange,
  onItemsPerPageChange,
  onViewClientDetails,
  className = '',
}) => {
  const getGridClasses = () => {
    if (viewType === 'grid') {
      return 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6';
    } else {
      return 'grid grid-cols-1 gap-4';
    }
  };

  return (
    <div className={className}>
      {/* View Toggle */}
      <section className="mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="text-navy-300">Showing {clients.length} clients</span>
            <div className="flex items-center space-x-2">
              <span className="text-navy-300 text-sm">View:</span>
              <button
                onClick={() => onViewTypeChange('grid')}
                className={`px-3 py-2 rounded-lg text-sm transition-colors ${
                  viewType === 'grid'
                    ? 'bg-blue-600 text-white'
                    : 'bg-navy-700 text-navy-300 hover:bg-navy-600'
                }`}
              >
                <FontAwesomeIcon icon="th-large" className="mr-1" />
                Grid
              </button>
              <button
                onClick={() => onViewTypeChange('list')}
                className={`px-3 py-2 rounded-lg text-sm transition-colors ${
                  viewType === 'list'
                    ? 'bg-blue-600 text-white'
                    : 'bg-navy-700 text-navy-300 hover:bg-navy-600'
                }`}
              >
                <FontAwesomeIcon icon="list" className="mr-1" />
                List
              </button>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-navy-300 text-sm">Items per page:</span>
            <select
              value={itemsPerPage}
              onChange={(e) => onItemsPerPageChange(Number(e.target.value) as ItemsPerPage)}
              className="bg-navy-700 border border-navy-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
            >
              <option value={12}>12</option>
              <option value={24}>24</option>
              <option value={48}>48</option>
            </select>
          </div>
        </div>
      </section>

      {/* Clients Grid */}
      <section className="mb-8">
        <div className={getGridClasses()}>
          {clients.map((client) => (
            <ClientCard
              key={client.id}
              client={client}
              onViewDetails={onViewClientDetails}
              className={viewType === 'list' ? 'max-w-none' : ''}
            />
          ))}
        </div>

        {/* Empty State */}
        {clients.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-navy-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <FontAwesomeIcon icon="users" className="text-navy-400 text-xl" />
            </div>
            <h3 className="text-white font-semibold mb-2">No clients found</h3>
            <p className="text-navy-300 text-sm">
              Try adjusting your filters or search criteria to find clients.
            </p>
          </div>
        )}
      </section>

      {/* Pagination */}
      <section className="mb-8">
        <div className="flex items-center justify-between">
          <p className="text-navy-300 text-sm">
            Showing 1-{Math.min(itemsPerPage, clients.length)} of {clients.length} clients
          </p>
          <div className="flex items-center space-x-2">
            <button className="px-3 py-2 bg-navy-700 text-navy-400 rounded-lg cursor-not-allowed">
              <FontAwesomeIcon icon="chevron-left" className="mr-1" />
              Previous
            </button>
            <button className="px-3 py-2 bg-blue-600 text-white rounded-lg">1</button>
            <button className="px-3 py-2 bg-navy-700 text-navy-300 rounded-lg hover:bg-navy-600 transition-colors cursor-not-allowed">
              Next
              <FontAwesomeIcon icon="chevron-right" className="ml-1" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ClientGrid;