import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import QuickActionToolbar from '../../components/ui/QuickActionToolbar';
import ReportBuilder from './components/ReportBuilder';
import ReportHistoryTable from './components/ReportHistoryTable';
import ScheduledReportCard from './components/ScheduledReportCard';
import ReportTemplateCard from './components/ReportTemplateCard';
import ReportPreview from './components/ReportPreview';
import ExportOptionsModal from './components/ExportOptionsModal';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';





const ReportsAndExportCenter = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('templates');
  const [showReportBuilder, setShowReportBuilder] = useState(false);
  const [showReportPreview, setShowReportPreview] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [templateFilter, setTemplateFilter] = useState('all');

  const reportTemplates = [
    {
      id: 'executive-summary',
      name: 'Executive Summary Report',
      description: 'High-level overview of content performance metrics for stakeholders and decision makers.',
      type: 'executive',
      widgets: 8,
      estimatedTime: '5 min',
      downloads: '2.4k',
      isPopular: true,
      isNew: false
    },
    {
      id: 'content-performance',
      name: 'Content Performance Analysis',
      description: 'Detailed analysis of individual content pieces with engagement metrics and optimization recommendations.',
      type: 'performance',
      widgets: 12,
      estimatedTime: '8 min',
      downloads: '1.8k',
      isPopular: true,
      isNew: false
    },
    {
      id: 'roi-analysis',
      name: 'ROI & Revenue Impact Report',
      description: 'Comprehensive analysis of content ROI, revenue attribution, and cost-effectiveness metrics.',
      type: 'roi',
      widgets: 10,
      estimatedTime: '7 min',
      downloads: '1.2k',
      isPopular: false,
      isNew: false
    },
    {
      id: 'content-audit',
      name: 'Content Portfolio Audit',
      description: 'Complete audit of your content library with performance gaps and optimization opportunities.',
      type: 'audit',
      widgets: 15,
      estimatedTime: '12 min',
      downloads: '890',
      isPopular: false,
      isNew: true
    },
    {
      id: 'social-media',
      name: 'Social Media Performance',
      description: 'Cross-platform social media content analysis with engagement patterns and audience insights.',
      type: 'social',
      widgets: 9,
      estimatedTime: '6 min',
      downloads: '1.5k',
      isPopular: false,
      isNew: false
    },
    {
      id: 'seo-content',
      name: 'SEO Content Report',
      description: 'Search performance analysis with keyword rankings, organic traffic, and content optimization insights.',
      type: 'seo',
      widgets: 11,
      estimatedTime: '9 min',
      downloads: '1.1k',
      isPopular: false,
      isNew: true
    }
  ];

  const scheduledReports = [
    {
      id: 'weekly-exec',
      name: 'Weekly Executive Summary',
      description: 'Automated weekly report for leadership team',
      frequency: 'weekly',
      status: 'active',
      nextRun: '2025-08-30T09:00:00Z',
      recipients: 5,
      format: 'pdf',
      lastSent: '2025-08-23T09:00:00Z'
    },
    {
      id: 'monthly-performance',
      name: 'Monthly Content Performance',
      description: 'Detailed monthly analysis for content team',
      frequency: 'monthly',
      status: 'active',
      nextRun: '2025-09-01T10:00:00Z',
      recipients: 12,
      format: 'excel',
      lastSent: '2025-08-01T10:00:00Z'
    },
    {
      id: 'quarterly-roi',
      name: 'Quarterly ROI Analysis',
      description: 'Comprehensive ROI report for stakeholders',
      frequency: 'quarterly',
      status: 'paused',
      nextRun: '2025-10-01T14:00:00Z',
      recipients: 8,
      format: 'powerpoint',
      lastSent: '2025-05-01T14:00:00Z'
    }
  ];

  const reportHistory = [
    {
      id: 'hist-001',
      name: 'Executive Summary - August 2025',
      description: 'Monthly executive overview',
      type: 'executive',
      format: 'pdf',
      createdAt: '2025-08-25T10:30:00Z',
      size: 2457600,
      status: 'completed',
      downloads: 15
    },
    {
      id: 'hist-002',
      name: 'Content Performance Analysis - Q3 2025',
      description: 'Quarterly performance deep dive',
      type: 'performance',
      format: 'excel',
      createdAt: '2025-08-20T14:15:00Z',
      size: 5242880,
      status: 'completed',
      downloads: 8
    },
    {
      id: 'hist-003',
      name: 'Social Media Report - August 2025',
      description: 'Monthly social media analysis',
      type: 'social',
      format: 'pdf',
      createdAt: '2025-08-18T09:45:00Z',
      size: 3145728,
      status: 'completed',
      downloads: 12
    },
    {
      id: 'hist-004',
      name: 'ROI Analysis - H1 2025',
      description: 'Half-yearly ROI assessment',
      type: 'roi',
      format: 'powerpoint',
      createdAt: '2025-08-15T16:20:00Z',
      size: 8388608,
      status: 'processing',
      downloads: 0
    },
    {
      id: 'hist-005',
      name: 'Content Audit Report - July 2025',
      description: 'Monthly content portfolio audit',
      type: 'audit',
      format: 'csv',
      createdAt: '2025-08-10T11:00:00Z',
      size: 1048576,
      status: 'failed',
      downloads: 0
    }
  ];

  const templateFilterOptions = [
    { value: 'all', label: 'All Templates' },
    { value: 'executive', label: 'Executive' },
    { value: 'performance', label: 'Performance' },
    { value: 'roi', label: 'ROI Analysis' },
    { value: 'audit', label: 'Content Audit' },
    { value: 'social', label: 'Social Media' },
    { value: 'seo', label: 'SEO Reports' }
  ];

  const tabs = [
    { id: 'templates', label: 'Report Templates', icon: 'FileTemplate' },
    { id: 'scheduled', label: 'Scheduled Reports', icon: 'Calendar' },
    { id: 'history', label: 'Report History', icon: 'History' }
  ];

  const handleTemplateSelect = (template) => {
    setSelectedReport(template);
    setShowReportBuilder(true);
  };

  const handleTemplatePreview = (template) => {
    setSelectedReport(template);
    setShowReportPreview(true);
  };

  const handleSaveReport = (reportData) => {
    console.log('Saving report:', reportData);
    setShowReportBuilder(false);
    // Add to scheduled reports or history
  };

  const handleExportReport = (exportOptions) => {
    console.log('Exporting report:', exportOptions);
    // Handle export logic
  };

  const handleScheduleReport = (report) => {
    console.log('Scheduling report:', report);
    // Handle scheduling logic
  };

  const handleDownloadReport = (report) => {
    console.log('Downloading report:', report);
    // Handle download logic
  };

  const handleShareReport = (report) => {
    console.log('Sharing report:', report);
    // Handle sharing logic
  };

  const handleDeleteReport = (report) => {
    console.log('Deleting report:', report);
    // Handle deletion logic
  };

  const handleEditScheduledReport = (report) => {
    console.log('Editing scheduled report:', report);
    // Handle edit logic
  };

  const handleToggleScheduledReport = (report) => {
    console.log('Toggling scheduled report:', report);
    // Handle toggle logic
  };

  const filteredTemplates = reportTemplates?.filter(template => {
    const matchesSearch = template?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                         template?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase());
    const matchesFilter = templateFilter === 'all' || template?.type === templateFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="p-6">
          <Breadcrumb />
          <QuickActionToolbar />

          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-text-primary">Reports & Export Center</h1>
                <p className="text-text-secondary mt-2">
                  Generate comprehensive analytics reports and export data for stakeholder presentations
                </p>
              </div>
              <Button
                variant="default"
                onClick={() => setShowReportBuilder(true)}
                iconName="Plus"
                iconPosition="left"
              >
                Create Custom Report
              </Button>
            </div>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-surface border border-border rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">Total Reports</p>
                  <p className="text-2xl font-bold text-text-primary">247</p>
                </div>
                <Icon name="FileText" size={24} className="text-primary" />
              </div>
              <div className="flex items-center mt-4 text-sm">
                <Icon name="TrendingUp" size={14} className="text-success mr-1" />
                <span className="text-success">+12%</span>
                <span className="text-text-secondary ml-1">vs last month</span>
              </div>
            </div>

            <div className="bg-surface border border-border rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">Scheduled Reports</p>
                  <p className="text-2xl font-bold text-text-primary">18</p>
                </div>
                <Icon name="Calendar" size={24} className="text-accent" />
              </div>
              <div className="flex items-center mt-4 text-sm">
                <Icon name="Clock" size={14} className="text-text-secondary mr-1" />
                <span className="text-text-secondary">3 due today</span>
              </div>
            </div>

            <div className="bg-surface border border-border rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">Downloads</p>
                  <p className="text-2xl font-bold text-text-primary">1,456</p>
                </div>
                <Icon name="Download" size={24} className="text-success" />
              </div>
              <div className="flex items-center mt-4 text-sm">
                <Icon name="TrendingUp" size={14} className="text-success mr-1" />
                <span className="text-success">+8%</span>
                <span className="text-text-secondary ml-1">this week</span>
              </div>
            </div>

            <div className="bg-surface border border-border rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">Storage Used</p>
                  <p className="text-2xl font-bold text-text-primary">2.4 GB</p>
                </div>
                <Icon name="HardDrive" size={24} className="text-warning" />
              </div>
              <div className="flex items-center mt-4 text-sm">
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-warning h-2 rounded-full" style={{ width: '68%' }}></div>
                </div>
                <span className="text-text-secondary ml-2 text-xs">68% of 5GB</span>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="border-b border-border mb-6">
            <nav className="flex space-x-8">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-smooth ${
                    activeTab === tab?.id
                      ? 'border-primary text-primary' :'border-transparent text-text-secondary hover:text-text-primary hover:border-border'
                  }`}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span>{tab?.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          {activeTab === 'templates' && (
            <div>
              {/* Search and Filter */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0 mb-6">
                <div className="flex items-center space-x-4">
                  <Input
                    type="search"
                    placeholder="Search templates..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e?.target?.value)}
                    className="w-64"
                  />
                  <Select
                    options={templateFilterOptions}
                    value={templateFilter}
                    onChange={setTemplateFilter}
                    className="w-40"
                  />
                </div>
                <div className="text-sm text-text-secondary">
                  {filteredTemplates?.length} templates available
                </div>
              </div>

              {/* Template Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTemplates?.map((template) => (
                  <ReportTemplateCard
                    key={template?.id}
                    template={template}
                    onSelect={handleTemplateSelect}
                    onPreview={handleTemplatePreview}
                  />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'scheduled' && (
            <div>
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {scheduledReports?.map((report) => (
                  <ScheduledReportCard
                    key={report?.id}
                    report={report}
                    onEdit={handleEditScheduledReport}
                    onDelete={handleDeleteReport}
                    onToggle={handleToggleScheduledReport}
                  />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            <div>
              <ReportHistoryTable
                reports={reportHistory}
                onDownload={handleDownloadReport}
                onShare={handleShareReport}
                onDelete={handleDeleteReport}
              />
            </div>
          )}
        </div>
      </main>
      {/* Modals */}
      {showReportBuilder && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[9999] p-4">
          <div 
            className="max-w-6xl w-full max-h-[90vh] overflow-hidden bg-surface border border-border rounded-lg shadow-elevated animate-fade-in"
            onClick={(e) => e?.stopPropagation()}
          >
            <ReportBuilder
              onSave={handleSaveReport}
              onCancel={() => setShowReportBuilder(false)}
            />
          </div>
        </div>
      )}
      {showReportPreview && selectedReport && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[9999] p-4">
          <div 
            className="max-w-4xl w-full max-h-[90vh] overflow-hidden bg-surface border border-border rounded-lg shadow-elevated animate-fade-in"
            onClick={(e) => e?.stopPropagation()}
          >
            <ReportPreview
              report={selectedReport}
              onClose={() => setShowReportPreview(false)}
              onExport={() => setShowExportModal(true)}
              onSchedule={handleScheduleReport}
            />
          </div>
        </div>
      )}
      <ExportOptionsModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        onExport={handleExportReport}
        reportData={selectedReport}
      />
    </div>
  );
};

export default ReportsAndExportCenter;