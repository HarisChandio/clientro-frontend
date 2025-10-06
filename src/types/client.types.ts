export type ClientStatus = 'active' | 'inactive' | 'completed' | 'in-progress' | 'overdue';

export type Industry = 'technology' | 'healthcare' | 'finance' | 'ecommerce' | 'creative' | 'other';

export type SortOption = 'income-high' | 'income-low' | 'date-newest' | 'date-oldest' | 'tasks-high' | 'tasks-low';

export interface Client {
  id: string;
  name: string;
  company: string;
  avatar: string;
  status: ClientStatus;
  industry?: Industry;
  projects: number;
  totalIncome: number;
  totalProfit: number;
  pendingTasks: number;
  lastProject: string;
  rating: number;
  joinDate: string;
}

export interface ClientStats {
  totalClients: number;
  activeClients: number;
  totalRevenue: number;
  pendingTasks: number;
  totalClientsChange: string;
  activeClientsChange: string;
  revenueChange: string;
  pendingTasksChange: string;
}

export interface ClientFilters {
  status: ClientStatus | '';
  industry: Industry | '';
  sortBy: SortOption | '';
  sortByDate: SortOption | '';
  sortByTasks: SortOption | '';
}

export interface StatusDistribution {
  active: { count: number; percentage: number };
  inProgress: { count: number; percentage: number };
  completed: { count: number; percentage: number };
  overdue: { count: number; percentage: number };
}

export interface TopClient {
  rank: number;
  client: Client;
}