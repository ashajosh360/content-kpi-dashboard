import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import QuickActionToolbar from '../../components/ui/QuickActionToolbar';
import GeographicPerformanceMap from './components/GeographicPerformanceMap';
import EngagementPatternsChart from './components/EngagementPatternsChart';
import AudienceSegmentationPanel from './components/AudienceSegmentationPanel';
import UserJourneyMapping from './components/UserJourneyMapping';
import DevicePlatformAnalytics from './components/DevicePlatformAnalytics';
import AudienceDemographicsChart from './components/AudienceDemographicsChart';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';



const AudienceEngagementAnalysis = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [dateRange, setDateRange] = useState('30d');

  const handleSidebarToggle = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const audienceOverviewStats = [
    {
      title: 'Total Audience',
      value: '69,050',
      change: '+12.5%',
      changeType: 'positive',
      icon: 'Users',
      description: 'Active users in last 30 days'
    },
    {
      title: 'Avg. Engagement Rate',
      value: '78.5%',
      change: '+5.2%',
      changeType: 'positive',
      icon: 'TrendingUp',
      description: 'Across all content types'
    },
    {
      title: 'Session Duration',
      value: '4:32',
      change: '+0:45',
      changeType: 'positive',
      icon: 'Clock',
      description: 'Average time per session'
    },
    {
      title: 'Return Visitors',
      value: '42.3%',
      change: '-2.1%',
      changeType: 'negative',
      icon: 'Repeat',
      description: 'Users returning within 7 days'
    }
  ];

  const quickInsights = [
    {
      title: 'Peak Engagement Time',
      value: 'Thursday 2:00 PM',
      icon: 'Clock',
      color: 'text-accent'
    },
    {
      title: 'Top Audience Segment',
      value: 'Millennials (32%)',
      icon: 'Users',
      color: 'text-success'
    },
    {
      title: 'Fastest Growing Region',
      value: 'Asia Pacific (+15%)',
      icon: 'Globe',
      color: 'text-warning'
    },
    {
      title: 'Mobile vs Desktop',
      value: '42% vs 45%',
      icon: 'Smartphone',
      color: 'text-secondary'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        <div className="p-6">
          <Breadcrumb />
          
          {/* Page Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-text-primary">Audience Engagement Analysis</h1>
              <p className="text-text-secondary mt-1">
                Deep insights into audience behavior patterns, demographics, and content interaction preferences
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2 bg-muted rounded-lg p-1">
                <Button
                  variant={dateRange === '7d' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setDateRange('7d')}
                >
                  7 Days
                </Button>
                <Button
                  variant={dateRange === '30d' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setDateRange('30d')}
                >
                  30 Days
                </Button>
                <Button
                  variant={dateRange === '90d' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setDateRange('90d')}
                >
                  90 Days
                </Button>
              </div>
            </div>
          </div>

          <QuickActionToolbar />

          {/* Overview Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {audienceOverviewStats?.map((stat, index) => (
              <div key={index} className="bg-surface border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center`}>
                    <Icon name={stat?.icon} size={24} className="text-accent" />
                  </div>
                  <div className={`text-sm font-medium ${
                    stat?.changeType === 'positive' ? 'text-success' : 'text-error'
                  }`}>
                    {stat?.change}
                  </div>
                </div>
                <div className="text-2xl font-bold text-text-primary mb-1">
                  {stat?.value}
                </div>
                <div className="text-sm font-medium text-text-primary mb-1">
                  {stat?.title}
                </div>
                <div className="text-xs text-text-secondary">
                  {stat?.description}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Insights */}
          <div className="bg-surface border border-border rounded-lg p-6 mb-8">
            <h2 className="text-lg font-semibold text-text-primary mb-4">Quick Insights</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickInsights?.map((insight, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                  <Icon name={insight?.icon} size={20} className={insight?.color} />
                  <div>
                    <div className="text-sm text-text-secondary">{insight?.title}</div>
                    <div className="font-medium text-text-primary">{insight?.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Main Analytics Grid */}
          <div className="space-y-8">
            {/* Demographics and Engagement Patterns */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <AudienceDemographicsChart />
              <EngagementPatternsChart />
            </div>

            {/* Geographic Performance */}
            <GeographicPerformanceMap />

            {/* Segmentation and Journey Mapping */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <AudienceSegmentationPanel />
              <UserJourneyMapping />
            </div>

            {/* Device and Platform Analytics */}
            <DevicePlatformAnalytics />
          </div>

          {/* Action Items */}
          <div className="mt-8 bg-surface border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-text-primary">Recommended Actions</h2>
              <Button variant="outline" size="sm">
                View All Recommendations
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="flex items-start space-x-3 p-4 bg-muted rounded-lg">
                <Icon name="Target" size={20} className="text-warning mt-0.5" />
                <div>
                  <h3 className="font-medium text-text-primary mb-1">Optimize Mobile Experience</h3>
                  <p className="text-sm text-text-secondary">
                    Mobile bounce rate is 45%. Consider improving page load speed and mobile UX.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3 p-4 bg-muted rounded-lg">
                <Icon name="Clock" size={20} className="text-accent mt-0.5" />
                <div>
                  <h3 className="font-medium text-text-primary mb-1">Schedule Content for Peak Times</h3>
                  <p className="text-sm text-text-secondary">
                    Thursday 2:00 PM shows highest engagement. Schedule important content accordingly.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3 p-4 bg-muted rounded-lg">
                <Icon name="Users" size={20} className="text-success mt-0.5" />
                <div>
                  <h3 className="font-medium text-text-primary mb-1">Focus on Millennial Segment</h3>
                  <p className="text-sm text-text-secondary">
                    Millennials represent 32% of your audience with high engagement potential.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AudienceEngagementAnalysis;