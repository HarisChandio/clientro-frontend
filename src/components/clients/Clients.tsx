import React, { useState, useMemo } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import MainLayout from '../layout/MainLayout';
import StatsCard from '../common/StatsCard';
import ClientFilters from './ClientFilters';
import ClientGrid from './ClientGrid';
import TopPerformers from './TopPerformers';
import StatusDistribution from './StatusDistribution';
import {
  Client,
  ClientFilters as ClientFiltersType,
  ClientStats,
  StatusDistribution as StatusDistributionType,
  TopClient
} from '../../types/client.types';

// Sample client data - In a real app, this would come from an API
const sampleClients: Client[] = [
  {
    id: '1',
    name: 'Sarah Wilson',
    company: 'TechCorp Inc.',
    avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-5.jpg',
    status: 'active',
    industry: 'technology',
    projects: 3,
    totalIncome: 8450,
    totalProfit: 6240,
    pendingTasks: 7,
    lastProject: 'Dec 10, 2024',
    rating: 4.9,
    joinDate: '2024-01-15',
  },
  {
    id: '2',
    name: 'Michael Chen',
    company: 'StartupIO',
    avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-2.jpg',
    status: 'active',
    industry: 'technology',
    projects: 2,
    totalIncome: 12800,
    totalProfit: 9560,
    pendingTasks: 12,
    lastProject: 'Dec 8, 2024',
    rating: 4.8,
    joinDate: '2024-02-20',
  },
  {
    id: '3',
    name: 'Emma Rodriguez',
    company: 'DesignCo',
    avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-7.jpg',
    status: 'completed',
    industry: 'creative',
    projects: 1,
    totalIncome: 4200,
    totalProfit: 3150,
    pendingTasks: 0,
    lastProject: 'Nov 28, 2024',
    rating: 5.0,
    joinDate: '2024-03-10',
  },
  {
    id: '4',
    name: 'David Park',
    company: 'FinTech Solutions',
    avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-4.jpg',
    status: 'active',
    industry: 'finance',
    projects: 4,
    totalIncome: 15900,
    totalProfit: 12720,
    pendingTasks: 5,
    lastProject: 'Dec 12, 2024',
    rating: 4.7,
    joinDate: '2024-01-05',
  },
  {
    id: '5',
    name: 'Lisa Thompson',
    company: 'HealthApp Inc.',
    avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-1.jpg',
    status: 'in-progress',
    industry: 'healthcare',
    projects: 2,
    totalIncome: 9200,
    totalProfit: 6900,
    pendingTasks: 3,
    lastProject: 'Dec 5, 2024',
    rating: 4.6,
    joinDate: '2024-04-12',
  },
  {
    id: '6',
    name: 'Robert Kim',
    company: 'MediaFlow',
    avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-3.jpg',
    status: 'active',
    industry: 'creative',
    projects: 1,
    totalIncome: 6500,
    totalProfit: 4875,
    pendingTasks: 8,
    lastProject: 'Dec 1, 2024',
    rating: 4.5,
    joinDate: '2024-05-18',
  },
  {
    id: '7',
    name: 'Jennifer White',
    company: 'EcoGreen',
    avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-6.jpg',
    status: 'in-progress',
    industry: 'technology',
    projects: 1,
    totalIncome: 3800,
    totalProfit: 2850,
    pendingTasks: 4,
    lastProject: 'Nov 25, 2024',
    rating: 4.8,
    joinDate: '2024-06-22',
  },
  {
    id: '8',
    name: 'Alex Martinez',
    company: 'GameStudio',
    avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-9.jpg',
    status: 'overdue',
    industry: 'creative',
    projects: 1,
    totalIncome: 7200,
    totalProfit: 5400,
    pendingTasks: 15,
    lastProject: 'Nov 15, 2024',
    rating: 4.2,
    joinDate: '2024-07-10',
  },
];

