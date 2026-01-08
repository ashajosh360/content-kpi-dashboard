import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ReportTemplateCard = ({ template, onSelect, onPreview }) => {
  const getTemplateIcon = (type) => {
    switch (type) {
      case 'executive': return 'Crown';
      case 'performance': return 'TrendingUp';
      case 'roi': return 'DollarSign';
      case 'audit': return 'Search';
      case 'social': return 'Share2';
      case 'seo': return 'Globe';
      default: return 'FileText';
    }
  };

  const getTemplateColor = (type) => {
    switch (type) {
      case 'executive': return 'text-purple-600 bg-purple-100';
      case 'performance': return 'text-blue-600 bg-blue-100';
      case 'roi': return 'text-green-600 bg-green-100';
      case 'audit': return 'text-orange-600 bg-orange-100';
      case 'social': return 'text-pink-600 bg-pink-100';
      case 'seo': return 'text-indigo-600 bg-indigo-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-6 hover:shadow-moderate transition-smooth group">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getTemplateColor(template?.type)}`}>
          <Icon name={getTemplateIcon(template?.type)} size={24} />
        </div>
        <div className="flex items-center space-x-2">
          {template?.isPopular && (
            <span className="px-2 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full">
              Popular
            </span>
          )}
          {template?.isNew && (
            <span className="px-2 py-1 bg-success text-success-foreground text-xs font-medium rounded-full">
              New
            </span>
          )}
        </div>
      </div>
      <h3 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-primary transition-smooth">
        {template?.name}
      </h3>
      <p className="text-sm text-text-secondary mb-4 line-clamp-2">
        {template?.description}
      </p>
      <div className="flex items-center justify-between text-xs text-text-secondary mb-4">
        <div className="flex items-center space-x-4">
          <span className="flex items-center space-x-1">
            <Icon name="BarChart3" size={12} />
            <span>{template?.widgets} widgets</span>
          </span>
          <span className="flex items-center space-x-1">
            <Icon name="Clock" size={12} />
            <span>{template?.estimatedTime}</span>
          </span>
        </div>
        <span className="flex items-center space-x-1">
          <Icon name="Download" size={12} />
          <span>{template?.downloads}</span>
        </span>
      </div>
      <div className="flex items-center space-x-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPreview(template)}
          iconName="Eye"
          iconPosition="left"
          className="flex-1"
        >
          Preview
        </Button>
        <Button
          variant="default"
          size="sm"
          onClick={() => onSelect(template)}
          iconName="Plus"
          iconPosition="left"
          className="flex-1"
        >
          Use Template
        </Button>
      </div>
    </div>
  );
};

export default ReportTemplateCard;