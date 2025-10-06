import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { IconName } from '@fortawesome/fontawesome-svg-core';

interface QuickAction {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  iconColor: string;
  onClick?: () => void;
}

interface QuickActionsProps {
  actions: QuickAction[];
  className?: string;
}

const QuickActions: React.FC<QuickActionsProps> = ({ actions, className = '' }) => {
  return (
    <section className={`mb-8 ${className}`}>
      <div className="bg-navy-800 border border-navy-700 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-white mb-6">Quick Actions & Tools</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {actions.map((action) => (
            <button
              key={action.id}
              onClick={action.onClick}
              className="bg-navy-700 hover:bg-navy-600 rounded-lg p-4 text-left transition-colors group"
            >
              <div className={`w-12 h-12 ${action.iconColor} bg-opacity-20 rounded-lg flex items-center justify-center mb-3 group-hover:bg-opacity-30 transition-colors`}>
                <FontAwesomeIcon
                  icon={action.icon}
                  className={`${action.iconColor.replace('bg-', 'text-')} text-xl`}
                />
              </div>
              <h4 className="text-white font-medium mb-1">{action.title}</h4>
              <p className="text-navy-300 text-sm">{action.description}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickActions;