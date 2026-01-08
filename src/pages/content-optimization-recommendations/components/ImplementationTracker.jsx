import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const ImplementationTracker = () => {
  const [timeRange, setTimeRange] = useState('30d');

  const iimplementationStats = {
    totalRecommendations: 47,
    implemented: 28,
    inProgress: 12,
    pending: 7,
    implementationRate: 59.6,
    avgTimeToImplement: "4.2 days",
    successRate: 89.3
  };

  const recentImplementations = [
    {
      id: 1,
      title: "Optimize blog post headlines for better CTR",
      type: "content",
      implementedDate: "2025-08-24",
      status: "completed",
      results: {
        metric: "CTR",
        before: 3.2,
        after: 5.8,
        improvement: 81.3,
        timeframe: "7 days"
      },
      impact: "high"
    },
    {
      id: 2,
      title: "Add structured data to product pages",
      type: "technical",
      implementedDate: "2025-08-22",
      status: "completed",
      results: {
        metric: "Rich Snippets",
        before: 0,
        after: 15,
        improvement: 100,
        timeframe: "14 days"
      },
      impact: "medium"
    },
    {
      id: 3,
      title: "Improve mobile page loading speed",
      type: "technical",
      implementedDate: "2025-08-20",
      status: "completed",
      results: {
        metric: "Page Speed",
        before: 4.2,
        after: 2.1,
        improvement: 50,
        timeframe: "5 days"
      },
      impact: "high"
    },
    {
      id: 4,
      title: "Create video content for underperforming topics",
      type: "content",
      implementedDate: "2025-08-18",
      status: "measuring",
      results: {
        metric: "Engagement",
        before: 2.3,
        after: 4.1,
        improvement: 78.3,
        timeframe: "10 days"
      },
      impact: "high"
    }
  ];

  const performanceData = [
    { date: '2025-08-01', implemented: 5, success: 4, failed: 1 },
    { date: '2025-08-05', implemented: 8, success: 7, failed: 1 },
    { date: '2025-08-10', implemented: 12, success: 11, failed: 1 },
    { date: '2025-08-15', implemented: 18, success: 16, failed: 2 },
    { date: '2025-08-20', implemented: 23, success: 20, failed: 3 },
    { date: '2025-08-25', implemented: 28, success: 25, failed: 3 }
  ];

  const impactData = [
    { category: 'Content', implemented: 12, avgImprovement: 45.2 },
    { category: 'Technical', implemented: 8, avgImprovement: 38.7 },
    { category: 'SEO', implemented: 6, avgImprovement: 52.1 },
    { category: 'Distribution', implemented: 2, avgImprovement: 28.5 }
  ];

  const inProgressTasks = [
    {
      id: 1,
      title: "Implement A/B test for email subject lines",
      type: "distribution",
      assignee: "Marketing Team",
      progress: 75,
      dueDate: "2025-08-28",
      estimatedImpact: "+25% open rates"
    },
    {
      id: 2,
      title: "Optimize images for Core Web Vitals",
      type: "technical",
      assignee: "Dev Team",
      progress: 45,
      dueDate: "2025-08-30",
      estimatedImpact: "+15% page speed"
    },
    {
      id: 3,
      title: "Create FAQ schema for help pages",
      type: "seo",
      assignee: "Content Team",
      progress: 60,
      dueDate: "2025-08-29",
      estimatedImpact: "+12% search visibility"
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-success bg-green-50 border-green-200';
      case 'measuring': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'failed': return 'text-error bg-red-50 border-red-200';
      default: return 'text-text-secondary bg-muted border-border';
    }
  };

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'high': return 'text-success';
      case 'medium': return 'text-warning';
      case 'low': return 'text-text-secondary';
      default: return 'text-text-secondary';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'content': return 'FileText';
      case 'technical': return 'Settings';
      case 'seo': return 'Search';
      case 'distribution': return 'Share2';
      default: return 'Activity';
    }
  };

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="bg-surface border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <Icon name="Activity" size={20} />
            </div>
            <h2 className="text-xl font-semibold text-text-primary">Implementation Tracker</h2>
          </div>
          <div className="flex items-center space-x-2">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e?.target?.value)}
              className="px-3 py-2 bg-muted border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
            </select>
            <Button variant="outline" size="sm" iconName="RefreshCw">
              Refresh
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="text-center p-4 bg-muted rounded-lg">
            <p className="text-2xl font-bold text-text-primary">{implementationStats?.implemented}</p>
            <p className="text-sm text-text-secondary">Implemented</p>
            <p className="text-xs text-success mt-1">
              {implementationStats?.implementationRate}% completion rate
            </p>
          </div>
          <div className="text-center p-4 bg-muted rounded-lg">
            <p className="text-2xl font-bold text-warning">{implementationStats?.inProgress}</p>
            <p className="text-sm text-text-secondary">In Progress</p>
            <p className="text-xs text-text-secondary mt-1">
              Avg: {implementationStats?.avgTimeToImplement}
            </p>
          </div>
          <div className="text-center p-4 bg-muted rounded-lg">
            <p className="text-2xl font-bold text-error">{implementationStats?.pending}</p>
            <p className="text-sm text-text-secondary">Pending</p>
            <p className="text-xs text-text-secondary mt-1">
              Awaiting resources
            </p>
          </div>
          <div className="text-center p-4 bg-muted rounded-lg">
            <p className="text-2xl font-bold text-success">{implementationStats?.successRate}%</p>
            <p className="text-sm text-text-secondary">Success Rate</p>
            <p className="text-xs text-success mt-1">
              Above target (85%)
            </p>
          </div>
        </div>

        {/* Implementation Progress Chart */}
        <div className="mb-6">
          <h3 className="font-medium text-text-primary mb-3">Implementation Progress</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="date" stroke="#64748B" fontSize={12} />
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
                  dataKey="implemented" 
                  stroke="#0EA5E9" 
                  strokeWidth={2}
                  name="Total Implemented"
                />
                <Line 
                  type="monotone" 
                  dataKey="success" 
                  stroke="#10B981" 
                  strokeWidth={2}
                  name="Successful"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      {/* Recent Implementations */}
      <div className="bg-surface border border-border rounded-lg">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-semibold text-text-primary">Recent Implementations</h3>
        </div>
        <div className="divide-y divide-border">
          {recentImplementations?.map((implementation) => (
            <div key={implementation?.id} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                    <Icon name={getTypeIcon(implementation?.type)} size={16} />
                  </div>
                  <div>
                    <h4 className="font-medium text-text-primary mb-1">{implementation?.title}</h4>
                    <div className="flex items-center space-x-4 text-sm text-text-secondary">
                      <span>Implemented: {implementation?.implementedDate}</span>
                      <span className={`px-2 py-1 rounded-full border text-xs font-medium ${getStatusColor(implementation?.status)}`}>
                        {implementation?.status}
                      </span>
                      <span className={`font-medium ${getImpactColor(implementation?.impact)}`}>
                        {implementation?.impact} impact
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Results */}
              <div className="bg-muted rounded-lg p-4">
                <div className="grid md:grid-cols-4 gap-4 text-center">
                  <div>
                    <p className="text-sm text-text-secondary mb-1">Metric</p>
                    <p className="font-medium text-text-primary">{implementation?.results?.metric}</p>
                  </div>
                  <div>
                    <p className="text-sm text-text-secondary mb-1">Before</p>
                    <p className="font-medium text-text-primary">
                      {implementation?.results?.before}
                      {implementation?.results?.metric === 'Page Speed' ? 's' : 
                       implementation?.results?.metric === 'CTR' ? '%' : ''}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-text-secondary mb-1">After</p>
                    <p className="font-medium text-success">
                      {implementation?.results?.after}
                      {implementation?.results?.metric === 'Page Speed' ? 's' : 
                       implementation?.results?.metric === 'CTR' ? '%' : ''}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-text-secondary mb-1">Improvement</p>
                    <p className="font-medium text-success">
                      +{implementation?.results?.improvement}%
                    </p>
                  </div>
                </div>
                <p className="text-xs text-text-secondary text-center mt-2">
                  Measured over {implementation?.results?.timeframe}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* In Progress Tasks */}
      <div className="bg-surface border border-border rounded-lg">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-semibold text-text-primary">Tasks In Progress</h3>
        </div>
        <div className="divide-y divide-border">
          {inProgressTasks?.map((task) => (
            <div key={task?.id} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h4 className="font-medium text-text-primary mb-2">{task?.title}</h4>
                  <div className="flex items-center space-x-4 text-sm text-text-secondary mb-3">
                    <span>Assignee: {task?.assignee}</span>
                    <span>Due: {task?.dueDate}</span>
                    <span className="text-success">{task?.estimatedImpact}</span>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="flex items-center space-x-3">
                    <div className="flex-1 bg-muted rounded-full h-2">
                      <div 
                        className="bg-accent h-2 rounded-full transition-all duration-300"
                        style={{ width: `${task?.progress}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-text-primary">{task?.progress}%</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2 ml-4">
                  <Button variant="outline" size="sm" iconName="MessageSquare">
                    Update
                  </Button>
                  <Button variant="ghost" size="sm" iconName="Eye">
                    View
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Impact by Category */}
      <div className="bg-surface border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Impact by Category</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={impactData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="category" stroke="#64748B" fontSize={12} />
              <YAxis stroke="#64748B" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFFFFF', 
                  border: '1px solid #E2E8F0',
                  borderRadius: '8px'
                }} 
              />
              <Bar dataKey="implemented" fill="#64748B" name="Implemented" />
              <Bar dataKey="avgImprovement" fill="#10B981" name="Avg Improvement %" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default ImplementationTracker;