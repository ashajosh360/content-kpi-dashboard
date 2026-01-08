import React from 'react';
import Icon from '../../../components/AppIcon';

const PerformanceMetrics = () => {
  const metrics = [
    {
      id: 'totalContent',
      label: 'Total Content Pieces',
      value: '247',
      change: '+12',
      changePercent: '+5.1%',
      trend: 'up',
      icon: 'FileText',
      color: 'text-accent'
    },
    {
      id: 'totalViews',
      label: 'Total Views',
      value: '1.2M',
      change: '+89K',
      changePercent: '+8.2%',
      trend: 'up',
      icon: 'Eye',
      color: 'text-primary'
    },
    {
      id: 'avgEngagement',
      label: 'Avg Engagement Rate',
      value: '9.3%',
      change: '+0.8%',
      changePercent: '+9.4%',
      trend: 'up',
      icon: 'Heart',
      color: 'text-success'
    },
    {
      id: 'avgConversion',
      label: 'Avg Conversion Rate',
      value: '4.2%',
      change: '-0.3%',
      changePercent: '-6.7%',
      trend: 'down',
      icon: 'Target',
      color: 'text-warning'
    },
    {
      id: 'totalRevenue',
      label: 'Total Revenue',
      value: '$47.2K',
      change: '+$8.1K',
      changePercent: '+20.7%',
      trend: 'up',
      icon: 'DollarSign',
      color: 'text-success'
    },
    {
      id: 'avgRoi',
      label: 'Average ROI',
      value: '285%',
      change: '+23%',
      changePercent: '+8.8%',
      trend: 'up',
      icon: 'TrendingUp',
      color: 'text-success'
    }
  ];

  const getTrendColor = (trend) => {
    return trend === 'up' ? 'text-success' : 'text-error';
  };

  const getTrendIcon = (trend) => {
    return trend === 'up' ? 'ArrowUp' : 'ArrowDown';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
      {metrics?.map((metric) => (
        <div key={metric?.id} className="bg-surface border border-border rounded-lg p-6 hover:shadow-moderate transition-smooth">
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 rounded-lg bg-muted flex items-center justify-center ${metric?.color}`}>
              <Icon name={metric?.icon} size={24} />
            </div>
            <div className={`flex items-center space-x-1 text-sm ${getTrendColor(metric?.trend)}`}>
              <Icon name={getTrendIcon(metric?.trend)} size={16} />
              <span className="font-medium">{metric?.changePercent}</span>
            </div>
          </div>
          
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-text-primary">{metric?.value}</h3>
            <p className="text-sm text-text-secondary">{metric?.label}</p>
            <div className="flex items-center space-x-2">
              <span className={`text-sm font-medium ${getTrendColor(metric?.trend)}`}>
                {metric?.change}
              </span>
              <span className="text-xs text-text-secondary">vs last month</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PerformanceMetrics;