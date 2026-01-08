import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const CostInputPanel = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [costData, setCostData] = useState({
    contentCreation: 15000,
    advertising: 8500,
    tools: 2400,
    personnel: 45000,
    outsourcing: 12000,
    other: 3500
  });

  const [newCostItem, setNewCostItem] = useState({
    category: '',
    amount: '',
    description: ''
  });

  const costCategories = [
    {
      id: 'contentCreation',
      label: 'Content Creation',
      icon: 'FileText',
      description: 'Writing, design, video production costs'
    },
    {
      id: 'advertising',
      label: 'Paid Advertising',
      icon: 'Megaphone',
      description: 'Social ads, Google Ads, sponsored content'
    },
    {
      id: 'tools',
      label: 'Tools & Software',
      icon: 'Settings',
      description: 'Analytics tools, design software, platforms'
    },
    {
      id: 'personnel',
      label: 'Personnel Costs',
      icon: 'Users',
      description: 'Salaries, freelancers, contractors'
    },
    {
      id: 'outsourcing',
      label: 'Outsourcing',
      icon: 'ExternalLink',
      description: 'Agency fees, external services'
    },
    {
      id: 'other',
      label: 'Other Expenses',
      icon: 'MoreHorizontal',
      description: 'Miscellaneous marketing costs'
    }
  ];

  const handleCostUpdate = (categoryId, value) => {
    setCostData(prev => ({
      ...prev,
      [categoryId]: parseFloat(value) || 0
    }));
  };

  const handleAddCostItem = () => {
    if (newCostItem?.category && newCostItem?.amount) {
      setCostData(prev => ({
        ...prev,
        [newCostItem?.category]: (prev?.[newCostItem?.category] || 0) + parseFloat(newCostItem?.amount)
      }));
      setNewCostItem({ category: '', amount: '', description: '' });
    }
  };

  const totalCosts = Object.values(costData)?.reduce((sum, cost) => sum + cost, 0);
  const totalRevenue = 2847392; // This would come from props or context
  const calculatedROI = ((totalRevenue - totalCosts) / totalCosts * 100)?.toFixed(1);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })?.format(amount);
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="Calculator" size={20} className="text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-text-primary">Cost Input & ROI Calculator</h3>
              <p className="text-sm text-text-secondary mt-1">Track expenses for accurate ROI calculations</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
          >
            {isExpanded ? 'Collapse' : 'Expand'}
          </Button>
        </div>
      </div>
      {/* ROI Summary - Always Visible */}
      <div className="p-6 bg-muted/50">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-sm text-text-secondary mb-1">Total Costs</p>
            <p className="text-xl font-bold text-error">{formatCurrency(totalCosts)}</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-text-secondary mb-1">Total Revenue</p>
            <p className="text-xl font-bold text-success">{formatCurrency(totalRevenue)}</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-text-secondary mb-1">Net Profit</p>
            <p className="text-xl font-bold text-text-primary">{formatCurrency(totalRevenue - totalCosts)}</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-text-secondary mb-1">ROI</p>
            <p className="text-2xl font-bold text-primary">{calculatedROI}%</p>
          </div>
        </div>
      </div>
      {/* Detailed Cost Input - Expandable */}
      {isExpanded && (
        <div className="p-6 space-y-6">
          {/* Cost Categories */}
          <div>
            <h4 className="text-sm font-semibold text-text-primary mb-4">Cost Categories</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {costCategories?.map((category) => (
                <div key={category?.id} className="bg-background border border-border rounded-lg p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon name={category?.icon} size={16} className="text-primary" />
                    </div>
                    <div className="flex-1">
                      <h5 className="text-sm font-medium text-text-primary">{category?.label}</h5>
                      <p className="text-xs text-text-secondary">{category?.description}</p>
                    </div>
                  </div>
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={costData?.[category?.id]}
                    onChange={(e) => handleCostUpdate(category?.id, e?.target?.value)}
                    className="text-right"
                  />
                  <div className="flex items-center justify-between mt-2 text-xs">
                    <span className="text-text-secondary">Monthly cost</span>
                    <span className="font-medium text-text-primary">
                      {formatCurrency(costData?.[category?.id])}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Add Custom Cost Item */}
          <div className="border-t border-border pt-6">
            <h4 className="text-sm font-semibold text-text-primary mb-4">Add Custom Cost Item</h4>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <select
                value={newCostItem?.category}
                onChange={(e) => setNewCostItem(prev => ({ ...prev, category: e?.target?.value }))}
                className="px-3 py-2 bg-background border border-border rounded-lg text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="">Select category</option>
                {costCategories?.map((category) => (
                  <option key={category?.id} value={category?.id}>
                    {category?.label}
                  </option>
                ))}
              </select>
              <Input
                type="number"
                placeholder="Amount"
                value={newCostItem?.amount}
                onChange={(e) => setNewCostItem(prev => ({ ...prev, amount: e?.target?.value }))}
              />
              <Input
                type="text"
                placeholder="Description (optional)"
                value={newCostItem?.description}
                onChange={(e) => setNewCostItem(prev => ({ ...prev, description: e?.target?.value }))}
              />
              <Button
                variant="default"
                onClick={handleAddCostItem}
                disabled={!newCostItem?.category || !newCostItem?.amount}
                iconName="Plus"
              >
                Add Cost
              </Button>
            </div>
          </div>

          {/* Cost Breakdown Chart */}
          <div className="border-t border-border pt-6">
            <h4 className="text-sm font-semibold text-text-primary mb-4">Cost Distribution</h4>
            <div className="space-y-3">
              {costCategories?.map((category) => {
                const percentage = totalCosts > 0 ? (costData?.[category?.id] / totalCosts * 100) : 0;
                return (
                  <div key={category?.id} className="flex items-center space-x-4">
                    <div className="w-24 text-sm text-text-secondary">{category?.label}</div>
                    <div className="flex-1 h-6 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <div className="w-16 text-sm font-medium text-text-primary text-right">
                      {percentage?.toFixed(1)}%
                    </div>
                    <div className="w-20 text-sm text-text-secondary text-right">
                      {formatCurrency(costData?.[category?.id])}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Budget Recommendations */}
          <div className="border-t border-border pt-6">
            <h4 className="text-sm font-semibold text-text-primary mb-4">Budget Allocation Recommendations</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-success/10 border border-success/20 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="CheckCircle" size={16} className="text-success" />
                  <span className="text-sm font-medium text-success">Optimal Range</span>
                </div>
                <p className="text-xs text-text-secondary">
                  Content creation costs are within the recommended 15-25% of total budget
                </p>
              </div>
              
              <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="AlertTriangle" size={16} className="text-warning" />
                  <span className="text-sm font-medium text-warning">Consider Rebalancing</span>
                </div>
                <p className="text-xs text-text-secondary">
                  Personnel costs are high. Consider optimizing team structure or outsourcing
                </p>
              </div>
              
              <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="TrendingUp" size={16} className="text-primary" />
                  <span className="text-sm font-medium text-primary">Growth Opportunity</span>
                </div>
                <p className="text-xs text-text-secondary">
                  Increase advertising spend by 20% to potentially boost ROI to 400%+
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="border-t border-border pt-6 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm" iconName="Download">
                Export Cost Report
              </Button>
              <Button variant="outline" size="sm" iconName="Calendar">
                Schedule Review
              </Button>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="sm" iconName="RotateCcw">
                Reset to Defaults
              </Button>
              <Button variant="default" size="sm" iconName="Save">
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CostInputPanel;