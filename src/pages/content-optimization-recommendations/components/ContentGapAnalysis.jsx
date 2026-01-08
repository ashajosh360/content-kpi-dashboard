import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ContentGapAnalysis = () => {
  const [activeView, setActiveView] = useState('topics');

  const topicGaps = [
    {
      id: 1,
      topic: "AI and Machine Learning",
      searchVolume: 45000,
      competition: "Medium",
      yourContent: 2,
      competitorAvg: 8,
      opportunity: "High",
      trendDirection: "up",
      trendPercentage: 35,
      suggestedContent: [
        "Introduction to Machine Learning for Developers",
        "Building Your First AI Application",
        "ML Model Deployment Best Practices"
      ],
      estimatedTraffic: "12K-18K monthly visits"
    },
    {
      id: 2,
      topic: "Cloud Computing & DevOps",
      searchVolume: 38000,
      competition: "High",
      yourContent: 4,
      competitorAvg: 12,
      opportunity: "Medium",
      trendDirection: "up",
      trendPercentage: 22,
      suggestedContent: [
        "Docker vs Kubernetes: Complete Comparison",
        "AWS Cost Optimization Strategies",
        "CI/CD Pipeline Setup Guide"
      ],
      estimatedTraffic: "8K-15K monthly visits"
    },
    {
      id: 3,
      topic: "Mobile App Development",
      searchVolume: 29000,
      competition: "Low",
      yourContent: 1,
      competitorAvg: 6,
      opportunity: "High",
      trendDirection: "stable",
      trendPercentage: 5,
      suggestedContent: [
        "React Native vs Flutter 2025",
        "Mobile App Performance Optimization",
        "App Store Optimization Guide"
      ],
      estimatedTraffic: "10K-16K monthly visits"
    },
    {
      id: 4,
      topic: "Cybersecurity Fundamentals",
      searchVolume: 31000,
      competition: "Medium",
      yourContent: 0,
      competitorAvg: 7,
      opportunity: "Very High",
      trendDirection: "up",
      trendPercentage: 28,
      suggestedContent: [
        "Web Security Best Practices for Developers",
        "Understanding OAuth and JWT",
        "API Security Checklist"
      ],
      estimatedTraffic: "9K-14K monthly visits"
    }
  ];

  const keywordGaps = [
    {
      keyword: "react performance optimization",
      volume: 8900,
      difficulty: 45,
      yourRank: null,
      competitorRank: 3,
      opportunity: 92,
      intent: "informational"
    },
    {
      keyword: "javascript memory leaks",
      volume: 5600,
      difficulty: 38,
      yourRank: null,
      competitorRank: 5,
      opportunity: 88,
      intent: "problem-solving"
    },
    {
      keyword: "node.js best practices",
      volume: 12000,
      difficulty: 52,
      yourRank: 15,
      competitorRank: 2,
      opportunity: 85,
      intent: "educational"
    },
    {
      keyword: "css grid tutorial",
      volume: 7200,
      difficulty: 41,
      yourRank: null,
      competitorRank: 4,
      opportunity: 90,
      intent: "tutorial"
    }
  ];

  const contentFormatGaps = [
    { format: "Video Tutorials", yourContent: 8, marketAvg: 25, gap: -17, opportunity: "High" },
    { format: "Interactive Demos", yourContent: 2, marketAvg: 12, gap: -10, opportunity: "Very High" },
    { format: "Infographics", yourContent: 5, marketAvg: 15, gap: -10, opportunity: "High" },
    { format: "Case Studies", yourContent: 3, marketAvg: 8, gap: -5, opportunity: "Medium" },
    { format: "Podcasts", yourContent: 0, marketAvg: 6, gap: -6, opportunity: "Medium" },
    { format: "Webinars", yourContent: 1, marketAvg: 4, gap: -3, opportunity: "Low" }
  ];

  const competitorAnalysis = [
    {
      competitor: "TechBlog Pro",
      totalContent: 245,
      monthlyTraffic: "850K",
      topTopics: ["AI/ML", "Cloud", "DevOps"],
      avgEngagement: 8.5,
      contentGap: 67
    },
    {
      competitor: "Dev Insights",
      totalContent: 189,
      monthlyTraffic: "620K",
      topTopics: ["Frontend", "Mobile", "Security"],
      avgEngagement: 7.2,
      contentGap: 45
    },
    {
      competitor: "Code Masters",
      totalContent: 156,
      monthlyTraffic: "480K",
      topTopics: ["Backend", "Databases", "APIs"],
      avgEngagement: 6.8,
      contentGap: 38
    }
  ];

  const COLORS = ['#0EA5E9', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4'];

  const getOpportunityColor = (opportunity) => {
    switch (opportunity?.toLowerCase()) {
      case 'very high': return 'text-error bg-red-50 border-red-200';
      case 'high': return 'text-warning bg-amber-50 border-amber-200';
      case 'medium': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'low': return 'text-success bg-green-50 border-green-200';
      default: return 'text-text-secondary bg-muted border-border';
    }
  };

  const getTrendIcon = (direction) => {
    switch (direction) {
      case 'up': return 'TrendingUp';
      case 'down': return 'TrendingDown';
      default: return 'Minus';
    }
  };

  const getTrendColor = (direction) => {
    switch (direction) {
      case 'up': return 'text-success';
      case 'down': return 'text-error';
      default: return 'text-text-secondary';
    }
  };

  const renderTopicGaps = () => (
    <div className="space-y-6">
      {topicGaps?.map((gap) => (
        <div key={gap?.id} className="bg-muted rounded-lg p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <h3 className="text-lg font-semibold text-text-primary">{gap?.topic}</h3>
                <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getOpportunityColor(gap?.opportunity)}`}>
                  {gap?.opportunity} Opportunity
                </span>
              </div>
              <div className="flex items-center space-x-4 text-sm text-text-secondary mb-3">
                <span>Search Volume: {gap?.searchVolume?.toLocaleString()}/month</span>
                <span>Competition: {gap?.competition}</span>
                <div className={`flex items-center space-x-1 ${getTrendColor(gap?.trendDirection)}`}>
                  <Icon name={getTrendIcon(gap?.trendDirection)} size={14} />
                  <span>{gap?.trendPercentage}%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <div className="text-center p-3 bg-surface rounded-lg">
              <p className="text-2xl font-bold text-text-primary">{gap?.yourContent}</p>
              <p className="text-sm text-text-secondary">Your Content</p>
            </div>
            <div className="text-center p-3 bg-surface rounded-lg">
              <p className="text-2xl font-bold text-text-secondary">{gap?.competitorAvg}</p>
              <p className="text-sm text-text-secondary">Competitor Avg</p>
            </div>
            <div className="text-center p-3 bg-surface rounded-lg">
              <p className="text-2xl font-bold text-error">-{gap?.competitorAvg - gap?.yourContent}</p>
              <p className="text-sm text-text-secondary">Content Gap</p>
            </div>
          </div>

          <div className="mb-4">
            <h4 className="font-medium text-text-primary mb-2">Suggested Content:</h4>
            <ul className="space-y-1">
              {gap?.suggestedContent?.map((content, index) => (
                <li key={index} className="flex items-center space-x-2 text-sm text-text-secondary">
                  <Icon name="ArrowRight" size={12} className="text-accent" />
                  <span>{content}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-success font-medium">
              Estimated Traffic: {gap?.estimatedTraffic}
            </span>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" iconName="Plus">
                Create Content
              </Button>
              <Button variant="ghost" size="sm" iconName="BookmarkPlus">
                Save Opportunity
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderKeywordGaps = () => (
    <div className="space-y-4">
      {keywordGaps?.map((keyword, index) => (
        <div key={index} className="bg-muted rounded-lg p-4 flex items-center justify-between">
          <div className="flex-1">
            <h4 className="font-medium text-text-primary mb-1">{keyword?.keyword}</h4>
            <div className="flex items-center space-x-4 text-sm text-text-secondary">
              <span>Volume: {keyword?.volume?.toLocaleString()}/month</span>
              <span>Difficulty: {keyword?.difficulty}/100</span>
              <span>Intent: {keyword?.intent}</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-center">
              <p className="text-sm text-text-secondary">Your Rank</p>
              <p className="font-semibold text-text-primary">
                {keyword?.yourRank || 'Not Ranking'}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-text-secondary">Competitor</p>
              <p className="font-semibold text-success">#{keyword?.competitorRank}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-text-secondary">Opportunity</p>
              <p className="font-semibold text-warning">{keyword?.opportunity}%</p>
            </div>
            <Button variant="outline" size="sm" iconName="Target">
              Target
            </Button>
          </div>
        </div>
      ))}
    </div>
  );

  const renderFormatGaps = () => (
    <div className="space-y-6">
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={contentFormatGaps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis dataKey="format" stroke="#64748B" fontSize={12} />
            <YAxis stroke="#64748B" fontSize={12} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#FFFFFF', 
                border: '1px solid #E2E8F0',
                borderRadius: '8px'
              }} 
            />
            <Bar dataKey="yourContent" fill="#64748B" name="Your Content" />
            <Bar dataKey="marketAvg" fill="#0EA5E9" name="Market Average" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {contentFormatGaps?.map((format, index) => (
          <div key={index} className="bg-muted rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-text-primary">{format?.format}</h4>
              <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getOpportunityColor(format?.opportunity)}`}>
                {format?.opportunity}
              </span>
            </div>
            <div className="flex items-center space-x-4 text-sm">
              <div>
                <p className="text-text-secondary">Your Content</p>
                <p className="font-semibold text-text-primary">{format?.yourContent}</p>
              </div>
              <div>
                <p className="text-text-secondary">Market Avg</p>
                <p className="font-semibold text-text-secondary">{format?.marketAvg}</p>
              </div>
              <div>
                <p className="text-text-secondary">Gap</p>
                <p className="font-semibold text-error">{format?.gap}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="bg-surface border border-border rounded-lg">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
              <Icon name="Target" size={20} />
            </div>
            <h2 className="text-xl font-semibold text-text-primary">Content Gap Analysis</h2>
          </div>
          <Button variant="outline" iconName="RefreshCw">
            Refresh Analysis
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-muted rounded-lg p-1">
          {[
            { id: 'topics', label: 'Topic Gaps', icon: 'Hash' },
            { id: 'keywords', label: 'Keyword Gaps', icon: 'Search' },
            { id: 'formats', label: 'Format Gaps', icon: 'Layout' }
          ]?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveView(tab?.id)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-smooth ${
                activeView === tab?.id
                  ? 'bg-surface text-text-primary shadow-sm'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span className="hidden sm:block">{tab?.label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="p-6">
        {activeView === 'topics' && renderTopicGaps()}
        {activeView === 'keywords' && renderKeywordGaps()}
        {activeView === 'formats' && renderFormatGaps()}
      </div>
    </div>
  );
};

export default ContentGapAnalysis;