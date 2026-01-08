import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const QuickActionToolbar = () => {
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [showMoreActions, setShowMoreActions] = useState(false);
  const location = useLocation();

  const getContextualActions = () => {
    const path = location?.pathname;
    
    const commonActions = [
      {
        id: 'refresh',
        label: 'Refresh Data',
        icon: 'RefreshCw',
        variant: 'ghost',
        onClick: () => console.log('Refreshing data...')
      },
      {
        id: 'export',
        label: 'Export',
        icon: 'Download',
        variant: 'outline',
        hasDropdown: true,
        onClick: () => setShowExportMenu(!showExportMenu)
      }
    ];

    const contextualActions = {
      '/dashboard-overview': [
        {
          id: 'customize',
          label: 'Customize Dashboard',
          icon: 'Settings',
          variant: 'outline',
          onClick: () => console.log('Customizing dashboard...')
        },
        {
          id: 'add-widget',
          label: 'Add Widget',
          icon: 'Plus',
          variant: 'default',
          onClick: () => console.log('Adding widget...')
        }
      ],
      '/content-performance-analytics': [
        {
          id: 'compare',
          label: 'Compare Periods',
          icon: 'GitCompare',
          variant: 'outline',
          onClick: () => console.log('Comparing periods...')
        },
        {
          id: 'create-report',
          label: 'Create Report',
          icon: 'FileText',
          variant: 'default',
          onClick: () => console.log('Creating report...')
        }
      ],
      '/multi-platform-content-tracking': [
        {
          id: 'sync-platforms',
          label: 'Sync Platforms',
          icon: 'RefreshCcw',
          variant: 'outline',
          onClick: () => console.log('Syncing platforms...')
        },
        {
          id: 'add-platform',
          label: 'Add Platform',
          icon: 'Plus',
          variant: 'default',
          onClick: () => console.log('Adding platform...')
        }
      ],
      '/roi-and-revenue-analytics': [
        {
          id: 'calculate-roi',
          label: 'Calculate ROI',
          icon: 'Calculator',
          variant: 'outline',
          onClick: () => console.log('Calculating ROI...')
        },
        {
          id: 'forecast',
          label: 'Generate Forecast',
          icon: 'TrendingUp',
          variant: 'default',
          onClick: () => console.log('Generating forecast...')
        }
      ],
      '/audience-engagement-analysis': [
        {
          id: 'segment-audience',
          label: 'Segment Audience',
          icon: 'Users',
          variant: 'outline',
          onClick: () => console.log('Segmenting audience...')
        },
        {
          id: 'engagement-report',
          label: 'Engagement Report',
          icon: 'BarChart3',
          variant: 'default',
          onClick: () => console.log('Creating engagement report...')
        }
      ],
      '/content-optimization-recommendations': [
        {
          id: 'apply-recommendations',
          label: 'Apply Selected',
          icon: 'Check',
          variant: 'default',
          onClick: () => console.log('Applying recommendations...')
        },
        {
          id: 'generate-new',
          label: 'Generate New',
          icon: 'Sparkles',
          variant: 'outline',
          onClick: () => console.log('Generating new recommendations...')
        }
      ],
      '/reports-and-export-center': [
        {
          id: 'schedule-report',
          label: 'Schedule Report',
          icon: 'Calendar',
          variant: 'outline',
          onClick: () => console.log('Scheduling report...')
        },
        {
          id: 'create-template',
          label: 'Create Template',
          icon: 'FileTemplate',
          variant: 'default',
          onClick: () => console.log('Creating template...')
        }
      ]
    };

    return [...commonActions, ...(contextualActions?.[path] || [])];
  };

  const exportOptions = [
    { label: 'Export as PDF', icon: 'FileText', onClick: () => console.log('Exporting as PDF...') },
    { label: 'Export as Excel', icon: 'FileSpreadsheet', onClick: () => console.log('Exporting as Excel...') },
    { label: 'Export as CSV', icon: 'FileDown', onClick: () => console.log('Exporting as CSV...') },
    { label: 'Export as Image', icon: 'Image', onClick: () => console.log('Exporting as Image...') }
  ];

  const moreActions = [
    { label: 'Share Dashboard', icon: 'Share2', onClick: () => console.log('Sharing dashboard...') },
    { label: 'Print View', icon: 'Printer', onClick: () => console.log('Opening print view...') },
    { label: 'Full Screen', icon: 'Maximize2', onClick: () => console.log('Entering full screen...') },
    { label: 'Help & Tips', icon: 'HelpCircle', onClick: () => console.log('Opening help...') }
  ];

  const actions = getContextualActions();
  const primaryActions = actions?.slice(0, 4);
  const secondaryActions = actions?.slice(4);

  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center space-x-3">
        {/* Primary Actions */}
        {primaryActions?.map((action) => (
          <div key={action?.id} className="relative">
            <Button
              variant={action?.variant}
              size="sm"
              onClick={action?.onClick}
              iconName={action?.icon}
              iconPosition="left"
              className="relative"
            >
              {action?.label}
            </Button>

            {/* Export Dropdown */}
            {action?.id === 'export' && showExportMenu && (
              <div className="absolute top-10 left-0 w-48 bg-surface border border-border rounded-lg shadow-elevated z-850 animate-fade-in">
                <div className="py-2">
                  {exportOptions?.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        option?.onClick();
                        setShowExportMenu(false);
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-text-primary hover:bg-muted transition-smooth flex items-center space-x-2"
                    >
                      <Icon name={option?.icon} size={16} />
                      <span>{option?.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}

        {/* More Actions */}
        {secondaryActions?.length > 0 && (
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowMoreActions(!showMoreActions)}
              iconName="MoreHorizontal"
            >
              More
            </Button>

            {showMoreActions && (
              <div className="absolute top-10 left-0 w-48 bg-surface border border-border rounded-lg shadow-elevated z-850 animate-fade-in">
                <div className="py-2">
                  {[...secondaryActions, ...moreActions]?.map((action, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        action?.onClick();
                        setShowMoreActions(false);
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-text-primary hover:bg-muted transition-smooth flex items-center space-x-2"
                    >
                      <Icon name={action?.icon} size={16} />
                      <span>{action?.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      {/* Quick Stats or Status */}
      <div className="flex items-center space-x-4 text-sm text-text-secondary">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span>Live Data</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Clock" size={14} />
          <span>Last updated: 2 min ago</span>
        </div>
      </div>
      {/* Click outside to close dropdowns */}
      {(showExportMenu || showMoreActions) && (
        <div 
          className="fixed inset-0 z-800" 
          onClick={() => {
            setShowExportMenu(false);
            setShowMoreActions(false);
          }}
        />
      )}
    </div>
  );
};

export default QuickActionToolbar;