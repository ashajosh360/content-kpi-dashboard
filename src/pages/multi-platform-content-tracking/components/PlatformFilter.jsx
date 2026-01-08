import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PlatformFilter = ({ 
  platforms, 
  selectedPlatforms, 
  onPlatformToggle, 
  dateRange, 
  onDateRangeChange,
  contentType,
  onContentTypeChange,
  onSelectAll,
  onClearAll
}) => {
  const dateRangeOptions = [
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 3 months' },
    { value: '1y', label: 'Last year' },
    { value: 'custom', label: 'Custom range' }
  ];

  const contentTypeOptions = [
    { value: 'all', label: 'All Content' },
    { value: 'article', label: 'Articles' },
    { value: 'video', label: 'Videos' },
    { value: 'image', label: 'Images' },
    { value: 'story', label: 'Stories' },
    { value: 'live', label: 'Live Content' }
  ];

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

  return (
    <div className="bg-surface border border-border rounded-lg p-6 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        {/* Platform Selection */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-text-primary">Platforms</h3>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="xs"
                onClick={onSelectAll}
                className="text-xs"
              >
                Select All
              </Button>
              <Button
                variant="ghost"
                size="xs"
                onClick={onClearAll}
                className="text-xs"
              >
                Clear All
              </Button>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {platforms?.map((platform) => (
              <button
                key={platform?.name}
                onClick={() => onPlatformToggle(platform?.name)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg border text-sm font-medium transition-smooth ${
                  selectedPlatforms?.includes(platform?.name)
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background text-text-primary border-border hover:bg-muted'
                }`}
              >
                <Icon 
                  name={getPlatformIcon(platform?.name)} 
                  size={16} 
                  color={selectedPlatforms?.includes(platform?.name) ? 'white' : 'currentColor'}
                />
                <span>{platform?.name}</span>
                {selectedPlatforms?.includes(platform?.name) && (
                  <Icon name="Check" size={14} color="white" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 lg:ml-6">
          {/* Date Range */}
          <div className="flex flex-col">
            <label className="text-xs font-medium text-text-secondary mb-1">Date Range</label>
            <select
              value={dateRange}
              onChange={(e) => onDateRangeChange(e?.target?.value)}
              className="px-3 py-2 bg-background border border-border rounded-lg text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
            >
              {dateRangeOptions?.map((option) => (
                <option key={option?.value} value={option?.value}>
                  {option?.label}
                </option>
              ))}
            </select>
          </div>

          {/* Content Type */}
          <div className="flex flex-col">
            <label className="text-xs font-medium text-text-secondary mb-1">Content Type</label>
            <select
              value={contentType}
              onChange={(e) => onContentTypeChange(e?.target?.value)}
              className="px-3 py-2 bg-background border border-border rounded-lg text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
            >
              {contentTypeOptions?.map((option) => (
                <option key={option?.value} value={option?.value}>
                  {option?.label}
                </option>
              ))}
            </select>
          </div>

          {/* Sync Status */}
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span className="text-xs text-text-secondary">Live sync active</span>
          </div>
        </div>
      </div>
      {/* Active Filters Summary */}
      {(selectedPlatforms?.length > 0 || dateRange !== '30d' || contentType !== 'all') && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm text-text-secondary">
              <Icon name="Filter" size={14} />
              <span>Active filters:</span>
              {selectedPlatforms?.length > 0 && (
                <span className="px-2 py-1 bg-muted rounded text-xs">
                  {selectedPlatforms?.length} platform{selectedPlatforms?.length !== 1 ? 's' : ''}
                </span>
              )}
              {dateRange !== '30d' && (
                <span className="px-2 py-1 bg-muted rounded text-xs">
                  {dateRangeOptions?.find(opt => opt?.value === dateRange)?.label}
                </span>
              )}
              {contentType !== 'all' && (
                <span className="px-2 py-1 bg-muted rounded text-xs">
                  {contentTypeOptions?.find(opt => opt?.value === contentType)?.label}
                </span>
              )}
            </div>
            <Button
              variant="ghost"
              size="xs"
              onClick={() => {
                onClearAll();
                onDateRangeChange('30d');
                onContentTypeChange('all');
              }}
              iconName="X"
              iconPosition="left"
              className="text-xs"
            >
              Clear All Filters
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlatformFilter;