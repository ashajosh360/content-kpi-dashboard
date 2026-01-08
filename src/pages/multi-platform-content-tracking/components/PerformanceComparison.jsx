import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PerformanceComparison = ({ comparisonData, selectedMetrics, onMetricToggle }) => {
  const [chartType, setChartType] = useState('bar'); // 'bar' or 'line'
  const [timeframe, setTimeframe] = useState('7d');

  const availableMetrics = [
    { key: 'reach', label: 'Reach', color: '#3B82F6' },
    { key: 'engagement', label: 'Engagement', color: '#10B981' },
    { key: 'clicks', label: 'Clicks', color: '#F59E0B' },
    { key: 'conversions', label: 'Conversions', color: '#EF4444' },
    { key: 'shares', label: 'Shares', color: '#8B5CF6' },
    { key: 'comments', label: 'Comments', color: '#06B6D4' }
  ];

  const timeframeOptions = [
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 3 months' }
  ];

  const formatNumber = (num) => {
    if (num >= 1000000) return `${(num / 1000000)?.toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000)?.toFixed(1)}K`;
    return num?.toLocaleString();
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-surface border border-border rounded-lg p-3 shadow-elevated">
          <p className="font-medium text-text-primary mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center space-x-2 mb-1">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: entry?.color }}
              ></div>
              <span className="text-sm text-text-secondary">{entry?.name}:</span>
              <span className="text-sm font-medium text-text-primary">
                {formatNumber(entry?.value)}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 space-y-4 lg:space-y-0">
        <h3 className="text-lg font-semibold text-text-primary">Platform Performance Comparison</h3>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
          {/* Chart Type Toggle */}
          <div className="flex items-center space-x-2">
            <Button
              variant={chartType === 'bar' ? 'default' : 'outline'}
              size="xs"
              onClick={() => setChartType('bar')}
              iconName="BarChart3"
              iconPosition="left"
            >
              Bar
            </Button>
            <Button
              variant={chartType === 'line' ? 'default' : 'outline'}
              size="xs"
              onClick={() => setChartType('line')}
              iconName="TrendingUp"
              iconPosition="left"
            >
              Line
            </Button>
          </div>

          {/* Timeframe Selector */}
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e?.target?.value)}
            className="px-3 py-2 bg-background border border-border rounded-lg text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
          >
            {timeframeOptions?.map((option) => (
              <option key={option?.value} value={option?.value}>
                {option?.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      {/* Metrics Selection */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-medium text-text-primary">Select Metrics</h4>
          <Button
            variant="ghost"
            size="xs"
            onClick={() => {
              const allSelected = selectedMetrics?.length === availableMetrics?.length;
              if (allSelected) {
                availableMetrics?.forEach(metric => onMetricToggle(metric?.key, false));
              } else {
                availableMetrics?.forEach(metric => onMetricToggle(metric?.key, true));
              }
            }}
          >
            {selectedMetrics?.length === availableMetrics?.length ? 'Deselect All' : 'Select All'}
          </Button>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {availableMetrics?.map((metric) => (
            <button
              key={metric?.key}
              onClick={() => onMetricToggle(metric?.key, !selectedMetrics?.includes(metric?.key))}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg border text-sm font-medium transition-smooth ${
                selectedMetrics?.includes(metric?.key)
                  ? 'border-primary text-primary bg-primary/10' :'border-border text-text-secondary hover:bg-muted'
              }`}
            >
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: metric?.color }}
              ></div>
              <span>{metric?.label}</span>
              {selectedMetrics?.includes(metric?.key) && (
                <Icon name="Check" size={14} />
              )}
            </button>
          ))}
        </div>
      </div>
      {/* Chart */}
      <div className="h-80 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'bar' ? (
            <BarChart data={comparisonData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="platform" 
                stroke="var(--color-text-secondary)"
                fontSize={12}
              />
              <YAxis 
                stroke="var(--color-text-secondary)"
                fontSize={12}
                tickFormatter={formatNumber}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              {availableMetrics?.filter(metric => selectedMetrics?.includes(metric?.key))?.map((metric) => (
                  <Bar
                    key={metric?.key}
                    dataKey={metric?.key}
                    name={metric?.label}
                    fill={metric?.color}
                    radius={[2, 2, 0, 0]}
                  />
                ))}
            </BarChart>
          ) : (
            <LineChart data={comparisonData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="platform" 
                stroke="var(--color-text-secondary)"
                fontSize={12}
              />
              <YAxis 
                stroke="var(--color-text-secondary)"
                fontSize={12}
                tickFormatter={formatNumber}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              {availableMetrics?.filter(metric => selectedMetrics?.includes(metric?.key))?.map((metric) => (
                  <Line
                    key={metric?.key}
                    type="monotone"
                    dataKey={metric?.key}
                    name={metric?.label}
                    stroke={metric?.color}
                    strokeWidth={2}
                    dot={{ fill: metric?.color, strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, stroke: metric?.color, strokeWidth: 2 }}
                  />
                ))}
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
      {/* Performance Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="TrendingUp" size={16} className="text-success" />
            <span className="text-sm font-medium text-text-primary">Top Performer</span>
          </div>
          <p className="text-lg font-semibold text-text-primary">Instagram</p>
          <p className="text-sm text-text-secondary">Highest engagement rate: 8.4%</p>
        </div>

        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Target" size={16} className="text-warning" />
            <span className="text-sm font-medium text-text-primary">Best ROI</span>
          </div>
          <p className="text-lg font-semibold text-text-primary">Email</p>
          <p className="text-sm text-text-secondary">$4.20 per $1 spent</p>
        </div>

        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Users" size={16} className="text-accent" />
            <span className="text-sm font-medium text-text-primary">Largest Reach</span>
          </div>
          <p className="text-lg font-semibold text-text-primary">Facebook</p>
          <p className="text-sm text-text-secondary">2.4M total impressions</p>
        </div>
      </div>
    </div>
  );
};

export default PerformanceComparison;