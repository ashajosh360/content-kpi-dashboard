import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const ABTestingDashboard = () => {
  const [activeTest, setActiveTest] = useState('headlines');

  const activeTests = [
    {
      id: 1,
      name: "React Hooks Guide - Headline Test",
      type: "headline",
      status: "running",
      startDate: "2025-08-20",
      endDate: "2025-08-27",
      progress: 75,
      variants: [
        {
          id: "A",
          name: "Control",
          text: "Getting Started with React Hooks: A Comprehensive Guide",
          views: 2450,
          clicks: 147,
          ctr: 6.0,
          conversions: 23,
          conversionRate: 0.94
        },
        {
          id: "B",
          name: "Variant B",
          text: "Master React Hooks: The Ultimate Developer\'s Guide",
          views: 2380,
          clicks: 190,
          ctr: 7.98,
          conversions: 31,
          conversionRate: 1.30
        }
      ],
      significance: 89,
      winner: "B",
      improvement: "+33% CTR, +38% Conversions"
    },
    {
      id: 2,
      name: "JavaScript Tips - Thumbnail Test",
      type: "thumbnail",
      status: "running",
      startDate: "2025-08-22",
      endDate: "2025-08-29",
      progress: 45,
      variants: [
        {
          id: "A",
          name: "Control",
          text: "Original thumbnail with code snippet",
          views: 1250,
          clicks: 89,
          ctr: 7.12,
          conversions: 12,
          conversionRate: 0.96
        },
        {
          id: "B",
          name: "Variant B",
          text: "Bright thumbnail with large text overlay",
          views: 1180,
          clicks: 106,
          ctr: 8.98,
          conversions: 18,
          conversionRate: 1.53
        }
      ],
      significance: 67,
      winner: "B",
      improvement: "+26% CTR, +59% Conversions"
    }
  ];

  const completedTests = [
    {
      id: 3,
      name: "CSS Grid Article - CTA Test",
      type: "cta",
      status: "completed",
      completedDate: "2025-08-18",
      duration: "7 days",
      winner: "B",
      improvement: "+45% conversions",
      significance: 95,
      totalViews: 8450,
      totalConversions: 127
    },
    {
      id: 4,
      name: "Node.js Tutorial - Format Test",
      type: "format",
      status: "completed",
      completedDate: "2025-08-15",
      duration: "10 days",
      winner: "A",
      improvement: "+12% engagement",
      significance: 82,
      totalViews: 5670,
      totalConversions: 89
    }
  ];

  const performanceData = [
    { day: 'Day 1', controlCTR: 5.2, variantCTR: 6.1 },
    { day: 'Day 2', controlCTR: 5.8, variantCTR: 7.2 },
    { day: 'Day 3', controlCTR: 6.1, variantCTR: 7.8 },
    { day: 'Day 4', controlCTR: 5.9, variantCTR: 8.1 },
    { day: 'Day 5', controlCTR: 6.0, variantCTR: 7.9 },
    { day: 'Day 6', controlCTR: 6.2, variantCTR: 8.0 }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'running': return 'text-success bg-green-50 border-green-200';
      case 'completed': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'paused': return 'text-warning bg-amber-50 border-amber-200';
      default: return 'text-text-secondary bg-muted border-border';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'headline': return 'Type';
      case 'thumbnail': return 'Image';
      case 'cta': return 'MousePointer';
      case 'format': return 'Layout';
      default: return 'TestTube';
    }
  };

  const getSignificanceColor = (significance) => {
    if (significance >= 95) return 'text-success';
    if (significance >= 80) return 'text-warning';
    return 'text-text-secondary';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-surface border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <Icon name="TestTube" size={20} />
            </div>
            <h2 className="text-xl font-semibold text-text-primary">A/B Testing Dashboard</h2>
          </div>
          <Button variant="default" iconName="Plus" iconPosition="left">
            Create New Test
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-muted rounded-lg">
            <p className="text-2xl font-bold text-text-primary">{activeTests?.length}</p>
            <p className="text-sm text-text-secondary">Active Tests</p>
          </div>
          <div className="text-center p-4 bg-muted rounded-lg">
            <p className="text-2xl font-bold text-text-primary">{completedTests?.length}</p>
            <p className="text-sm text-text-secondary">Completed Tests</p>
          </div>
          <div className="text-center p-4 bg-muted rounded-lg">
            <p className="text-2xl font-bold text-success">+28%</p>
            <p className="text-sm text-text-secondary">Avg Improvement</p>
          </div>
          <div className="text-center p-4 bg-muted rounded-lg">
            <p className="text-2xl font-bold text-text-primary">87%</p>
            <p className="text-sm text-text-secondary">Avg Significance</p>
          </div>
        </div>
      </div>
      {/* Active Tests */}
      <div className="bg-surface border border-border rounded-lg">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-semibold text-text-primary">Active Tests</h3>
        </div>
        <div className="divide-y divide-border">
          {activeTests?.map((test) => (
            <div key={test?.id} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                    <Icon name={getTypeIcon(test?.type)} size={16} />
                  </div>
                  <div>
                    <h4 className="font-medium text-text-primary mb-1">{test?.name}</h4>
                    <div className="flex items-center space-x-4 text-sm text-text-secondary">
                      <span>Started: {test?.startDate}</span>
                      <span>Ends: {test?.endDate}</span>
                      <span className={`px-2 py-1 rounded-full border ${getStatusColor(test?.status)}`}>
                        {test?.status}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-lg font-semibold ${getSignificanceColor(test?.significance)}`}>
                    {test?.significance}% significance
                  </p>
                  <p className="text-sm text-text-secondary">Progress: {test?.progress}%</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-muted rounded-full h-2 mb-4">
                <div 
                  className="bg-accent h-2 rounded-full transition-all duration-300"
                  style={{ width: `${test?.progress}%` }}
                ></div>
              </div>

              {/* Variants Comparison */}
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                {test?.variants?.map((variant) => (
                  <div key={variant?.id} className={`p-4 rounded-lg border-2 ${
                    test?.winner === variant?.id ? 'border-success bg-green-50' : 'border-border bg-muted'
                  }`}>
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-medium text-text-primary">
                        Variant {variant?.id} {test?.winner === variant?.id && '(Winner)'}
                      </h5>
                      {test?.winner === variant?.id && (
                        <Icon name="Trophy" size={16} className="text-success" />
                      )}
                    </div>
                    <p className="text-sm text-text-secondary mb-3">{variant?.text}</p>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <p className="text-text-secondary">Views</p>
                        <p className="font-semibold text-text-primary">{variant?.views?.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-text-secondary">Clicks</p>
                        <p className="font-semibold text-text-primary">{variant?.clicks}</p>
                      </div>
                      <div>
                        <p className="text-text-secondary">CTR</p>
                        <p className="font-semibold text-text-primary">{variant?.ctr}%</p>
                      </div>
                      <div>
                        <p className="text-text-secondary">Conv. Rate</p>
                        <p className="font-semibold text-text-primary">{variant?.conversionRate}%</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Performance Chart */}
              <div className="mb-4">
                <h5 className="font-medium text-text-primary mb-3">Performance Trend</h5>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={performanceData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="day" stroke="#64748B" fontSize={12} />
                      <YAxis stroke="#64748B" fontSize={12} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#FFFFFF', 
                          border: '1px solid #E2E8F0',
                          borderRadius: '8px'
                        }} 
                      />
                      <Line 
                        type="monotone" 
                        dataKey="controlCTR" 
                        stroke="#64748B" 
                        strokeWidth={2}
                        name="Control CTR"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="variantCTR" 
                        stroke="#0EA5E9" 
                        strokeWidth={2}
                        name="Variant CTR"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" iconName="Eye">
                  View Details
                </Button>
                <Button variant="ghost" size="sm" iconName="Pause">
                  Pause Test
                </Button>
                <Button variant="ghost" size="sm" iconName="Download">
                  Export Data
                </Button>
                {test?.significance >= 95 && (
                  <Button variant="default" size="sm" iconName="Check">
                    Declare Winner
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Completed Tests */}
      <div className="bg-surface border border-border rounded-lg">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-semibold text-text-primary">Recent Completed Tests</h3>
        </div>
        <div className="divide-y divide-border">
          {completedTests?.map((test) => (
            <div key={test?.id} className="p-6 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                  <Icon name={getTypeIcon(test?.type)} size={16} />
                </div>
                <div>
                  <h4 className="font-medium text-text-primary">{test?.name}</h4>
                  <div className="flex items-center space-x-4 text-sm text-text-secondary">
                    <span>Completed: {test?.completedDate}</span>
                    <span>Duration: {test?.duration}</span>
                    <span>Winner: Variant {test?.winner}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold text-success">{test?.improvement}</p>
                <p className="text-sm text-text-secondary">{test?.significance}% significance</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ABTestingDashboard;