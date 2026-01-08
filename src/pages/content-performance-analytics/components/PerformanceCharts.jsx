import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const PerformanceCharts = () => {
  const [activeChart, setActiveChart] = useState('trends');
  const [timeRange, setTimeRange] = useState('30days');

  const trendData = [
    { date: '2025-07-27', views: 12500, engagement: 8.2, conversions: 145 },
    { date: '2025-08-03', views: 15200, engagement: 9.1, conversions: 178 },
    { date: '2025-08-10', views: 18900, engagement: 7.8, conversions: 203 },
    { date: '2025-08-17', views: 22100, engagement: 10.5, conversions: 267 },
    { date: '2025-08-24', views: 19800, engagement: 9.3, conversions: 234 }
  ];

  const contentTypeData = [
    { type: 'Blog Posts', performance: 85, count: 45 },
    { type: 'Videos', performance: 92, count: 23 },
    { type: 'Social Media', performance: 78, count: 156 },
    { type: 'Email Campaigns', performance: 88, count: 12 },
    { type: 'Infographics', performance: 95, count: 8 },
    { type: 'Podcasts', performance: 82, count: 15 }
  ];

  const platformDistribution = [
    { name: 'Website', value: 35, color: '#1E40AF' },
    { name: 'Facebook', value: 22, color: '#0EA5E9' },
    { name: 'Instagram', value: 18, color: '#059669' },
    { name: 'LinkedIn', value: 12, color: '#D97706' },
    { name: 'YouTube', value: 8, color: '#DC2626' },
    { name: 'Twitter', value: 5, color: '#7C3AED' }
  ];

  const forecastData = [
    { date: '2025-08-26', actual: 19800, predicted: null },
    { date: '2025-09-02', actual: null, predicted: 21500 },
    { date: '2025-09-09', actual: null, predicted: 23200 },
    { date: '2025-09-16', actual: null, predicted: 25800 },
    { date: '2025-09-23', actual: null, predicted: 24100 },
    { date: '2025-09-30', actual: null, predicted: 26900 }
  ];

  const chartOptions = [
    { value: 'trends', label: 'Performance Trends' },
    { value: 'comparison', label: 'Content Type Comparison' },
    { value: 'distribution', label: 'Platform Distribution' },
    { value: 'forecast', label: 'Performance Forecast' }
  ];

  const timeRangeOptions = [
    { value: '7days', label: 'Last 7 Days' },
    { value: '30days', label: 'Last 30 Days' },
    { value: '90days', label: 'Last 90 Days' },
    { value: '6months', label: 'Last 6 Months' }
  ];

  const renderChart = () => {
    switch (activeChart) {
      case 'trends':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis 
                dataKey="date" 
                stroke="#64748B"
                fontSize={12}
                tickFormatter={(value) => new Date(value)?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              />
              <YAxis stroke="#64748B" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFFFFF', 
                  border: '1px solid #E2E8F0', 
                  borderRadius: '8px',
                  fontSize: '12px'
                }}
                labelFormatter={(value) => new Date(value)?.toLocaleDateString('en-US', { 
                  weekday: 'short', 
                  month: 'short', 
                  day: 'numeric' 
                })}
              />
              <Line 
                type="monotone" 
                dataKey="views" 
                stroke="#1E40AF" 
                strokeWidth={2}
                dot={{ fill: '#1E40AF', strokeWidth: 2, r: 4 }}
                name="Views"
              />
              <Line 
                type="monotone" 
                dataKey="engagement" 
                stroke="#059669" 
                strokeWidth={2}
                dot={{ fill: '#059669', strokeWidth: 2, r: 4 }}
                name="Engagement Rate (%)"
              />
              <Line 
                type="monotone" 
                dataKey="conversions" 
                stroke="#D97706" 
                strokeWidth={2}
                dot={{ fill: '#D97706', strokeWidth: 2, r: 4 }}
                name="Conversions"
              />
            </LineChart>
          </ResponsiveContainer>
        );

      case 'comparison':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={contentTypeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis 
                dataKey="type" 
                stroke="#64748B"
                fontSize={12}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis stroke="#64748B" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFFFFF', 
                  border: '1px solid #E2E8F0', 
                  borderRadius: '8px',
                  fontSize: '12px'
                }}
              />
              <Bar 
                dataKey="performance" 
                fill="#1E40AF"
                radius={[4, 4, 0, 0]}
                name="Performance Score"
              />
            </BarChart>
          </ResponsiveContainer>
        );

      case 'distribution':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={platformDistribution}
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100)?.toFixed(0)}%`}
                labelLine={false}
              >
                {platformDistribution?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry?.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFFFFF', 
                  border: '1px solid #E2E8F0', 
                  borderRadius: '8px',
                  fontSize: '12px'
                }}
                formatter={(value) => [`${value}%`, 'Share']}
              />
            </PieChart>
          </ResponsiveContainer>
        );

      case 'forecast':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={forecastData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis 
                dataKey="date" 
                stroke="#64748B"
                fontSize={12}
                tickFormatter={(value) => new Date(value)?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              />
              <YAxis stroke="#64748B" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFFFFF', 
                  border: '1px solid #E2E8F0', 
                  borderRadius: '8px',
                  fontSize: '12px'
                }}
                labelFormatter={(value) => new Date(value)?.toLocaleDateString('en-US', { 
                  weekday: 'short', 
                  month: 'short', 
                  day: 'numeric' 
                })}
              />
              <Line 
                type="monotone" 
                dataKey="actual" 
                stroke="#1E40AF" 
                strokeWidth={2}
                dot={{ fill: '#1E40AF', strokeWidth: 2, r: 4 }}
                name="Actual Views"
                connectNulls={false}
              />
              <Line 
                type="monotone" 
                dataKey="predicted" 
                stroke="#059669" 
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={{ fill: '#059669', strokeWidth: 2, r: 4 }}
                name="Predicted Views"
                connectNulls={false}
              />
            </LineChart>
          </ResponsiveContainer>
        );

      default:
        return null;
    }
  };

  const getChartTitle = () => {
    const titles = {
      trends: 'Performance Trends Over Time',
      comparison: 'Content Type Performance Comparison',
      distribution: 'Platform Distribution',
      forecast: 'Performance Forecast'
    };
    return titles?.[activeChart];
  };

  const getChartDescription = () => {
    const descriptions = {
      trends: 'Track views, engagement rates, and conversions across your selected time period',
      comparison: 'Compare performance scores across different content types',
      distribution: 'See how your content performs across different platforms',
      forecast: 'AI-powered predictions for future content performance'
    };
    return descriptions?.[activeChart];
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-6 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-text-primary mb-2">{getChartTitle()}</h3>
          <p className="text-sm text-text-secondary">{getChartDescription()}</p>
        </div>
        
        <div className="flex items-center space-x-3 mt-4 lg:mt-0">
          <Select
            options={chartOptions}
            value={activeChart}
            onChange={setActiveChart}
            className="w-48"
          />
          <Select
            options={timeRangeOptions}
            value={timeRange}
            onChange={setTimeRange}
            className="w-36"
          />
          <Button
            variant="outline"
            size="sm"
            iconName="Download"
            iconPosition="left"
            iconSize={14}
          >
            Export
          </Button>
        </div>
      </div>

      <div className="w-full">
        {renderChart()}
      </div>

      {/* Chart Insights */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="TrendingUp" size={16} className="text-success" />
            <span className="text-sm font-medium text-text-primary">Best Performing</span>
          </div>
          <p className="text-xs text-text-secondary">
            {activeChart === 'trends' && 'Highest engagement on Aug 17 with 10.5% rate'}
            {activeChart === 'comparison' && 'Infographics lead with 95% performance score'}
            {activeChart === 'distribution' && 'Website generates 35% of total traffic'}
            {activeChart === 'forecast' && 'Expected 26.9k views by end of September'}
          </p>
        </div>
        
        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="AlertTriangle" size={16} className="text-warning" />
            <span className="text-sm font-medium text-text-primary">Needs Attention</span>
          </div>
          <p className="text-xs text-text-secondary">
            {activeChart === 'trends' && 'Engagement dipped to 7.8% on Aug 10'}
            {activeChart === 'comparison' && 'Social media performance below average'}
            {activeChart === 'distribution' && 'Twitter showing lowest engagement'}
            {activeChart === 'forecast' && 'Predicted dip in week of Sep 23'}
          </p>
        </div>
        
        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Lightbulb" size={16} className="text-accent" />
            <span className="text-sm font-medium text-text-primary">Recommendation</span>
          </div>
          <p className="text-xs text-text-secondary">
            {activeChart === 'trends' && 'Maintain current strategy for consistent growth'}
            {activeChart === 'comparison' && 'Increase infographic production by 25%'}
            {activeChart === 'distribution' && 'Focus more resources on website content'}
            {activeChart === 'forecast' && 'Plan content boost for predicted low periods'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PerformanceCharts;