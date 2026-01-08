import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showAnalyticsMenu, setShowAnalyticsMenu] = useState(false);
  const location = useLocation();

  const notifications = [
    { id: 1, title: 'Content Performance Alert', message: 'Your latest blog post is trending up 25%', time: '2 min ago', type: 'success' },
    { id: 2, title: 'ROI Milestone Reached', message: 'Q3 content ROI exceeded target by 15%', time: '1 hour ago', type: 'success' },
    { id: 3, title: 'Engagement Drop', message: 'Social media engagement down 8% this week', time: '3 hours ago', type: 'warning' }
  ];

  const navigationItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      path: '/dashboard-overview',
      icon: 'LayoutDashboard',
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: 'BarChart3',
      children: [
        {
          id: 'content-performance',
          label: 'Content Performance',
          path: '/content-performance-analytics',
          icon: 'TrendingUp',
        },
        {
          id: 'multi-platform',
          label: 'Multi-Platform Tracking',
          path: '/multi-platform-content-tracking',
          icon: 'Globe',
        },
        {
          id: 'audience-engagement',
          label: 'Audience Engagement',
          path: '/audience-engagement-analysis',
          icon: 'Users',
        },
        {
          id: 'roi-revenue',
          label: 'ROI & Revenue',
          path: '/roi-and-revenue-analytics',
          icon: 'DollarSign',
        }
      ]
    },
    {
      id: 'optimization',
      label: 'Optimization',
      path: '/content-optimization-recommendations',
      icon: 'Lightbulb',
    },
    {
      id: 'reports',
      label: 'Reports',
      path: '/reports-and-export-center',
      icon: 'FileText',
    }
  ];

  const handleSearch = (e) => {
    e?.preventDefault();
    if (searchQuery?.trim()) {
      console.log('Searching for:', searchQuery);
    }
  };

  const handleNotificationClick = () => {
    setShowNotifications(!showNotifications);
    setShowUserMenu(false);
    setShowAnalyticsMenu(false);
  };

  const handleUserMenuClick = () => {
    setShowUserMenu(!showUserMenu);
    setShowNotifications(false);
    setShowAnalyticsMenu(false);
  };

  const handleAnalyticsClick = () => {
    setShowAnalyticsMenu(!showAnalyticsMenu);
    setShowNotifications(false);
    setShowUserMenu(false);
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

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success': return 'TrendingUp';
      case 'warning': return 'AlertTriangle';
      case 'error': return 'AlertCircle';
      default: return 'Bell';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'success': return 'text-success';
      case 'warning': return 'text-warning';
      case 'error': return 'text-error';
      default: return 'text-accent';
    }
  };

  // Close dropdowns when clicking outside
  React.useEffect(() => {
    const handleClickOutside = () => {
      setShowNotifications(false);
      setShowUserMenu(false);
      setShowAnalyticsMenu(false);
    };

    if (showNotifications || showUserMenu || showAnalyticsMenu) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [showNotifications, showUserMenu, showAnalyticsMenu]);

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-surface border-b border-border z-1000">
      <div className="flex items-center justify-between h-full px-4">
        {/* Left Section - Logo */}
        <div className="flex items-center space-x-4">
          <Link to="/dashboard-overview" className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="BarChart3" size={20} color="white" />
            </div>
            <span className="text-xl font-semibold text-text-primary hidden sm:block">
              ContentPulse
            </span>
          </Link>
        </div>

        {/* Center Section - Navigation Menu */}
        <div className="hidden lg:flex items-center space-x-1">
          {navigationItems?.map((item) => {
            if (item?.children) {
              return (
                <div key={item?.id} className="relative">
                  <button
                    onClick={(e) => {
                      e?.stopPropagation();
                      handleAnalyticsClick();
                    }}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-smooth ${
                      isActiveSection(item)
                        ? 'bg-primary text-primary-foreground'
                        : 'text-text-primary hover:bg-muted hover:text-text-primary'
                    }`}
                  >
                    <Icon 
                      name={item?.icon} 
                      size={16} 
                      className={isActiveSection(item) ? 'text-primary-foreground' : 'text-text-secondary'}
                    />
                    <span>{item?.label}</span>
                    <Icon 
                      name="ChevronDown" 
                      size={14} 
                      className={`transition-transform ${showAnalyticsMenu ? 'rotate-180' : ''} ${
                        isActiveSection(item) ? 'text-primary-foreground' : 'text-text-secondary'
                      }`}
                    />
                  </button>
                  {/* Analytics Dropdown */}
                  {showAnalyticsMenu && (
                    <div className="absolute top-12 left-0 w-56 bg-surface border border-border rounded-lg shadow-elevated z-950 animate-fade-in">
                      <div className="py-2">
                        {item?.children?.map((child) => (
                          <Link
                            key={child?.id}
                            to={child?.path}
                            className={`flex items-center space-x-3 px-4 py-2 text-sm transition-smooth ${
                              isActiveItem(child?.path)
                                ? 'bg-primary text-primary-foreground'
                                : 'text-text-primary hover:bg-muted'
                            }`}
                            onClick={() => setShowAnalyticsMenu(false)}
                          >
                            <Icon 
                              name={child?.icon} 
                              size={16} 
                              className={isActiveItem(child?.path) ? 'text-primary-foreground' : 'text-text-secondary'}
                            />
                            <span>{child?.label}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item?.id}
                to={item?.path}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-smooth ${
                  isActiveItem(item?.path)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-text-primary hover:bg-muted hover:text-text-primary'
                }`}
              >
                <Icon 
                  name={item?.icon} 
                  size={16} 
                  className={isActiveItem(item?.path) ? 'text-primary-foreground' : 'text-text-secondary'}
                />
                <span>{item?.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Right Section - Search, Actions and User */}
        <div className="flex items-center space-x-2">
          {/* Search */}
          <div className="hidden md:block">
            <form onSubmit={handleSearch} className="relative">
              <div className="relative">
                <Icon
                  name="Search"
                  size={16}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary"
                />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e?.target?.value)}
                  className="w-48 pl-10 pr-4 py-2 bg-muted border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-smooth"
                />
              </div>
            </form>
          </div>

          {/* Mobile Search */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
          >
            <Icon name="Search" size={20} />
          </Button>

          {/* Notifications */}
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              onClick={(e) => {
                e?.stopPropagation();
                handleNotificationClick();
              }}
              className="relative"
            >
              <Icon name="Bell" size={20} />
              {notifications?.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-error text-white text-xs rounded-full flex items-center justify-center">
                  {notifications?.length}
                </span>
              )}
            </Button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 top-12 w-80 bg-surface border border-border rounded-lg shadow-elevated z-950 animate-fade-in">
                <div className="p-4 border-b border-border">
                  <h3 className="font-medium text-text-primary">Notifications</h3>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications?.map((notification) => (
                    <div key={notification?.id} className="p-4 border-b border-border last:border-b-0 hover:bg-muted transition-smooth cursor-pointer">
                      <div className="flex items-start space-x-3">
                        <Icon
                          name={getNotificationIcon(notification?.type)}
                          size={16}
                          className={getNotificationColor(notification?.type)}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-text-primary truncate">
                            {notification?.title}
                          </p>
                          <p className="text-sm text-text-secondary mt-1">
                            {notification?.message}
                          </p>
                          <p className="text-xs text-text-secondary mt-2">
                            {notification?.time}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 border-t border-border">
                  <Button variant="ghost" size="sm" className="w-full">
                    View All Notifications
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* User Menu */}
          <div className="relative">
            <Button
              variant="ghost"
              onClick={(e) => {
                e?.stopPropagation();
                handleUserMenuClick();
              }}
              className="flex items-center space-x-2 px-3"
            >
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Icon name="User" size={16} color="white" />
              </div>
              <span className="text-sm font-medium text-text-primary hidden sm:block">
                Sarah Chen
              </span>
              <Icon name="ChevronDown" size={16} className="text-text-secondary hidden sm:block" />
            </Button>

            {/* User Dropdown */}
            {showUserMenu && (
              <div className="absolute right-0 top-12 w-56 bg-surface border border-border rounded-lg shadow-elevated z-950 animate-fade-in">
                <div className="p-3 border-b border-border">
                  <p className="text-sm font-medium text-text-primary">Sarah Chen</p>
                  <p className="text-xs text-text-secondary">sarah.chen@company.com</p>
                </div>
                <div className="py-2">
                  <button className="w-full px-4 py-2 text-left text-sm text-text-primary hover:bg-muted transition-smooth flex items-center space-x-2">
                    <Icon name="User" size={16} />
                    <span>Profile Settings</span>
                  </button>
                  <button className="w-full px-4 py-2 text-left text-sm text-text-primary hover:bg-muted transition-smooth flex items-center space-x-2">
                    <Icon name="Settings" size={16} />
                    <span>Preferences</span>
                  </button>
                  <button className="w-full px-4 py-2 text-left text-sm text-text-primary hover:bg-muted transition-smooth flex items-center space-x-2">
                    <Icon name="HelpCircle" size={16} />
                    <span>Help & Support</span>
                  </button>
                </div>
                <div className="py-2 border-t border-border">
                  <button className="w-full px-4 py-2 text-left text-sm text-error hover:bg-muted transition-smooth flex items-center space-x-2">
                    <Icon name="LogOut" size={16} />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;