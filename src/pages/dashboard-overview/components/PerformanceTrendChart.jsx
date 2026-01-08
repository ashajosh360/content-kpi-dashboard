import React, { useState } from 'react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import Icon from '../../../components/AppIcon';

const PerformanceTrendChart = () => {
  const [timeRange, setTimeRange] = useState('7d');
  const [metric, setMetric] = useState('views');

  const chartData = {
    '7d': [
      { date: '08/20', views: 12500, engagement: 8.2, conversions: 145, revenue: 2850 },
      { date: '08/21', views: 13200, engagement: 7.8, conversions: 162, revenue: 3120 },
      { date: '08/22', views: 15800, engagement: 9.1, conversions: 198, revenue: 3890 },
      { date: '08/23', views: 14600, engagement: 8.5, conversions: 176, revenue: 3450 },
      { date: '08/24', views: 16900, engagement: 9.7, conversions: 224, revenue: 4380 },
      { date: '08/25', views: 18200, engagement: 10.2, conversions: 241, revenue: 4720 },
      { date: '08/26', views: 19500, engagement: 11.1, conversions: 267, revenue: 5240 }
    ],
    '30d': [
      { date: 'Week 1', views: 89500, engagement: 8.4, conversions: 1245, revenue: 24850 },
      { date: 'Week 2', views: 92300, engagement: 8.8, conversions: 1362, revenue: 26120 },
      { date: 'Week 3', views: 95800, engagement: 9.2, conversions: 1498, revenue: 28890 },
      { date: 'Week 4', views: 98600, engagement: 9.6, conversions: 1576, revenue: 31450 }
    ],
    '90d': [
      { date: 'Month 1', views: 345000, engagement: 8.1, conversions: 4850, revenue: 98500 },
      { date: 'Month 2', views: 378000, engagement: 8.7, conversions: 5420, revenue: 112400 },
      { date: 'Month 3', views: 412000, engagement: 9.3, conversions: 6180, revenue: 128900 }
    ]
  };

  const timeRanges = [
    { id: '7d', label: '7 Days', icon: 'Calendar' },
    { id: '30d', label: '30 Days', icon: 'Calendar' },
    { id: '90d', label: '90 Days', icon: 'Calendar' }
  ];

  const metrics = [
    { id: 'views', label: 'Views', color: '#0EA5E9', icon: 'Eye' },
    { id: 'engagement', label: 'Engagement %', color: '#059669', icon: 'Heart' },
    { id: 'conversions', label: 'Conversions', color: '#D97706', icon: 'Target' },
    { id: 'revenue', label: 'Revenue ($)', color: '#DC2626', icon: 'DollarSign' }
  ];

  const currentMetric = metrics?.find(m => m?.id === metric);
  const data = chartData?.[timeRange];

  const formatTooltipValue = (value, name) => {
    if (name === 'engagement') return [`${value}%`, 'Engagement Rate'];
    if (name === 'revenue') return [`$${value?.toLocaleString()}`, 'Revenue'];
    if (name === 'conversions') return [value?.toLocaleString(), 'Conversions'];
    return [value?.toLocaleString(), 'Views'];
  };

  const formatYAxisValue = (value) => {
    if (metric === 'engagement') return `${value}%`;
    if (metric === 'revenue') return `$${value >= 1000 ? (value / 1000)?.toFixed(1) + 'K' : value}`;
    if (value >= 1000000) return `${(value / 1000000)?.toFixed(1)}M`;
    if (value >= 1000) return `${(value / 1000)?.toFixed(1)}K`;
    return value;
  };

  const calculateGrowth = () => {
    if (data?.length < 2) return 0;
    const current = data?.[data?.length - 1]?.[metric];
    const previous = data?.[data?.length - 2]?.[metric];
    return ((current - previous) / previous * 100)?.toFixed(1);
  };

  const growth = calculateGrowth();

  return (
    <div className="bg-surface border border-border rounded-lg shadow-subtle">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">Performance Trends</h3>
          <div className="flex items-center space-x-2">
            <Icon name="TrendingUp" size={20} className="text-success" />
            <span className={`text-sm font-medium ${growth >= 0 ? 'text-success' : 'text-error'}`}>
              {growth >= 0 ? '+' : ''}{growth}%
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          {/* Time Range Selector */}
          <div className="flex space-x-1 bg-muted rounded-lg p-1">
            {timeRanges?.map((range) => (
              <button
                key={range?.id}
                onClick={() => setTimeRange(range?.id)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-smooth ${
                  timeRange === range?.id
                    ? 'bg-surface text-text-primary shadow-subtle'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                <Icon name={range?.icon} size={14} />
                <span>{range?.label}</span>
              </button>
            ))}
          </div>

          {/* Metric Selector */}
          <div className="flex space-x-2">
            {metrics?.map((metricOption) => (
              <button
                key={metricOption?.id}
                onClick={() => setMetric(metricOption?.id)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-smooth ${
                  metric === metricOption?.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-text-secondary hover:text-text-primary hover:bg-muted'
                }`}
              >
                <Icon name={metricOption?.icon} size={14} />
                <span className="hidden sm:inline">{metricOption?.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <defs>
                <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={currentMetric?.color} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={currentMetric?.color} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis 
                dataKey="date" 
                stroke="#64748B"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis 
                stroke="#64748B"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={formatYAxisValue}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  fontSize: '12px'
                }}
                formatter={formatTooltipValue}
                labelStyle={{ color: '#1E293B', fontWeight: '500' }}
              />
              <Area
                type="monotone"
                dataKey={metric}
                stroke={currentMetric?.color}
                strokeWidth={3}
                fill="url(#colorGradient)"
                dot={{ fill: currentMetric?.color, strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: currentMetric?.color, strokeWidth: 2, fill: '#FFFFFF' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Chart Summary */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {metrics?.map((metricOption) => {
            const currentValue = data?.[data?.length - 1]?.[metricOption?.id];
            const previousValue = data?.length > 1 ? data?.[data?.length - 2]?.[metricOption?.id] : currentValue;
            const change = ((currentValue - previousValue) / previousValue * 100)?.toFixed(1);
            
            return (
              <div key={metricOption?.id} className="text-center p-3 rounded-lg bg-muted">
                <div className="flex items-center justify-center space-x-1 mb-1">
                  <Icon name={metricOption?.icon} size={16} style={{ color: metricOption?.color }} />
                  <span className="text-xs text-text-secondary">{metricOption?.label}</span>
                </div>
                <div className="text-lg font-bold text-text-primary">
                  {metricOption?.id === 'engagement' ? `${currentValue}%` :
                   metricOption?.id === 'revenue' ? `$${currentValue?.toLocaleString()}` :
                   currentValue?.toLocaleString()}
                </div>
                <div className={`text-xs ${change >= 0 ? 'text-success' : 'text-error'}`}>
                  {change >= 0 ? '+' : ''}{change}%
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PerformanceTrendChart;