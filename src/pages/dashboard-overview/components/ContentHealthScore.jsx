import React from 'react';
import Icon from '../../../components/AppIcon';

const ContentHealthScore = () => {
  const healthData = {
    overall: 87,
    categories: [
      {
        name: 'Content Freshness',
        score: 92,
        status: 'excellent',
        description: 'Recent content updates and publishing frequency',
        details: '85% of content updated within 30 days'
      },
      {
        name: 'Engagement Quality',
        score: 85,
        status: 'good',
        description: 'User interaction and engagement metrics',
        details: 'Average engagement rate: 8.5%'
      },
      {
        name: 'SEO Performance',
        score: 78,
        status: 'good',
        description: 'Search engine optimization effectiveness',
        details: '12 keywords in top 10 positions'
      },
      {
        name: 'Content Diversity',
        score: 91,
        status: 'excellent',
        description: 'Variety of content types and formats',
        details: '6 different content formats active'
      },
      {
        name: 'Conversion Rate',
        score: 82,
        status: 'good',
        description: 'Content-to-conversion effectiveness',
        details: '3.2% average conversion rate'
      }
    ],
    recommendations: [
      {
        priority: 'high',
        title: 'Optimize underperforming SEO content',
        description: 'Update meta descriptions and improve keyword targeting for 8 articles'
      },
      {
        priority: 'medium',
        title: 'Increase video content production',
        description: 'Video content shows 40% higher engagement rates'
      },
      {
        priority: 'low',
        title: 'Refresh older blog posts',
        description: '15 posts from 2024 could benefit from content updates'
      }
    ]
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-success';
    if (score >= 75) return 'text-warning';
    return 'text-error';
  };

  const getScoreBg = (score) => {
    if (score >= 90) return 'bg-success';
    if (score >= 75) return 'bg-warning';
    return 'bg-error';
  };

  const getStatusIcon = (status) => {
    const iconMap = {
      excellent: 'CheckCircle2',
      good: 'AlertCircle',
      poor: 'XCircle'
    };
    return iconMap?.[status] || 'AlertCircle';
  };

  const getStatusColor = (status) => {
    const colorMap = {
      excellent: 'text-success',
      good: 'text-warning',
      poor: 'text-error'
    };
    return colorMap?.[status] || 'text-text-secondary';
  };

  const getPriorityColor = (priority) => {
    const colorMap = {
      high: 'text-error',
      medium: 'text-warning',
      low: 'text-success'
    };
    return colorMap?.[priority] || 'text-text-secondary';
  };

  const getPriorityBg = (priority) => {
    const bgMap = {
      high: 'bg-error/10',
      medium: 'bg-warning/10',
      low: 'bg-success/10'
    };
    return bgMap?.[priority] || 'bg-muted';
  };

  return (
    <div className="bg-surface border border-border rounded-lg shadow-subtle">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">Content Health Score</h3>
          <Icon name="Activity" size={20} className="text-accent" />
        </div>
        
        {/* Overall Score */}
        <div className="flex items-center justify-center mb-6">
          <div className="relative w-24 h-24">
            <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                className="text-muted"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                strokeDasharray={`${2 * Math.PI * 40}`}
                strokeDashoffset={`${2 * Math.PI * 40 * (1 - healthData?.overall / 100)}`}
                className={getScoreColor(healthData?.overall)}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className={`text-2xl font-bold ${getScoreColor(healthData?.overall)}`}>
                {healthData?.overall}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="p-6">
        {/* Category Scores */}
        <div className="space-y-4 mb-6">
          <h4 className="text-sm font-semibold text-text-primary mb-3">Performance Breakdown</h4>
          {healthData?.categories?.map((category, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Icon 
                    name={getStatusIcon(category?.status)} 
                    size={16} 
                    className={getStatusColor(category?.status)}
                  />
                  <span className="text-sm font-medium text-text-primary">
                    {category?.name}
                  </span>
                </div>
                <span className={`text-sm font-bold ${getScoreColor(category?.score)}`}>
                  {category?.score}
                </span>
              </div>
              
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${getScoreBg(category?.score)}`}
                  style={{ width: `${category?.score}%` }}
                ></div>
              </div>
              
              <p className="text-xs text-text-secondary">{category?.details}</p>
            </div>
          ))}
        </div>

        {/* Recommendations */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-text-primary mb-3">Improvement Recommendations</h4>
          {healthData?.recommendations?.map((rec, index) => (
            <div key={index} className={`p-3 rounded-lg ${getPriorityBg(rec?.priority)}`}>
              <div className="flex items-start space-x-3">
                <div className={`w-2 h-2 rounded-full mt-2 ${getPriorityColor(rec?.priority)?.replace('text-', 'bg-')}`}></div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-sm font-medium text-text-primary">
                      {rec?.title}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded-full ${getPriorityBg(rec?.priority)} ${getPriorityColor(rec?.priority)} font-medium`}>
                      {rec?.priority}
                    </span>
                  </div>
                  <p className="text-xs text-text-secondary">
                    {rec?.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContentHealthScore;