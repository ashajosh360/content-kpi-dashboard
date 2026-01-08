import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ReportHistoryTable = ({ reports, onDownload, onShare, onDelete }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [filterType, setFilterType] = useState('all');

  const sortOptions = [
    { value: 'createdAt', label: 'Date Created' },
    { value: 'name', label: 'Report Name' },
    { value: 'size', label: 'File Size' },
    { value: 'downloads', label: 'Downloads' }
  ];

  const typeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'executive', label: 'Executive' },
    { value: 'performance', label: 'Performance' },
    { value: 'roi', label: 'ROI Analysis' },
    { value: 'custom', label: 'Custom' }
  ];

  const getFileIcon = (format) => {
    switch (format) {
      case 'pdf': return 'FileText';
      case 'excel': return 'FileSpreadsheet';
      case 'csv': return 'FileDown';
      case 'powerpoint': return 'Presentation';
      default: return 'File';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-success bg-success/10';
      case 'processing': return 'text-warning bg-warning/10';
      case 'failed': return 'text-error bg-error/10';
      default: return 'text-text-secondary bg-muted';
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  const filteredReports = reports?.filter(report => {
      const matchesSearch = report?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase());
      const matchesType = filterType === 'all' || report?.type === filterType;
      return matchesSearch && matchesType;
    })?.sort((a, b) => {
      const aValue = a?.[sortBy];
      const bValue = b?.[sortBy];
      const modifier = sortOrder === 'asc' ? 1 : -1;
      
      if (typeof aValue === 'string') {
        return aValue?.localeCompare(bValue) * modifier;
      }
      return (aValue - bValue) * modifier;
    });

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  return (
    <div className="bg-surface border border-border rounded-lg">
      {/* Header with Search and Filters */}
      <div className="p-4 border-b border-border">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <h3 className="text-lg font-semibold text-text-primary">Report History</h3>
          <div className="flex items-center space-x-3">
            <Input
              type="search"
              placeholder="Search reports..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e?.target?.value)}
              className="w-64"
            />
            <Select
              options={typeOptions}
              value={filterType}
              onChange={setFilterType}
              className="w-32"
            />
            <Select
              options={sortOptions}
              value={sortBy}
              onChange={setSortBy}
              className="w-40"
            />
          </div>
        </div>
      </div>
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th 
                className="text-left p-4 text-sm font-medium text-text-secondary cursor-pointer hover:text-text-primary transition-smooth"
                onClick={() => handleSort('name')}
              >
                <div className="flex items-center space-x-1">
                  <span>Report Name</span>
                  {sortBy === 'name' && (
                    <Icon name={sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown'} size={14} />
                  )}
                </div>
              </th>
              <th className="text-left p-4 text-sm font-medium text-text-secondary">Type</th>
              <th className="text-left p-4 text-sm font-medium text-text-secondary">Format</th>
              <th 
                className="text-left p-4 text-sm font-medium text-text-secondary cursor-pointer hover:text-text-primary transition-smooth"
                onClick={() => handleSort('createdAt')}
              >
                <div className="flex items-center space-x-1">
                  <span>Created</span>
                  {sortBy === 'createdAt' && (
                    <Icon name={sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown'} size={14} />
                  )}
                </div>
              </th>
              <th 
                className="text-left p-4 text-sm font-medium text-text-secondary cursor-pointer hover:text-text-primary transition-smooth"
                onClick={() => handleSort('size')}
              >
                <div className="flex items-center space-x-1">
                  <span>Size</span>
                  {sortBy === 'size' && (
                    <Icon name={sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown'} size={14} />
                  )}
                </div>
              </th>
              <th className="text-left p-4 text-sm font-medium text-text-secondary">Status</th>
              <th className="text-left p-4 text-sm font-medium text-text-secondary">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredReports?.map((report) => (
              <tr key={report?.id} className="border-t border-border hover:bg-muted/50 transition-smooth">
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon name={getFileIcon(report?.format)} size={16} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-primary">{report?.name}</p>
                      <p className="text-xs text-text-secondary">{report?.description}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <span className="px-2 py-1 bg-muted text-text-secondary text-xs rounded-full capitalize">
                    {report?.type}
                  </span>
                </td>
                <td className="p-4">
                  <span className="text-sm text-text-primary uppercase">{report?.format}</span>
                </td>
                <td className="p-4">
                  <span className="text-sm text-text-primary">
                    {new Date(report.createdAt)?.toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </span>
                </td>
                <td className="p-4">
                  <span className="text-sm text-text-primary">{formatFileSize(report?.size)}</span>
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(report?.status)}`}>
                    {report?.status?.charAt(0)?.toUpperCase() + report?.status?.slice(1)}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDownload(report)}
                      disabled={report?.status !== 'completed'}
                    >
                      <Icon name="Download" size={16} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onShare(report)}
                      disabled={report?.status !== 'completed'}
                    >
                      <Icon name="Share2" size={16} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDelete(report)}
                    >
                      <Icon name="Trash2" size={16} />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filteredReports?.length === 0 && (
        <div className="p-8 text-center">
          <Icon name="FileText" size={48} className="text-text-secondary mx-auto mb-4" />
          <p className="text-text-secondary">No reports found matching your criteria</p>
        </div>
      )}
    </div>
  );
};

export default ReportHistoryTable;