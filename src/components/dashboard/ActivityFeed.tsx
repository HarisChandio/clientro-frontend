import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Badge } from '../common/Button';

interface ActivityItem {
  id: string;
  type: 'created' | 'completed' | 'updated' | 'deadline' | 'issue';
  title: string;
  description: string;
  tag: string;
  tagColor: 'blue' | 'green' | 'purple' | 'orange' | 'red';
  time: string;
  author?: string;
}

interface ActivityFeedProps {
  activities: ActivityItem[];
  className?: string;
}

const ActivityFeed: React.FC<ActivityFeedProps> = ({ activities, className = '' }) => {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'created': return 'plus';
      case 'completed': return 'check';
      case 'updated': return 'edit';
      case 'deadline': return 'clock';
      case 'issue': return 'exclamation-triangle';
      default: return 'plus';
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'created': return 'bg-blue-500';
      case 'completed': return 'bg-green-500';
      case 'updated': return 'bg-purple-500';
      case 'deadline': return 'bg-orange-500';
      case 'issue': return 'bg-red-500';
      default: return 'bg-blue-500';
    }
  };

  return (
    <div className={`bg-navy-800 border border-navy-700 rounded-xl p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-white">Recent Project Activity</h3>
        <button className="text-blue-400 hover:text-blue-300 text-sm flex items-center space-x-1">
          <span>View All</span>
          <FontAwesomeIcon icon="arrow-right" />
        </button>
      </div>

      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start space-x-4 p-4 bg-navy-700 rounded-lg">
            <div className={`w-10 h-10 ${getActivityColor(activity.type)} bg-opacity-20 rounded-full flex items-center justify-center flex-shrink-0`}>
              <FontAwesomeIcon
                icon={getActivityIcon(activity.type)}
                className={`${getActivityColor(activity.type).replace('bg-', 'text-')}`}
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <h4 className="text-white font-medium">{activity.title}</h4>
                <span className="text-navy-300 text-xs">{activity.time}</span>
              </div>
              <p className="text-navy-300 text-sm mb-2">{activity.description}</p>
              <div className="flex items-center space-x-2">
                <Badge color={activity.tagColor} text={activity.tag} />
                {activity.author && (
                  <span className="text-navy-400 text-xs">by {activity.author}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityFeed;