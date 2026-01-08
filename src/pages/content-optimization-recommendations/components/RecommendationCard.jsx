import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecommendationCard = ({ recommendation, onImplement, onDismiss }) => {
  const [isImplementing, setIsImplementing] = useState(false);

  const handleImplement = async () => {
    setIsImplementing(true);
    await onImplement(recommendation?.id);
    setIsImplementing(false);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': 
        return {
          textColor: '#2d1f1f',
          backgroundColor: '#fdf5ed',
          borderColor: '#cd853f'
        };
      case 'medium': 
        return {
          textColor: '#2d1f1f',
          backgroundColor: '#fdfbf0',
          borderColor: '#d4af37'
        };
      case 'low': 
        return {
          textColor: '#2d1f1f',
          backgroundColor: '#f0f4ed',
          borderColor: '#87a96b'
        };
      default: 
        return {
          textColor: '#8b7d7d',
          backgroundColor: '#f0ebe5',
          borderColor: '#e8dfdf'
        };
    }
  };

  const getImpactIcon = (impact) => {
    switch (impact) {
      case 'high': return 'TrendingUp';
      case 'medium': return 'BarChart3';
      case 'low': return 'Minus';
      default: return 'Activity';
    }
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-6 hover:shadow-moderate transition-smooth" style={{borderLeft: '4px solid #472d2d'}}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-3">
          <div 
            className="p-2 rounded-lg"
            style={
              recommendation?.category === 'seo' ? {backgroundColor: '#f0f4ed', color: '#6b8caf'} : 
              recommendation?.category === 'content' ? {backgroundColor: '#f5f1f1', color: '#472d2d'} :
              recommendation?.category === 'distribution' ? {backgroundColor: '#f0f4ed', color: '#87a96b'} : 
              {backgroundColor: '#fdfbf0', color: '#d4af37'}
            }
          >
            <Icon 
              name={recommendation?.category === 'seo' ? 'Search' : 
                    recommendation?.category === 'content' ? 'FileText' :
                    recommendation?.category === 'distribution' ? 'Share2' : 'Lightbulb'} 
              size={20} 
            />
          </div>
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <h3 className="text-lg font-semibold text-text-primary">{recommendation?.title}</h3>
              <span 
                className="px-2 py-1 text-xs font-medium rounded-full border"
                style={{
                  color: getPriorityColor(recommendation?.priority)?.textColor,
                  backgroundColor: getPriorityColor(recommendation?.priority)?.backgroundColor,
                  borderColor: getPriorityColor(recommendation?.priority)?.borderColor
                }}
              >
                {recommendation?.priority?.toUpperCase()}
              </span>
            </div>
            <p className="text-text-secondary text-sm mb-3">{recommendation?.description}</p>
            
            {/* Expected Impact */}
            <div className="flex items-center space-x-4 mb-3">
              <div className="flex items-center space-x-1">
                <Icon name={getImpactIcon(recommendation?.expectedImpact)} size={14} style={{color: '#87a96b'}} />
                <span className="text-sm text-text-secondary">Expected Impact:</span>
                <span className="text-sm font-medium" style={{color: '#87a96b'}}>+{recommendation?.expectedImprovement}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="Clock" size={14} className="text-text-secondary" />
                <span className="text-sm text-text-secondary">{recommendation?.timeToImplement}</span>
              </div>
            </div>

            {/* Action Items */}
            {recommendation?.actionItems && recommendation?.actionItems?.length > 0 && (
              <div className="mb-4">
                <h4 className="text-sm font-medium text-text-primary mb-2">Action Items:</h4>
                <ul className="space-y-1">
                  {recommendation?.actionItems?.map((item, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm text-text-secondary">
                      <Icon name="CheckCircle2" size={14} className="mt-0.5 flex-shrink-0" style={{color: '#87a96b'}} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Content Reference */}
            {recommendation?.contentReference && (
              <div className="rounded-lg p-3 mb-4" style={{backgroundColor: '#f0ebe5'}}>
                <div className="flex items-center space-x-2 mb-1">
                  <Icon name="FileText" size={14} className="text-text-secondary" />
                  <span className="text-sm font-medium text-text-primary">Content:</span>
                </div>
                <p className="text-sm text-text-secondary">{recommendation?.contentReference?.title}</p>
                <div className="flex items-center space-x-4 mt-2 text-xs text-text-secondary">
                  <span>Views: {recommendation?.contentReference?.views?.toLocaleString()}</span>
                  <span>Engagement: {recommendation?.contentReference?.engagement}%</span>
                  <span>Published: {recommendation?.contentReference?.publishDate}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center space-x-2">
          <Button
            variant="default"
            size="sm"
            onClick={handleImplement}
            loading={isImplementing}
            iconName="Check"
            iconPosition="left"
          >
            Implement
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Eye"
            iconPosition="left"
          >
            Preview
          </Button>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            iconName="BookmarkPlus"
          >
            Save
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDismiss(recommendation?.id)}
            iconName="X"
          >
            Dismiss
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RecommendationCard;