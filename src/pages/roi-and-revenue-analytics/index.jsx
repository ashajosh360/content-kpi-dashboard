import React from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import QuickActionToolbar from '../../components/ui/QuickActionToolbar';
import RevenueSummaryCards from './components/RevenueSummaryCards';
import RevenueAttributionTable from './components/RevenueAttributionTable';
import ConversionFunnelChart from './components/ConversionFunnelChart';
import GoalTrackingWidget from './components/GoalTrackingWidget';
import CostInputPanel from './components/CostInputPanel';
import Icon from '../../components/AppIcon';


const ROIAndRevenueAnalytics = () => {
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
                <h1 className="text-3xl font-bold text-text-primary">ROI & Revenue Analytics</h1>
                <p className="text-text-secondary mt-2">
                  Measure content marketing return on investment and revenue attribution across all channels
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 px-3 py-2 bg-success/10 border border-success/20 rounded-lg">
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-success">Real-time Revenue Tracking</span>
                </div>
              </div>
            </div>
          </div>

          {/* Revenue Summary Cards */}
          <RevenueSummaryCards />

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
            {/* Conversion Funnel - Takes 2 columns on xl screens */}
            <div className="xl:col-span-2">
              <ConversionFunnelChart />
            </div>
            
            {/* Goal Tracking Widget */}
            <div className="xl:col-span-1">
              <GoalTrackingWidget />
            </div>
          </div>

          {/* Cost Input Panel */}
          <div className="mb-8">
            <CostInputPanel />
          </div>

          {/* Revenue Attribution Table */}
          <div className="mb-8">
            <RevenueAttributionTable />
          </div>

          {/* Additional Insights Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* ROI Trends */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name="TrendingUp" size={20} className="text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-text-primary">ROI Trends</h3>
                  <p className="text-sm text-text-secondary">Performance over time</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">This Month</span>
                  <span className="text-sm font-semibold text-success">+342%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">Last Month</span>
                  <span className="text-sm font-semibold text-text-primary">+289%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">3 Months Ago</span>
                  <span className="text-sm font-semibold text-text-primary">+245%</span>
                </div>
                <div className="pt-3 border-t border-border">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-text-primary">Average Growth</span>
                    <span className="text-sm font-bold text-primary">+18.5% MoM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Top Revenue Drivers */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                  <Icon name="DollarSign" size={20} className="text-success" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-text-primary">Top Revenue Drivers</h3>
                  <p className="text-sm text-text-secondary">Best performing content</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm text-text-primary">Webinars</span>
                  </div>
                  <span className="text-sm font-semibold text-text-primary">$67,890</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <span className="text-sm text-text-primary">Email Campaigns</span>
                  </div>
                  <span className="text-sm font-semibold text-text-primary">$52,340</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-warning rounded-full"></div>
                    <span className="text-sm text-text-primary">Blog Posts</span>
                  </div>
                  <span className="text-sm font-semibold text-text-primary">$45,680</span>
                </div>
              </div>
            </div>

            {/* Revenue Forecast */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
                  <Icon name="BarChart3" size={20} className="text-warning" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-text-primary">Revenue Forecast</h3>
                  <p className="text-sm text-text-secondary">Next 3 months projection</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">September 2025</span>
                  <span className="text-sm font-semibold text-text-primary">$3.2M</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">October 2025</span>
                  <span className="text-sm font-semibold text-text-primary">$3.6M</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">November 2025</span>
                  <span className="text-sm font-semibold text-text-primary">$4.1M</span>
                </div>
                <div className="pt-3 border-t border-border">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-text-primary">Projected Growth</span>
                    <span className="text-sm font-bold text-success">+28% QoQ</span>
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

export default ROIAndRevenueAnalytics;