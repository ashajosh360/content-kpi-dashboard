import React, { useState } from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const GoalTrackingWidget = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('monthly');

  const goalData = {
    monthly: [
      {
        id: 'revenue-goal',
        title: 'Monthly Revenue Target',
        current: 2847392,
        target: 3200000,
        unit: '$',
        icon: 'DollarSign',
        color: '#10B981',
        trend: '+18.5%',
        trendType: 'positive',
        daysLeft: 5
      },
      {
        id: 'roi-goal',
        title: 'ROI Target',
        current: 342,
        target: 400,
        unit: '%',
        icon: 'TrendingUp',
        color: '#3B82F6',
        trend: '+24.2%',
        trendType: 'positive',
        daysLeft: 5
      },
      {
        id: 'conversion-goal',
        title: 'Conversion Rate Goal',
        current: 12.4,
        target: 15.0,
        unit: '%',
        icon: 'Target',
        color: '#8B5CF6',
        trend: '+2.1%',
        trendType: 'positive',
        daysLeft: 5
      },
      {
        id: 'cpa-goal',
        title: 'CPA Reduction Target',
        current: 47.83,
        target: 40.00,
        unit: '$',
        icon: 'ArrowDown',
        color: '#F59E0B',
        trend: '-12.4%',
        trendType: 'positive',
        daysLeft: 5,
        isReverse: true
      }
    ],
    quarterly: [
      {
        id: 'revenue-goal-q',
        title: 'Quarterly Revenue Target',
        current: 8542176,
        target: 9600000,
        unit: '$',
        icon: 'DollarSign',
        color: '#10B981',
        trend: '+22.3%',
        trendType: 'positive',
        daysLeft: 35
      },
      {
        id: 'roi-goal-q',
        title: 'Quarterly ROI Target',
        current: 365,
        target: 450,
        unit: '%',
        icon: 'TrendingUp',
        color: '#3B82F6',
        trend: '+28.7%',
        trendType: 'positive',
        daysLeft: 35
      }
    ]
  };

  const currentGoals = goalData?.[selectedPeriod];

  const calculateProgress = (current, target, isReverse = false) => {
    if (isReverse) {
      // For goals where lower is better (like CPA)
      const progress = ((target - current) / (target - (target * 0.5))) * 100;
      return Math.max(0, Math.min(100, progress));
    }
    return Math.min(100, (current / target) * 100);
  };

  const formatValue = (value, unit) => {
    if (unit === '$') {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      })?.format(value);
    }
    return `${value}${unit}`;
  };

  const getProgressColor = (progress) => {
    if (progress >= 90) return '#10B981'; // Green
    if (progress >= 70) return '#F59E0B'; // Yellow
    return '#EF4444'; // Red
  };

  const getStatusIcon = (progress) => {
    if (progress >= 90) return 'CheckCircle';
    if (progress >= 70) return 'Clock';
    return 'AlertCircle';
  };

  const getStatusColor = (progress) => {
    if (progress >= 90) return 'text-success';
    if (progress >= 70) return 'text-warning';
    return 'text-error';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">Goal Tracking</h3>
          <p className="text-sm text-text-secondary mt-1">Monitor progress towards key performance targets</p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e?.target?.value)}
            className="px-3 py-2 bg-background border border-border rounded-lg text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="monthly">Monthly Goals</option>
            <option value="quarterly">Quarterly Goals</option>
          </select>
          <Button variant="outline" size="sm" iconName="Settings">
            Manage Goals
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {currentGoals?.map((goal) => {
          const progress = calculateProgress(goal?.current, goal?.target, goal?.isReverse);
          const progressColor = getProgressColor(progress);
          
          return (
            <div key={goal?.id} className="bg-muted rounded-lg p-6 hover:shadow-moderate transition-smooth">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon name={goal?.icon} size={20} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-text-primary">{goal?.title}</h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <Icon 
                        name={getStatusIcon(progress)} 
                        size={14} 
                        className={getStatusColor(progress)} 
                      />
                      <span className="text-xs text-text-secondary">
                        {goal?.daysLeft} days left
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16">
                  <CircularProgressbar
                    value={progress}
                    text={`${Math.round(progress)}%`}
                    styles={buildStyles({
                      textSize: '24px',
                      pathColor: progressColor,
                      textColor: progressColor,
                      trailColor: '#E5E7EB',
                      backgroundColor: '#F3F4F6'
                    })}
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-text-secondary">Current</span>
                    <span className="text-sm font-semibold text-text-primary">
                      {formatValue(goal?.current, goal?.unit)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-text-secondary">Target</span>
                    <span className="text-sm font-medium text-text-secondary">
                      {formatValue(goal?.target, goal?.unit)}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-background rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-500"
                      style={{ 
                        width: `${progress}%`,
                        backgroundColor: progressColor
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className={`flex items-center space-x-1 ${goal?.trendType === 'positive' ? 'text-success' : 'text-error'}`}>
                  <Icon 
                    name={goal?.trendType === 'positive' ? 'ArrowUp' : 'ArrowDown'} 
                    size={14} 
                  />
                  <span className="text-sm font-medium">{goal?.trend}</span>
                </div>
                <span className="text-xs text-text-secondary">vs last period</span>
              </div>
              {/* Progress indicator */}
              <div className="mt-3 pt-3 border-t border-border">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-text-secondary">
                    {goal?.isReverse ? 'Reduction needed:' : 'Remaining:'}
                  </span>
                  <span className="font-medium text-text-primary">
                    {goal?.isReverse 
                      ? formatValue(Math.max(0, goal?.current - goal?.target), goal?.unit)
                      : formatValue(Math.max(0, goal?.target - goal?.current), goal?.unit)
                    }
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {/* Goal Summary */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-success/10 border border-success/20 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="CheckCircle" size={16} className="text-success" />
              <span className="text-sm font-medium text-success">On Track</span>
            </div>
            <p className="text-xs text-text-secondary">
              {currentGoals?.filter(goal => calculateProgress(goal?.current, goal?.target, goal?.isReverse) >= 70)?.length} of {currentGoals?.length} goals are on track to be achieved
            </p>
          </div>
          
          <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Clock" size={16} className="text-warning" />
              <span className="text-sm font-medium text-warning">Needs Attention</span>
            </div>
            <p className="text-xs text-text-secondary">
              {currentGoals?.filter(goal => {
                const progress = calculateProgress(goal?.current, goal?.target, goal?.isReverse);
                return progress >= 50 && progress < 70;
              })?.length} goals require focused effort to meet targets
            </p>
          </div>
          
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Target" size={16} className="text-primary" />
              <span className="text-sm font-medium text-primary">Average Progress</span>
            </div>
            <p className="text-xs text-text-secondary">
              {Math.round(currentGoals?.reduce((acc, goal) => acc + calculateProgress(goal?.current, goal?.target, goal?.isReverse), 0) / currentGoals?.length)}% overall completion rate across all goals
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoalTrackingWidget;