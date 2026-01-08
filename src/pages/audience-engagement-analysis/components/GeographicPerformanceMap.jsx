import React, { useState } from 'react';

import Button from '../../../components/ui/Button';

const GeographicPerformanceMap = () => {
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [viewMode, setViewMode] = useState('engagement');

  const countryData = [
    {
      country: 'United States',
      code: 'US',
      engagement: 85,
      users: 31050,
      sessions: 45200,
      bounceRate: 32,
      avgSessionDuration: '3:45',
      topCities: ['New York', 'Los Angeles', 'Chicago'],
      coordinates: { lat: 39.8283, lng: -98.5795 }
    },
    {
      country: 'United Kingdom',
      code: 'UK',
      engagement: 78,
      users: 8280,
      sessions: 12400,
      bounceRate: 28,
      avgSessionDuration: '4:12',
      topCities: ['London', 'Manchester', 'Birmingham'],
      coordinates: { lat: 55.3781, lng: -3.4360 }
    },
    {
      country: 'Canada',
      code: 'CA',
      engagement: 82,
      users: 5520,
      sessions: 8100,
      bounceRate: 30,
      avgSessionDuration: '3:58',
      topCities: ['Toronto', 'Vancouver', 'Montreal'],
      coordinates: { lat: 56.1304, lng: -106.3468 }
    },
    {
      country: 'Australia',
      code: 'AU',
      engagement: 88,
      users: 4140,
      sessions: 6200,
      bounceRate: 25,
      avgSessionDuration: '4:35',
      topCities: ['Sydney', 'Melbourne', 'Brisbane'],
      coordinates: { lat: -25.2744, lng: 133.7751 }
    },
    {
      country: 'Germany',
      code: 'DE',
      engagement: 75,
      users: 3450,
      sessions: 5100,
      bounceRate: 35,
      avgSessionDuration: '3:22',
      topCities: ['Berlin', 'Munich', 'Hamburg'],
      coordinates: { lat: 51.1657, lng: 10.4515 }
    },
    {
      country: 'France',
      code: 'FR',
      engagement: 72,
      users: 2760,
      sessions: 4200,
      bounceRate: 38,
      avgSessionDuration: '3:15',
      topCities: ['Paris', 'Lyon', 'Marseille'],
      coordinates: { lat: 46.2276, lng: 2.2137 }
    }
  ];

  const regionData = [
    { region: 'North America', engagement: 84, users: 36570, growth: '+12%' },
    { region: 'Europe', engagement: 75, users: 14490, growth: '+8%' },
    { region: 'Asia Pacific', engagement: 79, users: 12420, growth: '+15%' },
    { region: 'South America', engagement: 68, users: 3450, growth: '+5%' },
    { region: 'Africa', engagement: 71, users: 2070, growth: '+18%' }
  ];

  const getEngagementColor = (engagement) => {
    if (engagement >= 80) return 'bg-success';
    if (engagement >= 70) return 'bg-warning';
    return 'bg-error';
  };

  const getEngagementIntensity = (engagement) => {
    if (engagement >= 80) return 'opacity-100';
    if (engagement >= 70) return 'opacity-75';
    if (engagement >= 60) return 'opacity-50';
    return 'opacity-25';
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">Geographic Performance</h3>
          <p className="text-sm text-text-secondary mt-1">
            Engagement patterns across different regions and countries
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant={viewMode === 'engagement' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('engagement')}
          >
            Engagement
          </Button>
          <Button
            variant={viewMode === 'users' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('users')}
          >
            Users
          </Button>
          <Button
            variant={viewMode === 'sessions' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('sessions')}
          >
            Sessions
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Interactive Map Placeholder */}
        <div className="bg-muted rounded-lg p-4 h-80 flex items-center justify-center relative overflow-hidden">
          <iframe
            width="100%"
            height="100%"
            loading="lazy"
            title="Global Audience Distribution"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=39.8283,-98.5795&z=2&output=embed"
            className="rounded-lg"
          />
          
          {/* Overlay with engagement indicators */}
          <div className="absolute inset-0 pointer-events-none">
            {countryData?.map((country, index) => (
              <div
                key={country?.code}
                className={`absolute w-3 h-3 rounded-full ${getEngagementColor(country?.engagement)} ${getEngagementIntensity(country?.engagement)} animate-pulse`}
                style={{
                  top: `${20 + (index * 12)}%`,
                  left: `${15 + (index * 15)}%`
                }}
                title={`${country?.country}: ${country?.engagement}% engagement`}
              />
            ))}
          </div>
        </div>

        {/* Country Performance List */}
        <div className="space-y-3">
          <h4 className="text-md font-medium text-text-primary mb-4">Top Performing Countries</h4>
          {countryData?.map((country, index) => (
            <div
              key={country?.code}
              className={`p-4 rounded-lg border transition-smooth cursor-pointer ${
                selectedRegion === country?.code
                  ? 'border-accent bg-accent/5' :'border-border hover:border-accent/50 hover:bg-muted/50'
              }`}
              onClick={() => setSelectedRegion(selectedRegion === country?.code ? null : country?.code)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${getEngagementColor(country?.engagement)}`} />
                  <div>
                    <div className="font-medium text-text-primary">{country?.country}</div>
                    <div className="text-sm text-text-secondary">
                      {country?.users?.toLocaleString()} users
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-text-primary">
                    {country?.engagement}%
                  </div>
                  <div className="text-sm text-text-secondary">engagement</div>
                </div>
              </div>
              
              {selectedRegion === country?.code && (
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-text-secondary">Sessions</div>
                      <div className="font-medium text-text-primary">
                        {country?.sessions?.toLocaleString()}
                      </div>
                    </div>
                    <div>
                      <div className="text-text-secondary">Bounce Rate</div>
                      <div className="font-medium text-text-primary">
                        {country?.bounceRate}%
                      </div>
                    </div>
                    <div>
                      <div className="text-text-secondary">Avg. Session</div>
                      <div className="font-medium text-text-primary">
                        {country?.avgSessionDuration}
                      </div>
                    </div>
                    <div>
                      <div className="text-text-secondary">Top Cities</div>
                      <div className="font-medium text-text-primary">
                        {country?.topCities?.slice(0, 2)?.join(', ')}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      {/* Regional Summary */}
      <div className="mt-6">
        <h4 className="text-md font-medium text-text-primary mb-4">Regional Performance Summary</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {regionData?.map((region, index) => (
            <div key={index} className="bg-muted rounded-lg p-4 text-center">
              <div className="text-lg font-bold text-text-primary">
                {region?.engagement}%
              </div>
              <div className="text-sm text-text-secondary mb-2">
                {region?.region}
              </div>
              <div className="text-xs text-text-secondary">
                {region?.users?.toLocaleString()} users
              </div>
              <div className={`text-xs mt-1 ${
                region?.growth?.startsWith('+') ? 'text-success' : 'text-error'
              }`}>
                {region?.growth} growth
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Legend */}
      <div className="mt-6 flex items-center justify-center space-x-6 text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-success" />
          <span className="text-text-secondary">High Engagement (80%+)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-warning" />
          <span className="text-text-secondary">Medium Engagement (70-79%)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-error" />
          <span className="text-text-secondary">Low Engagement (&lt;70%)</span>
        </div>
      </div>
    </div>
  );
};

export default GeographicPerformanceMap;