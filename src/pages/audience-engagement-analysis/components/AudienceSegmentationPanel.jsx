import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const AudienceSegmentationPanel = () => {
  const [activeSegment, setActiveSegment] = useState('behavior');
  const [showCreateSegment, setShowCreateSegment] = useState(false);
  const [newSegmentName, setNewSegmentName] = useState('');

  const behaviorSegments = [
    {
      id: 'high-engagement',
      name: 'High Engagement Users',
      description: 'Users with 80%+ engagement rate',
      count: 12450,
      percentage: 18,
      criteria: 'Engagement Rate ≥ 80%',
      avgSessionTime: '5:32',
      conversionRate: 12.5,
      color: 'bg-success'
    },
    {
      id: 'regular-readers',
      name: 'Regular Readers',
      description: 'Users who visit 3+ times per week',
      count: 18920,
      percentage: 27,
      criteria: 'Frequency ≥ 3 visits/week',
      avgSessionTime: '4:15',
      conversionRate: 8.3,
      color: 'bg-accent'
    },
    {
      id: 'casual-browsers',
      name: 'Casual Browsers',
      description: 'Users with low engagement but high reach',
      count: 25680,
      percentage: 37,
      criteria: 'Engagement Rate < 50%',
      avgSessionTime: '2:18',
      conversionRate: 3.2,
      color: 'bg-warning'
    },
    {
      id: 'new-visitors',
      name: 'New Visitors',
      description: 'First-time visitors in last 30 days',
      count: 12450,
      percentage: 18,
      criteria: 'First visit within 30 days',
      avgSessionTime: '1:45',
      conversionRate: 2.1,
      color: 'bg-secondary'
    }
  ];

  const demographicSegments = [
    {
      id: 'millennials',
      name: 'Millennials (25-40)',
      description: 'Tech-savvy professionals',
      count: 22100,
      percentage: 32,
      criteria: 'Age 25-40',
      topInterests: ['Technology', 'Business', 'Finance'],
      avgIncome: '$65,000',
      color: 'bg-accent'
    },
    {
      id: 'gen-z',
      name: 'Gen Z (18-24)',
      description: 'Digital natives and early adopters',
      count: 12450,
      percentage: 18,
      criteria: 'Age 18-24',
      topInterests: ['Social Media', 'Gaming', 'Entertainment'],
      avgIncome: '$35,000',
      color: 'bg-success'
    },
    {
      id: 'gen-x',
      name: 'Gen X (41-56)',
      description: 'Established professionals',
      count: 19320,
      percentage: 28,
      criteria: 'Age 41-56',
      topInterests: ['Business', 'Finance', 'Health'],
      avgIncome: '$85,000',
      color: 'bg-warning'
    },
    {
      id: 'boomers',
      name: 'Baby Boomers (57+)',
      description: 'Experienced decision makers',
      count: 15180,
      percentage: 22,
      criteria: 'Age 57+',
      topInterests: ['Health', 'Finance', 'Travel'],
      avgIncome: '$75,000',
      color: 'bg-secondary'
    }
  ];

  const engagementSegments = [
    {
      id: 'super-fans',
      name: 'Super Fans',
      description: 'Highly engaged advocates',
      count: 4830,
      percentage: 7,
      criteria: 'Engagement Score > 90',
      actions: ['Share', 'Comment', 'Subscribe'],
      influence: 'High',
      color: 'bg-success'
    },
    {
      id: 'active-participants',
      name: 'Active Participants',
      description: 'Regular content interactors',
      count: 15180,
      percentage: 22,
      criteria: 'Engagement Score 70-90',
      actions: ['Like', 'Comment', 'Share'],
      influence: 'Medium',
      color: 'bg-accent'
    },
    {
      id: 'passive-consumers',
      name: 'Passive Consumers',
      description: 'Content viewers with minimal interaction',
      count: 31050,
      percentage: 45,
      criteria: 'Engagement Score 30-70',
      actions: ['View', 'Like'],
      influence: 'Low',
      color: 'bg-warning'
    },
    {
      id: 'lurkers',
      name: 'Lurkers',
      description: 'Silent audience members',
      count: 17940,
      percentage: 26,
      criteria: 'Engagement Score < 30',
      actions: ['View'],
      influence: 'Very Low',
      color: 'bg-secondary'
    }
  ];

  const getCurrentSegments = () => {
    switch (activeSegment) {
      case 'behavior': return behaviorSegments;
      case 'demographics': return demographicSegments;
      case 'engagement': return engagementSegments;
      default: return behaviorSegments;
    }
  };

  const handleCreateSegment = () => {
    if (newSegmentName?.trim()) {
      console.log('Creating new segment:', newSegmentName);
      setNewSegmentName('');
      setShowCreateSegment(false);
    }
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">Audience Segmentation</h3>
          <p className="text-sm text-text-secondary mt-1">
            Create and analyze custom audience segments
          </p>
        </div>
        <Button
          variant="default"
          size="sm"
          iconName="Plus"
          iconPosition="left"
          onClick={() => setShowCreateSegment(true)}
        >
          Create Segment
        </Button>
      </div>
      {/* Segment Type Tabs */}
      <div className="flex items-center space-x-2 mb-6 bg-muted rounded-lg p-1">
        <Button
          variant={activeSegment === 'behavior' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveSegment('behavior')}
        >
          Behavior
        </Button>
        <Button
          variant={activeSegment === 'demographics' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveSegment('demographics')}
        >
          Demographics
        </Button>
        <Button
          variant={activeSegment === 'engagement' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveSegment('engagement')}
        >
          Engagement
        </Button>
      </div>
      {/* Segments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {getCurrentSegments()?.map((segment) => (
          <div key={segment?.id} className="border border-border rounded-lg p-4 hover:border-accent/50 transition-smooth">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className={`w-4 h-4 rounded-full ${segment?.color}`} />
                <div>
                  <h4 className="font-medium text-text-primary">{segment?.name}</h4>
                  <p className="text-sm text-text-secondary">{segment?.description}</p>
                </div>
              </div>
              <Button variant="ghost" size="icon">
                <Icon name="MoreHorizontal" size={16} />
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-3">
              <div>
                <div className="text-2xl font-bold text-text-primary">
                  {segment?.count?.toLocaleString()}
                </div>
                <div className="text-sm text-text-secondary">Users</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-text-primary">
                  {segment?.percentage}%
                </div>
                <div className="text-sm text-text-secondary">of Total</div>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-text-secondary">Criteria:</span>
                <span className="text-text-primary">{segment?.criteria}</span>
              </div>
              
              {segment?.avgSessionTime && (
                <div className="flex justify-between">
                  <span className="text-text-secondary">Avg. Session:</span>
                  <span className="text-text-primary">{segment?.avgSessionTime}</span>
                </div>
              )}
              
              {segment?.conversionRate && (
                <div className="flex justify-between">
                  <span className="text-text-secondary">Conversion:</span>
                  <span className="text-text-primary">{segment?.conversionRate}%</span>
                </div>
              )}
              
              {segment?.topInterests && (
                <div className="flex justify-between">
                  <span className="text-text-secondary">Top Interests:</span>
                  <span className="text-text-primary">{segment?.topInterests?.slice(0, 2)?.join(', ')}</span>
                </div>
              )}
              
              {segment?.actions && (
                <div className="flex justify-between">
                  <span className="text-text-secondary">Actions:</span>
                  <span className="text-text-primary">{segment?.actions?.slice(0, 2)?.join(', ')}</span>
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Icon name="Eye" size={14} className="mr-1" />
                View Details
              </Button>
              <Button variant="ghost" size="sm">
                <Icon name="Target" size={14} className="mr-1" />
                Target
              </Button>
            </div>
          </div>
        ))}
      </div>
      {/* Segment Performance Summary */}
      <div className="bg-muted rounded-lg p-4">
        <h4 className="font-medium text-text-primary mb-3">Segment Performance Overview</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-lg font-bold text-text-primary">
              {getCurrentSegments()?.reduce((acc, seg) => acc + seg?.count, 0)?.toLocaleString()}
            </div>
            <div className="text-sm text-text-secondary">Total Users</div>
          </div>
          <div>
            <div className="text-lg font-bold text-text-primary">
              {getCurrentSegments()?.length}
            </div>
            <div className="text-sm text-text-secondary">Active Segments</div>
          </div>
          <div>
            <div className="text-lg font-bold text-text-primary">
              {Math.round(getCurrentSegments()?.reduce((acc, seg) => acc + (seg?.conversionRate || 0), 0) / getCurrentSegments()?.length)}%
            </div>
            <div className="text-sm text-text-secondary">Avg. Conversion</div>
          </div>
          <div>
            <div className="text-lg font-bold text-success">
              +15%
            </div>
            <div className="text-sm text-text-secondary">Growth Rate</div>
          </div>
        </div>
      </div>
      {/* Create Segment Modal */}
      {showCreateSegment && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-1000">
          <div className="bg-surface border border-border rounded-lg p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-text-primary">Create New Segment</h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowCreateSegment(false)}
              >
                <Icon name="X" size={20} />
              </Button>
            </div>
            
            <div className="space-y-4">
              <Input
                label="Segment Name"
                type="text"
                placeholder="Enter segment name"
                value={newSegmentName}
                onChange={(e) => setNewSegmentName(e?.target?.value)}
              />
              
              <div className="flex items-center space-x-3">
                <Button
                  variant="default"
                  onClick={handleCreateSegment}
                  disabled={!newSegmentName?.trim()}
                >
                  Create Segment
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowCreateSegment(false)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AudienceSegmentationPanel;