import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import QuickActionToolbar from '../../components/ui/QuickActionToolbar';
import FilterPanel from './components/FilterPanel';
import PerformanceMetrics from './components/PerformanceMetrics';
import PerformanceCharts from './components/PerformanceCharts';
import ContentTable from './components/ContentTable';

const ContentPerformanceAnalytics = () => {
  const [filterPanelCollapsed, setFilterPanelCollapsed] = useState(false);
  const [filters, setFilters] = useState({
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
    performanceThresholds: [
      { id: 'highPerforming', label: 'High Performing (Top 20%)', checked: false },
      { id: 'mediumPerforming', label: 'Medium Performing (20-80%)', checked: false },
      { id: 'lowPerforming', label: 'Low Performing (Bottom 20%)', checked: false },
      { id: 'trending', label: 'Trending Content', checked: false },
      { id: 'viral', label: 'Viral Content (>10k shares)', checked: false }
    ]
  });

  const handleFilterPanelToggle = () => {
    setFilterPanelCollapsed(!filterPanelCollapsed);
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleFiltersReset = () => {
    console.log('Filters reset');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        <div className="flex h-[calc(100vh-4rem)]">
          {/* Filter Panel */}
          <FilterPanel
            filters={filters}
            onFiltersChange={handleFiltersChange}
            onReset={handleFiltersReset}
            isCollapsed={filterPanelCollapsed}
            onToggle={handleFilterPanelToggle}
          />

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-6">
              <Breadcrumb />
              
              <div className="mb-6">
                <h1 className="text-3xl font-bold text-text-primary mb-2">
                  Content Performance Analytics
                </h1>
                <p className="text-text-secondary">
                  Comprehensive analysis of your content performance across all platforms and channels
                </p>
              </div>

              <QuickActionToolbar />
              
              <PerformanceMetrics />
              
              <PerformanceCharts />
              
              <ContentTable filters={filters} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ContentPerformanceAnalytics;