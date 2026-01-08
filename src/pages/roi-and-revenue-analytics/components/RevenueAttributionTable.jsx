import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RevenueAttributionTable = () => {
  const [sortBy, setSortBy] = useState('revenue');
  const [sortOrder, setSortOrder] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const contentData = [
    {
      id: 1,
      title: "Ultimate Guide to Content Marketing ROI",
      type: "Blog Post",
      publishDate: "2025-08-15",
      revenue: 45680,
      conversions: 127,
      conversionRate: 8.4,
      costPerAcquisition: 42.50,
      profitMargin: 78.2,
      trafficSource: "Organic Search",
      status: "Active"
    },
    {
      id: 2,
      title: "Video: 5 Ways to Boost Your Marketing ROI",
      type: "Video",
      publishDate: "2025-08-12",
      revenue: 38920,
      conversions: 98,
      conversionRate: 12.1,
      costPerAcquisition: 38.90,
      profitMargin: 82.5,
      trafficSource: "Social Media",
      status: "Active"
    },
    {
      id: 3,
      title: "Email Campaign: Summer Sale Analytics",
      type: "Email",
      publishDate: "2025-08-10",
      revenue: 52340,
      conversions: 156,
      conversionRate: 15.8,
      costPerAcquisition: 28.75,
      profitMargin: 85.1,
      trafficSource: "Email Marketing",
      status: "Completed"
    },
    {
      id: 4,
      title: "Infographic: Content Performance Metrics",
      type: "Infographic",
      publishDate: "2025-08-08",
      revenue: 23450,
      conversions: 67,
      conversionRate: 6.2,
      costPerAcquisition: 55.20,
      profitMargin: 72.8,
      trafficSource: "Social Media",
      status: "Active"
    },
    {
      id: 5,
      title: "Webinar: Advanced Analytics Strategies",
      type: "Webinar",
      publishDate: "2025-08-05",
      revenue: 67890,
      conversions: 189,
      conversionRate: 18.9,
      costPerAcquisition: 32.10,
      profitMargin: 88.4,
      trafficSource: "Direct",
      status: "Completed"
    },
    {
      id: 6,
      title: "Podcast: Marketing Trends 2025",
      type: "Podcast",
      publishDate: "2025-08-03",
      revenue: 31250,
      conversions: 84,
      conversionRate: 9.8,
      costPerAcquisition: 47.30,
      profitMargin: 75.6,
      trafficSource: "Referral",
      status: "Active"
    },
    {
      id: 7,
      title: "Case Study: E-commerce Success Story",
      type: "Case Study",
      publishDate: "2025-08-01",
      revenue: 41780,
      conversions: 112,
      conversionRate: 11.2,
      costPerAcquisition: 39.80,
      profitMargin: 79.3,
      trafficSource: "Organic Search",
      status: "Active"
    }
  ];

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
  };

  const sortedData = [...contentData]?.sort((a, b) => {
    const aValue = a?.[sortBy];
    const bValue = b?.[sortBy];
    
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const paginatedData = sortedData?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(sortedData?.length / itemsPerPage);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })?.format(amount);
  };

  const getTypeIcon = (type) => {
    const icons = {
      'Blog Post': 'FileText',
      'Video': 'Play',
      'Email': 'Mail',
      'Infographic': 'Image',
      'Webinar': 'Video',
      'Podcast': 'Mic',
      'Case Study': 'BookOpen'
    };
    return icons?.[type] || 'FileText';
  };

  const getStatusColor = (status) => {
    return status === 'Active' ? 'text-success' : 'text-text-secondary';
  };

  const getSortIcon = (column) => {
    if (sortBy !== column) return 'ArrowUpDown';
    return sortOrder === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-text-primary">Revenue Attribution by Content</h3>
            <p className="text-sm text-text-secondary mt-1">Detailed revenue tracking for each content piece</p>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm" iconName="Filter">
              Filter
            </Button>
            <Button variant="outline" size="sm" iconName="Download">
              Export
            </Button>
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="text-left p-4 text-sm font-medium text-text-primary">
                <button
                  onClick={() => handleSort('title')}
                  className="flex items-center space-x-2 hover:text-primary transition-smooth"
                >
                  <span>Content</span>
                  <Icon name={getSortIcon('title')} size={14} />
                </button>
              </th>
              <th className="text-left p-4 text-sm font-medium text-text-primary">
                <button
                  onClick={() => handleSort('revenue')}
                  className="flex items-center space-x-2 hover:text-primary transition-smooth"
                >
                  <span>Revenue</span>
                  <Icon name={getSortIcon('revenue')} size={14} />
                </button>
              </th>
              <th className="text-left p-4 text-sm font-medium text-text-primary">
                <button
                  onClick={() => handleSort('conversions')}
                  className="flex items-center space-x-2 hover:text-primary transition-smooth"
                >
                  <span>Conversions</span>
                  <Icon name={getSortIcon('conversions')} size={14} />
                </button>
              </th>
              <th className="text-left p-4 text-sm font-medium text-text-primary">
                <button
                  onClick={() => handleSort('conversionRate')}
                  className="flex items-center space-x-2 hover:text-primary transition-smooth"
                >
                  <span>Conv. Rate</span>
                  <Icon name={getSortIcon('conversionRate')} size={14} />
                </button>
              </th>
              <th className="text-left p-4 text-sm font-medium text-text-primary">
                <button
                  onClick={() => handleSort('costPerAcquisition')}
                  className="flex items-center space-x-2 hover:text-primary transition-smooth"
                >
                  <span>CPA</span>
                  <Icon name={getSortIcon('costPerAcquisition')} size={14} />
                </button>
              </th>
              <th className="text-left p-4 text-sm font-medium text-text-primary">
                <button
                  onClick={() => handleSort('profitMargin')}
                  className="flex items-center space-x-2 hover:text-primary transition-smooth"
                >
                  <span>Profit Margin</span>
                  <Icon name={getSortIcon('profitMargin')} size={14} />
                </button>
              </th>
              <th className="text-left p-4 text-sm font-medium text-text-primary">Traffic Source</th>
              <th className="text-left p-4 text-sm font-medium text-text-primary">Status</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData?.map((item, index) => (
              <tr key={item?.id} className={`border-b border-border hover:bg-muted/50 transition-smooth ${index % 2 === 0 ? 'bg-background' : 'bg-card'}`}>
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon name={getTypeIcon(item?.type)} size={16} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-primary truncate max-w-xs">{item?.title}</p>
                      <p className="text-xs text-text-secondary">{item?.type} • {item?.publishDate}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <span className="text-sm font-semibold text-text-primary">{formatCurrency(item?.revenue)}</span>
                </td>
                <td className="p-4">
                  <span className="text-sm text-text-primary">{item?.conversions}</span>
                </td>
                <td className="p-4">
                  <span className="text-sm text-text-primary">{item?.conversionRate}%</span>
                </td>
                <td className="p-4">
                  <span className="text-sm text-text-primary">${item?.costPerAcquisition}</span>
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-success rounded-full"
                        style={{ width: `${item?.profitMargin}%` }}
                      />
                    </div>
                    <span className="text-sm text-text-primary">{item?.profitMargin}%</span>
                  </div>
                </td>
                <td className="p-4">
                  <span className="text-sm text-text-secondary">{item?.trafficSource}</span>
                </td>
                <td className="p-4">
                  <span className={`text-sm font-medium ${getStatusColor(item?.status)}`}>
                    {item?.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      <div className="p-4 border-t border-border flex items-center justify-between">
        <div className="text-sm text-text-secondary">
          Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, sortedData?.length)} of {sortedData?.length} results
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            iconName="ChevronLeft"
          >
            Previous
          </Button>
          <div className="flex items-center space-x-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1)?.map((page) => (
              <Button
                key={page}
                variant={currentPage === page ? "default" : "ghost"}
                size="sm"
                onClick={() => setCurrentPage(page)}
                className="w-8 h-8"
              >
                {page}
              </Button>
            ))}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            iconName="ChevronRight"
            iconPosition="right"
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RevenueAttributionTable;