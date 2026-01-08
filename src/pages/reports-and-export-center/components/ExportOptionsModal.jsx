import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const ExportOptionsModal = ({ isOpen, onClose, onExport, reportData }) => {
  const [exportFormat, setExportFormat] = useState('pdf');
  const [includeCharts, setIncludeCharts] = useState(true);
  const [includeData, setIncludeData] = useState(true);
  const [includeBranding, setIncludeBranding] = useState(true);
  const [emailRecipients, setEmailRecipients] = useState('');
  const [scheduleExport, setScheduleExport] = useState(false);

  const formatOptions = [
    { value: 'pdf', label: 'PDF Document' },
    { value: 'excel', label: 'Excel Spreadsheet' },
    { value: 'csv', label: 'CSV Data' },
    { value: 'powerpoint', label: 'PowerPoint Presentation' },
    { value: 'json', label: 'JSON Data' }
  ];

  const handleExport = () => {
    const exportOptions = {
      format: exportFormat,
      includeCharts,
      includeData,
      includeBranding,
      emailRecipients: emailRecipients?.split(',')?.map(email => email?.trim())?.filter(Boolean),
      scheduleExport,
      reportData
    };
    onExport(exportOptions);
    onClose();
  };

  // Close modal on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e?.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[9999] p-4"
      onClick={onClose}
    >
      <div 
        className="bg-surface border border-border rounded-lg shadow-elevated w-full max-w-lg animate-fade-in"
        onClick={(e) => e?.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-text-primary">Export Options</h3>
              <p className="text-sm text-text-secondary mt-1">
                Configure export settings for your report
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="rounded-full"
            >
              <Icon name="X" size={16} />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Export Format */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Export Format
            </label>
            <Select
              options={formatOptions}
              value={exportFormat}
              onChange={setExportFormat}
            />
          </div>

          {/* Export Options */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-3">
              Include in Export
            </label>
            <div className="space-y-3">
              <Checkbox
                id="include-charts"
                checked={includeCharts}
                onChange={(checked) => setIncludeCharts(checked)}
                label="Charts and Visualizations"
              />
              <Checkbox
                id="include-data"
                checked={includeData}
                onChange={(checked) => setIncludeData(checked)}
                label="Raw Data Tables"
              />
              <Checkbox
                id="include-branding"
                checked={includeBranding}
                onChange={(checked) => setIncludeBranding(checked)}
                label="Company Branding"
              />
            </div>
          </div>

          {/* Email Recipients */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Email Recipients (Optional)
            </label>
            <input
              type="text"
              placeholder="Enter email addresses separated by commas"
              value={emailRecipients}
              onChange={(e) => setEmailRecipients(e?.target?.value)}
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent text-sm"
            />
            <p className="text-xs text-text-secondary mt-1">
              Leave empty to download directly
            </p>
          </div>

          {/* Schedule Export */}
          <div>
            <Checkbox
              id="schedule-export"
              checked={scheduleExport}
              onChange={(checked) => setScheduleExport(checked)}
              label="Schedule recurring export"
              description="Set up automatic exports of this report"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-border bg-muted/50">
          <div className="flex justify-end space-x-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              variant="default" 
              onClick={handleExport}
              iconName="Download"
              iconPosition="left"
            >
              Export Report
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportOptionsModal;