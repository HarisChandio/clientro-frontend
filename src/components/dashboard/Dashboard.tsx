import React, { useState } from 'react';
import MainLayout from '../layout/MainLayout';
import StatsCard from '../common/StatsCard';
import WelcomeBanner from '../common/WelcomeBanner';
import { Button } from '../common/Button';
import ClientTable from './ClientTable';
import ActivityFeed from './ActivityFeed';
import { ChartContainer, RevenueSources, PlaceholderChart } from './Charts';
import { ProjectGrid } from './ProjectGrid';
import QuickActions from './QuickActions';
import { TimeTracker, MetricCard } from './TimeTracker';

const Dashboard: React.FC = () => {
  // Mock data - in a real app, this would come from API calls or state management
  const [isTimerRunning, setIsTimerRunning] = useState(true);

  const statsData = [
    {
      icon: 'users' as const,
      iconColor: 'bg-blue-500',
      title: 'Total Clients',
      value: '24',
      subtitle: '+3 new this month',
      trend: { value: '+12%', isPositive: true }
    },
    {
      icon: 'folder-open' as const,
      iconColor: 'bg-green-500',
      title: 'Active Projects',
      value: '12',
      subtitle: '5 due this week',
      trend: { value: '+8%', isPositive: true }
    },
    {
      icon: 'chart-line' as const,
      iconColor: 'bg-purple-500',
      title: 'Total Revenue',
      value: '$18,450',
      subtitle: 'This month',
      trend: { value: '+24%', isPositive: true }
    },
    {
      icon: 'credit-card' as const,
      iconColor: 'bg-orange-500',
      title: 'Expenses',
      value: '$3,240',
      subtitle: 'This month',
      trend: { value: '+5%', isPositive: false }
    },
    {
      icon: 'dollar-sign' as const,
      iconColor: 'bg-emerald-500',
      title: 'Net Profit',
      value: '$15,210',
      subtitle: 'This month',
      trend: { value: '+32%', isPositive: true }
    }
  ];

  const clientsData = [
    {
      id: '1',
      name: 'Sarah Wilson',
      email: 'sarah@techcorp.com',
      avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-5.jpg',
      company: 'TechCorp Inc.',
      industry: 'Technology',
      projects: 3,
      income: '$4,200',
      monthlyIncome: '+$1,200 this month',
      tasksPending: 7,
      status: 'Active' as const
    },
    {
      id: '2',
      name: 'Michael Chen',
      email: 'm.chen@startup.io',
      avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-2.jpg',
      company: 'StartupIO',
      industry: 'E-commerce',
      projects: 2,
      income: '$6,800',
      monthlyIncome: '+$2,400 this month',
      tasksPending: 12,
      status: 'Active' as const
    },
    {
      id: '3',
      name: 'Emma Rodriguez',
      email: 'emma@designco.com',
      avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-7.jpg',
      company: 'DesignCo',
      industry: 'Creative Agency',
      projects: 1,
      income: '$2,500',
      monthlyIncome: 'Completed',
      tasksPending: 0,
      status: 'Completed' as const
    },
    {
      id: '4',
      name: 'David Park',
      email: 'david@fintech.com',
      avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-4.jpg',
      company: 'FinTech Solutions',
      industry: 'Financial Services',
      projects: 4,
      income: '$8,900',
      monthlyIncome: '+$3,200 this month',
      tasksPending: 5,
      status: 'Active' as const
    },
    {
      id: '5',
      name: 'Lisa Thompson',
      email: 'lisa@healthapp.com',
      avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-1.jpg',
      company: 'HealthApp Inc.',
      industry: 'Healthcare',
      projects: 2,
      income: '$5,200',
      monthlyIncome: '+$1,800 this month',
      tasksPending: 3,
      status: 'In Progress' as const
    }
  ];

  const activitiesData = [
    {
      id: '1',
      type: 'created' as const,
      title: 'New task created',
      description: 'Homepage redesign wireframes for TechCorp project',
      tag: 'Design',
      tagColor: 'blue' as const,
      time: '2 hours ago',
      author: 'Sarah Wilson'
    },
    {
      id: '2',
      type: 'completed' as const,
      title: 'Task completed',
      description: 'Database optimization for StartupIO e-commerce platform',
      tag: 'Development',
      tagColor: 'green' as const,
      time: '4 hours ago',
      author: 'Michael Chen'
    },
    {
      id: '3',
      type: 'updated' as const,
      title: 'Task updated',
      description: 'Mobile app UI revisions for HealthApp project',
      tag: 'UI/UX',
      tagColor: 'purple' as const,
      time: '6 hours ago',
      author: 'Lisa Thompson'
    },
    {
      id: '4',
      type: 'deadline' as const,
      title: 'Deadline approaching',
      description: 'Payment gateway integration due in 2 days',
      tag: 'High Priority',
      tagColor: 'orange' as const,
      time: '1 day ago',
      author: 'FinTech Solutions'
    },
    {
      id: '5',
      type: 'issue' as const,
      title: 'Issue reported',
      description: 'Bug in user authentication system needs immediate attention',
      tag: 'Critical',
      tagColor: 'red' as const,
      time: '2 days ago',
      author: 'StartupIO'
    }
  ];

  const projectsData = [
    {
      id: '1',
      title: 'Corporate Website Redesign',
      description: 'Complete overhaul of TechCorp\'s corporate website with modern design and improved UX',
      icon: 'globe' as const,
      iconColor: 'bg-blue-500',
      status: 'On Track' as const,
      progress: 75,
      client: {
        name: 'Sarah Wilson',
        avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-5.jpg'
      },
      dueDate: 'Dec 22',
      budget: '$4,200'
    },
    {
      id: '2',
      title: 'E-commerce Platform',
      description: 'Full-stack development of modern e-commerce platform with advanced features',
      icon: 'shopping-cart' as const,
      iconColor: 'bg-green-500',
      status: 'At Risk' as const,
      progress: 45,
      client: {
        name: 'Michael Chen',
        avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-2.jpg'
      },
      dueDate: 'Dec 18',
      budget: '$6,800'
    },
    {
      id: '3',
      title: 'Mobile Health App',
      description: 'Cross-platform mobile application for health monitoring and wellness tracking',
      icon: 'mobile-alt' as const,
      iconColor: 'bg-purple-500',
      status: 'In Progress' as const,
      progress: 60,
      client: {
        name: 'Lisa Thompson',
        avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-1.jpg'
      },
      dueDate: 'Dec 25',
      budget: '$5,200'
    }
  ];

  const revenueSourcesData = [
    { name: 'Web Design', amount: '$8,450', percentage: '45.8%', color: 'bg-blue-500' },
    { name: 'Development', amount: '$6,200', percentage: '33.6%', color: 'bg-green-500' },
    { name: 'Consulting', amount: '$2,800', percentage: '15.2%', color: 'bg-purple-500' },
    { name: 'Maintenance', amount: '$1,000', percentage: '5.4%', color: 'bg-orange-500' }
  ];

  const quickActionsData = [
    {
      id: '1',
      title: 'Create Invoice',
      description: 'Generate new invoice for client',
      icon: 'file-invoice' as const,
      iconColor: 'bg-blue-500'
    },
    {
      id: '2',
      title: 'Add Client',
      description: 'Register new client information',
      icon: 'user-plus' as const,
      iconColor: 'bg-green-500'
    },
    {
      id: '3',
      title: 'New Task',
      description: 'Create and assign new task',
      icon: 'tasks' as const,
      iconColor: 'bg-purple-500'
    },
    {
      id: '4',
      title: 'Generate Report',
      description: 'Create detailed business report',
      icon: 'chart-bar' as const,
      iconColor: 'bg-orange-500'
    },
    {
      id: '5',
      title: 'Schedule Meeting',
      description: 'Book appointment with client',
      icon: 'calendar-plus' as const,
      iconColor: 'bg-cyan-500'
    },
    {
      id: '6',
      title: 'Send Proposal',
      description: 'Create and send project proposal',
      icon: 'envelope' as const,
      iconColor: 'bg-pink-500'
    },
    {
      id: '7',
      title: 'Expense Tracker',
      description: 'Log business expenses',
      icon: 'calculator' as const,
      iconColor: 'bg-yellow-500'
    },
    {
      id: '8',
      title: 'Backup Data',
      description: 'Export and backup all data',
      icon: 'database' as const,
      iconColor: 'bg-indigo-500'
    }
  ];

  const handleTimerPause = () => {
    setIsTimerRunning(!isTimerRunning);
  };

  const handleTimerStop = () => {
    setIsTimerRunning(false);
  };

  return (
    <MainLayout>
      {/* Welcome Section */}
      <WelcomeBanner
        userName="Alex"
        date="Dec 15"
        dayName="Friday"
        stats={{
          meetings: 5,
          deadlines: 3,
          pendingInvoices: '$2,400'
        }}
      />

      {/* Quick Overview Cards */}
      <section className="mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {statsData.map((stat, index) => (
            <StatsCard
              key={index}
              icon={stat.icon}
              iconColor={stat.iconColor}
              title={stat.title}
              value={stat.value}
              subtitle={stat.subtitle}
              trend={stat.trend}
            />
          ))}
        </div>
      </section>

      {/* Revenue Analytics Section */}
      <section className="mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Chart */}
          <ChartContainer
            title="Revenue Analytics"
            subtitle="Monthly revenue breakdown"
            actions={
              <>
                <Button variant="secondary" size="sm">6M</Button>
                <Button variant="primary" size="sm">12M</Button>
                <Button variant="secondary" size="sm">All</Button>
              </>
            }
            className="lg:col-span-2"
          >
            <PlaceholderChart message="Revenue chart will be displayed here" />
          </ChartContainer>

          {/* Revenue Breakdown */}
          <RevenueSources sources={revenueSourcesData} total="$18,450" />
        </div>
      </section>

      {/* Recent Clients Table */}
      <ClientTable clients={clientsData} />

      {/* Recent Project Activity */}
      <section className="mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Activity Feed */}
          <ActivityFeed activities={activitiesData} />

          {/* Task Statistics & Time Tracker */}
          <div className="space-y-6">
            {/* Task Progress Chart */}
            <ChartContainer title="Task Progress">
              <PlaceholderChart height="h-64" message="Task progress gauge will be displayed here" />
              <div className="grid grid-cols-3 gap-4 mt-4">
                <MetricCard title="Completed" value="42" changeType="positive" />
                <MetricCard title="In Progress" value="18" changeType="neutral" />
                <MetricCard title="Pending" value="12" changeType="neutral" />
              </div>
            </ChartContainer>

            {/* Upcoming Deadlines */}
            <div className="bg-navy-800 border border-navy-700 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-6">Upcoming Deadlines</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-navy-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div>
                      <div className="text-white font-medium">Payment Gateway</div>
                      <div className="text-navy-300 text-sm">FinTech Solutions</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-red-400 font-medium">2 days</div>
                    <div className="text-navy-300 text-xs">Dec 17</div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-navy-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                    <div>
                      <div className="text-white font-medium">UI Mockups</div>
                      <div className="text-navy-300 text-sm">HealthApp Inc.</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-orange-400 font-medium">5 days</div>
                    <div className="text-navy-300 text-xs">Dec 20</div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-navy-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div>
                      <div className="text-white font-medium">Website Launch</div>
                      <div className="text-navy-300 text-sm">TechCorp Inc.</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-yellow-400 font-medium">1 week</div>
                    <div className="text-navy-300 text-xs">Dec 22</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Portfolio Section */}
      <ProjectGrid projects={projectsData} />

      {/* Financial Analytics & Time Tracking */}
      <section className="mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Active Timer */}
          <TimeTracker
            currentTask="UI Design - TechCorp"
            currentTime="02:34:15"
            isRunning={isTimerRunning}
            todayTotal="6h 42m"
            weekTotal="32h 18m"
            hourlyRate="$85/hour"
            onPause={handleTimerPause}
            onStop={handleTimerStop}
          />

          {/* Financial Overview */}
          <div className="lg:col-span-2 space-y-6">
            {/* Invoice Status */}
            <div className="bg-navy-800 border border-navy-700 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-6">Invoice Status Overview</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-navy-700 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-navy-300 text-sm">Paid Invoices</span>
                    <div className="text-green-400 text-sm">+15%</div>
                  </div>
                  <div className="text-2xl font-bold text-white">$14,250</div>
                  <div className="text-navy-400 text-xs">18 invoices this month</div>
                </div>

                <div className="bg-navy-700 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-navy-300 text-sm">Pending</span>
                    <div className="text-orange-400 text-sm">Avg 12 days</div>
                  </div>
                  <div className="text-2xl font-bold text-white">$2,400</div>
                  <div className="text-navy-400 text-xs">5 invoices awaiting</div>
                </div>

                <div className="bg-navy-700 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-navy-300 text-sm">Overdue</span>
                    <div className="text-red-400 text-sm">45+ days</div>
                  </div>
                  <div className="text-2xl font-bold text-white">$800</div>
                  <div className="text-navy-400 text-xs">2 invoices past due</div>
                </div>
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="bg-navy-800 border border-navy-700 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-6">Performance Metrics</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <MetricCard
                  title="Billable Hours"
                  value="156h"
                  subtitle="This month"
                  change="+12h vs last month"
                  changeType="positive"
                />
                <MetricCard
                  title="Hourly Rate"
                  value="$85"
                  change="+$5 increase"
                  changeType="positive"
                />
                <MetricCard
                  title="Client Retention"
                  value="92%"
                  change="+3% improvement"
                  changeType="positive"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions & Tools Section */}
      <QuickActions actions={quickActionsData} />
    </MainLayout>
  );
};

export default Dashboard;