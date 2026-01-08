import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const UnderperformingContentList = () => {
  const [sortBy, setSortBy] = useState('performance');
  const [filterBy, setFilterBy] = useState('all');

  const underperformingContent = [
    {
      id: 1,
      title: "Getting Started with React Hooks: A Comprehensive Guide",
      type: "article",
      publishDate: "2025-07-15",
      views: 1250,
      engagement: 2.3,
      expectedViews: 5000,
      expectedEngagement: 8.5,
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=200&fit=crop",
      issues: [
        "Headline lacks emotional trigger words",
        "Missing featured image optimization",
        "Low social media distribution"
      ],
      recommendations: [
        "Update headline to include \'Ultimate\' or \'Complete'",
        "Add custom infographic as featured image",
        "Share on LinkedIn and Twitter with relevant hashtags"
      ],
      potentialImprovement: "+180% views, +270% engagement"
    },
    {
      id: 2,
      title: "5 JavaScript Tips for Better Performance",
      type: "video",
      publishDate: "2025-07-20",
      views: 890,
      engagement: 1.8,
      expectedViews: 3500,
      expectedEngagement: 6.2,
      thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=200&fit=crop",
      issues: [
        "Thumbnail not eye-catching enough",
        "Video description lacks keywords",
        "No end screen or call-to-action"
      ],
      recommendations: [
        "Create bright, contrasting thumbnail with large text",
        "Add SEO-optimized description with target keywords",
        "Include subscribe reminder and related video links"
      ],
      potentialImprovement: "+290% views, +245% engagement"
    },
    {
      id: 3,
      title: "CSS Grid vs Flexbox: When to Use Each",
      type: "article",
      publishDate: "2025-07-10",
      views: 2100,
      engagement: 3.1,
      expectedViews: 6000,
      expectedEngagement: 9.8,
      thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=200&fit=crop",
      issues: [
        "Content lacks practical examples",
        "No interactive code demos",
        "Missing internal linking"
      ],
      recommendations: [
        "Add 3-4 real-world code examples",
        "Embed CodePen demos for each concept",
        "Link to related CSS articles for better SEO"
      ],
      potentialImprovement: "+185% views, +215% engagement"
    },
    {
      id: 4,
      title: "Building Your First API with Node.js",
      type: "tutorial",
      publishDate: "2025-07-25",
      views: 1580,
      engagement: 2.7,
      expectedViews: 4500,
      expectedEngagement: 7.8,
      thumbnail: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=200&fit=crop",
      issues: [
        "Tutorial complexity too high for beginners",
        "Missing step-by-step screenshots",
        "No downloadable resources"
      ],
      recommendations: [
        "Break into beginner and advanced sections",
        "Add visual guides for each major step",
        "Provide starter code and final project files"
      ],
      potentialImprovement: "+165% views, +190% engagement"
    }
  ];

  const sortOptions = [
    { value: 'performance', label: 'Performance Gap' },
    { value: 'views', label: 'View Count' },
    { value: 'engagement', label: 'Engagement Rate' },
    { value: 'date', label: 'Publish Date' }
  ];

  const filterOptions = [
    { value: 'all', label: 'All Content' },
    { value: 'article', label: 'Articles' },
    { value: 'video', label: 'Videos' },
    { value: 'tutorial', label: 'Tutorials' }
  ];

  const getTypeIcon = (type) => {
    switch (type) {
      case 'article': return 'FileText';
      case 'video': return 'Play';
      case 'tutorial': return 'BookOpen';
      default: return 'File';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'article': return 'text-blue-600 bg-blue-50';
      case 'video': return 'text-red-600 bg-red-50';
      case 'tutorial': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const filteredContent = underperformingContent?.filter(content => 
    filterBy === 'all' || content?.type === filterBy
  );

  const sortedContent = [...filteredContent]?.sort((a, b) => {
    switch (sortBy) {
      case 'performance':
        return (b?.expectedViews - b?.views) - (a?.expectedViews - a?.views);
      case 'views':
        return b?.views - a?.views;
      case 'engagement':
        return b?.engagement - a?.engagement;
      case 'date':
        return new Date(b.publishDate) - new Date(a.publishDate);
      default:
        return 0;
    }
  });

  return (
    <div className="bg-surface border border-border rounded-lg">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-red-50 text-red-600 rounded-lg">
              <Icon name="TrendingDown" size={20} />
            </div>
            <h2 className="text-xl font-semibold text-text-primary">Underperforming Content</h2>
          </div>
          <span className="text-sm text-text-secondary">{sortedContent?.length} items need attention</span>
        </div>

        {/* Filters and Sort */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
          <div className="flex items-center space-x-3">
            <select
              value={filterBy}
              onChange={(e) => setFilterBy(e?.target?.value)}
              className="px-3 py-2 bg-muted border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {filterOptions?.map(option => (
                <option key={option?.value} value={option?.value}>{option?.label}</option>
              ))}
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e?.target?.value)}
              className="px-3 py-2 bg-muted border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {sortOptions?.map(option => (
                <option key={option?.value} value={option?.value}>Sort by {option?.label}</option>
              ))}
            </select>
          </div>
          <Button variant="outline" size="sm" iconName="RefreshCw">
            Refresh Analysis
          </Button>
        </div>
      </div>
      <div className="divide-y divide-border">
        {sortedContent?.map((content) => (
          <div key={content?.id} className="p-6 hover:bg-muted transition-smooth">
            <div className="flex flex-col lg:flex-row lg:items-start space-y-4 lg:space-y-0 lg:space-x-6">
              {/* Thumbnail */}
              <div className="flex-shrink-0">
                <div className="w-full lg:w-32 h-20 bg-muted rounded-lg overflow-hidden">
                  <Image 
                    src={content?.thumbnail} 
                    alt={content?.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Content Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(content?.type)}`}>
                      <Icon name={getTypeIcon(content?.type)} size={12} className="inline mr-1" />
                      {content?.type}
                    </span>
                    <span className="text-xs text-text-secondary">{content?.publishDate}</span>
                  </div>
                </div>

                <h3 className="text-lg font-medium text-text-primary mb-3 line-clamp-2">
                  {content?.title}
                </h3>

                {/* Performance Metrics */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <p className="text-xs text-text-secondary mb-1">Current Views</p>
                    <p className="text-lg font-semibold text-text-primary">{content?.views?.toLocaleString()}</p>
                    <p className="text-xs text-error">-{Math.round((1 - content?.views/content?.expectedViews) * 100)}% vs expected</p>
                  </div>
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <p className="text-xs text-text-secondary mb-1">Engagement</p>
                    <p className="text-lg font-semibold text-text-primary">{content?.engagement}%</p>
                    <p className="text-xs text-error">-{Math.round((1 - content?.engagement/content?.expectedEngagement) * 100)}% vs expected</p>
                  </div>
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <p className="text-xs text-text-secondary mb-1">Expected Views</p>
                    <p className="text-lg font-semibold text-text-secondary">{content?.expectedViews?.toLocaleString()}</p>
                  </div>
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <p className="text-xs text-text-secondary mb-1">Potential</p>
                    <p className="text-sm font-semibold text-success">{content?.potentialImprovement}</p>
                  </div>
                </div>

                {/* Issues and Recommendations */}
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <h4 className="text-sm font-medium text-text-primary mb-2 flex items-center">
                      <Icon name="AlertTriangle" size={14} className="text-warning mr-1" />
                      Issues Identified
                    </h4>
                    <ul className="space-y-1">
                      {content?.issues?.map((issue, index) => (
                        <li key={index} className="text-sm text-text-secondary flex items-start">
                          <Icon name="Minus" size={12} className="text-error mt-1 mr-2 flex-shrink-0" />
                          {issue}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-text-primary mb-2 flex items-center">
                      <Icon name="Lightbulb" size={14} className="text-success mr-1" />
                      Recommendations
                    </h4>
                    <ul className="space-y-1">
                      {content?.recommendations?.map((rec, index) => (
                        <li key={index} className="text-sm text-text-secondary flex items-start">
                          <Icon name="CheckCircle2" size={12} className="text-success mt-1 mr-2 flex-shrink-0" />
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-2">
                  <Button variant="default" size="sm" iconName="Edit" iconPosition="left">
                    Optimize Now
                  </Button>
                  <Button variant="outline" size="sm" iconName="Eye" iconPosition="left">
                    View Content
                  </Button>
                  <Button variant="ghost" size="sm" iconName="BarChart3" iconPosition="left">
                    Detailed Analysis
                  </Button>
                  <Button variant="ghost" size="sm" iconName="Clock" iconPosition="left">
                    Schedule Review
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UnderperformingContentList;