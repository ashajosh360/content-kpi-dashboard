import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ReportBuilder = ({ onSave, onCancel }) => {
  const [reportName, setReportName] = useState('');
  const [reportDescription, setReportDescription] = useState('');
  const [selectedWidgets, setSelectedWidgets] = useState([]);
  const [reportLayout, setReportLayout] = useState('standard');
  const [brandingEnabled, setBrandingEnabled] = useState(true);

  const availableWidgets = [
    {
      id: 'content-performance',
      name: 'Content Performance Overview',
      category: 'Performance',
      icon: 'TrendingUp',
      description: 'Key metrics for content performance across all channels'
    },
    {
      id: 'roi-summary',
      name: 'ROI Summary',
      category: 'Financial',
      icon: 'DollarSign',
      description: 'Revenue attribution and return on investment analysis'
    },
    {
      id: 'engagement-metrics',
      name: 'Engagement Metrics',
      category: 'Engagement',
      icon: 'Heart',
      description: 'Audience engagement rates and interaction patterns'
    },
    {
      id: 'traffic-sources',
      name: 'Traffic Sources',
      category: 'Analytics',
      icon: 'Globe',
      description: 'Breakdown of traffic sources and referral patterns'
    },
    {
      id: 'top-content',
      name: 'Top Performing Content',
      category: 'Performance',
      icon: 'Award',
      description: 'Best performing content pieces by various metrics'
    },
    {
      id: 'audience-demographics',
      name: 'Audience Demographics',
      category: 'Audience',
      icon: 'Users',
      description: 'Detailed breakdown of audience characteristics'
    },
    {
      id: 'conversion-funnel',
      name: 'Conversion Funnel',
      category: 'Conversion',
      icon: 'Filter',
      description: 'Content-to-conversion pathway analysis'
    },
    {
      id: 'platform-comparison',
      name: 'Platform Comparison',
      category: 'Multi-Platform',
      icon: 'GitCompare',
      description: 'Performance comparison across different platforms'
    }
  ];

  const layoutOptions = [
    { value: 'standard', label: 'Standard Layout' },
    { value: 'executive', label: 'Executive Summary' },
    { value: 'detailed', label: 'Detailed Analysis' },
    { value: 'presentation', label: 'Presentation Format' }
  ];

  const handleWidgetToggle = (widgetId) => {
    setSelectedWidgets(prev => 
      prev?.includes(widgetId)
        ? prev?.filter(id => id !== widgetId)
        : [...prev, widgetId]
    );
  };

  const handleSave = () => {
    const reportData = {
      name: reportName,
      description: reportDescription,
      widgets: selectedWidgets,
      layout: reportLayout,
      branding: brandingEnabled,
      createdAt: new Date()?.toISOString()
    };
    onSave(reportData);
  };

  const getWidgetIcon = (category) => {
    switch (category) {
      case 'Performance': return 'TrendingUp';
      case 'Financial': return 'DollarSign';
      case 'Engagement': return 'Heart';
      case 'Analytics': return 'BarChart3';
      case 'Audience': return 'Users';
      case 'Conversion': return 'Target';
      case 'Multi-Platform': return 'Globe';
      default: return 'FileText';
    }
  };

  return (
    <div className="bg-surface border border-border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-border bg-surface sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-text-primary">Custom Report Builder</h2>
            <p className="text-sm text-text-secondary mt-1">
              Create a custom report by selecting widgets and configuring layout
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button 
              variant="default" 
              onClick={handleSave}
              disabled={!reportName || selectedWidgets?.length === 0}
            >
              Save Report
            </Button>
          </div>
        </div>
      </div>
      
      <div className="p-6 space-y-6 max-h-[calc(90vh-120px)] overflow-y-auto">
        {/* Report Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Input
            label="Report Name"
            type="text"
            placeholder="Enter report name"
            value={reportName}
            onChange={(e) => setReportName(e?.target?.value)}
            required
          />
          <Select
            label="Layout Style"
            options={layoutOptions}
            value={reportLayout}
            onChange={setReportLayout}
          />
        </div>

        <Input
          label="Description"
          type="text"
          placeholder="Brief description of the report purpose"
          value={reportDescription}
          onChange={(e) => setReportDescription(e?.target?.value)}
        />

        {/* Widget Selection */}
        <div>
          <h3 className="text-lg font-medium text-text-primary mb-4">
            Select Report Widgets ({selectedWidgets?.length} selected)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {availableWidgets?.map((widget) => (
              <div
                key={widget?.id}
                className={`p-4 border rounded-lg cursor-pointer transition-smooth ${
                  selectedWidgets?.includes(widget?.id)
                    ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                }`}
                onClick={() => handleWidgetToggle(widget?.id)}
              >
                <div className="flex items-start space-x-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    selectedWidgets?.includes(widget?.id)
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-text-secondary'
                  }`}>
                    <Icon name={widget?.icon} size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-medium text-text-primary truncate">
                        {widget?.name}
                      </h4>
                      {selectedWidgets?.includes(widget?.id) && (
                        <Icon name="Check" size={16} className="text-primary flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-text-secondary mt-1 line-clamp-2">
                      {widget?.description}
                    </p>
                    <span className="inline-block px-2 py-1 bg-muted text-text-secondary text-xs rounded-full mt-2">
                      {widget?.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Options */}
        <div className="border-t border-border pt-6">
          <h3 className="text-lg font-medium text-text-primary mb-4">Report Options</h3>
          <div className="space-y-4">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={brandingEnabled}
                onChange={(e) => setBrandingEnabled(e?.target?.checked)}
                className="w-4 h-4 text-primary border-border rounded focus:ring-primary"
              />
              <div>
                <span className="text-sm font-medium text-text-primary">Include Company Branding</span>
                <p className="text-xs text-text-secondary">Add your company logo and colors to the report</p>
              </div>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportBuilder;