import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import QuickActionToolbar from '../../components/ui/QuickActionToolbar';
import PlatformCard from './components/PlatformCard';
import PlatformFilter from './components/PlatformFilter';
import PerformanceComparison from './components/PerformanceComparison';
import QuickActions from './components/QuickActions';
import ContentCalendar from './components/ContentCalendar';
import ContentTimeline from './components/ContentTimeline';

const MultiPlatformContentTracking = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activePlatform, setActivePlatform] = useState('Website');
  const [selectedPlatforms, setSelectedPlatforms] = useState(['Website', 'Facebook', 'Instagram']);
  const [dateRange, setDateRange] = useState('30d');
  const [contentType, setContentType] = useState('all');
  const [selectedMetrics, setSelectedMetrics] = useState(['reach', 'engagement', 'clicks']);

  // Mock data for platforms
  const platformsData = [
    {
      name: 'Website',
      status: 'active',
      lastSync: '2 min ago',
      totalContent: 245,
      reach: 1250000,
      engagement: 4.2,
      engagementTrend: 12,
      conversions: 3420,
      recentPosts: [
        { title: 'Complete Guide to Content Marketing ROI', timeAgo: '2h ago' },
        { title: 'Social Media Trends for 2025', timeAgo: '5h ago' }
      ]
    },
    {
      name: 'Facebook',
      status: 'active',
      lastSync: '1 min ago',
      totalContent: 189,
      reach: 2400000,
      engagement: 6.8,
      engagementTrend: -3,
      conversions: 1890,
      recentPosts: [
        { title: 'Behind the Scenes: Our Content Creation Process', timeAgo: '1h ago' },
        { title: 'Customer Success Story: 300% Growth', timeAgo: '3h ago' }
      ]
    },
    {
      name: 'Instagram',
      status: 'active',
      lastSync: '3 min ago',
      totalContent: 156,
      reach: 890000,
      engagement: 8.4,
      engagementTrend: 18,
      conversions: 2340,
      recentPosts: [
        { title: 'Visual Content Strategy Tips', timeAgo: '30m ago' },
        { title: 'Team Spotlight: Meet Our Designers', timeAgo: '2h ago' }
      ]
    },
    {
      name: 'Twitter',
      status: 'syncing',
      lastSync: '15 min ago',
      totalContent: 432,
      reach: 650000,
      engagement: 3.1,
      engagementTrend: 7,
      conversions: 890,
      recentPosts: [
        { title: 'Quick tip: Optimize your content for mobile', timeAgo: '45m ago' },
        { title: 'Industry news: Latest algorithm updates', timeAgo: '1h ago' }
      ]
    },
    {
      name: 'LinkedIn',
      status: 'active',
      lastSync: '5 min ago',
      totalContent: 98,
      reach: 420000,
      engagement: 5.6,
      engagementTrend: 22,
      conversions: 1560,
      recentPosts: [
        { title: 'B2B Content Marketing Best Practices', timeAgo: '1h ago' },
        { title: 'Thought Leadership in the Digital Age', timeAgo: '4h ago' }
      ]
    },
    {
      name: 'YouTube',
      status: 'error',
      lastSync: '2h ago',
      totalContent: 67,
      reach: 1800000,
      engagement: 7.2,
      engagementTrend: -5,
      conversions: 4200,
      recentPosts: [
        { title: 'Content Strategy Masterclass', timeAgo: '1d ago' },
        { title: 'Analytics Deep Dive Tutorial', timeAgo: '2d ago' }
      ]
    },
    {
      name: 'TikTok',
      status: 'active',
      lastSync: '8 min ago',
      totalContent: 134,
      reach: 2100000,
      engagement: 12.3,
      engagementTrend: 35,
      conversions: 890,
      recentPosts: [
        { title: 'Quick Content Creation Hacks', timeAgo: '2h ago' },
        { title: 'Trending Audio for Business Content', timeAgo: '6h ago' }
      ]
    },
    {
      name: 'Email',
      status: 'active',
      lastSync: '10 min ago',
      totalContent: 78,
      reach: 85000,
      engagement: 24.6,
      engagementTrend: 8,
      conversions: 3400,
      recentPosts: [
        { title: 'Weekly Newsletter: Content Insights', timeAgo: '1d ago' },
        { title: 'Product Update: New Features', timeAgo: '3d ago' }
      ]
    }
  ];

  // Mock timeline data
  const timelineData = [
    {
      platform: 'Instagram',
      title: 'Visual Content Strategy Tips',
      description: 'Learn how to create engaging visual content that drives results across all platforms.',
      publishTime: '10:30 AM',
      views: 45600,
      likes: 3420,
      comments: 234,
      shares: 567,
      performance: 'high'
    },
    {
      platform: 'Facebook',
      title: 'Behind the Scenes: Our Content Creation Process',
      description: 'Take a look at how our team creates content that resonates with audiences.',
      publishTime: '2:15 PM',
      views: 28900,
      likes: 1890,
      comments: 156,
      shares: 234,
      performance: 'medium'
    },
    {
      platform: 'Twitter',
      title: 'Quick tip: Optimize your content for mobile',
      description: 'Mobile optimization is crucial for content success. Here are our top tips.',
      publishTime: '4:45 PM',
      views: 12300,
      likes: 890,
      comments: 67,
      shares: 123,
      performance: 'medium'
    },
    {
      platform: 'LinkedIn',
      title: 'B2B Content Marketing Best Practices',
      description: 'Discover the strategies that work best for B2B content marketing in 2025.',
      publishTime: '9:00 AM',
      views: 18700,
      likes: 1240,
      comments: 89,
      shares: 345,
      performance: 'high'
    },
    {
      platform: 'YouTube',
      title: 'Content Strategy Masterclass',
      description: 'A comprehensive guide to building a winning content strategy.',
      publishTime: '11:00 AM',
      views: 87500,
      likes: 6780,
      comments: 456,
      shares: 890,
      performance: 'high'
    }
  ];

  // Mock calendar data
  const calendarData = [
    {
      id: 1,
      title: 'Product Launch Announcement',
      platform: 'Facebook',
      scheduledDate: '2025-08-26',
      scheduledTime: '10:00',
      status: 'scheduled'
    },
    {
      id: 2,
      title: 'Behind the Scenes Video',
      platform: 'Instagram',
      scheduledDate: '2025-08-26',
      scheduledTime: '14:30',
      status: 'scheduled'
    },
    {
      id: 3,
      title: 'Industry Insights Thread',
      platform: 'Twitter',
      scheduledDate: '2025-08-27',
      scheduledTime: '09:15',
      status: 'scheduled'
    },
    {
      id: 4,
      title: 'Thought Leadership Article',
      platform: 'LinkedIn',
      scheduledDate: '2025-08-27',
      scheduledTime: '11:00',
      status: 'published'
    },
    {
      id: 5,
      title: 'Tutorial Video',
      platform: 'YouTube',
      scheduledDate: '2025-08-28',
      scheduledTime: '16:00',
      status: 'scheduled'
    },
    {
      id: 6,
      title: 'Weekly Newsletter',
      platform: 'Email',
      scheduledDate: '2025-08-29',
      scheduledTime: '08:00',
      status: 'scheduled'
    }
  ];

  // Mock comparison data
  const comparisonData = [
    {
      platform: 'Website',
      reach: 1250000,
      engagement: 52500,
      clicks: 31200,
      conversions: 3420,
      shares: 8900,
      comments: 2340
    },
    {
      platform: 'Facebook',
      reach: 2400000,
      engagement: 163200,
      clicks: 48000,
      conversions: 1890,
      shares: 12400,
      comments: 5600
    },
    {
      platform: 'Instagram',
      reach: 890000,
      engagement: 74760,
      clicks: 26700,
      conversions: 2340,
      shares: 6700,
      comments: 4200
    },
    {
      platform: 'Twitter',
      reach: 650000,
      engagement: 20150,
      clicks: 19500,
      conversions: 890,
      shares: 3200,
      comments: 1800
    },
    {
      platform: 'LinkedIn',
      reach: 420000,
      engagement: 23520,
      clicks: 16800,
      conversions: 1560,
      shares: 2100,
      comments: 980
    },
    {
      platform: 'YouTube',
      reach: 1800000,
      engagement: 129600,
      clicks: 54000,
      conversions: 4200,
      shares: 18000,
      comments: 8900
    }
  ];

  const handleSidebarToggle = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const handlePlatformToggle = (platformName) => {
    setSelectedPlatforms(prev => 
      prev?.includes(platformName)
        ? prev?.filter(p => p !== platformName)
        : [...prev, platformName]
    );
  };

  const handleSelectAllPlatforms = () => {
    setSelectedPlatforms(platformsData?.map(p => p?.name));
  };

  const handleClearAllPlatforms = () => {
    setSelectedPlatforms([]);
  };

  const handleMetricToggle = (metric, isSelected) => {
    setSelectedMetrics(prev => 
      isSelected 
        ? [...prev, metric]
        : prev?.filter(m => m !== metric)
    );
  };

  const handleReschedule = (content) => {
    console.log('Rescheduling content:', content);
  };

  const handlePublish = (content) => {
    console.log('Publishing content:', content);
  };

  const handleQuickAction = (action) => {
    console.log('Quick action:', action);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        <div className="p-6">
          <Breadcrumb />
          <QuickActionToolbar />

          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-text-primary mb-2">
              Multi-Platform Content Tracking
            </h1>
            <p className="text-text-secondary">
              Monitor and analyze your content performance across all digital platforms in one unified dashboard.
            </p>
          </div>

          {/* Platform Filter */}
          <PlatformFilter
            platforms={platformsData}
            selectedPlatforms={selectedPlatforms}
            onPlatformToggle={handlePlatformToggle}
            dateRange={dateRange}
            onDateRangeChange={setDateRange}
            contentType={contentType}
            onContentTypeChange={setContentType}
            onSelectAll={handleSelectAllPlatforms}
            onClearAll={handleClearAllPlatforms}
          />

          {/* Platform Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
            {platformsData?.map((platform) => (
              <PlatformCard
                key={platform?.name}
                platform={platform}
                isActive={activePlatform === platform?.name}
                onClick={() => setActivePlatform(platform?.name)}
              />
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-8">
            {/* Content Timeline */}
            <div className="xl:col-span-2">
              <ContentTimeline
                timelineData={timelineData}
                selectedPlatforms={selectedPlatforms}
              />
            </div>

            {/* Quick Actions */}
            <div>
              <QuickActions onAction={handleQuickAction} />
            </div>
          </div>

          {/* Performance Comparison */}
          <div className="mb-8">
            <PerformanceComparison
              comparisonData={comparisonData}
              selectedMetrics={selectedMetrics}
              onMetricToggle={handleMetricToggle}
            />
          </div>

          {/* Content Calendar */}
          <div className="mb-8">
            <ContentCalendar
              calendarData={calendarData}
              onReschedule={handleReschedule}
              onPublish={handlePublish}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default MultiPlatformContentTracking;