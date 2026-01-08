import React from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import QuickActionToolbar from '../../components/ui/QuickActionToolbar';
import ContentPerformanceCard from './components/ContentPerformanceCard';
import TopContentWidget from './components/TopContentWidget';
import RealTimeActivityFeed from './components/RealTimeActivityFeed';
import ContentHealthScore from './components/ContentHealthScore';
import PerformanceTrendChart from './components/PerformanceTrendChart';
import QuickActionsPanel from './components/QuickActionsPanel';

const DashboardOverview = () => {
  const performanceData = [
    {
      title: 'Total Content Pieces',
      value: '1,247',
      change: '+12.5%',
      changeType: 'positive',
      icon: 'FileText',
      color: 'primary'
    },
    {
      title: 'Total Views',
      value: '2.4M',
      change: '+18.2%',
      changeType: 'positive',
      icon: 'Eye',
      color: 'success'
    },
    {
      title: 'Engagement Rate',
      value: '8.7%',
      change: '+2.1%',
      changeType: 'positive',
      icon: 'Heart',
      color: 'warning'
    },
    {
      title: 'Revenue Attribution',
      value: '$127K',
      change: '+24.8%',
      changeType: 'positive',
      icon: 'DollarSign',
      color: 'accent'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="p-4 lg:p-6 space-y-6">
          <Breadcrumb />
          <QuickActionToolbar />
          
          {/* Welcome Section */}
          <div className="bg-surface border border-border rounded-lg p-6 shadow-subtle">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-3xl font-bold text-text-primary mb-2">
                  Welcome back, Sarah! 👋
                </h1>
                <p className="text-text-secondary">
                  Here's what's happening with your content today. Your engagement is up 18% from last week.
                </p>
              </div>
              <div className="mt-4 sm:mt-0 text-right">
                <div className="text-sm text-text-secondary">Last updated</div>
                <div className="text-lg font-semibold text-text-primary">
                  {new Date()?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          </div>

          {/* Performance Summary Cards - Consistent Height */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6">
            {performanceData?.map((data, index) => (
              <div key={index} className="min-h-[140px]">
                <ContentPerformanceCard
                  title={data?.title}
                  value={data?.value}
                  change={data?.change}
                  changeType={data?.changeType}
                  icon={data?.icon}
                  color={data?.color}
                />
              </div>
            ))}
          </div>

          {/* Performance Trends Chart */}
          <div className="w-full">
            <PerformanceTrendChart />
          </div>

          {/* Main Content Grid - Fixed Heights and Better Responsive Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
            {/* Top Content Widget */}
            <div className="lg:col-span-4">
              <div className="h-full min-h-[520px]">
                <TopContentWidget />
              </div>
            </div>

            {/* Real-Time Activity Feed */}
            <div className="lg:col-span-5">
              <div className="h-full min-h-[520px]">
                <RealTimeActivityFeed />
              </div>
            </div>

            {/* Content Health Score */}
            <div className="lg:col-span-3">
              <div className="h-full min-h-[520px]">
                <ContentHealthScore />
              </div>
            </div>
          </div>

          {/* Bottom Section - Enhanced Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
            {/* Quick Actions Panel */}
            <div className="lg:col-span-4">
              <div className="h-full min-h-[400px]">
                <QuickActionsPanel />
              </div>
            </div>
            
            {/* Today's Insights - Enhanced */}
            <div className="lg:col-span-8">
              <div className="h-full min-h-[400px] bg-surface border border-border rounded-lg shadow-subtle">
                <div className="p-6 border-b border-border">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-text-primary">
                      Today's Insights
                    </h3>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                      <span className="text-sm text-text-secondary">Live Updates</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-6 h-full">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3 p-4 rounded-lg bg-success/10">
                        <div className="w-8 h-8 bg-success rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-success-foreground text-sm font-bold">!</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-medium text-text-primary mb-1">
                            Peak Engagement Time Detected
                          </h4>
                          <p className="text-sm text-text-secondary">
                            Your audience is most active between 2-4 PM EST. Consider scheduling your next post during this window.
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3 p-4 rounded-lg bg-warning/10">
                        <div className="w-8 h-8 bg-warning rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-warning-foreground text-sm font-bold">⚡</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-medium text-text-primary mb-1">
                            Trending Topic Opportunity
                          </h4>
                          <p className="text-sm text-text-secondary">
                            "React 18 Features" is trending in your niche. Create content around this topic for maximum reach.
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3 p-4 rounded-lg bg-primary/10">
                        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-primary-foreground text-sm font-bold">📈</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-medium text-text-primary mb-1">
                            Content Performance Milestone
                          </h4>
                          <p className="text-sm text-text-secondary">
                            Congratulations! Your content has reached 2.4M total views this month, exceeding your goal by 20%.
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3 p-4 rounded-lg bg-accent/10">
                        <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-accent-foreground text-sm font-bold">🎯</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-medium text-text-primary mb-1">
                            Conversion Rate Improvement
                          </h4>
                          <p className="text-sm text-text-secondary">
                            Your call-to-action performance increased by 15% this week. Keep using similar language patterns.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardOverview;