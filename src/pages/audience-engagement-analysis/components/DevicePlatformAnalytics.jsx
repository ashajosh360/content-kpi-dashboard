import React, { useState } from 'react';
import { PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DevicePlatformAnalytics = () => {
  const [activeView, setActiveView] = useState('devices');
  const [timeRange, setTimeRange] = useState('7d');

  const deviceData = [
    { name: 'Desktop', value: 45, users: 31050, sessions: 45200, avgSession: '4:32', bounceRate: 28, color: '#3B82F6' },
    { name: 'Mobile', value: 42, users: 28980, sessions: 52100, avgSession: '2:18', bounceRate: 45, color: '#10B981' },
    { name: 'Tablet', value: 13, users: 8970, sessions: 12800, avgSession: '3:45', bounceRate: 35, color: '#F59E0B' }
  ];

  const browserData = [
    { name: 'Chrome', value: 58, users: 40020, sessions: 58200, marketShare: '65%' },
    { name: 'Safari', value: 22, users: 15180, sessions: 22100, marketShare: '19%' },
    { name: 'Firefox', value: 12, users: 8280, sessions: 12400, marketShare: '9%' },
    { name: 'Edge', value: 6, users: 4140, sessions: 6200, marketShare: '5%' },
    { name: 'Others', value: 2, users: 1380, sessions: 2100, marketShare: '2%' }
  ];

  const osData = [
    { name: 'Windows', value: 48, users: 33120, performance: 85 },
    { name: 'iOS', value: 28, users: 19320, performance: 92 },
    { name: 'Android', value: 18, users: 12420, performance: 78 },
    { name: 'macOS', value: 5, users: 3450, performance: 88 },
    { name: 'Others', value: 1, users: 690, performance: 72 }
  ];

  const performanceData = [
    { device: 'Desktop', loadTime: 1.2, engagement: 85, conversion: 12.5 },
    { device: 'Mobile', loadTime: 2.8, engagement: 68, conversion: 8.3 },
    { device: 'Tablet', loadTime: 1.8, engagement: 75, conversion: 10.2 }
  ];

  const trendData = [
    { period: 'Jan', desktop: 48, mobile: 38, tablet: 14 },
    { period: 'Feb', desktop: 47, mobile: 39, tablet: 14 },
    { period: 'Mar', desktop: 46, mobile: 40, tablet: 14 },
    { period: 'Apr', desktop: 45, mobile: 41, tablet: 14 },
    { period: 'May', desktop: 45, mobile: 42, tablet: 13 },
    { period: 'Jun', desktop: 45, mobile: 42, tablet: 13 }
  ];

  const getCurrentData = () => {
    switch (activeView) {
      case 'devices': return deviceData;
      case 'browsers': return browserData;
      case 'os': return osData;
      default: return deviceData;
    }
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-surface border border-border rounded-lg p-3 shadow-elevated">
          <p className="text-sm font-medium text-text-primary">{data?.name}</p>
          <p className="text-sm text-accent">
            {data?.value}% ({data?.users?.toLocaleString()} users)
          </p>
          {data?.sessions && (
            <p className="text-sm text-text-secondary">
              Sessions: {data?.sessions?.toLocaleString()}
            </p>
          )}
          {data?.avgSession && (
            <p className="text-sm text-text-secondary">
              Avg. Session: {data?.avgSession}
            </p>
          )}
          {data?.bounceRate && (
            <p className="text-sm text-text-secondary">
              Bounce Rate: {data?.bounceRate}%
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  const getPerformanceColor = (value) => {
    if (value >= 80) return 'text-success';
    if (value >= 60) return 'text-warning';
    return 'text-error';
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">Device & Platform Analytics</h3>
          <p className="text-sm text-text-secondary mt-1">
            Compare mobile vs desktop performance and platform preferences
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant={activeView === 'devices' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveView('devices')}
          >
            Devices
          </Button>
          <Button
            variant={activeView === 'browsers' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveView('browsers')}
          >
            Browsers
          </Button>
          <Button
            variant={activeView === 'os' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveView('os')}
          >
            OS
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Distribution Chart */}
        <div>
          <h4 className="text-md font-medium text-text-primary mb-4">
            {activeView === 'devices' ? 'Device Distribution' : 
             activeView === 'browsers' ? 'Browser Distribution' : 'Operating System Distribution'}
          </h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={getCurrentData()}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {getCurrentData()?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color || `hsl(${index * 45}, 70%, 60%)`} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Performance Metrics */}
        <div>
          <h4 className="text-md font-medium text-text-primary mb-4">Performance Comparison</h4>
          <div className="space-y-4">
            {activeView === 'devices' ? (
              performanceData?.map((item, index) => (
                <div key={index} className="bg-muted rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <Icon name={item?.device === 'Desktop' ? 'Monitor' : item?.device === 'Mobile' ? 'Smartphone' : 'Tablet'} size={16} />
                      <span className="font-medium text-text-primary">{item?.device}</span>
                    </div>
                    <span className={`text-sm font-medium ${getPerformanceColor(item?.engagement)}`}>
                      {item?.engagement}%
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div>
                      <div className="text-text-secondary">Load Time</div>
                      <div className="font-medium text-text-primary">{item?.loadTime}s</div>
                    </div>
                    <div>
                      <div className="text-text-secondary">Engagement</div>
                      <div className="font-medium text-text-primary">{item?.engagement}%</div>
                    </div>
                    <div>
                      <div className="text-text-secondary">Conversion</div>
                      <div className="font-medium text-text-primary">{item?.conversion}%</div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              getCurrentData()?.slice(0, 4)?.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: item?.color || `hsl(${index * 45}, 70%, 60%)` }} />
                    <span className="font-medium text-text-primary">{item?.name}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-text-primary">{item?.value}%</div>
                    <div className="text-sm text-text-secondary">
                      {item?.users?.toLocaleString()} users
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
      {/* Trend Analysis */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-md font-medium text-text-primary">Device Usage Trends</h4>
          <div className="flex items-center space-x-2">
            <Button
              variant={timeRange === '7d' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setTimeRange('7d')}
            >
              7 Days
            </Button>
            <Button
              variant={timeRange === '30d' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setTimeRange('30d')}
            >
              30 Days
            </Button>
            <Button
              variant={timeRange === '6m' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setTimeRange('6m')}
            >
              6 Months
            </Button>
          </div>
        </div>
        
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="period" tick={{ fontSize: 12, fill: '#64748B' }} />
              <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--color-surface)', 
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px'
                }}
              />
              <Line type="monotone" dataKey="desktop" stroke="#3B82F6" strokeWidth={2} name="Desktop" />
              <Line type="monotone" dataKey="mobile" stroke="#10B981" strokeWidth={2} name="Mobile" />
              <Line type="monotone" dataKey="tablet" stroke="#F59E0B" strokeWidth={2} name="Tablet" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      {/* Key Insights */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-muted rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-text-primary">
            {deviceData?.find(d => d?.name === 'Mobile')?.value}%
          </div>
          <div className="text-sm text-text-secondary">Mobile Traffic</div>
          <div className="text-xs text-success mt-1">+3% vs last month</div>
        </div>
        
        <div className="bg-muted rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-text-primary">2.8s</div>
          <div className="text-sm text-text-secondary">Mobile Load Time</div>
          <div className="text-xs text-warning mt-1">Needs improvement</div>
        </div>
        
        <div className="bg-muted rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-text-primary">85%</div>
          <div className="text-sm text-text-secondary">Desktop Engagement</div>
          <div className="text-xs text-success mt-1">Above average</div>
        </div>
        
        <div className="bg-muted rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-text-primary">
            {browserData?.find(b => b?.name === 'Chrome')?.value}%
          </div>
          <div className="text-sm text-text-secondary">Chrome Users</div>
          <div className="text-xs text-text-secondary mt-1">Market leader</div>
        </div>
      </div>
    </div>
  );
};

export default DevicePlatformAnalytics;