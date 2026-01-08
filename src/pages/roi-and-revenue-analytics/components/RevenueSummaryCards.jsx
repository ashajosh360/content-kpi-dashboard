import React from 'react';
import Icon from '../../../components/AppIcon';

const RevenueSummaryCards = () => {
  const summaryData = [
    {
      id: 'total-revenue',
      title: 'Total Revenue',
      value: '$2,847,392',
      change: '+18.5%',
      changeType: 'positive',
      icon: 'DollarSign',
      description: 'Content-attributed revenue',
      period: 'Last 30 days'
    },
    {
      id: 'roi-percentage',
      title: 'Content ROI',
      value: '342%',
      change: '+24.2%',
      changeType: 'positive',
      icon: 'TrendingUp',
      description: 'Return on investment',
      period: 'Current quarter'
    },
    {
      id: 'cost-per-acquisition',
      title: 'Cost Per Acquisition',
      value: '$47.83',
      change: '-12.4%',
      changeType: 'positive',
      icon: 'Target',
      description: 'Average customer acquisition cost',
      period: 'This month'
    },
    {
      id: 'revenue-per-content',
      title: 'Revenue Per Content',
      value: '$1,247',
      change: '+8.7%',
      changeType: 'positive',
      icon: 'FileText',
      description: 'Average revenue per piece',
      period: 'Last 30 days'
    }
  ];

  const getChangeColor = (changeType) => {
    return changeType === 'positive' ? 'text-success' : 'text-error';
  };

  const getChangeIcon = (changeType) => {
    return changeType === 'positive' ? 'ArrowUp' : 'ArrowDown';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
      {summaryData?.map((item) => (
        <div key={item?.id} className="bg-card border border-border rounded-lg p-6 hover:shadow-moderate transition-smooth">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name={item?.icon} size={24} className="text-primary" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-text-secondary">{item?.title}</h3>
                <p className="text-2xl font-bold text-text-primary mt-1">{item?.value}</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className={`flex items-center space-x-1 ${getChangeColor(item?.changeType)}`}>
              <Icon name={getChangeIcon(item?.changeType)} size={16} />
              <span className="text-sm font-medium">{item?.change}</span>
            </div>
            <span className="text-xs text-text-secondary">{item?.period}</span>
          </div>
          
          <p className="text-xs text-text-secondary mt-2">{item?.description}</p>
        </div>
      ))}
    </div>
  );
};

export default RevenueSummaryCards;