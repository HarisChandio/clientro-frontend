import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

interface HeaderProps {
  className?: string;
}

const Header: React.FC<HeaderProps> = ({ className = '' }) => {
  return (
    <header className={`bg-navy-800 border-b border-navy-700 px-8 py-4 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h2 className="text-2xl font-bold text-white">Dashboard Overview</h2>
          <div className="flex items-center space-x-2 text-navy-300">
            <FontAwesomeIcon icon="calendar" className="text-sm" />
            <span className="text-sm">December 2024</span>
          </div>
        </div>

        <div className="flex items-center space-x-6">
          {/* Search Bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search clients, projects..."
              className="w-80 bg-navy-700 border border-navy-600 rounded-lg px-4 py-2 pl-10 text-white placeholder-navy-300 focus:outline-none focus:border-blue-500"
            />
            <FontAwesomeIcon
              icon="search"
              className="absolute left-3 top-3 text-navy-300"
            />
          </div>

          {/* Notifications */}
          <button className="relative p-2 text-navy-300 hover:text-white transition-colors">
            <FontAwesomeIcon icon="bell" className="text-lg" />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              3
            </span>
          </button>

          {/* Quick Actions */}
          <div className="flex items-center space-x-2">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2">
              <FontAwesomeIcon icon="plus" />
              <span>New Client</span>
            </button>
            <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2">
              <FontAwesomeIcon icon="project-diagram" />
              <span>New Project</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;