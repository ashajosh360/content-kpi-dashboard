import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ScheduledReportCard = ({ report, onEdit, onDelete, onToggle }) => {
  const [showActions, setShowActions] = useState(false);

  const getFrequencyIcon = (frequency) => {
    switch (frequency) {
      case 'daily': return 'Calendar';
      case 'weekly': return 'CalendarDays';
      case 'monthly': return 'CalendarRange';
      case 'quarterly': return 'CalendarClock';
      default: return 'Clock';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-success bg-success/10';
      case 'paused': return 'text-warning bg-warning/10';
      case 'error': return 'text-error bg-error/10';
      default: return 'text-text-secondary bg-muted';
    }
  };

  const formatNextRun = (nextRun) => {
    const date = new Date(nextRun);
    return date?.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-4 hover:shadow-moderate transition-smooth">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start space-x-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name={getFrequencyIcon(report?.frequency)} size={18} className="text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-text-primary truncate">{report?.name}</h3>
            <p className="text-sm text-text-secondary mt-1">{report?.description}</p>
          </div>
        </div>
        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowActions(!showActions)}
          >
            <Icon name="MoreVertical" size={16} />
          </Button>
          
          {showActions && (
            <div className="absolute right-0 top-8 w-40 bg-surface border border-border rounded-lg shadow-elevated z-850">
              <div className="py-2">
                <button
                  onClick={() => {
                    onEdit(report);
                    setShowActions(false);
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-text-primary hover:bg-muted transition-smooth flex items-center space-x-2"
                >
                  <Icon name="Edit" size={14} />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => {
                    onToggle(report);
                    setShowActions(false);
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-text-primary hover:bg-muted transition-smooth flex items-center space-x-2"
                >
                  <Icon name={report?.status === 'active' ? 'Pause' : 'Play'} size={14} />
                  <span>{report?.status === 'active' ? 'Pause' : 'Resume'}</span>
                </button>
                <button
                  onClick={() => {
                    onDelete(report);
                    setShowActions(false);
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-error hover:bg-muted transition-smooth flex items-center space-x-2"
                >
                  <Icon name="Trash2" size={14} />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center space-x-4">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(report?.status)}`}>
            {report?.status?.charAt(0)?.toUpperCase() + report?.status?.slice(1)}
          </span>
          <span className="text-text-secondary capitalize">{report?.frequency}</span>
        </div>
        <div className="text-text-secondary">
          Next: {formatNextRun(report?.nextRun)}
        </div>
      </div>
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
        <div className="flex items-center space-x-4 text-xs text-text-secondary">
          <span className="flex items-center space-x-1">
            <Icon name="Users" size={12} />
            <span>{report?.recipients} recipients</span>
          </span>
          <span className="flex items-center space-x-1">
            <Icon name="FileText" size={12} />
            <span>{report?.format?.toUpperCase()}</span>
          </span>
        </div>
        <div className="text-xs text-text-secondary">
          Last sent: {report?.lastSent ? new Date(report.lastSent)?.toLocaleDateString() : 'Never'}
        </div>
      </div>
      {/* Click outside to close actions */}
      {showActions && (
        <div 
          className="fixed inset-0 z-800" 
          onClick={() => setShowActions(false)}
        />
      )}
    </div>
  );
};

export default ScheduledReportCard;