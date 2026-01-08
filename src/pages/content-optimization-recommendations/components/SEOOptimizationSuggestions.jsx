import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SEOOptimizationSuggestions = () => {
  const [activeCategory, setActiveCategory] = useState('technical');

  const seoSuggestions = {
    technical: [
      {
        id: 1,
        title: "Improve Core Web Vitals",
        priority: "high",
        impact: "High",
        effort: "Medium",
        description: "Several pages have poor Largest Contentful Paint (LCP) scores affecting search rankings",
        issues: [
          "Homepage LCP: 4.2s (should be < 2.5s)",
          "Blog pages LCP: 3.8s average",
          "Large unoptimized images causing delays"
        ],
        recommendations: [
          "Optimize and compress hero images",
          "Implement lazy loading for below-fold content",
          "Use WebP format for images",
          "Enable browser caching"
        ],
        estimatedImprovement: "+15% organic traffic",
        timeToImplement: "2-3 days"
      },
      {
        id: 2,
        title: "Fix Mobile Usability Issues",
        priority: "high",
        impact: "High",
        effort: "Low",
        description: "Mobile usability problems detected on 12 pages affecting mobile search performance",
        issues: [
          "Text too small to read on mobile",
          "Clickable elements too close together",
          "Content wider than screen on some pages"
        ],
        recommendations: [
          "Increase font size to minimum 16px",
          "Add proper spacing between buttons",
          "Fix responsive design breakpoints",
          "Test on various mobile devices"
        ],
        estimatedImprovement: "+22% mobile traffic",
        timeToImplement: "1-2 days"
      },
      {
        id: 3,
        title: "Implement Structured Data",
        priority: "medium",
        impact: "Medium",
        effort: "Medium",
        description: "Missing structured data markup limiting rich snippet opportunities",
        issues: [
          "No Article schema on blog posts",
          "Missing FAQ schema on help pages",
          "No Organization schema on homepage"
        ],
        recommendations: [
          "Add Article schema to all blog posts",
          "Implement FAQ schema where applicable",
          "Add Organization and WebSite schema",
          "Test with Google\'s Rich Results Test"
        ],
        estimatedImprovement: "+8% CTR from search",
        timeToImplement: "3-4 days"
      }
    ],
    content: [
      {
        id: 4,
        title: "Optimize Title Tags and Meta Descriptions",
        priority: "high",
        impact: "High",
        effort: "Low",
        description: "Many pages have suboptimal title tags and meta descriptions affecting click-through rates",
        issues: [
          "15 pages with titles over 60 characters",
          "8 pages missing meta descriptions",
          "Duplicate title tags on 5 pages"
        ],
        recommendations: [
          "Rewrite long titles to under 60 characters",
          "Create compelling meta descriptions (150-160 chars)",
          "Ensure all titles are unique and descriptive",
          "Include target keywords naturally"
        ],
        estimatedImprovement: "+18% CTR from search",
        timeToImplement: "1 day"
      },
      {
        id: 5,
        title: "Improve Internal Linking Structure",
        priority: "medium",
        impact: "Medium",
        effort: "Medium",
        description: "Weak internal linking structure limiting page authority distribution and user navigation",
        issues: [
          "Many pages have fewer than 3 internal links",
          "Important pages not well-connected",
          "Missing contextual anchor text"
        ],
        recommendations: [
          "Add 3-5 relevant internal links per page",
          "Create topic clusters with pillar pages",
          "Use descriptive anchor text",
          "Link to related content naturally"
        ],
        estimatedImprovement: "+12% page views per session",
        timeToImplement: "2-3 days"
      },
      {
        id: 6,
        title: "Enhance Content Depth and Quality",
        priority: "medium",
        impact: "High",
        effort: "High",
        description: "Several high-potential pages have thin content that could be expanded for better rankings",
        issues: [
          "10 pages under 500 words",
          "Missing comprehensive coverage of topics",
          "Lack of expert insights and examples"
        ],
        recommendations: [
          "Expand thin content to 1000+ words",
          "Add practical examples and case studies",
          "Include expert quotes and insights",
          "Create comprehensive topic coverage"
        ],
        estimatedImprovement: "+25% organic traffic",
        timeToImplement: "1-2 weeks"
      }
    ],
    keywords: [
      {
        id: 7,
        title: "Target High-Opportunity Keywords",
        priority: "high",
        impact: "High",
        effort: "Medium",
        description: "Identified 25 high-value keywords with low competition that you're not targeting",
        issues: [
          "Missing content for high-volume keywords",
          "Competitors ranking for your potential keywords",
          "Keyword cannibalization on some pages"
        ],
        recommendations: [
          "Create content for 'react performance tips' (8.9K searches)",
          "Target 'javascript debugging tools' (5.2K searches)",
          "Optimize for 'web development best practices' (12K searches)",
          "Fix keyword cannibalization issues"
        ],
        estimatedImprovement: "+35% organic traffic",
        timeToImplement: "2-3 weeks"
      },
      {
        id: 8,
        title: "Optimize for Long-tail Keywords",
        priority: "medium",
        impact: "Medium",
        effort: "Low",
        description: "Opportunity to capture more specific, high-intent search queries",
        issues: [
          "Focus mainly on broad keywords",
          "Missing long-tail variations",
          "Not capturing question-based searches"
        ],
        recommendations: [
          "Target \'how to optimize react app performance'",
          "Create content for \'best javascript debugging tools 2025'",
          "Answer specific questions users are asking",
          "Use tools like AnswerThePublic for ideas"
        ],
        estimatedImprovement: "+20% qualified traffic",
        timeToImplement: "1 week"
      }
    ]
  };

  const categories = [
    { id: 'technical', label: 'Technical SEO', icon: 'Settings', count: 3 },
    { id: 'content', label: 'Content SEO', icon: 'FileText', count: 3 },
    { id: 'keywords', label: 'Keyword Strategy', icon: 'Search', count: 2 }
  ];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-error bg-red-50 border-red-200';
      case 'medium': return 'text-warning bg-amber-50 border-amber-200';
      case 'low': return 'text-success bg-green-50 border-green-200';
      default: return 'text-text-secondary bg-muted border-border';
    }
  };

  const getImpactColor = (impact) => {
    switch (impact?.toLowerCase()) {
      case 'high': return 'text-success';
      case 'medium': return 'text-warning';
      case 'low': return 'text-text-secondary';
      default: return 'text-text-secondary';
    }
  };

  const getEffortColor = (effort) => {
    switch (effort?.toLowerCase()) {
      case 'high': return 'text-error';
      case 'medium': return 'text-warning';
      case 'low': return 'text-success';
      default: return 'text-text-secondary';
    }
  };

  return (
    <div className="bg-surface border border-border rounded-lg">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-green-50 text-green-600 rounded-lg">
              <Icon name="Search" size={20} />
            </div>
            <h2 className="text-xl font-semibold text-text-primary">SEO Optimization Suggestions</h2>
          </div>
          <Button variant="outline" iconName="RefreshCw">
            Refresh Analysis
          </Button>
        </div>

        {/* Category Tabs */}
        <div className="flex space-x-1 bg-muted rounded-lg p-1">
          {categories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => setActiveCategory(category?.id)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-smooth ${
                activeCategory === category?.id
                  ? 'bg-surface text-text-primary shadow-sm'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon name={category?.icon} size={16} />
              <span className="hidden sm:block">{category?.label}</span>
              <span className="bg-accent text-white text-xs px-1.5 py-0.5 rounded-full">
                {category?.count}
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="p-6">
        <div className="space-y-6">
          {seoSuggestions?.[activeCategory]?.map((suggestion) => (
            <div key={suggestion?.id} className="bg-muted rounded-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-text-primary">{suggestion?.title}</h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getPriorityColor(suggestion?.priority)}`}>
                      {suggestion?.priority?.toUpperCase()} PRIORITY
                    </span>
                  </div>
                  <p className="text-text-secondary mb-3">{suggestion?.description}</p>
                  
                  {/* Impact and Effort Indicators */}
                  <div className="flex items-center space-x-6 mb-4">
                    <div className="flex items-center space-x-2">
                      <Icon name="TrendingUp" size={16} className={getImpactColor(suggestion?.impact)} />
                      <span className="text-sm text-text-secondary">Impact:</span>
                      <span className={`text-sm font-medium ${getImpactColor(suggestion?.impact)}`}>
                        {suggestion?.impact}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Icon name="Clock" size={16} className={getEffortColor(suggestion?.effort)} />
                      <span className="text-sm text-text-secondary">Effort:</span>
                      <span className={`text-sm font-medium ${getEffortColor(suggestion?.effort)}`}>
                        {suggestion?.effort}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Icon name="Calendar" size={16} className="text-text-secondary" />
                      <span className="text-sm text-text-secondary">{suggestion?.timeToImplement}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Issues and Recommendations */}
              <div className="grid md:grid-cols-2 gap-6 mb-4">
                <div>
                  <h4 className="font-medium text-text-primary mb-3 flex items-center">
                    <Icon name="AlertTriangle" size={16} className="text-warning mr-2" />
                    Issues Identified
                  </h4>
                  <ul className="space-y-2">
                    {suggestion?.issues?.map((issue, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm text-text-secondary">
                        <Icon name="X" size={12} className="text-error mt-1 flex-shrink-0" />
                        <span>{issue}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-text-primary mb-3 flex items-center">
                    <Icon name="CheckCircle2" size={16} className="text-success mr-2" />
                    Recommended Actions
                  </h4>
                  <ul className="space-y-2">
                    {suggestion?.recommendations?.map((rec, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm text-text-secondary">
                        <Icon name="ArrowRight" size={12} className="text-success mt-1 flex-shrink-0" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Expected Results */}
              <div className="bg-surface rounded-lg p-4 mb-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Target" size={16} className="text-success" />
                  <span className="font-medium text-text-primary">Expected Results</span>
                </div>
                <p className="text-success font-medium">{suggestion?.estimatedImprovement}</p>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-3">
                <Button variant="default" size="sm" iconName="Play" iconPosition="left">
                  Start Implementation
                </Button>
                <Button variant="outline" size="sm" iconName="FileText" iconPosition="left">
                  Create Task
                </Button>
                <Button variant="ghost" size="sm" iconName="BookmarkPlus" iconPosition="left">
                  Save for Later
                </Button>
                <Button variant="ghost" size="sm" iconName="ExternalLink" iconPosition="left">
                  Learn More
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SEOOptimizationSuggestions;