import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const ContentTable = ({ filters }) => {
  const [selectedItems, setSelectedItems] = useState([]);
  const [expandedRows, setExpandedRows] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: 'publishDate', direction: 'desc' });

  const contentData = [
    {
      id: 1,
      title: "10 Essential React Hooks Every Developer Should Know",
      type: "Blog Post",
      platform: "Website",
      publishDate: "2025-08-20",
      views: 15420,
      engagementRate: 8.5,
      conversionRate: 3.2,
      revenue: 1250.00,
      status: "Published",
      author: "Sarah Chen",
      tags: ["React", "JavaScript", "Web Development"],
      trafficSources: {
        organic: 65,
        social: 20,
        direct: 10,
        referral: 5
      },
      demographics: {
        age: { "18-24": 15, "25-34": 45, "35-44": 30, "45+": 10 },
        location: { "US": 60, "UK": 15, "Canada": 10, "Other": 15 }
      }
    },
    {
      id: 2,
      title: "Building Scalable Web Applications with Next.js",
      type: "Video",
      platform: "YouTube",
      publishDate: "2025-08-18",
      views: 8930,
      engagementRate: 12.3,
      conversionRate: 5.8,
      revenue: 2100.00,
      status: "Published",
      author: "Mike Rodriguez",
      tags: ["Next.js", "React", "Performance"],
      trafficSources: {
        organic: 45,
        social: 35,
        direct: 15,
        referral: 5
      },
      demographics: {
        age: { "18-24": 25, "25-34": 50, "35-44": 20, "45+": 5 },
        location: { "US": 55, "UK": 20, "Canada": 12, "Other": 13 }
      }
    },
    {
      id: 3,
      title: "The Future of AI in Content Marketing",
      type: "Blog Post",
      platform: "Website",
      publishDate: "2025-08-15",
      views: 22150,
      engagementRate: 6.8,
      conversionRate: 2.9,
      revenue: 890.00,
      status: "Published",
      author: "Emma Thompson",
      tags: ["AI", "Marketing", "Content Strategy"],
      trafficSources: {
        organic: 70,
        social: 15,
        direct: 10,
        referral: 5
      },
      demographics: {
        age: { "18-24": 10, "25-34": 40, "35-44": 35, "45+": 15 },
        location: { "US": 50, "UK": 18, "Canada": 15, "Other": 17 }
      }
    },
    {
      id: 4,
      title: "Social Media Strategy for 2025",
      type: "Infographic",
      platform: "Instagram",
      publishDate: "2025-08-12",
      views: 45200,
      engagementRate: 15.2,
      conversionRate: 4.1,
      revenue: 3200.00,
      status: "Published",
      author: "David Kim",
      tags: ["Social Media", "Strategy", "Marketing"],
      trafficSources: {
        organic: 30,
        social: 60,
        direct: 5,
        referral: 5
      },
      demographics: {
        age: { "18-24": 35, "25-34": 40, "35-44": 20, "45+": 5 },
        location: { "US": 45, "UK": 25, "Canada": 15, "Other": 15 }
      }
    },
    {
      id: 5,
      title: "Email Marketing Best Practices",
      type: "Email Campaign",
      platform: "Email",
      publishDate: "2025-08-10",
      views: 12800,
      engagementRate: 9.7,
      conversionRate: 7.2,
      revenue: 4500.00,
      status: "Published",
      author: "Lisa Wang",
      tags: ["Email Marketing", "Conversion", "Strategy"],
      trafficSources: {
        organic: 0,
        social: 10,
        direct: 85,
        referral: 5
      },
      demographics: {
        age: { "18-24": 20, "25-34": 35, "35-44": 30, "45+": 15 },
        location: { "US": 65, "UK": 12, "Canada": 13, "Other": 10 }
      }
    }
  ];

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig?.key === key && sortConfig?.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedItems(contentData?.map(item => item?.id));
    } else {
      setSelectedItems([]);
    }
  };

  const handleSelectItem = (id, checked) => {
    if (checked) {
      setSelectedItems([...selectedItems, id]);
    } else {
      setSelectedItems(selectedItems?.filter(itemId => itemId !== id));
    }
  };

  const toggleRowExpansion = (id) => {
    if (expandedRows?.includes(id)) {
      setExpandedRows(expandedRows?.filter(rowId => rowId !== id));
    } else {
      setExpandedRows([...expandedRows, id]);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Published': return 'text-success';
      case 'Draft': return 'text-warning';
      case 'Archived': return 'text-text-secondary';
      default: return 'text-text-primary';
    }
  };

  const getPerformanceColor = (rate, type) => {
    if (type === 'engagement') {
      if (rate >= 10) return 'text-success';
      if (rate >= 5) return 'text-warning';
      return 'text-error';
    }
    if (type === 'conversion') {
      if (rate >= 5) return 'text-success';
      if (rate >= 3) return 'text-warning';
      return 'text-error';
    }
    return 'text-text-primary';
  };

  const getSortIcon = (key) => {
    if (sortConfig?.key !== key) return 'ArrowUpDown';
    return sortConfig?.direction === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000)?.toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000)?.toFixed(1) + 'K';
    return num?.toString();
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(amount);
  };

  return (
    <div className="bg-surface border border-border rounded-lg overflow-hidden">
      {/* Bulk Actions */}
      {selectedItems?.length > 0 && (
        <div className="bg-accent/10 border-b border-border p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-primary">
              {selectedItems?.length} item{selectedItems?.length > 1 ? 's' : ''} selected
            </span>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" iconName="Edit" iconPosition="left" iconSize={14}>
                Edit
              </Button>
              <Button variant="outline" size="sm" iconName="Archive" iconPosition="left" iconSize={14}>
                Archive
              </Button>
              <Button variant="outline" size="sm" iconName="Download" iconPosition="left" iconSize={14}>
                Export
              </Button>
              <Button variant="outline" size="sm" iconName="Lightbulb" iconPosition="left" iconSize={14}>
                Optimize
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted border-b border-border">
            <tr>
              <th className="w-12 p-4">
                <Checkbox
                  checked={selectedItems?.length === contentData?.length}
                  onChange={(e) => handleSelectAll(e?.target?.checked)}
                />
              </th>
              <th className="text-left p-4 text-sm font-medium text-text-primary">
                <button
                  onClick={() => handleSort('title')}
                  className="flex items-center space-x-1 hover:text-accent transition-smooth"
                >
                  <span>Content</span>
                  <Icon name={getSortIcon('title')} size={14} />
                </button>
              </th>
              <th className="text-left p-4 text-sm font-medium text-text-primary">
                <button
                  onClick={() => handleSort('publishDate')}
                  className="flex items-center space-x-1 hover:text-accent transition-smooth"
                >
                  <span>Published</span>
                  <Icon name={getSortIcon('publishDate')} size={14} />
                </button>
              </th>
              <th className="text-right p-4 text-sm font-medium text-text-primary">
                <button
                  onClick={() => handleSort('views')}
                  className="flex items-center space-x-1 hover:text-accent transition-smooth ml-auto"
                >
                  <span>Views</span>
                  <Icon name={getSortIcon('views')} size={14} />
                </button>
              </th>
              <th className="text-right p-4 text-sm font-medium text-text-primary">
                <button
                  onClick={() => handleSort('engagementRate')}
                  className="flex items-center space-x-1 hover:text-accent transition-smooth ml-auto"
                >
                  <span>Engagement</span>
                  <Icon name={getSortIcon('engagementRate')} size={14} />
                </button>
              </th>
              <th className="text-right p-4 text-sm font-medium text-text-primary">
                <button
                  onClick={() => handleSort('conversionRate')}
                  className="flex items-center space-x-1 hover:text-accent transition-smooth ml-auto"
                >
                  <span>Conversion</span>
                  <Icon name={getSortIcon('conversionRate')} size={14} />
                </button>
              </th>
              <th className="text-right p-4 text-sm font-medium text-text-primary">
                <button
                  onClick={() => handleSort('revenue')}
                  className="flex items-center space-x-1 hover:text-accent transition-smooth ml-auto"
                >
                  <span>Revenue</span>
                  <Icon name={getSortIcon('revenue')} size={14} />
                </button>
              </th>
              <th className="w-12 p-4"></th>
            </tr>
          </thead>
          <tbody>
            {contentData?.map((item) => (
              <React.Fragment key={item?.id}>
                <tr className="border-b border-border hover:bg-muted/50 transition-smooth">
                  <td className="p-4">
                    <Checkbox
                      checked={selectedItems?.includes(item?.id)}
                      onChange={(e) => handleSelectItem(item?.id, e?.target?.checked)}
                    />
                  </td>
                  <td className="p-4">
                    <div className="flex items-start space-x-3">
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-text-primary truncate mb-1">
                          {item?.title}
                        </h4>
                        <div className="flex items-center space-x-2 text-xs text-text-secondary">
                          <span className="bg-muted px-2 py-1 rounded">{item?.type}</span>
                          <span className="bg-muted px-2 py-1 rounded">{item?.platform}</span>
                          <span className={getStatusColor(item?.status)}>{item?.status}</span>
                        </div>
                        <div className="flex items-center space-x-1 mt-2">
                          {item?.tags?.slice(0, 2)?.map((tag, index) => (
                            <span key={index} className="text-xs bg-accent/10 text-accent px-2 py-1 rounded">
                              {tag}
                            </span>
                          ))}
                          {item?.tags?.length > 2 && (
                            <span className="text-xs text-text-secondary">+{item?.tags?.length - 2}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-text-secondary">
                    {new Date(item.publishDate)?.toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                    <div className="text-xs text-text-secondary mt-1">
                      by {item?.author}
                    </div>
                  </td>
                  <td className="p-4 text-right">
                    <div className="text-sm font-medium text-text-primary">
                      {formatNumber(item?.views)}
                    </div>
                  </td>
                  <td className="p-4 text-right">
                    <div className={`text-sm font-medium ${getPerformanceColor(item?.engagementRate, 'engagement')}`}>
                      {item?.engagementRate}%
                    </div>
                  </td>
                  <td className="p-4 text-right">
                    <div className={`text-sm font-medium ${getPerformanceColor(item?.conversionRate, 'conversion')}`}>
                      {item?.conversionRate}%
                    </div>
                  </td>
                  <td className="p-4 text-right">
                    <div className="text-sm font-medium text-text-primary">
                      {formatCurrency(item?.revenue)}
                    </div>
                  </td>
                  <td className="p-4">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => toggleRowExpansion(item?.id)}
                    >
                      <Icon 
                        name={expandedRows?.includes(item?.id) ? "ChevronUp" : "ChevronDown"} 
                        size={16} 
                      />
                    </Button>
                  </td>
                </tr>
                
                {/* Expanded Row Details */}
                {expandedRows?.includes(item?.id) && (
                  <tr className="border-b border-border bg-muted/30">
                    <td colSpan="8" className="p-6">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Traffic Sources */}
                        <div>
                          <h5 className="text-sm font-medium text-text-primary mb-3">Traffic Sources</h5>
                          <div className="space-y-2">
                            {Object.entries(item?.trafficSources)?.map(([source, percentage]) => (
                              <div key={source} className="flex items-center justify-between">
                                <span className="text-sm text-text-secondary capitalize">{source}</span>
                                <div className="flex items-center space-x-2">
                                  <div className="w-20 bg-border rounded-full h-2">
                                    <div 
                                      className="bg-accent h-2 rounded-full" 
                                      style={{ width: `${percentage}%` }}
                                    ></div>
                                  </div>
                                  <span className="text-sm font-medium text-text-primary w-8">
                                    {percentage}%
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Demographics */}
                        <div>
                          <h5 className="text-sm font-medium text-text-primary mb-3">Audience Demographics</h5>
                          <div className="space-y-4">
                            <div>
                              <h6 className="text-xs font-medium text-text-secondary mb-2">Age Groups</h6>
                              <div className="space-y-1">
                                {Object.entries(item?.demographics?.age)?.map(([age, percentage]) => (
                                  <div key={age} className="flex items-center justify-between">
                                    <span className="text-sm text-text-secondary">{age}</span>
                                    <span className="text-sm font-medium text-text-primary">{percentage}%</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                            <div>
                              <h6 className="text-xs font-medium text-text-secondary mb-2">Top Locations</h6>
                              <div className="space-y-1">
                                {Object.entries(item?.demographics?.location)?.map(([location, percentage]) => (
                                  <div key={location} className="flex items-center justify-between">
                                    <span className="text-sm text-text-secondary">{location}</span>
                                    <span className="text-sm font-medium text-text-primary">{percentage}%</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center space-x-2 mt-6 pt-4 border-t border-border">
                        <Button variant="outline" size="sm" iconName="ExternalLink" iconPosition="left" iconSize={14}>
                          View Content
                        </Button>
                        <Button variant="outline" size="sm" iconName="BarChart3" iconPosition="left" iconSize={14}>
                          Detailed Analytics
                        </Button>
                        <Button variant="outline" size="sm" iconName="Edit" iconPosition="left" iconSize={14}>
                          Edit
                        </Button>
                        <Button variant="outline" size="sm" iconName="Share2" iconPosition="left" iconSize={14}>
                          Share
                        </Button>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      <div className="flex items-center justify-between p-4 border-t border-border">
        <div className="text-sm text-text-secondary">
          Showing 1-5 of 247 content pieces
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" iconName="ChevronLeft" disabled>
            Previous
          </Button>
          <div className="flex items-center space-x-1">
            <Button variant="default" size="sm">1</Button>
            <Button variant="ghost" size="sm">2</Button>
            <Button variant="ghost" size="sm">3</Button>
            <span className="text-sm text-text-secondary px-2">...</span>
            <Button variant="ghost" size="sm">50</Button>
          </div>
          <Button variant="outline" size="sm" iconName="ChevronRight">
            Next
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ContentTable;