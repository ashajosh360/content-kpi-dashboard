import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActions = ({ onAction }) => {
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [showCampaignModal, setShowCampaignModal] = useState(false);

  const quickActions = [
    {
      id: 'cross-publish',
      label: 'Cross-Platform Publish',
      icon: 'Share2',
      description: 'Publish content across multiple platforms',
      color: 'bg-primary',
      onClick: () => setShowPublishModal(true)
    },
    {
      id: 'create-campaign',
      label: 'Create Campaign',
      icon: 'Megaphone',
      description: 'Launch coordinated multi-platform campaign',
      color: 'bg-success',
      onClick: () => setShowCampaignModal(true)
    },
    {
      id: 'schedule-content',
      label: 'Schedule Content',
      icon: 'Calendar',
      description: 'Plan and schedule upcoming posts',
      color: 'bg-warning',
      onClick: () => onAction('schedule')
    },
    {
      id: 'sync-platforms',
      label: 'Sync All Platforms',
      icon: 'RefreshCcw',
      description: 'Refresh data from all connected platforms',
      color: 'bg-accent',
      onClick: () => onAction('sync')
    }
  ];

  const platforms = [
    { name: 'Facebook', icon: 'Facebook', connected: true },
    { name: 'Instagram', icon: 'Instagram', connected: true },
    { name: 'Twitter', icon: 'Twitter', connected: true },
    { name: 'LinkedIn', icon: 'Linkedin', connected: true },
    { name: 'YouTube', icon: 'Youtube', connected: false },
    { name: 'TikTok', icon: 'Music', connected: true }
  ];

  return (
    <>
      <div className="bg-surface border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-text-primary">Quick Actions</h3>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span className="text-sm text-text-secondary">All systems operational</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {quickActions?.map((action) => (
            <button
              key={action?.id}
              onClick={action?.onClick}
              className="flex items-start space-x-4 p-4 bg-muted rounded-lg hover:bg-background transition-smooth text-left group"
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${action?.color} group-hover:scale-105 transition-transform`}>
                <Icon name={action?.icon} size={20} color="white" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-text-primary mb-1">{action?.label}</h4>
                <p className="text-sm text-text-secondary">{action?.description}</p>
              </div>
              <Icon name="ChevronRight" size={16} className="text-text-secondary group-hover:text-text-primary transition-smooth" />
            </button>
          ))}
        </div>

        {/* Platform Status */}
        <div className="border-t border-border pt-6">
          <h4 className="text-sm font-medium text-text-primary mb-4">Platform Status</h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {platforms?.map((platform) => (
              <div
                key={platform?.name}
                className={`flex items-center space-x-2 p-3 rounded-lg border ${
                  platform?.connected 
                    ? 'border-success/20 bg-success/5' :'border-error/20 bg-error/5'
                }`}
              >
                <Icon name={platform?.icon} size={16} />
                <span className="text-sm font-medium text-text-primary flex-1">{platform?.name}</span>
                <div className={`w-2 h-2 rounded-full ${
                  platform?.connected ? 'bg-success' : 'bg-error'
                }`}></div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Cross-Platform Publish Modal */}
      {showPublishModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-1000">
          <div className="bg-surface border border-border rounded-lg p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-text-primary">Cross-Platform Publish</h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowPublishModal(false)}
              >
                <Icon name="X" size={16} />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">Content</label>
                <textarea
                  placeholder="What would you like to share?"
                  className="w-full p-3 bg-background border border-border rounded-lg text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                  rows={4}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">Select Platforms</label>
                <div className="space-y-2">
                  {platforms?.filter(p => p?.connected)?.map((platform) => (
                    <label key={platform?.name} className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-ring focus:ring-2"
                        defaultChecked
                      />
                      <Icon name={platform?.icon} size={16} />
                      <span className="text-sm text-text-primary">{platform?.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-3 pt-4">
                <Button
                  variant="default"
                  onClick={() => {
                    onAction('publish');
                    setShowPublishModal(false);
                  }}
                  className="flex-1"
                >
                  Publish Now
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    onAction('schedule');
                    setShowPublishModal(false);
                  }}
                  className="flex-1"
                >
                  Schedule
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Campaign Modal */}
      {showCampaignModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-1000">
          <div className="bg-surface border border-border rounded-lg p-6 w-full max-w-lg mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-text-primary">Create Campaign</h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowCampaignModal(false)}
              >
                <Icon name="X" size={16} />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">Campaign Name</label>
                <input
                  type="text"
                  placeholder="Enter campaign name"
                  className="w-full p-3 bg-background border border-border rounded-lg text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">Start Date</label>
                  <input
                    type="date"
                    className="w-full p-3 bg-background border border-border rounded-lg text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">End Date</label>
                  <input
                    type="date"
                    className="w-full p-3 bg-background border border-border rounded-lg text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">Campaign Type</label>
                <select className="w-full p-3 bg-background border border-border rounded-lg text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent">
                  <option>Product Launch</option>
                  <option>Brand Awareness</option>
                  <option>Lead Generation</option>
                  <option>Event Promotion</option>
                </select>
              </div>

              <div className="flex items-center space-x-3 pt-4">
                <Button
                  variant="default"
                  onClick={() => {
                    onAction('create-campaign');
                    setShowCampaignModal(false);
                  }}
                  className="flex-1"
                >
                  Create Campaign
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowCampaignModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default QuickActions;