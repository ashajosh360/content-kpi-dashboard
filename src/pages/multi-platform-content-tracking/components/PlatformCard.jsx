import React from 'react';
import Icon from '../../../components/AppIcon';

const PlatformCard = ({ platform, isActive, onClick }) => {
  const getPlatformIcon = (platformName) => {
    const iconMap = {
      'Website': 'Globe',
      'Facebook': 'Facebook',
      'Instagram': 'Instagram',
      'Twitter': 'Twitter',
      'LinkedIn': 'Linkedin',
      'YouTube': 'Youtube',
      'TikTok': 'Music',
      'Email': 'Mail',
      'Blog': 'FileText',
      'Podcast': 'Mic'
    };
    return iconMap?.[platformName] || 'Globe';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-success';
      case 'syncing': return 'text-warning';
      case 'error': return 'text-error';
      default: return 'text-text-secondary';
    }
  };

  const formatNumber = (num) => {
    if (num >= 1000000) return `${(num / 1000000)?.toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000)?.toFixed(1)}K`;
    return num?.toLocaleString();
  };

  return (
    <div 
      className={`bg-surface border rounded-lg p-6 cursor-pointer transition-all duration-200 hover:shadow-moderate ${
        isActive ? 'border-primary shadow-moderate' : 'border-border hover:border-accent'
      }`}
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
            isActive ? 'bg-primary' : 'bg-muted'
          }`}>
            <Icon 
              name={getPlatformIcon(platform?.name)} 
              size={20} 
              color={isActive ? 'white' : 'var(--color-text-secondary)'} 
            />
          </div>
          <div>
            <h3 className="font-semibold text-text-primary">{platform?.name}</h3>
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${
                platform?.status === 'active' ? 'bg-success' : 
                platform?.status === 'syncing' ? 'bg-warning' : 'bg-error'
              }`}></div>
              <span className={`text-xs ${getStatusColor(platform?.status)}`}>
                {platform?.status === 'active' ? 'Connected' : 
                 platform?.status === 'syncing' ? 'Syncing' : 'Error'}
              </span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-text-secondary">Last sync</p>
          <p className="text-sm font-medium text-text-primary">{platform?.lastSync}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-text-secondary mb-1">Total Content</p>
          <p className="text-lg font-semibold text-text-primary">{platform?.totalContent}</p>
        </div>
        <div>
          <p className="text-xs text-text-secondary mb-1">Reach</p>
          <p className="text-lg font-semibold text-text-primary">{formatNumber(platform?.reach)}</p>
        </div>
        <div>
          <p className="text-xs text-text-secondary mb-1">Engagement</p>
          <div className="flex items-center space-x-2">
            <p className="text-lg font-semibold text-text-primary">{platform?.engagement}%</p>
            <div className={`flex items-center ${
              platform?.engagementTrend > 0 ? 'text-success' : 'text-error'
            }`}>
              <Icon 
                name={platform?.engagementTrend > 0 ? 'TrendingUp' : 'TrendingDown'} 
                size={14} 
              />
              <span className="text-xs ml-1">{Math.abs(platform?.engagementTrend)}%</span>
            </div>
          </div>
        </div>
        <div>
          <p className="text-xs text-text-secondary mb-1">Conversions</p>
          <p className="text-lg font-semibold text-text-primary">{formatNumber(platform?.conversions)}</p>
        </div>
      </div>
      {platform?.recentPosts && (
        <div className="mt-4 pt-4 border-t border-border">
          <p className="text-xs text-text-secondary mb-2">Recent Activity</p>
          <div className="space-y-1">
            {platform?.recentPosts?.slice(0, 2)?.map((post, index) => (
              <div key={index} className="flex items-center justify-between">
                <p className="text-sm text-text-primary truncate flex-1 mr-2">{post?.title}</p>
                <span className="text-xs text-text-secondary">{post?.timeAgo}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PlatformCard;