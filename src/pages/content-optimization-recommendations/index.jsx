import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import QuickActionToolbar from '../../components/ui/QuickActionToolbar';
import ImplementationTracker from './components/ImplementationTracker';
import UnderperformingContentList from './components/UnderperformingContentList';
import RecommendationCard from './components/RecommendationCard';
import ContentGapAnalysis from './components/ContentGapAnalysis';
import MLInsightsPanel from './components/MLInsightsPanel';
import ABTestingDashboard from './components/ABTestingDashboard';
import SEOOptimizationSuggestions from './components/SEOOptimizationSuggestions';
import Icon from '../../components/AppIcon';


const ContentOptimizationRecommendations = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('recommendations');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  // Mock recommendations data
  const recommendations = [
    {
      id: 1,
      title: "Optimize Blog Post Headlines for Better CTR",
      description: "Your blog post headlines are underperforming compared to industry standards. Implementing emotional triggers and power words could increase click-through rates significantly.",
      category: "content",
      priority: "high",
      expectedImpact: "high",
      expectedImprovement: "35% CTR increase",
      timeToImplement: "2-3 hours",
      actionItems: [
        "Add emotional trigger words like 'Ultimate', 'Complete', 'Essential'",
        "Include numbers and specific benefits in headlines",
        "Test different headline variations using A/B testing",
        "Optimize headline length for different platforms"
      ],
      contentReference: {
        title: "Getting Started with React Hooks: A Comprehensive Guide",
        views: 2450,
        engagement: 3.2,
        publishDate: "2025-07-15"
      }
    },
    {
      id: 2,
      title: "Improve Mobile Page Loading Speed",
      description: "Several pages have poor mobile loading performance affecting user experience and search rankings. Core Web Vitals optimization is needed.",
      category: "seo",
      priority: "high",
      expectedImpact: "high",
      expectedImprovement: "25% bounce rate reduction",
      timeToImplement: "1-2 days",
      actionItems: [
        "Optimize and compress images for mobile devices",
        "Implement lazy loading for below-fold content",
        "Minify CSS and JavaScript files",
        "Enable browser caching and compression"
      ],
      contentReference: {
        title: "JavaScript Performance Tips and Tricks",
        views: 1890,
        engagement: 2.8,
        publishDate: "2025-07-20"
      }
    },
    {
      id: 3,
      title: "Expand Social Media Distribution Strategy",
      description: "Your content has high engagement potential but limited social media reach. Diversifying distribution channels could significantly increase visibility.",
      category: "distribution",
      priority: "medium",
      expectedImpact: "medium",
      expectedImprovement: "40% social reach increase",
      timeToImplement: "4-6 hours",
      actionItems: [
        "Create platform-specific content variations",
        "Implement automated social media scheduling",
        "Engage with relevant communities and groups",
        "Collaborate with industry influencers"
      ],
      contentReference: {
        title: "CSS Grid vs Flexbox: When to Use Each",
        views: 3200,
        engagement: 4.1,
        publishDate: "2025-07-10"
      }
    },
    {
      id: 4,
      title: "Add Interactive Elements to Tutorials",
      description: "Tutorial content shows high initial engagement but poor completion rates. Adding interactive elements could improve user retention.",
      category: "content",
      priority: "medium",
      expectedImpact: "medium",
      expectedImprovement: "50% completion rate increase",
      timeToImplement: "1-2 weeks",
      actionItems: [
        "Embed interactive code examples using CodePen",
        "Add progress indicators and checkpoints",
        "Include downloadable resources and templates",
        "Create hands-on exercises and challenges"
      ],
      contentReference: {
        title: "Building Your First API with Node.js",
        views: 1580,
        engagement: 2.7,
        publishDate: "2025-07-25"
      }
    },
    {
      id: 5,
      title: "Implement Video Content Strategy",
      description: "Analysis shows your audience has high engagement with video content, but you're only producing 10% video content compared to the industry average of 35%.",
      category: "content",
      priority: "low",
      expectedImpact: "high",
      expectedImprovement: "60% engagement boost",
      timeToImplement: "2-3 weeks",
      actionItems: [
        "Create video versions of top-performing articles",
        "Develop a consistent video production schedule",
        "Optimize video thumbnails and titles",
        "Cross-promote videos across all platforms"
      ],
      contentReference: null
    }
  ];

  const tabs = [
    { id: 'recommendations', label: 'Recommendations', icon: 'Lightbulb', count: recommendations?.length },
    { id: 'ml-insights', label: 'ML Insights', icon: 'Brain', count: null },
    { id: 'underperforming', label: 'Underperforming Content', icon: 'TrendingDown', count: 4 },
    { id: 'ab-testing', label: 'A/B Testing', icon: 'TestTube', count: 2 },
    { id: 'content-gaps', label: 'Content Gaps', icon: 'Target', count: null },
    { id: 'seo-suggestions', label: 'SEO Suggestions', icon: 'Search', count: 8 },
    { id: 'implementation', label: 'Implementation', icon: 'Activity', count: null }
  ];

  const priorityOptions = [
    { value: 'all', label: 'All Priorities' },
    { value: 'high', label: 'High Priority' },
    { value: 'medium', label: 'Medium Priority' },
    { value: 'low', label: 'Low Priority' }
  ];

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'content', label: 'Content' },
    { value: 'seo', label: 'SEO' },
    { value: 'distribution', label: 'Distribution' },
    { value: 'technical', label: 'Technical' }
  ];

  const handleImplementRecommendation = async (recommendationId) => {
    // Simulate implementation process
    console.log('Implementing recommendation:', recommendationId);
    // In a real app, this would make an API call
    await new Promise(resolve => setTimeout(resolve, 2000));
  };

  const handleDismissRecommendation = (recommendationId) => {
    console.log('Dismissing recommendation:', recommendationId);
    // In a real app, this would update the recommendations list
  };

  const filteredRecommendations = recommendations?.filter(rec => {
    const matchesPriority = priorityFilter === 'all' || rec?.priority === priorityFilter;
    const matchesCategory = categoryFilter === 'all' || rec?.category === categoryFilter;
    return matchesPriority && matchesCategory;
  });

  const renderTabContent = () => {
    switch (activeTab) {
      case 'recommendations':
        return (
          <div className="space-y-6">
            {/* Filters */}
            <div className="bg-surface border border-border rounded-lg p-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
                <div className="flex items-center space-x-3">
                  <select
                    value={priorityFilter}
                    onChange={(e) => setPriorityFilter(e?.target?.value)}
                    className="px-3 py-2 bg-muted border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    {priorityOptions?.map(option => (
                      <option key={option?.value} value={option?.value}>{option?.label}</option>
                    ))}
                  </select>
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e?.target?.value)}
                    className="px-3 py-2 bg-muted border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    {categoryOptions?.map(option => (
                      <option key={option?.value} value={option?.value}>{option?.label}</option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center space-x-2 text-sm text-text-secondary">
                  <Icon name="Filter" size={16} />
                  <span>{filteredRecommendations?.length} recommendations</span>
                </div>
              </div>
            </div>
            {/* Recommendations List */}
            <div className="space-y-4">
              {filteredRecommendations?.map((recommendation) => (
                <RecommendationCard
                  key={recommendation?.id}
                  recommendation={recommendation}
                  onImplement={handleImplementRecommendation}
                  onDismiss={handleDismissRecommendation}
                />
              ))}
            </div>
          </div>
        );
      case 'ml-insights':
        return <MLInsightsPanel />;
      case 'underperforming':
        return <UnderperformingContentList />;
      case 'ab-testing':
        return <ABTestingDashboard />;
      case 'content-gaps':
        return <ContentGapAnalysis />;
      case 'seo-suggestions':
        return <SEOOptimizationSuggestions />;
      case 'implementation':
        return <ImplementationTracker />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        <div className="p-6">
          <Breadcrumb />
          <QuickActionToolbar />
          
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-3 rounded-lg" style={{backgroundColor: '#f5f1f1', color: '#472d2d'}}>
                <Icon name="Lightbulb" size={24} />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-text-primary">Content Optimization Recommendations</h1>
                <p className="text-text-secondary mt-1">
                  AI-powered insights and actionable suggestions to improve your content performance
                </p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-surface border border-border rounded-lg p-4 text-center" style={{borderLeft: '4px solid #472d2d'}}>
                <p className="text-2xl font-bold text-text-primary">{recommendations?.length}</p>
                <p className="text-sm text-text-secondary">Active Recommendations</p>
                <div className="px-2 py-1 text-xs rounded-full mt-1" style={{color: '#87a96b', backgroundColor: 'rgba(135, 169, 107, 0.1)'}}>
                  +3 new this week
                </div>
              </div>
              <div className="bg-surface border border-border rounded-lg p-4 text-center" style={{borderLeft: '4px solid #472d2d'}}>
                <p className="text-2xl font-bold" style={{color: '#cd853f'}}>
                  {recommendations?.filter(r => r?.priority === 'high')?.length}
                </p>
                <p className="text-sm text-text-secondary">High Priority</p>
                <div className="px-2 py-1 text-xs rounded-full mt-1" style={{color: '#cd853f', backgroundColor: 'rgba(205, 133, 63, 0.1)'}}>
                  Needs immediate attention
                </div>
              </div>
              <div className="bg-surface border border-border rounded-lg p-4 text-center" style={{borderLeft: '4px solid #472d2d'}}>
                <p className="text-2xl font-bold" style={{color: '#87a96b'}}>28</p>
                <p className="text-sm text-text-secondary">Implemented</p>
                <div className="px-2 py-1 text-xs rounded-full mt-1" style={{color: '#87a96b', backgroundColor: 'rgba(135, 169, 107, 0.1)'}}>
                  89% success rate
                </div>
              </div>
              <div className="bg-surface border border-border rounded-lg p-4 text-center" style={{borderLeft: '4px solid #472d2d'}}>
                <p className="text-2xl font-bold text-accent">+32%</p>
                <p className="text-sm text-text-secondary">Avg Improvement</p>
                <div className="px-2 py-1 text-xs rounded-full mt-1" style={{color: '#472d2d', backgroundColor: 'rgba(71, 45, 45, 0.1)'}}>
                  From implemented changes
                </div>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="bg-surface border border-border rounded-lg mb-6">
            <div className="border-b border-border">
              <nav className="flex space-x-1 p-1 overflow-x-auto">
                {tabs?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`flex items-center space-x-2 px-4 py-3 rounded-lg text-sm font-medium transition-smooth whitespace-nowrap ${
                      activeTab === tab?.id
                        ? 'text-white' :'text-text-secondary hover:text-text-primary hover:bg-muted'
                    }`}
                    style={activeTab === tab?.id ? {backgroundColor: '#472d2d'} : {}}
                  >
                    <Icon name={tab?.icon} size={16} />
                    <span>{tab?.label}</span>
                    {tab?.count && (
                      <span className={`px-1.5 py-0.5 text-xs rounded-full ${
                        activeTab === tab?.id
                          ? 'text-white' :'text-white'
                      }`}
                      style={activeTab === tab?.id 
                        ? {backgroundColor: '#6b4545'} 
                        : {backgroundColor: '#472d2d'}
                      }>
                        {tab?.count}
                      </span>
                    )}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Tab Content */}
          {renderTabContent()}
        </div>
      </main>
    </div>
  );
};

export default ContentOptimizationRecommendations;