import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { IconName } from '@fortawesome/fontawesome-svg-core';

interface NavigationItem {
  icon: IconName;
  label: string;
  path: string;
  badge?: {
    text: string;
    color: string;
  };
}

interface SidebarProps {
  className?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ className = '' }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const mainNavItems: NavigationItem[] = [
    {
      icon: 'chart-line',
      label: 'Dashboard',
      path: '/dashboard'
    },
    {
      icon: 'users',
      label: 'Clients',
      path: '/clients',
      badge: { text: '24', color: 'bg-blue-500' }
    },
    {
      icon: 'folder-open',
      label: 'Projects',
      path: '/projects',
      badge: { text: '12', color: 'bg-green-500' }
    },
    {
      icon: 'dollar-sign',
      label: 'Finance',
      path: '/finance'
    },
    {
      icon: 'file-invoice',
      label: 'Invoices',
      path: '/invoices',
      badge: { text: '3', color: 'bg-orange-500' }
    },
    {
      icon: 'clock',
      label: 'Time Tracking',
      path: '/time-tracking'
    },
    {
      icon: 'chart-pie',
      label: 'Reports',
      path: '/reports'
    },
  ];

  const toolsItems: NavigationItem[] = [
    { icon: 'calendar-alt', label: 'Calendar', path: '/calendar' },
    { icon: 'tasks', label: 'Task Manager', path: '/tasks' },
    { icon: 'envelope', label: 'Email Templates', path: '/email-templates' },
  ];

  const accountItems: NavigationItem[] = [
    { icon: 'cog', label: 'Settings', path: '/settings' },
    { icon: 'question-circle', label: 'Help & Support', path: '/help' },
  ];

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const renderNavItem = (item: NavigationItem, index: number) => (
    <button
      key={index}
      onClick={() => handleNavigation(item.path)}
      className={`flex items-center w-full px-4 py-3 rounded-lg transition-all duration-200 cursor-pointer ${
        isActive(item.path)
          ? 'text-white bg-navy-700'
          : 'text-navy-300 hover:bg-navy-700 hover:text-white'
      }`}
    >
      <FontAwesomeIcon
        icon={item.icon}
        className={`w-5 mr-3 ${isActive(item.path) ? 'text-blue-400' : ''}`}
      />
      <span className="font-medium">{item.label}</span>
      {item.badge && (
        <span className={`ml-auto ${item.badge.color} text-white text-xs px-2 py-1 rounded-full`}>
          {item.badge.text}
        </span>
      )}
      {isActive(item.path) && (
        <div className="ml-auto w-2 h-2 bg-blue-400 rounded-full"></div>
      )}
    </button>
  );

  return (
    <div className={`fixed left-0 top-0 w-72 h-screen bg-navy-800 border-r border-navy-700 z-40 ${className}`}>
      {/* Logo Section */}
      <div className="p-6 border-b border-navy-700">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <FontAwesomeIcon icon="briefcase" className="text-white text-lg" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Clentro</h1>
            <p className="text-xs text-navy-300">Client Management</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <div className="p-4">
        {/* Main Navigation */}
        <div className="space-y-1 mb-8">
          {mainNavItems.map(renderNavItem)}
        </div>

        {/* Tools Section */}
        <div className="mb-8">
          <h3 className="px-4 py-2 text-xs font-semibold text-navy-400 uppercase tracking-wider">
            Tools
          </h3>
          <div className="space-y-1">
            {toolsItems.map(renderNavItem)}
          </div>
        </div>

        {/* Settings */}
        <div>
          <h3 className="px-4 py-2 text-xs font-semibold text-navy-400 uppercase tracking-wider">
            Account
          </h3>
          <div className="space-y-1">
            {accountItems.map(renderNavItem)}
          </div>
        </div>
      </div>

      {/* User Profile */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-navy-700">
        <div className="flex items-center space-x-3 p-3 rounded-lg bg-navy-700">
          <img
            src="https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-8.jpg"
            alt="User Avatar"
            className="w-10 h-10 rounded-full"
          />
          <div className="flex-1">
            <p className="text-sm font-medium text-white">Alex Johnson</p>
            <p className="text-xs text-navy-300">Freelance Designer</p>
          </div>
          <button className="text-navy-300 hover:text-white">
            <FontAwesomeIcon icon="sign-out-alt" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;