const Clients: React.FC = () => {
  const [filters, setFilters] = useState<ClientFiltersType>({
    status: '',
    industry: '',
    sortBy: '',
    sortByDate: '',
    sortByTasks: '',
  });

  const [viewType, setViewType] = useState<'grid' | 'list'>('grid');
  const [itemsPerPage, setItemsPerPage] = useState<12 | 24 | 48>(24);

  // Filter and sort clients based on current filters
  const filteredAndSortedClients = useMemo(() => {
    let filtered = [...sampleClients];

    // Apply filters
    if (filters.status) {
      filtered = filtered.filter(client => client.status === filters.status);
    }

    if (filters.industry) {
      filtered = filtered.filter(client => client.industry === filters.industry);
    }

    // Apply sorting
    if (filters.sortBy) {
      if (filters.sortBy === 'income-high') {
        filtered.sort((a, b) => b.totalIncome - a.totalIncome);
      } else if (filters.sortBy === 'income-low') {
        filtered.sort((a, b) => a.totalIncome - b.totalIncome);
      }
    }

    if (filters.sortByTasks) {
      if (filters.sortByTasks === 'tasks-high') {
        filtered.sort((a, b) => b.pendingTasks - a.pendingTasks);
      } else if (filters.sortByTasks === 'tasks-low') {
        filtered.sort((a, b) => a.pendingTasks - b.pendingTasks);
      }
    }

    return filtered;
  }, [filters]);

  // Calculate client stats
  const clientStats: ClientStats = useMemo(() => {
    const totalClients = sampleClients.length;
    const activeClients = sampleClients.filter(c => c.status === 'active').length;
    const totalRevenue = sampleClients.reduce((sum, c) => sum + c.totalIncome, 0);
    const pendingTasks = sampleClients.reduce((sum, c) => sum + c.pendingTasks, 0);

    return {
      totalClients,
      activeClients,
      totalRevenue,
      pendingTasks,
      totalClientsChange: '+12%',
      activeClientsChange: '+8%',
      revenueChange: '+24%',
      pendingTasksChange: '+15%',
    };
  }, []);

  // Calculate status distribution
  const statusDistribution: StatusDistributionType = useMemo(() => {
    const total = sampleClients.length;
    const active = sampleClients.filter(c => c.status === 'active').length;
    const inProgress = sampleClients.filter(c => c.status === 'in-progress').length;
    const completed = sampleClients.filter(c => c.status === 'completed').length;
    const overdue = sampleClients.filter(c => c.status === 'overdue').length;

    return {
      active: { count: active, percentage: Math.round((active / total) * 100) },
      inProgress: { count: inProgress, percentage: Math.round((inProgress / total) * 100) },
      completed: { count: completed, percentage: Math.round((completed / total) * 100) },
      overdue: { count: overdue, percentage: Math.round((overdue / total) * 100) },
    };
  }, []);

  // Get top performing clients
  const topClients: TopClient[] = useMemo(() => {
    return [...sampleClients]
      .sort((a, b) => b.totalIncome - a.totalIncome)
      .slice(0, 3)
      .map((client, index) => ({
        rank: index + 1,
        client,
      }));
  }, []);

  const handleClearFilters = () => {
    setFilters({
      status: '',
      industry: '',
      sortBy: '',
      sortByDate: '',
      sortByTasks: '',
    });
  };

  const handleViewClientDetails = (clientId: string) => {
    console.log('View client details:', clientId);
    // In a real app, this would navigate to the client details page
  };

  // Custom header content for clients page
  const headerContent = (
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <h2 className="text-2xl font-bold text-white">All Clients</h2>
        <div className="flex items-center space-x-2 text-navy-300">
          <FontAwesomeIcon icon="users" className="text-sm" />
          <span className="text-sm">{clientStats.totalClients} Total Clients</span>
        </div>
      </div>

      <div className="flex items-center space-x-6">
        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search clients..."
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
            <FontAwesomeIcon icon="download" />
            <span>Export</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <MainLayout customHeader={headerContent}>
      <div className="p-8">
        {/* Stats Overview */}
        <section className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <StatsCard
              icon="users"
              iconColor="bg-blue-500"
              title="Total Clients"
              value={clientStats.totalClients}
              subtitle="All registered clients"
              trend={{ value: clientStats.totalClientsChange, isPositive: true }}
            />
            <StatsCard
              icon="check-circle"
              iconColor="bg-green-500"
              title="Active Clients"
              value={clientStats.activeClients}
              subtitle="Currently working clients"
              trend={{ value: clientStats.activeClientsChange, isPositive: true }}
            />
            <StatsCard
              icon="dollar-sign"
              iconColor="bg-purple-500"
              title="Total Revenue"
              value={`$${clientStats.totalRevenue.toLocaleString()}`}
              subtitle="Combined client income"
              trend={{ value: clientStats.revenueChange, isPositive: true }}
            />
            <StatsCard
              icon="tasks"
              iconColor="bg-orange-500"
              title="Pending Tasks"
              value={clientStats.pendingTasks}
              subtitle="Tasks requiring attention"
              trend={{ value: clientStats.pendingTasksChange, isPositive: false }}
            />
          </div>
        </section>

        {/* Filters */}
        <ClientFilters
          filters={filters}
          onFiltersChange={setFilters}
          onClearFilters={handleClearFilters}
        />

        {/* Client Grid */}
        <ClientGrid
          clients={filteredAndSortedClients}
          viewType={viewType}
          itemsPerPage={itemsPerPage}
          onViewTypeChange={setViewType}
          onItemsPerPageChange={setItemsPerPage}
          onViewClientDetails={handleViewClientDetails}
        />

        {/* Analytics */}
        <section className="mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <TopPerformers topClients={topClients} />
            <StatusDistribution distribution={statusDistribution} />
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default Clients;