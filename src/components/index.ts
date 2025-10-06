// Layout Components
export { default as MainLayout } from './layout/MainLayout';
export { default as Sidebar } from './layout/Sidebar';
export { default as Header } from './layout/Header';

// Common Components
export { default as StatsCard } from './common/StatsCard';
export { default as WelcomeBanner } from './common/WelcomeBanner';
export { Button, Badge } from './common/Button';

// Dashboard Components
export { default as Dashboard } from './dashboard/Dashboard';
export { default as ClientTable } from './dashboard/ClientTable';
export { default as ActivityFeed } from './dashboard/ActivityFeed';
export { ChartContainer, RevenueSources, PlaceholderChart } from './dashboard/Charts';
export { ProjectCard, ProjectGrid } from './dashboard/ProjectGrid';
export { default as QuickActions } from './dashboard/QuickActions';
export { TimeTracker, MetricCard } from './dashboard/TimeTracker';

// Client Components
export { default as Clients } from './clients/Clients';
export { default as ClientCard } from './clients/ClientCard';
export { default as ClientFilters } from './clients/ClientFilters';
export { default as ClientGrid } from './clients/ClientGrid';
export { default as TopPerformers } from './clients/TopPerformers';
export { default as StatusDistribution } from './clients/StatusDistribution';

// Auth Components
export { default as Auth } from './auth/Auth';
export { default as LoginForm } from './auth/LoginForm';
export { default as SignupForm } from './auth/SignupForm';
export { default as AuthLayout } from './auth/AuthLayout';
export { default as InputField } from './auth/InputField';
export { default as SocialLogin } from './auth/SocialLogin';