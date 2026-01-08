import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ReportPreview = ({ report, onClose, onExport, onSchedule }) => {
  const [exportFormat, setExportFormat] = useState('pdf');
  const [dateRange, setDateRange] = useState('last-30-days');

  const exportOptions = [
    { value: 'pdf', label: 'PDF Document' },
    { value: 'csv', label: 'CSV Data' },
    { value: 'excel', label: 'Excel Spreadsheet' },
    { value: 'powerpoint', label: 'PowerPoint Presentation' }
  ];

  const dateRangeOptions = [
    { value: 'last-7-days', label: 'Last 7 Days' },
    { value: 'last-30-days', label: 'Last 30 Days' },
    { value: 'last-90-days', label: 'Last 90 Days' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const mockReportData = {
    totalContent: 1247,
    totalViews: 892456,
    engagementRate: 4.8,
    conversionRate: 2.3,
    revenue: 45678,
    topContent: [
      { title: "10 Content Marketing Strategies That Drive Results", views: 15420, engagement: 8.2 },
      { title: "The Future of Digital Marketing in 2024", views: 12890, engagement: 7.6 },
      { title: "How to Optimize Your Content for Better ROI", views: 11230, engagement: 6.9 }
    ],
    platformPerformance: [
      { platform: 'Website', views: 456789, engagement: 5.2 },
      { platform: 'LinkedIn', views: 234567, engagement: 4.8 },
      { platform: 'Twitter', views: 123456, engagement: 3.9 },
      { platform: 'YouTube', views: 77644, engagement: 6.1 }
    ]
  };

  const handleExport = () => {
    onExport({
      format: exportFormat,
      dateRange: dateRange,
      reportId: report?.id
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-950 p-4">
      <div className="bg-surface rounded-lg shadow-elevated max-w-6xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-xl font-semibold text-text-primary">{report?.name}</h2>
            <p className="text-sm text-text-secondary mt-1">
              Generated on {new Date()?.toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Select
              options={dateRangeOptions}
              value={dateRange}
              onChange={setDateRange}
              className="w-40"
            />
            <Select
              options={exportOptions}
              value={exportFormat}
              onChange={setExportFormat}
              className="w-40"
            />
            <Button variant="outline" onClick={onSchedule} iconName="Calendar">
              Schedule
            </Button>
            <Button variant="default" onClick={handleExport} iconName="Download">
              Export
            </Button>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <Icon name="X" size={20} />
            </Button>
          </div>
        </div>

        {/* Preview Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          {/* Executive Summary */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Executive Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-muted rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-text-secondary">Total Content</p>
                    <p className="text-2xl font-bold text-text-primary">{mockReportData?.totalContent?.toLocaleString()}</p>
                  </div>
                  <Icon name="FileText" size={24} className="text-primary" />
                </div>
              </div>
              <div className="bg-muted rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-text-secondary">Total Views</p>
                    <p className="text-2xl font-bold text-text-primary">{mockReportData?.totalViews?.toLocaleString()}</p>
                  </div>
                  <Icon name="Eye" size={24} className="text-accent" />
                </div>
              </div>
              <div className="bg-muted rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-text-secondary">Engagement Rate</p>
                    <p className="text-2xl font-bold text-text-primary">{mockReportData?.engagementRate}%</p>
                  </div>
                  <Icon name="Heart" size={24} className="text-success" />
                </div>
              </div>
              <div className="bg-muted rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-text-secondary">Revenue</p>
                    <p className="text-2xl font-bold text-text-primary">${mockReportData?.revenue?.toLocaleString()}</p>
                  </div>
                  <Icon name="DollarSign" size={24} className="text-warning" />
                </div>
              </div>
            </div>
          </div>

          {/* Top Performing Content */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Top Performing Content</h3>
            <div className="bg-muted rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-background">
                  <tr>
                    <th className="text-left p-4 text-sm font-medium text-text-secondary">Content Title</th>
                    <th className="text-left p-4 text-sm font-medium text-text-secondary">Views</th>
                    <th className="text-left p-4 text-sm font-medium text-text-secondary">Engagement</th>
                  </tr>
                </thead>
                <tbody>
                  {mockReportData?.topContent?.map((content, index) => (
                    <tr key={index} className="border-t border-border">
                      <td className="p-4 text-sm text-text-primary">{content?.title}</td>
                      <td className="p-4 text-sm text-text-primary">{content?.views?.toLocaleString()}</td>
                      <td className="p-4 text-sm text-text-primary">{content?.engagement}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Platform Performance */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Platform Performance</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockReportData?.platformPerformance?.map((platform, index) => (
                <div key={index} className="bg-muted rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-text-primary">{platform?.platform}</h4>
                    <Icon name="Globe" size={16} className="text-text-secondary" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-text-secondary">Views</span>
                      <span className="text-text-primary font-medium">{platform?.views?.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-text-secondary">Engagement</span>
                      <span className="text-text-primary font-medium">{platform?.engagement}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chart Placeholder */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Performance Trends</h3>
            <div className="bg-muted rounded-lg p-8 text-center">
              <Icon name="BarChart3" size={48} className="text-text-secondary mx-auto mb-4" />
              <p className="text-text-secondary">Interactive charts and visualizations would appear here</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportPreview;