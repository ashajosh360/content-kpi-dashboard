import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Sidebar = ({ isCollapsed = false, onToggle }) => {
  const [expandedSections, setExpandedSections] = useState(['analytics']);
  const location = useLocation();

  const navigationItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      path: '/dashboard-overview',
      icon: 'LayoutDashboard',
      tooltip: 'Central command center with real-time overview'
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: 'BarChart3',
      tooltip: 'Deep-dive analysis and performance tracking',
      children: [
        {
          id: 'content-performance',
          label: 'Content Performance',
          path: '/content-performance-analytics',
          icon: 'TrendingUp',
          tooltip: 'Detailed content performance metrics'
        },
        {
          id: 'multi-platform',
          label: 'Multi-Platform Tracking',
          path: '/multi-platform-content-tracking',
          icon: 'Globe',
          tooltip: 'Cross-platform content analysis'
        },
        {
          id: 'audience-engagement',
          label: 'Audience Engagement',
          path: '/audience-engagement-analysis',
          icon: 'Users',
          tooltip: 'User engagement and behavior analysis'
        },
        {
          id: 'roi-revenue',
          label: 'ROI & Revenue',
          path: '/roi-and-revenue-analytics',
          icon: 'DollarSign',
          tooltip: 'Revenue impact and ROI measurement'
        }
      ]
    },
    {
      id: 'optimization',
      label: 'Optimization',
      path: '/content-optimization-recommendations',
      icon: 'Lightbulb',
      tooltip: 'AI-powered recommendations for content improvement'
    },
    {
      id: 'reports',
      label: 'Reports',
      path: '/reports-and-export-center',
      icon: 'FileText',
      tooltip: 'Comprehensive reporting and export tools'
    }
  ];

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => 
      prev?.includes(sectionId) 
        ? prev?.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const isActiveItem = (path) => {
    return location?.pathname === path;
  };

  const isActiveSection = (item) => {
    if (item?.path) {
      return isActiveItem(item?.path);
    }
    if (item?.children) {
      return item?.children?.some(child => isActiveItem(child?.path));
    }
    return false;
  };

  const renderNavigationItem = (item, level = 0) => {
    const isActive = isActiveSection(item);
    const isExpanded = expandedSections?.includes(item?.id);
    const hasChildren = item?.children && item?.children?.length > 0;

    if (hasChildren) {
      return (
        <div key={item?.id} className="mb-1">
          <button
            onClick={() => toggleSection(item?.id)}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-smooth group ${
              isActive 
                ? 'bg-primary text-primary-foreground' 
                : 'text-text-primary hover:bg-muted hover:text-text-primary'
            }`}
            title={isCollapsed ? item?.tooltip : ''}
          >
            <div className="flex items-center space-x-3">
              <Icon 
                name={item?.icon} 
                size={18} 
                className={isActive ? 'text-primary-foreground' : 'text-text-secondary group-hover:text-text-primary'}
              />
              {!isCollapsed && (
                <span className="truncate">{item?.label}</span>
              )}
            </div>
            {!isCollapsed && (
              <Icon 
                name="ChevronDown" 
                size={16} 
                className={`transition-transform ${isExpanded ? 'rotate-180' : ''} ${
                  isActive ? 'text-primary-foreground' : 'text-text-secondary'
                }`}
              />
            )}
          </button>
          {!isCollapsed && isExpanded && (
            <div className="mt-1 ml-6 space-y-1">
              {item?.children?.map(child => renderNavigationItem(child, level + 1))}
            </div>
          )}
        </div>
      );
    }

    return (
      <Link
        key={item?.id}
        to={item?.path}
        className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-smooth group mb-1 ${
          isActive 
            ? 'bg-primary text-primary-foreground' 
            : 'text-text-primary hover:bg-muted hover:text-text-primary'
        }`}
        title={isCollapsed ? item?.tooltip : ''}
      >
        <Icon 
          name={item?.icon} 
          size={18} 
          className={isActive ? 'text-primary-foreground' : 'text-text-secondary group-hover:text-text-primary'}
        />
        {!isCollapsed && (
          <span className="truncate">{item?.label}</span>
        )}
      </Link>
    );
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className={`fixed left-0 top-16 h-[calc(100vh-4rem)] bg-surface border-r border-border z-900 transition-all duration-300 ${
        isCollapsed ? 'w-16' : 'w-60'
      } hidden lg:block`}>
        <div className="flex flex-col h-full">
          {/* Sidebar Toggle */}
          <div className="p-4 border-b border-border">
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggle}
              className="w-full justify-center"
            >
              <Icon name={isCollapsed ? "ChevronRight" : "ChevronLeft"} size={18} />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 overflow-y-auto">
            <div className="space-y-2">
              {navigationItems?.map(item => renderNavigationItem(item))}
            </div>
          </nav>

          {/* Footer */}
          {!isCollapsed && (
            <div className="p-4 border-t border-border">
              <div className="text-xs text-text-secondary">
                <p>ContentPulse Dashboard</p>
                <p className="mt-1">v2.1.0 • Aug 2025</p>
              </div>
            </div>
          )}
        </div>
      </aside>
      {/* Mobile Sidebar Overlay */}
      <div className={`fixed inset-0 z-900 lg:hidden ${isCollapsed ? 'pointer-events-none' : ''}`}>
        {/* Backdrop */}
        <div 
          className={`absolute inset-0 bg-black transition-opacity ${
            isCollapsed ? 'opacity-0' : 'opacity-50'
          }`}
          onClick={onToggle}
        />
        
        {/* Sidebar */}
        <aside className={`absolute left-0 top-0 h-full w-80 bg-surface border-r border-border transform transition-transform ${
          isCollapsed ? '-translate-x-full' : 'translate-x-0'
        }`}>
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Icon name="BarChart3" size={20} color="white" />
                </div>
                <span className="text-xl font-semibold text-text-primary">
                  ContentPulse
                </span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={onToggle}
              >
                <Icon name="X" size={20} />
              </Button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 overflow-y-auto">
              <div className="space-y-2">
                {navigationItems?.map(item => renderNavigationItem(item))}
              </div>
            </nav>

            {/* Footer */}
            <div className="p-4 border-t border-border">
              <div className="text-xs text-text-secondary">
                <p>ContentPulse Dashboard</p>
                <p className="mt-1">v2.1.0 • Aug 2025</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
};

export default Sidebar;