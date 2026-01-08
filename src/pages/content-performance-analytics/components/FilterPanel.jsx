import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ filters, onFiltersChange, onReset, isCollapsed, onToggle }) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const contentTypeOptions = [
    { value: 'all', label: 'All Content Types' },
    { value: 'blog', label: 'Blog Posts' },
    { value: 'video', label: 'Videos' },
    { value: 'social', label: 'Social Media' },
    { value: 'email', label: 'Email Campaigns' },
    { value: 'infographic', label: 'Infographics' },
    { value: 'podcast', label: 'Podcasts' },
    { value: 'webinar', label: 'Webinars' }
  ];

  const platformOptions = [
    { value: 'all', label: 'All Platforms' },
    { value: 'website', label: 'Website' },
    { value: 'facebook', label: 'Facebook' },
    { value: 'instagram', label: 'Instagram' },
    { value: 'twitter', label: 'Twitter' },
    { value: 'linkedin', label: 'LinkedIn' },
    { value: 'youtube', label: 'YouTube' },
    { value: 'tiktok', label: 'TikTok' }
  ];

  const dateRangeOptions = [
    { value: 'last7days', label: 'Last 7 Days' },
    { value: 'last30days', label: 'Last 30 Days' },
    { value: 'last90days', label: 'Last 90 Days' },
    { value: 'last6months', label: 'Last 6 Months' },
    { value: 'lastyear', label: 'Last Year' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const performanceThresholds = [
    { id: 'highPerforming', label: 'High Performing (Top 20%)', checked: false },
    { id: 'mediumPerforming', label: 'Medium Performing (20-80%)', checked: false },
    { id: 'lowPerforming', label: 'Low Performing (Bottom 20%)', checked: false },
    { id: 'trending', label: 'Trending Content', checked: false },
    { id: 'viral', label: 'Viral Content (>10k shares)', checked: false }
  ];

  const handleFilterChange = (key, value) => {
    const updatedFilters = { ...localFilters, [key]: value };
    setLocalFilters(updatedFilters);
    onFiltersChange(updatedFilters);
  };

  const handleThresholdChange = (thresholdId, checked) => {
    const updatedThresholds = localFilters?.performanceThresholds?.map(threshold =>
      threshold?.id === thresholdId ? { ...threshold, checked } : threshold
    );
    handleFilterChange('performanceThresholds', updatedThresholds);
  };

  const handleReset = () => {
    const resetFilters = {
      contentType: 'all',
      platform: 'all',
      dateRange: 'last30days',
      customDateFrom: '',
      customDateTo: '',
      searchQuery: '',
      minViews: '',
      maxViews: '',
      minEngagement: '',
      maxEngagement: '',
      performanceThresholds: performanceThresholds?.map(t => ({ ...t, checked: false }))
    };
    setLocalFilters(resetFilters);
    onFiltersChange(resetFilters);
    onReset();
  };

  if (isCollapsed) {
    return (
      <div className="w-12 bg-surface border-r border-border p-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggle}
          className="w-full"
        >
          <Icon name="Filter" size={18} />
        </Button>
      </div>
    );
  }

  return (
    <div className="w-80 bg-surface border-r border-border p-6 overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-text-primary">Filters</h3>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleReset}
            iconName="RotateCcw"
            iconSize={14}
          >
            Reset
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            className="lg:hidden"
          >
            <Icon name="X" size={18} />
          </Button>
        </div>
      </div>
      <div className="space-y-6">
        {/* Search */}
        <div>
          <Input
            label="Search Content"
            type="search"
            placeholder="Search by title, tags, or keywords..."
            value={localFilters?.searchQuery}
            onChange={(e) => handleFilterChange('searchQuery', e?.target?.value)}
          />
        </div>

        {/* Content Type */}
        <div>
          <Select
            label="Content Type"
            options={contentTypeOptions}
            value={localFilters?.contentType}
            onChange={(value) => handleFilterChange('contentType', value)}
          />
        </div>

        {/* Platform */}
        <div>
          <Select
            label="Platform"
            options={platformOptions}
            value={localFilters?.platform}
            onChange={(value) => handleFilterChange('platform', value)}
          />
        </div>

        {/* Date Range */}
        <div>
          <Select
            label="Date Range"
            options={dateRangeOptions}
            value={localFilters?.dateRange}
            onChange={(value) => handleFilterChange('dateRange', value)}
          />
          
          {localFilters?.dateRange === 'custom' && (
            <div className="mt-3 space-y-3">
              <Input
                label="From Date"
                type="date"
                value={localFilters?.customDateFrom}
                onChange={(e) => handleFilterChange('customDateFrom', e?.target?.value)}
              />
              <Input
                label="To Date"
                type="date"
                value={localFilters?.customDateTo}
                onChange={(e) => handleFilterChange('customDateTo', e?.target?.value)}
              />
            </div>
          )}
        </div>

        {/* Performance Metrics */}
        <div>
          <h4 className="text-sm font-medium text-text-primary mb-3">Performance Metrics</h4>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Min Views"
                type="number"
                placeholder="0"
                value={localFilters?.minViews}
                onChange={(e) => handleFilterChange('minViews', e?.target?.value)}
              />
              <Input
                label="Max Views"
                type="number"
                placeholder="∞"
                value={localFilters?.maxViews}
                onChange={(e) => handleFilterChange('maxViews', e?.target?.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Min Engagement %"
                type="number"
                placeholder="0"
                value={localFilters?.minEngagement}
                onChange={(e) => handleFilterChange('minEngagement', e?.target?.value)}
              />
              <Input
                label="Max Engagement %"
                type="number"
                placeholder="100"
                value={localFilters?.maxEngagement}
                onChange={(e) => handleFilterChange('maxEngagement', e?.target?.value)}
              />
            </div>
          </div>
        </div>

        {/* Performance Thresholds */}
        <div>
          <h4 className="text-sm font-medium text-text-primary mb-3">Performance Categories</h4>
          <div className="space-y-2">
            {localFilters?.performanceThresholds?.map((threshold) => (
              <Checkbox
                key={threshold?.id}
                label={threshold?.label}
                checked={threshold?.checked}
                onChange={(e) => handleThresholdChange(threshold?.id, e?.target?.checked)}
              />
            ))}
          </div>
        </div>

        {/* Quick Filters */}
        <div>
          <h4 className="text-sm font-medium text-text-primary mb-3">Quick Filters</h4>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleFilterChange('dateRange', 'last7days')}
              className={localFilters?.dateRange === 'last7days' ? 'bg-primary text-primary-foreground' : ''}
            >
              This Week
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleFilterChange('contentType', 'blog')}
              className={localFilters?.contentType === 'blog' ? 'bg-primary text-primary-foreground' : ''}
            >
              Blog Posts
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleFilterChange('platform', 'social')}
              className={localFilters?.platform === 'social' ? 'bg-primary text-primary-foreground' : ''}
            >
              Social Media
            </Button>
          </div>
        </div>

        {/* Saved Filters */}
        <div>
          <h4 className="text-sm font-medium text-text-primary mb-3">Saved Filters</h4>
          <div className="space-y-2">
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start"
              iconName="Bookmark"
              iconPosition="left"
              iconSize={14}
            >
              High Performing Blog Posts
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start"
              iconName="Bookmark"
              iconPosition="left"
              iconSize={14}
            >
              Social Media This Month
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start"
              iconName="Plus"
              iconPosition="left"
              iconSize={14}
            >
              Save Current Filter
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;