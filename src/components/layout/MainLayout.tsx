import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

interface MainLayoutProps {
  children: React.ReactNode;
  className?: string;
  customHeader?: React.ReactNode;
  showDefaultHeader?: boolean;
}

const MainLayout: React.FC<MainLayoutProps> = ({
  children,
  className = '',
  customHeader,
  showDefaultHeader = true
}) => {
  return (
    <div className={`bg-navy-900 text-gray-100 overflow-x-hidden min-h-screen ${className}`}>
      <Sidebar />

      {/* Main Content Area */}
      <div className="ml-72 min-h-screen">
        {showDefaultHeader && !customHeader && <Header />}
        {customHeader && (
          <header className="bg-navy-800 border-b border-navy-700 px-8 py-4">
            {customHeader}
          </header>
        )}

        {/* Content */}
        {children}

        {/* Footer */}
        <footer className="bg-navy-800 border-t border-navy-700 px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <p className="text-navy-300 text-sm">© 2024 Clentro. All rights reserved.</p>
              <div className="flex items-center space-x-4 text-navy-400 text-sm">
                <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
                <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
                <span className="hover:text-white transition-colors cursor-pointer">Support</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-navy-300 text-sm">Version 2.1.0</div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-navy-300 text-sm">All systems operational</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default MainLayout;