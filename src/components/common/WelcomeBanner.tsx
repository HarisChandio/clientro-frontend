import React from 'react';

interface WelcomeBannerProps {
  userName: string;
  date: string;
  dayName: string;
  stats: {
    meetings: number;
    deadlines: number;
    pendingInvoices: string;
  };
  className?: string;
}

const WelcomeBanner: React.FC<WelcomeBannerProps> = ({
  userName,
  date,
  dayName,
  stats,
  className = ''
}) => {
  return (
    <section className={`mb-8 ${className}`}>
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-2">Welcome back, {userName}!</h3>
            <p className="text-blue-100 mb-4">Here's what's happening with your freelance business today.</p>
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <i className="fa-solid fa-calendar-check"></i>
                <span>{stats.meetings} meetings today</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="fa-solid fa-clock"></i>
                <span>{stats.deadlines} deadlines this week</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="fa-solid fa-dollar-sign"></i>
                <span>{stats.pendingInvoices} pending invoices</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{date}</div>
            <div className="text-blue-100">{dayName}</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeBanner;