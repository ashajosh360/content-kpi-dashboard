import React, { useState } from 'react';
import { FunnelChart, Funnel, Cell, ResponsiveContainer, Tooltip, LabelList } from 'recharts';
import Icon from '../../../components/AppIcon';


const ConversionFunnelChart = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('30d');
  const [selectedFunnel, setSelectedFunnel] = useState('content-marketing');

  const funnelData = {
    'content-marketing': [
      { name: 'Content Views', value: 125000, fill: '#3B82F6', percentage: 100 },
      { name: 'Engaged Users', value: 45000, fill: '#1D4ED8', percentage: 36 },
      { name: 'Lead Generation', value: 12500, fill: '#1E40AF', percentage: 10 },
      { name: 'Qualified Leads', value: 4200, fill: '#1E3A8A', percentage: 3.4 },
      { name: 'Conversions', value: 1890, fill: '#172554', percentage: 1.5 }
    ],
    'email-marketing': [
      { name: 'Email Opens', value: 85000, fill: '#10B981', percentage: 100 },
      { name: 'Click-throughs', value: 18700, fill: '#059669', percentage: 22 },
      { name: 'Landing Page Views', value: 15600, fill: '#047857', percentage: 18.4 },
      { name: 'Form Submissions', value: 3900, fill: '#065F46', percentage: 4.6 },
      { name: 'Purchases', value: 1560, fill: '#064E3B', percentage: 1.8 }
    ],
    'social-media': [
      { name: 'Social Impressions', value: 450000, fill: '#8B5CF6', percentage: 100 },
      { name: 'Engagement', value: 67500, fill: '#7C3AED', percentage: 15 },
      { name: 'Profile Visits', value: 22500, fill: '#6D28D9', percentage: 5 },
      { name: 'Website Clicks', value: 8900, fill: '#5B21B6', percentage: 2 },
      { name: 'Conversions', value: 2340, fill: '#4C1D95', percentage: 0.5 }
    ]
  };

  const funnelOptions = [
    { value: 'content-marketing', label: 'Content Marketing Funnel', icon: 'FileText' },
    { value: 'email-marketing', label: 'Email Marketing Funnel', icon: 'Mail' },
    { value: 'social-media', label: 'Social Media Funnel', icon: 'Share2' }
  ];

  const timeframeOptions = [
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 90 days' },
    { value: '1y', label: 'Last year' }
  ];

  const currentData = funnelData?.[selectedFunnel];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-surface border border-border rounded-lg p-3 shadow-elevated">
          <p className="text-sm font-medium text-text-primary">{data?.name}</p>
          <p className="text-lg font-bold text-primary">{data?.value?.toLocaleString()}</p>
          <p className="text-xs text-text-secondary">{data?.percentage}% of total</p>
        </div>
      );
    }
    return null;
  };

  const calculateConversionRate = (current, previous) => {
    return ((current / previous) * 100)?.toFixed(1);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">Conversion Funnel Analysis</h3>
          <p className="text-sm text-text-secondary mt-1">Track user journey from awareness to conversion</p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={selectedFunnel}
            onChange={(e) => setSelectedFunnel(e?.target?.value)}
            className="px-3 py-2 bg-background border border-border rounded-lg text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {funnelOptions?.map((option) => (
              <option key={option?.value} value={option?.value}>
                {option?.label}
              </option>
            ))}
          </select>
          <select
            value={selectedTimeframe}
            onChange={(e) => setSelectedTimeframe(e?.target?.value)}
            className="px-3 py-2 bg-background border border-border rounded-lg text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {timeframeOptions?.map((option) => (
              <option key={option?.value} value={option?.value}>
                {option?.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Funnel Chart */}
        <div className="lg:col-span-2">
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <FunnelChart>
                <Tooltip content={<CustomTooltip />} />
                <Funnel
                  dataKey="value"
                  data={currentData}
                  isAnimationActive={true}
                  animationDuration={800}
                >
                  <LabelList 
                    position="center" 
                    fill="#fff" 
                    stroke="none" 
                    fontSize={14}
                    fontWeight="600"
                    formatter={(value, entry) => `${entry?.name}\n${value?.toLocaleString()}`}
                  />
                  {currentData?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.fill} />
                  ))}
                </Funnel>
              </FunnelChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Conversion Rates */}
        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-text-primary">Stage Conversion Rates</h4>
          {currentData?.map((stage, index) => {
            if (index === 0) return null;
            const conversionRate = calculateConversionRate(stage?.value, currentData?.[index - 1]?.value);
            return (
              <div key={stage?.name} className="bg-muted rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-text-primary">{stage?.name}</span>
                  <span className="text-sm font-bold text-primary">{conversionRate}%</span>
                </div>
                <div className="w-full h-2 bg-background rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary rounded-full transition-all duration-500"
                    style={{ width: `${conversionRate}%` }}
                  />
                </div>
                <div className="flex items-center justify-between mt-2 text-xs text-text-secondary">
                  <span>{stage?.value?.toLocaleString()} users</span>
                  <span>from {currentData?.[index - 1]?.value?.toLocaleString()}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* Funnel Insights */}
      <div className="mt-6 pt-6 border-t border-border">
        <h4 className="text-sm font-semibold text-text-primary mb-4">Key Insights</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="TrendingUp" size={16} className="text-success" />
              <span className="text-sm font-medium text-text-primary">Best Performing Stage</span>
            </div>
            <p className="text-xs text-text-secondary">
              {selectedFunnel === 'content-marketing' && "Content Views to Engaged Users shows strong 36% conversion"}
              {selectedFunnel === 'email-marketing' && "Email Opens to Click-throughs performing at 22% conversion"}
              {selectedFunnel === 'social-media' && "Social Impressions to Engagement at 15% conversion rate"}
            </p>
          </div>
          
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="AlertTriangle" size={16} className="text-warning" />
              <span className="text-sm font-medium text-text-primary">Optimization Opportunity</span>
            </div>
            <p className="text-xs text-text-secondary">
              {selectedFunnel === 'content-marketing' && "Focus on improving Lead to Qualified Lead conversion"}
              {selectedFunnel === 'email-marketing' && "Optimize landing page experience for better form submissions"}
              {selectedFunnel === 'social-media' && "Increase profile visit to website click conversion"}
            </p>
          </div>
          
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Target" size={16} className="text-primary" />
              <span className="text-sm font-medium text-text-primary">Overall Conversion</span>
            </div>
            <p className="text-xs text-text-secondary">
              End-to-end conversion rate: {currentData?.[currentData?.length - 1]?.percentage}%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConversionFunnelChart;