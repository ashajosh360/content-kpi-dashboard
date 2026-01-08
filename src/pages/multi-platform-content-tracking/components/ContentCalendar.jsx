import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ContentCalendar = ({ calendarData, onReschedule, onPublish }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState('week'); // 'week' or 'month'

  const getPlatformColor = (platform) => {
    const colorMap = {
      'Website': 'bg-blue-500',
      'Facebook': 'bg-blue-600',
      'Instagram': 'bg-pink-500',
      'Twitter': 'bg-sky-500',
      'LinkedIn': 'bg-blue-700',
      'YouTube': 'bg-red-500',
      'TikTok': 'bg-black',
      'Email': 'bg-green-500',
      'Blog': 'bg-purple-500',
      'Podcast': 'bg-orange-500'
    };
    return colorMap?.[platform] || 'bg-gray-500';
  };

  const getPlatformIcon = (platform) => {
    const iconMap = {
      'Website': 'Globe',
      'Facebook': 'Facebook',
      'Instagram': 'Instagram',
      'Twitter': 'Twitter',
      'LinkedIn': 'Linkedin',
      'YouTube': 'Youtube',
      'TikTok': 'Music',
      'Email': 'Mail',
      'Blog': 'FileText',
      'Podcast': 'Mic'
    };
    return iconMap?.[platform] || 'Globe';
  };

  const getWeekDays = () => {
    const startOfWeek = new Date(currentDate);
    startOfWeek?.setDate(currentDate?.getDate() - currentDate?.getDay());
    
    const days = [];
    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek);
      day?.setDate(startOfWeek?.getDate() + i);
      days?.push(day);
    }
    return days;
  };

  const getContentForDate = (date) => {
    const dateStr = date?.toISOString()?.split('T')?.[0];
    return calendarData?.filter(item => item?.scheduledDate === dateStr);
  };

  const formatTime = (time) => {
    return new Date(`2000-01-01T${time}`)?.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const navigateWeek = (direction) => {
    const newDate = new Date(currentDate);
    newDate?.setDate(currentDate?.getDate() + (direction * 7));
    setCurrentDate(newDate);
  };

  const weekDays = getWeekDays();

  return (
    <div className="bg-surface border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <h3 className="text-lg font-semibold text-text-primary">Content Calendar</h3>
          <div className="flex items-center space-x-2">
            <Button
              variant={viewMode === 'week' ? 'default' : 'outline'}
              size="xs"
              onClick={() => setViewMode('week')}
            >
              Week
            </Button>
            <Button
              variant={viewMode === 'month' ? 'default' : 'outline'}
              size="xs"
              onClick={() => setViewMode('month')}
            >
              Month
            </Button>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigateWeek(-1)}
          >
            <Icon name="ChevronLeft" size={16} />
          </Button>
          <span className="text-sm font-medium text-text-primary min-w-32 text-center">
            {weekDays?.[0]?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {' '}
            {weekDays?.[6]?.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </span>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigateWeek(1)}
          >
            <Icon name="ChevronRight" size={16} />
          </Button>
        </div>
      </div>
      {/* Week View */}
      <div className="grid grid-cols-7 gap-1 mb-4">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']?.map((day) => (
          <div key={day} className="text-center text-sm font-medium text-text-secondary py-2">
            {day}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1 min-h-96">
        {weekDays?.map((day, dayIndex) => {
          const dayContent = getContentForDate(day);
          const isToday = day?.toDateString() === new Date()?.toDateString();
          
          return (
            <div
              key={dayIndex}
              className={`border border-border rounded-lg p-2 min-h-32 ${
                isToday ? 'bg-accent/10 border-accent' : 'bg-background'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`text-sm font-medium ${
                  isToday ? 'text-accent' : 'text-text-primary'
                }`}>
                  {day?.getDate()}
                </span>
                {dayContent?.length > 0 && (
                  <span className="text-xs text-text-secondary">
                    {dayContent?.length} post{dayContent?.length !== 1 ? 's' : ''}
                  </span>
                )}
              </div>
              <div className="space-y-1">
                {dayContent?.slice(0, 3)?.map((content, index) => (
                  <div
                    key={index}
                    className="group relative"
                    draggable
                    onDragStart={(e) => {
                      e?.dataTransfer?.setData('text/plain', JSON.stringify(content));
                    }}
                  >
                    <div className={`p-2 rounded text-xs cursor-move hover:shadow-sm transition-smooth ${getPlatformColor(content?.platform)} text-white`}>
                      <div className="flex items-center space-x-1 mb-1">
                        <Icon name={getPlatformIcon(content?.platform)} size={12} />
                        <span className="font-medium truncate">{content?.title}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="opacity-90">{formatTime(content?.scheduledTime)}</span>
                        <div className={`px-1 py-0.5 rounded text-xs ${
                          content?.status === 'scheduled' ? 'bg-white/20' :
                          content?.status === 'published'? 'bg-green-500/30' : 'bg-red-500/30'
                        }`}>
                          {content?.status}
                        </div>
                      </div>
                    </div>

                    {/* Hover Actions */}
                    <div className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="flex items-center space-x-1 p-1">
                        <button
                          onClick={() => onReschedule(content)}
                          className="w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-gray-100"
                        >
                          <Icon name="Edit2" size={10} className="text-gray-600" />
                        </button>
                        {content?.status === 'scheduled' && (
                          <button
                            onClick={() => onPublish(content)}
                            className="w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-gray-100"
                          >
                            <Icon name="Send" size={10} className="text-gray-600" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                {dayContent?.length > 3 && (
                  <div className="text-xs text-text-secondary text-center py-1">
                    +{dayContent?.length - 3} more
                  </div>
                )}
              </div>
              {/* Drop Zone */}
              <div
                className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity"
                onDrop={(e) => {
                  e?.preventDefault();
                  const content = JSON.parse(e?.dataTransfer?.getData('text/plain'));
                  onReschedule({
                    ...content,
                    scheduledDate: day?.toISOString()?.split('T')?.[0]
                  });
                }}
                onDragOver={(e) => e?.preventDefault()}
              >
                <div className="w-full h-full border-2 border-dashed border-accent/50 rounded-lg flex items-center justify-center">
                  <Icon name="Plus" size={16} className="text-accent/50" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {/* Calendar Legend */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded"></div>
              <span className="text-xs text-text-secondary">Published</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded"></div>
              <span className="text-xs text-text-secondary">Scheduled</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded"></div>
              <span className="text-xs text-text-secondary">Failed</span>
            </div>
          </div>
          <div className="text-xs text-text-secondary">
            Drag and drop to reschedule content
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentCalendar;