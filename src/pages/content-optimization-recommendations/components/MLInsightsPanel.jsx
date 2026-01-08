import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MLInsightsPanel = () => {
  const [activeTab, setActiveTab] = useState('patterns');

  const insights = {
    patterns: [
      {
        id: 1,
        title: "Optimal Posting Times",
        insight: "Your audience is most active on Tuesdays and Thursdays between 2-4 PM EST",
        confidence: 92,
        data: "Based on 6 months of engagement data",
        action: "Schedule future posts during these peak hours"
      },
      {
        id: 2,
        title: "Content Length Sweet Spot",
        insight: "Articles between 1,200-1,800 words perform 34% better than shorter content",
        confidence: 87,
        data: "Analysis of 150+ published articles",
        action: "Expand shorter articles to meet optimal length"
      },
      {
        id: 3,
        title: "Visual Content Impact",
        insight: "Posts with custom graphics receive 45% more engagement than stock photos",
        confidence: 89,
        data: "Comparison across 200+ social media posts",
        action: "Invest in custom visual content creation"
      }
    ],
    opportunities: [
      {
        id: 1,
        title: "Trending Topic Gap",
        opportunity: "AI and Machine Learning content is trending but underrepresented in your portfolio",
        potential: "+25% traffic increase",
        competition: "Medium",
        action: "Create 3-4 AI-focused articles this month"
      },
      {
        id: 2,
        title: "Video Content Expansion",
        opportunity: "Your audience shows high engagement with video but you publish only 10% video content",
        potential: "+40% engagement boost",
        competition: "Low",
        action: "Increase video content to 25% of total output"
      },
      {
        id: 3,
        title: "Long-tail Keyword Opportunity",
        opportunity: "15 high-value, low-competition keywords identified in your niche",
        potential: "+30% organic traffic",
        competition: "Very Low",
        action: "Create targeted content for these keywords"
      }
    ],
    predictions: [
      {
        id: 1,
        title: "Content Performance Forecast",
        prediction: "Your next tech tutorial is predicted to generate 15K+ views based on current trends",
        confidence: 84,
        timeframe: "Next 30 days",
        factors: ["Topic relevance", "Historical performance", "Seasonal trends"]
      },
      {
        id: 2,
        title: "Audience Growth Projection",
        prediction: "Implementing current recommendations could increase audience by 22% in Q4",
        confidence: 78,
        timeframe: "Next 3 months",
        factors: ["Content quality improvements", "Posting frequency", "Distribution optimization"]
      },
      {
        id: 3,
        title: "Revenue Impact Estimate",
        prediction: "Content optimization could drive $12K additional revenue through improved conversions",
        confidence: 81,
        timeframe: "Next quarter",
        factors: ["Conversion rate optimization", "Traffic increase", "Content quality"]
      }
    ]
  };

  const tabs = [
    { id: 'patterns', label: 'Content Patterns', icon: 'TrendingUp' },
    { id: 'opportunities', label: 'Opportunities', icon: 'Target' },
    { id: 'predictions', label: 'Predictions', icon: 'Crystal' }
  ];

  const getConfidenceColor = (confidence) => {
    if (confidence >= 90) return 'text-success bg-green-50';
    if (confidence >= 80) return 'text-warning bg-amber-50';
    return 'text-text-secondary bg-muted';
  };

  const renderPatterns = () => (
    <div className="space-y-4">
      {insights?.patterns?.map((pattern) => (
        <div key={pattern?.id} className="bg-muted rounded-lg p-4">
          <div className="flex items-start justify-between mb-3">
            <h4 className="font-medium text-text-primary">{pattern?.title}</h4>
            <div className={`px-2 py-1 rounded-full text-xs font-medium ${getConfidenceColor(pattern?.confidence)}`}>
              {pattern?.confidence}% confidence
            </div>
          </div>
          <p className="text-sm text-text-primary mb-2">{pattern?.insight}</p>
          <p className="text-xs text-text-secondary mb-3">{pattern?.data}</p>
          <div className="flex items-center justify-between">
            <span className="text-sm text-accent font-medium">{pattern?.action}</span>
            <Button variant="ghost" size="sm" iconName="ArrowRight">
              Apply
            </Button>
          </div>
        </div>
      ))}
    </div>
  );

  const renderOpportunities = () => (
    <div className="space-y-4">
      {insights?.opportunities?.map((opp) => (
        <div key={opp?.id} className="bg-muted rounded-lg p-4">
          <div className="flex items-start justify-between mb-3">
            <h4 className="font-medium text-text-primary">{opp?.title}</h4>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              opp?.competition === 'Low' ? 'text-success bg-green-50' :
              opp?.competition === 'Medium'? 'text-warning bg-amber-50' : 'text-error bg-red-50'
            }`}>
              {opp?.competition} Competition
            </span>
          </div>
          <p className="text-sm text-text-primary mb-2">{opp?.opportunity}</p>
          <div className="flex items-center space-x-4 mb-3">
            <span className="text-sm font-medium text-success">{opp?.potential}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-accent font-medium">{opp?.action}</span>
            <Button variant="ghost" size="sm" iconName="Plus">
              Create
            </Button>
          </div>
        </div>
      ))}
    </div>
  );

  const renderPredictions = () => (
    <div className="space-y-4">
      {insights?.predictions?.map((pred) => (
        <div key={pred?.id} className="bg-muted rounded-lg p-4">
          <div className="flex items-start justify-between mb-3">
            <h4 className="font-medium text-text-primary">{pred?.title}</h4>
            <div className={`px-2 py-1 rounded-full text-xs font-medium ${getConfidenceColor(pred?.confidence)}`}>
              {pred?.confidence}% confidence
            </div>
          </div>
          <p className="text-sm text-text-primary mb-2">{pred?.prediction}</p>
          <p className="text-xs text-text-secondary mb-3">Timeframe: {pred?.timeframe}</p>
          <div className="mb-3">
            <p className="text-xs text-text-secondary mb-1">Key factors:</p>
            <div className="flex flex-wrap gap-1">
              {pred?.factors?.map((factor, index) => (
                <span key={index} className="px-2 py-1 bg-surface text-xs text-text-secondary rounded">
                  {factor}
                </span>
              ))}
            </div>
          </div>
          <Button variant="ghost" size="sm" iconName="Eye" className="w-full">
            View Details
          </Button>
        </div>
      ))}
    </div>
  );

  return (
    <div className="bg-surface border border-border rounded-lg">
      <div className="p-6 border-b border-border">
        <div className="flex items-center space-x-2 mb-4">
          <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
            <Icon name="Brain" size={20} />
          </div>
          <h2 className="text-xl font-semibold text-text-primary">ML Insights</h2>
        </div>
        
        {/* Tabs */}
        <div className="flex space-x-1 bg-muted rounded-lg p-1">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-smooth ${
                activeTab === tab?.id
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
        {activeTab === 'patterns' && renderPatterns()}
        {activeTab === 'opportunities' && renderOpportunities()}
        {activeTab === 'predictions' && renderPredictions()}
      </div>
    </div>
  );
};

export default MLInsightsPanel;