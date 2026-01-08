import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';


const QuickActionsPanel = () => {
  const [showCreateMenu, setShowCreateMenu] = useState(false);

  const quickActions = [
    {
      id: 'create-content',
      label: 'Create Content',
      icon: 'Plus',
      variant: 'default',
      hasDropdown: true,
      onClick: () => setShowCreateMenu(!showCreateMenu)
    },
    {
      id: 'generate-report',
      label: 'Generate Report',
      icon: 'FileText',
      variant: 'outline',
      onClick: () => console.log('Generating report...')
    },
    {
      id: 'schedule-post',
      label: 'Schedule Post',
      icon: 'Calendar',
      variant: 'outline',
      onClick: () => console.log('Opening scheduler...')
    },
    {
      id: 'analyze-competitor',
      label: 'Analyze Competitor',
      icon: 'Search',
      variant: 'outline',
      onClick: () => console.log('Opening competitor analysis...')
    }
  ];

  const createOptions = [
    { label: 'Blog Article', icon: 'FileText', description: 'Write a new blog post' },
    { label: 'Video Content', icon: 'Play', description: 'Plan video production' },
    { label: 'Social Media Post', icon: 'Share2', description: 'Create social content' },
    { label: 'Email Campaign', icon: 'Mail', description: 'Design email newsletter' },
    { label: 'Infographic', icon: 'Image', description: 'Create visual content' },
    { label: 'Podcast Episode', icon: 'Mic', description: 'Plan audio content' }
  ];

  const recentGoals = [
    {
      id: 1,
      title: 'Increase Blog Traffic',
      progress: 78,
      target: '50K monthly views',
      current: '39K views',
      deadline: '2025-09-30',
      status: 'on-track'
    },
    {
      id: 2,
      title: 'Improve Engagement Rate',
      progress: 65,
      target: '12% average engagement',
      current: '7.8% engagement',
      deadline: '2025-09-15',
      status: 'needs-attention'
    },
    {
      id: 3,
      title: 'Content Conversion Goal',
      progress: 92,
      target: '500 monthly conversions',
      current: '460 conversions',
      deadline: '2025-08-31',
      status: 'ahead'
    }
  ];

  const getStatusColor = (status) => {
    const colorMap = {
      'on-track': 'text-success',
      'needs-attention': 'text-warning',
      'ahead': 'text-primary',
      'behind': 'text-error'
    };
    return colorMap?.[status] || 'text-text-secondary';
  };

  const getStatusBg = (status) => {
    const bgMap = {
      'on-track': 'bg-success',
      'needs-attention': 'bg-warning',
      'ahead': 'bg-primary',
      'behind': 'bg-error'
    };
    return bgMap?.[status] || 'bg-text-secondary';
  };

  const getColorClasses = (color) => {
    const colorMap = {
      'primary': 'bg-primary text-primary-foreground',
      'secondary': 'bg-secondary text-secondary-foreground',
      'success': 'bg-success text-success-foreground',
      'warning': 'bg-warning text-warning-foreground',
      'error': 'bg-error text-error-foreground',
      'default': 'bg-muted text-muted-foreground'
    };
    return colorMap?.[color] || 'bg-muted text-muted-foreground';
  };

  const formatDeadline = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const diffTime = date - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Overdue';
    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return 'Due tomorrow';
    if (diffDays <= 7) return `${diffDays} days left`;
    return date?.toLocaleDateString();
  };

  return (
    <div className="bg-surface border border-border rounded-lg shadow-subtle h-full flex flex-col">
      <div className="p-6 border-b border-border flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">Quick Actions</h3>
          <Icon name="Zap" size={20} className="text-warning" />
        </div>
        <p className="text-sm text-text-secondary">
          Streamline your workflow with these commonly used actions
        </p>
      </div>
      <div className="p-6 flex-1 overflow-hidden">
        <div className="grid grid-cols-1 gap-3 h-full overflow-y-auto">
          {quickActions?.map((action) => (
            <button
              key={action?.id}
              className={`flex items-center space-x-4 p-4 rounded-lg transition-smooth cursor-pointer border border-border hover:border-border-hover ${action?.variant === 'default' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}
              onClick={action?.onClick}
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${action?.variant === 'default' ? 'bg-primary-light' : 'bg-muted-dark'}`}>
                <Icon name={action?.icon} size={20} />
              </div>
              
              <div className="flex-1 text-left min-w-0">
                <h4 className="text-sm font-semibold text-text-primary mb-1 truncate">
                  {action?.label}
                </h4>
              </div>
              
              {action?.hasDropdown && (
                <div className="flex items-center space-x-2 flex-shrink-0">
                  <Icon name="ChevronDown" size={16} className="text-text-secondary" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuickActionsPanel;