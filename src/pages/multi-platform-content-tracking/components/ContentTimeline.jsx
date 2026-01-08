import React from 'react';
import Icon from '../../../components/AppIcon';

const ContentTimeline = ({ timelineData, selectedPlatforms }) => {
  const getPlatformColor = (platform) => {
    const colorMap = {
      'Website': 'bg-blue-500',
      'Facebook': 'bg-blue-600',
      'Instagram': 'bg-pink-500',
      'Twitter': 'bg-sky-500',
      'LinkedIn': 'bg-blue-700',
      'YouTube': 'bg-red-500',
      'TikTok': 'bg-black',
      'Email': 'bg-green-500',
      'Blog': 'bg-purple-500',
      'Podcast': 'bg-orange-500'
    };
    return colorMap?.[platform] || 'bg-gray-500';
  };

  const getPlatformIcon = (platform) => {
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
    return iconMap?.[platform] || 'Globe';
  };

  const formatNumber = (num) => {
    if (num >= 1000000) return `${(num / 1000000)?.toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000)?.toFixed(1)}K`;
    return num?.toLocaleString();
  };

  const filteredData = timelineData?.filter(item => 
    selectedPlatforms?.length === 0 || selectedPlatforms?.includes(item?.platform)
  );

  return (
    <div className="bg-surface border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-text-primary">Content Timeline</h3>
        <div className="flex items-center space-x-2">
          <Icon name="Clock" size={16} className="text-text-secondary" />
          <span className="text-sm text-text-secondary">Last 7 days</span>
        </div>
      </div>
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {filteredData?.map((item, index) => (
          <div key={index} className="flex items-start space-x-4 p-4 bg-muted rounded-lg hover:bg-background transition-smooth">
            <div className="flex-shrink-0">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getPlatformColor(item?.platform)}`}>
                <Icon name={getPlatformIcon(item?.platform)} size={18} color="white" />
              </div>
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-text-primary truncate">{item?.title}</h4>
                <span className="text-sm text-text-secondary flex-shrink-0 ml-2">{item?.publishTime}</span>
              </div>
              
              <p className="text-sm text-text-secondary mb-3 line-clamp-2">{item?.description}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    <Icon name="Eye" size={14} className="text-text-secondary" />
                    <span className="text-sm text-text-secondary">{formatNumber(item?.views)}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Heart" size={14} className="text-text-secondary" />
                    <span className="text-sm text-text-secondary">{formatNumber(item?.likes)}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="MessageCircle" size={14} className="text-text-secondary" />
                    <span className="text-sm text-text-secondary">{formatNumber(item?.comments)}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Share2" size={14} className="text-text-secondary" />
                    <span className="text-sm text-text-secondary">{formatNumber(item?.shares)}</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <div className={`px-2 py-1 rounded-full text-xs ${
                    item?.performance === 'high' ? 'bg-success text-white' :
                    item?.performance === 'medium'? 'bg-warning text-white' : 'bg-error text-white'
                  }`}>
                    {item?.performance} performance
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {filteredData?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="Calendar" size={48} className="text-text-secondary mx-auto mb-4" />
          <p className="text-text-secondary">No content found for selected platforms</p>
        </div>
      )}
    </div>
  );
};

export default ContentTimeline;