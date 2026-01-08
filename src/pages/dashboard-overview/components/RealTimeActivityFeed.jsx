import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const RealTimeActivityFeed = () => {
  const [activities, setActivities] = useState([]);
  const [isLive, setIsLive] = useState(true);

  const initialActivities = [
    {
      id: 1,
      type: 'view',
      content: 'React Hooks Tutorial',
      user: 'Anonymous User',
      location: 'San Francisco, CA',
      timestamp: new Date(Date.now() - 30000),
      platform: 'Website'
    },
    {
      id: 2,
      type: 'share',
      content: 'Building Scalable Applications',
      user: 'Sarah Johnson',
      location: 'New York, NY',
      timestamp: new Date(Date.now() - 120000),
      platform: 'LinkedIn'
    },
    {
      id: 3,
      type: 'comment',
      content: 'AI in Content Creation',
      user: 'Mike Chen',
      location: 'Seattle, WA',
      timestamp: new Date(Date.now() - 180000),
      platform: 'Blog'
    },
    {
      id: 4,
      type: 'conversion',
      content: 'Web Performance Guide',
      user: 'Emily Davis',
      location: 'Austin, TX',
      timestamp: new Date(Date.now() - 240000),
      platform: 'Website'
    },
    {
      id: 5,
      type: 'view',
      content: 'Complete React Tutorial',
      user: 'Anonymous User',
      location: 'Los Angeles, CA',
      timestamp: new Date(Date.now() - 300000),
      platform: 'YouTube'
    },
    {
      id: 6,
      type: 'like',
      content: 'Quick React Tip',
      user: 'Alex Rodriguez',
      location: 'Miami, FL',
      timestamp: new Date(Date.now() - 360000),
      platform: 'Twitter'
    }
  ];

  useEffect(() => {
    setActivities(initialActivities);

    // Simulate real-time updates
    const interval = setInterval(() => {
      if (isLive) {
        const newActivity = {
          id: Date.now(),
          type: ['view', 'share', 'comment', 'like', 'conversion']?.[Math.floor(Math.random() * 5)],
          content: [
            'React Hooks Tutorial',
            'Building Scalable Applications',
            'AI in Content Creation',
            'Web Performance Guide',
            'Complete React Tutorial'
          ]?.[Math.floor(Math.random() * 5)],
          user: [
            'Anonymous User',
            'Sarah Johnson',
            'Mike Chen',
            'Emily Davis',
            'Alex Rodriguez'
          ]?.[Math.floor(Math.random() * 5)],
          location: [
            'San Francisco, CA',
            'New York, NY',
            'Seattle, WA',
            'Austin, TX',
            'Los Angeles, CA'
          ]?.[Math.floor(Math.random() * 5)],
          timestamp: new Date(),
          platform: ['Website', 'LinkedIn', 'Blog', 'YouTube', 'Twitter']?.[Math.floor(Math.random() * 5)]
        };

        setActivities(prev => [newActivity, ...prev?.slice(0, 9)]);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [isLive]);

  const getActivityIcon = (type) => {
    const iconMap = {
      view: 'Eye',
      share: 'Share2',
      comment: 'MessageCircle',
      like: 'Heart',
      conversion: 'Target'
    };
    return iconMap?.[type] || 'Activity';
  };

  const getActivityColor = (type) => {
    const colorMap = {
      view: 'text-accent',
      share: 'text-success',
      comment: 'text-warning',
      like: 'text-error',
      conversion: 'text-primary'
    };
    return colorMap?.[type] || 'text-text-secondary';
  };

  const getActivityBg = (type) => {
    const bgMap = {
      view: 'bg-accent/10',
      share: 'bg-success/10',
      comment: 'bg-warning/10',
      like: 'bg-error/10',
      conversion: 'bg-primary/10'
    };
    return bgMap?.[type] || 'bg-muted';
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);

    if (seconds < 60) return `${seconds}s ago`;
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return timestamp?.toLocaleDateString();
  };

  const getActivityText = (activity) => {
    const actionMap = {
      view: 'viewed',
      share: 'shared',
      comment: 'commented on',
      like: 'liked',
      conversion: 'converted from'
    };
    return actionMap?.[activity?.type] || 'interacted with';
  };

  return (
    <div className="bg-surface border border-border rounded-lg shadow-subtle h-full flex flex-col">
      <div className="p-6 border-b border-border flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">Real-Time Activity</h3>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${isLive ? 'bg-success animate-pulse' : 'bg-text-secondary'}`}></div>
            <span className="text-sm text-text-secondary">{isLive ? 'Live' : 'Paused'}</span>
            <button
              onClick={() => setIsLive(!isLive)}
              className="ml-2 p-1 rounded hover:bg-muted transition-smooth"
            >
              <Icon name={isLive ? 'Pause' : 'Play'} size={16} className="text-text-secondary" />
            </button>
          </div>
        </div>
      </div>
      <div className="p-6 flex-1 overflow-hidden">
        <div className="space-y-3 h-full overflow-y-auto">
          {activities?.map((activity) => (
            <div key={activity?.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted transition-smooth">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${getActivityBg(activity?.type)}`}>
                <Icon 
                  name={getActivityIcon(activity?.type)} 
                  size={16} 
                  className={getActivityColor(activity?.type)}
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-sm font-medium text-text-primary truncate">
                    {activity?.user}
                  </span>
                  <span className="text-xs text-text-secondary">
                    {getActivityText(activity)}
                  </span>
                </div>
                
                <p className="text-sm text-text-primary font-medium truncate mb-1">
                  "{activity?.content}"
                </p>
                
                <div className="flex items-center space-x-3 text-xs text-text-secondary">
                  <div className="flex items-center space-x-1">
                    <Icon name="MapPin" size={12} />
                    <span>{activity?.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Globe" size={12} />
                    <span>{activity?.platform}</span>
                  </div>
                  <span>{formatTimeAgo(activity?.timestamp)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RealTimeActivityFeed;