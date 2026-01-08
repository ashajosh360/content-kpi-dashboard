import React, { useState } from 'react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EngagementPatternsChart = () => {
  const [timeFrame, setTimeFrame] = useState('week');
  const [metricType, setMetricType] = useState('engagement');

  const weeklyData = [
    { name: 'Mon', engagement: 65, views: 1200, comments: 45, shares: 23, time: '9:00 AM' },
    { name: 'Tue', engagement: 78, views: 1450, comments: 62, shares: 34, time: '10:30 AM' },
    { name: 'Wed', engagement: 85, views: 1680, comments: 71, shares: 42, time: '2:00 PM' },
    { name: 'Thu', engagement: 92, views: 1820, comments: 89, shares: 56, time: '11:00 AM' },
    { name: 'Fri', engagement: 88, views: 1750, comments: 78, shares: 48, time: '3:30 PM' },
    { name: 'Sat', engagement: 72, views: 1380, comments: 54, shares: 31, time: '1:00 PM' },
    { name: 'Sun', engagement: 68, views: 1290, comments: 48, shares: 28, time: '4:00 PM' }
  ];

  const hourlyData = [
    { name: '6 AM', engagement: 25, views: 320, comments: 12, shares: 5 },
    { name: '8 AM', engagement: 45, views: 580, comments: 23, shares: 12 },
    { name: '10 AM', engagement: 78, views: 920, comments: 45, shares: 28 },
    { name: '12 PM', engagement: 92, views: 1150, comments: 67, shares: 42 },
    { name: '2 PM', engagement: 88, views: 1080, comments: 58, shares: 35 },
    { name: '4 PM', engagement: 95, views: 1280, comments: 78, shares: 52 },
    { name: '6 PM', engagement: 85, views: 1020, comments: 52, shares: 31 },
    { name: '8 PM', engagement: 72, views: 890, comments: 38, shares: 22 },
    { name: '10 PM', engagement: 58, views: 720, comments: 28, shares: 15 }
  ];

  const monthlyData = [
    { name: 'Week 1', engagement: 75, views: 8500, comments: 320, shares: 180 },
    { name: 'Week 2', engagement: 82, views: 9200, comments: 380, shares: 220 },
    { name: 'Week 3', engagement: 88, views: 10100, comments: 450, shares: 280 },
    { name: 'Week 4', engagement: 85, views: 9800, comments: 420, shares: 250 }
  ];

  const getCurrentData = () => {
    switch (timeFrame) {
      case 'day': return hourlyData;
      case 'week': return weeklyData;
      case 'month': return monthlyData;
      default: return weeklyData;
    }
  };

  const getOptimalTimes = () => {
    const data = getCurrentData();
    const sorted = [...data]?.sort((a, b) => b?.engagement - a?.engagement);
    return sorted?.slice(0, 3);
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-surface border border-border rounded-lg p-3 shadow-elevated">
          <p className="text-sm font-medium text-text-primary">{label}</p>
          <p className="text-sm text-accent">
            Engagement: {data?.engagement}%
          </p>
          <p className="text-sm text-text-secondary">
            Views: {data?.views?.toLocaleString()}
          </p>
          <p className="text-sm text-text-secondary">
            Comments: {data?.comments}
          </p>
          <p className="text-sm text-text-secondary">
            Shares: {data?.shares}
          </p>
          {data?.time && (
            <p className="text-xs text-text-secondary mt-1">
              Peak time: {data?.time}
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  const getMetricColor = () => {
    switch (metricType) {
      case 'engagement': return '#3B82F6';
      case 'views': return '#10B981';
      case 'comments': return '#F59E0B';
      case 'shares': return '#EF4444';
      default: return '#3B82F6';
    }
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">Engagement Patterns</h3>
          <p className="text-sm text-text-secondary mt-1">
            Optimal posting times and audience activity peaks
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 bg-muted rounded-lg p-1">
            <Button
              variant={timeFrame === 'day' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setTimeFrame('day')}
            >
              Day
            </Button>
            <Button
              variant={timeFrame === 'week' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setTimeFrame('week')}
            >
              Week
            </Button>
            <Button
              variant={timeFrame === 'month' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setTimeFrame('month')}
            >
              Month
            </Button>
          </div>
        </div>
      </div>
      <div className="mb-4 flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <Button
            variant={metricType === 'engagement' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setMetricType('engagement')}
          >
            Engagement
          </Button>
          <Button
            variant={metricType === 'views' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setMetricType('views')}
          >
            Views
          </Button>
          <Button
            variant={metricType === 'comments' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setMetricType('comments')}
          >
            Comments
          </Button>
          <Button
            variant={metricType === 'shares' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setMetricType('shares')}
          >
            Shares
          </Button>
        </div>
      </div>
      <div className="h-80 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={getCurrentData()} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <defs>
              <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={getMetricColor()} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={getMetricColor()} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis 
              dataKey="name" 
              tick={{ fontSize: 12, fill: '#64748B' }}
            />
            <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey={metricType}
              stroke={getMetricColor()}
              strokeWidth={2}
              fill="url(#colorGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="TrendingUp" size={16} className="text-success" />
            <h4 className="text-sm font-medium text-text-primary">Peak Engagement</h4>
          </div>
          <div className="text-2xl font-bold text-text-primary">
            {Math.max(...getCurrentData()?.map(d => d?.engagement))}%
          </div>
          <div className="text-sm text-text-secondary">
            {getOptimalTimes()?.[0]?.name}
          </div>
        </div>

        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Clock" size={16} className="text-accent" />
            <h4 className="text-sm font-medium text-text-primary">Optimal Times</h4>
          </div>
          <div className="space-y-1">
            {getOptimalTimes()?.slice(0, 2)?.map((time, index) => (
              <div key={index} className="text-sm text-text-primary">
                {time?.name} ({time?.engagement}%)
              </div>
            ))}
          </div>
        </div>

        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Users" size={16} className="text-warning" />
            <h4 className="text-sm font-medium text-text-primary">Avg. Engagement</h4>
          </div>
          <div className="text-2xl font-bold text-text-primary">
            {Math.round(getCurrentData()?.reduce((acc, d) => acc + d?.engagement, 0) / getCurrentData()?.length)}%
          </div>
          <div className="text-sm text-text-secondary">
            Across all periods
          </div>
        </div>
      </div>
    </div>
  );
};

export default EngagementPatternsChart;