import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const UserJourneyMapping = () => {
  const [selectedJourney, setSelectedJourney] = useState('discovery');
  const [viewMode, setViewMode] = useState('flow');

  const journeyStages = {
    discovery: [
      {
        stage: 'Awareness',
        icon: 'Eye',
        users: 45200,
        dropoff: 0,
        avgTime: '0:45',
        sources: ['Organic Search', 'Social Media', 'Direct'],
        content: ['Blog Posts', 'Social Content', 'Videos'],
        actions: ['Page View', 'Scroll', 'Time on Page']
      },
      {
        stage: 'Interest',
        icon: 'MousePointer',
        users: 32400,
        dropoff: 28,
        avgTime: '2:15',
        sources: ['Internal Links', 'Related Content'],
        content: ['Detailed Articles', 'Case Studies', 'Guides'],
        actions: ['Click', 'Read', 'Bookmark']
      },
      {
        stage: 'Consideration',
        icon: 'Search',
        users: 18900,
        dropoff: 42,
        avgTime: '4:30',
        sources: ['Newsletter', 'Email Campaign'],
        content: ['Comparison Guides', 'Reviews', 'Demos'],
        actions: ['Compare', 'Download', 'Contact']
      },
      {
        stage: 'Conversion',
        icon: 'ShoppingCart',
        users: 8450,
        dropoff: 55,
        avgTime: '6:45',
        sources: ['Direct', 'Email'],
        content: ['Product Pages', 'Pricing', 'Testimonials'],
        actions: ['Purchase', 'Subscribe', 'Sign Up']
      },
      {
        stage: 'Retention',
        icon: 'Repeat',
        users: 6200,
        dropoff: 27,
        avgTime: '3:20',
        sources: ['Direct', 'App', 'Email'],
        content: ['User Dashboard', 'Support', 'Updates'],
        actions: ['Login', 'Use Features', 'Engage']
      }
    ],
    engagement: [
      {
        stage: 'First Visit',
        icon: 'UserPlus',
        users: 25600,
        dropoff: 0,
        avgTime: '1:30',
        sources: ['Organic Search', 'Social Media'],
        content: ['Landing Pages', 'Blog Posts'],
        actions: ['Page View', 'Bounce', 'Continue']
      },
      {
        stage: 'Content Consumption',
        icon: 'BookOpen',
        users: 18200,
        dropoff: 29,
        avgTime: '3:45',
        sources: ['Internal Navigation'],
        content: ['Articles', 'Videos', 'Resources'],
        actions: ['Read', 'Watch', 'Share']
      },
      {
        stage: 'Active Engagement',
        icon: 'MessageCircle',
        users: 12800,
        dropoff: 30,
        avgTime: '5:20',
        sources: ['Community', 'Comments'],
        content: ['Interactive Content', 'Forums'],
        actions: ['Comment', 'Like', 'Subscribe']
      },
      {
        stage: 'Advocacy',
        icon: 'Share2',
        users: 4500,
        dropoff: 65,
        avgTime: '2:10',
        sources: ['Social Sharing'],
        content: ['Shareable Content', 'Reviews'],
        actions: ['Share', 'Recommend', 'Review']
      }
    ]
  };

  const conversionTouchpoints = [
    {
      touchpoint: 'Blog Post',
      influence: 85,
      conversions: 1250,
      position: 'First Touch',
      avgValue: '$45'
    },
    {
      touchpoint: 'Email Campaign',
      influence: 72,
      conversions: 890,
      position: 'Mid Journey',
      avgValue: '$67'
    },
    {
      touchpoint: 'Product Demo',
      influence: 95,
      conversions: 650,
      position: 'Last Touch',
      avgValue: '$125'
    },
    {
      touchpoint: 'Social Proof',
      influence: 68,
      conversions: 420,
      position: 'Supporting',
      avgValue: '$38'
    }
  ];

  const getCurrentJourney = () => journeyStages?.[selectedJourney] || journeyStages?.discovery;

  const getStageColor = (index, total) => {
    const intensity = (total - index) / total;
    if (intensity > 0.8) return 'bg-success';
    if (intensity > 0.6) return 'bg-accent';
    if (intensity > 0.4) return 'bg-warning';
    return 'bg-error';
  };

  const getDropoffColor = (dropoff) => {
    if (dropoff < 20) return 'text-success';
    if (dropoff < 40) return 'text-warning';
    return 'text-error';
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">User Journey Mapping</h3>
          <p className="text-sm text-text-secondary mt-1">
            Trace content discovery paths and conversion touchpoints
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant={selectedJourney === 'discovery' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setSelectedJourney('discovery')}
          >
            Discovery Journey
          </Button>
          <Button
            variant={selectedJourney === 'engagement' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setSelectedJourney('engagement')}
          >
            Engagement Journey
          </Button>
        </div>
      </div>
      {/* Journey Flow Visualization */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-md font-medium text-text-primary">Journey Flow</h4>
          <div className="flex items-center space-x-2">
            <Button
              variant={viewMode === 'flow' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('flow')}
            >
              Flow View
            </Button>
            <Button
              variant={viewMode === 'detailed' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('detailed')}
            >
              Detailed View
            </Button>
          </div>
        </div>

        <div className="relative">
          {/* Journey Stages */}
          <div className="flex items-center justify-between mb-6 overflow-x-auto pb-4">
            {getCurrentJourney()?.map((stage, index) => (
              <div key={index} className="flex flex-col items-center min-w-0 flex-1">
                {/* Stage Icon and Name */}
                <div className={`w-12 h-12 rounded-full ${getStageColor(index, getCurrentJourney()?.length)} flex items-center justify-center mb-2`}>
                  <Icon name={stage?.icon} size={20} color="white" />
                </div>
                <div className="text-sm font-medium text-text-primary text-center mb-1">
                  {stage?.stage}
                </div>
                
                {/* User Count */}
                <div className="text-lg font-bold text-text-primary">
                  {stage?.users?.toLocaleString()}
                </div>
                <div className="text-xs text-text-secondary">users</div>
                
                {/* Dropoff Rate */}
                {stage?.dropoff > 0 && (
                  <div className={`text-sm font-medium mt-1 ${getDropoffColor(stage?.dropoff)}`}>
                    -{stage?.dropoff}%
                  </div>
                )}
                
                {/* Connection Arrow */}
                {index < getCurrentJourney()?.length - 1 && (
                  <div className="absolute top-6 left-1/2 transform -translate-y-1/2 w-full flex items-center justify-center pointer-events-none">
                    <div className="w-8 h-0.5 bg-border ml-6"></div>
                    <Icon name="ChevronRight" size={16} className="text-text-secondary ml-2" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Detailed Stage Information */}
          {viewMode === 'detailed' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {getCurrentJourney()?.map((stage, index) => (
                <div key={index} className="bg-muted rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-3">
                    <Icon name={stage?.icon} size={16} className="text-accent" />
                    <h5 className="font-medium text-text-primary">{stage?.stage}</h5>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-text-secondary">Avg. Time:</span>
                      <span className="text-text-primary ml-2">{stage?.avgTime}</span>
                    </div>
                    <div>
                      <span className="text-text-secondary">Top Sources:</span>
                      <div className="text-text-primary mt-1">
                        {stage?.sources?.slice(0, 2)?.map((source, idx) => (
                          <span key={idx} className="inline-block bg-surface px-2 py-1 rounded text-xs mr-1 mb-1">
                            {source}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="text-text-secondary">Content Types:</span>
                      <div className="text-text-primary mt-1">
                        {stage?.content?.slice(0, 2)?.map((content, idx) => (
                          <span key={idx} className="inline-block bg-surface px-2 py-1 rounded text-xs mr-1 mb-1">
                            {content}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="text-text-secondary">Key Actions:</span>
                      <div className="text-text-primary mt-1">
                        {stage?.actions?.map((action, idx) => (
                          <span key={idx} className="inline-block bg-surface px-2 py-1 rounded text-xs mr-1 mb-1">
                            {action}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      {/* Conversion Touchpoints */}
      <div>
        <h4 className="text-md font-medium text-text-primary mb-4">Conversion Touchpoints</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {conversionTouchpoints?.map((touchpoint, index) => (
            <div key={index} className="bg-muted rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h5 className="font-medium text-text-primary">{touchpoint?.touchpoint}</h5>
                <span className="text-xs bg-surface px-2 py-1 rounded text-text-secondary">
                  {touchpoint?.position}
                </span>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-text-secondary">Influence:</span>
                  <span className="text-sm font-medium text-text-primary">{touchpoint?.influence}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-text-secondary">Conversions:</span>
                  <span className="text-sm font-medium text-text-primary">{touchpoint?.conversions}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-text-secondary">Avg. Value:</span>
                  <span className="text-sm font-medium text-success">{touchpoint?.avgValue}</span>
                </div>
              </div>
              
              {/* Influence Bar */}
              <div className="mt-3">
                <div className="w-full bg-surface rounded-full h-2">
                  <div 
                    className="bg-accent h-2 rounded-full transition-smooth"
                    style={{ width: `${touchpoint?.influence}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Journey Insights */}
      <div className="mt-6 bg-muted rounded-lg p-4">
        <h4 className="font-medium text-text-primary mb-3">Journey Insights</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-bold text-text-primary">
              {Math.round((getCurrentJourney()?.[getCurrentJourney()?.length - 1]?.users / getCurrentJourney()?.[0]?.users) * 100)}%
            </div>
            <div className="text-sm text-text-secondary">Overall Conversion Rate</div>
          </div>
          <div>
            <div className="text-lg font-bold text-text-primary">
              {getCurrentJourney()?.length}
            </div>
            <div className="text-sm text-text-secondary">Journey Stages</div>
          </div>
          <div>
            <div className="text-lg font-bold text-text-primary">
              {Math.round(getCurrentJourney()?.reduce((acc, stage) => acc + parseFloat(stage?.avgTime?.split(':')?.[0]) * 60 + parseFloat(stage?.avgTime?.split(':')?.[1]), 0) / getCurrentJourney()?.length)}m
            </div>
            <div className="text-sm text-text-secondary">Avg. Journey Time</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserJourneyMapping;