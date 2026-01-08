import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TopContentWidget = () => {
  const [activeTab, setActiveTab] = useState('articles');

  const topContent = {
    articles: [
      {
        id: 1,
        title: "10 Essential React Hooks Every Developer Should Know",
        views: 45200,
        engagement: 8.7,
        thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=200&fit=crop",
        publishDate: "2025-08-24",
        category: "Tutorial"
      },
      {
        id: 2,
        title: "Building Scalable Web Applications with Modern Architecture",
        views: 32100,
        engagement: 7.2,
        thumbnail: "https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?w=400&h=200&fit=crop",
        publishDate: "2025-08-23",
        category: "Architecture"
      },
      {
        id: 3,
        title: "The Future of AI in Content Creation and Marketing",
        views: 28900,
        engagement: 9.1,
        thumbnail: "https://images.pixabay.com/photo/2023/01/26/22/14/ai-generated-7747171_1280.jpg?w=400&h=200&fit=crop",
        publishDate: "2025-08-22",
        category: "AI & Tech"
      }
    ],
    videos: [
      {
        id: 1,
        title: "Complete React Tutorial: From Beginner to Advanced",
        views: 89300,
        engagement: 12.4,
        thumbnail: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=200&fit=crop",
        publishDate: "2025-08-25",
        category: "Education",
        duration: "2:45:30"
      },
      {
        id: 2,
        title: "Live Coding: Building a Real-time Dashboard",
        views: 67800,
        engagement: 15.2,
        thumbnail: "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?w=400&h=200&fit=crop",
        publishDate: "2025-08-24",
        category: "Live Stream",
        duration: "1:32:15"
      },
      {
        id: 3,
        title: "Web Performance Optimization Techniques",
        views: 54200,
        engagement: 10.8,
        thumbnail: "https://images.pixabay.com/photo/2016/11/30/20/58/programming-1873854_1280.png?w=400&h=200&fit=crop",
        publishDate: "2025-08-23",
        category: "Performance",
        duration: "45:20"
      }
    ],
    social: [
      {
        id: 1,
        title: "Quick tip: Use React.memo for performance optimization",
        views: 125000,
        engagement: 18.5,
        thumbnail: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=200&fit=crop",
        publishDate: "2025-08-26",
        category: "Twitter",
        platform: "Twitter"
      },
      {
        id: 2,
        title: "Behind the scenes: Our development workflow",
        views: 98700,
        engagement: 22.1,
        thumbnail: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?w=400&h=200&fit=crop",
        publishDate: "2025-08-25",
        category: "LinkedIn",
        platform: "LinkedIn"
      },
      {
        id: 3,
        title: "New feature announcement: Real-time analytics",
        views: 87400,
        engagement: 16.7,
        thumbnail: "https://images.pixabay.com/photo/2016/11/27/21/42/stock-1863880_1280.jpg?w=400&h=200&fit=crop",
        publishDate: "2025-08-24",
        category: "Instagram",
        platform: "Instagram"
      }
    ]
  };

  const tabs = [
    { id: 'articles', label: 'Articles', icon: 'FileText' },
    { id: 'videos', label: 'Videos', icon: 'Play' },
    { id: 'social', label: 'Social', icon: 'Share2' }
  ];

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000)?.toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000)?.toFixed(1) + 'K';
    return num?.toString();
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const diffTime = Math.abs(today - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Today';
    if (diffDays === 2) return 'Yesterday';
    if (diffDays <= 7) return `${diffDays - 1} days ago`;
    return date?.toLocaleDateString();
  };

  return (
    <div className="bg-surface border border-border rounded-lg shadow-subtle h-full flex flex-col">
      <div className="p-6 border-b border-border flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">Top Performing Content</h3>
          <Icon name="TrendingUp" size={20} className="text-success" />
        </div>
        
        <div className="flex space-x-1 bg-muted rounded-lg p-1">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-smooth ${
                activeTab === tab?.id
                  ? 'bg-surface text-text-primary shadow-subtle'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="p-6 flex-1 overflow-hidden">
        <div className="space-y-3 h-full overflow-y-auto">
          {topContent?.[activeTab]?.map((item, index) => (
            <div key={item?.id} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-muted transition-smooth cursor-pointer">
              <div className="flex-shrink-0">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
              </div>
              
              <div className="flex-shrink-0">
                <div className="w-16 h-12 rounded-lg overflow-hidden bg-muted">
                  <Image 
                    src={item?.thumbnail} 
                    alt={item?.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-text-primary truncate mb-1">
                  {item?.title}
                </h4>
                <div className="flex items-center space-x-3 text-xs text-text-secondary">
                  <div className="flex items-center space-x-1">
                    <Icon name="Eye" size={12} />
                    <span>{formatNumber(item?.views)}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Heart" size={12} />
                    <span>{item?.engagement}%</span>
                  </div>
                  <span>{formatDate(item?.publishDate)}</span>
                  {item?.duration && (
                    <div className="flex items-center space-x-1">
                      <Icon name="Clock" size={12} />
                      <span>{item?.duration}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex-shrink-0">
                <span className="text-lg font-bold text-text-primary">#{index + 1}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopContentWidget;