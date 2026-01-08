import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const Breadcrumb = () => {
  const location = useLocation();
  
  const pathMap = {
    '/dashboard-overview': { label: 'Dashboard Overview', parent: null },
    '/content-performance-analytics': { label: 'Content Performance Analytics', parent: 'Analytics' },
    '/multi-platform-content-tracking': { label: 'Multi-Platform Content Tracking', parent: 'Analytics' },
    '/roi-and-revenue-analytics': { label: 'ROI & Revenue Analytics', parent: 'Analytics' },
    '/audience-engagement-analysis': { label: 'Audience Engagement Analysis', parent: 'Analytics' },
    '/content-optimization-recommendations': { label: 'Content Optimization Recommendations', parent: null },
    '/reports-and-export-center': { label: 'Reports & Export Center', parent: null }
  };

  const currentPath = pathMap?.[location?.pathname];
  
  if (!currentPath) {
    return null;
  }

  const breadcrumbItems = [];
  
  // Add home/dashboard
  breadcrumbItems?.push({
    label: 'Dashboard',
    path: '/dashboard-overview',
    isActive: false
  });

  // Add parent section if exists
  if (currentPath?.parent) {
    breadcrumbItems?.push({
      label: currentPath?.parent,
      path: null,
      isActive: false
    });
  }

  // Add current page (only if not dashboard overview)
  if (location?.pathname !== '/dashboard-overview') {
    breadcrumbItems?.push({
      label: currentPath?.label,
      path: location?.pathname,
      isActive: true
    });
  }

  return (
    <nav className="flex items-center space-x-2 text-sm text-text-secondary mb-6" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2">
        {breadcrumbItems?.map((item, index) => (
          <li key={index} className="flex items-center space-x-2">
            {index > 0 && (
              <Icon name="ChevronRight" size={14} className="text-text-secondary" />
            )}
            {item?.isActive ? (
              <span className="text-text-primary font-medium" aria-current="page">
                {item?.label}
              </span>
            ) : item?.path ? (
              <Link 
                to={item?.path} 
                className="hover:text-text-primary transition-smooth"
                aria-label={`Go to ${item?.label}`}
              >
                {item?.label}
              </Link>
            ) : (
              <span className="text-text-secondary">
                {item?.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;