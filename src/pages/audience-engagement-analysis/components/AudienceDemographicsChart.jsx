import React, { useState } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

import Button from '../../../components/ui/Button';

const AudienceDemographicsChart = () => {
  const [activeView, setActiveView] = useState('age');

  const ageData = [
    { name: '18-24', value: 18, count: 12450, color: '#3B82F6' },
    { name: '25-34', value: 32, count: 22100, color: '#10B981' },
    { name: '35-44', value: 28, count: 19320, color: '#F59E0B' },
    { name: '45-54', value: 15, count: 10350, color: '#EF4444' },
    { name: '55+', value: 7, count: 4830, color: '#8B5CF6' }
  ];

  const genderData = [
    { name: 'Female', value: 58, count: 40020, color: '#EC4899' },
    { name: 'Male', value: 39, count: 26910, color: '#3B82F6' },
    { name: 'Other', value: 3, count: 2070, color: '#10B981' }
  ];

  const locationData = [
    { name: 'United States', value: 45, count: 31050 },
    { name: 'United Kingdom', value: 12, count: 8280 },
    { name: 'Canada', value: 8, count: 5520 },
    { name: 'Australia', value: 6, count: 4140 },
    { name: 'Germany', value: 5, count: 3450 },
    { name: 'France', value: 4, count: 2760 },
    { name: 'Others', value: 20, count: 13800 }
  ];

  const interestData = [
    { name: 'Technology', value: 35, count: 24150 },
    { name: 'Business', value: 28, count: 19320 },
    { name: 'Marketing', value: 22, count: 15180 },
    { name: 'Design', value: 18, count: 12420 },
    { name: 'Finance', value: 15, count: 10350 },
    { name: 'Health', value: 12, count: 8280 }
  ];

  const getCurrentData = () => {
    switch (activeView) {
      case 'age': return ageData;
      case 'gender': return genderData;
      case 'location': return locationData;
      case 'interests': return interestData;
      default: return ageData;
    }
  };

  const getChartTitle = () => {
    switch (activeView) {
      case 'age': return 'Age Distribution';
      case 'gender': return 'Gender Distribution';
      case 'location': return 'Geographic Distribution';
      case 'interests': return 'Interest Categories';
      default: return 'Demographics';
    }
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-surface border border-border rounded-lg p-3 shadow-elevated">
          <p className="text-sm font-medium text-text-primary">{data?.name}</p>
          <p className="text-sm text-text-secondary">
            {data?.value}% ({data?.count?.toLocaleString()} users)
          </p>
        </div>
      );
    }
    return null;
  };

  const renderChart = () => {
    const data = getCurrentData();
    
    if (activeView === 'location' || activeView === 'interests') {
      return (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis 
              dataKey="name" 
              tick={{ fontSize: 12, fill: '#64748B' }}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="value" fill="#3B82F6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      );
    }

    return (
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={120}
            paddingAngle={2}
            dataKey="value"
          >
            {data?.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry?.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            verticalAlign="bottom" 
            height={36}
            formatter={(value, entry) => (
              <span style={{ color: entry?.color }}>{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    );
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">Audience Demographics</h3>
          <p className="text-sm text-text-secondary mt-1">
            Detailed breakdown of your audience composition
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant={activeView === 'age' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveView('age')}
          >
            Age
          </Button>
          <Button
            variant={activeView === 'gender' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveView('gender')}
          >
            Gender
          </Button>
          <Button
            variant={activeView === 'location' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveView('location')}
          >
            Location
          </Button>
          <Button
            variant={activeView === 'interests' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveView('interests')}
          >
            Interests
          </Button>
        </div>
      </div>
      <div className="mb-4">
        <h4 className="text-md font-medium text-text-primary mb-2">{getChartTitle()}</h4>
      </div>
      {renderChart()}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {getCurrentData()?.slice(0, 4)?.map((item, index) => (
          <div key={index} className="text-center">
            <div className="text-2xl font-bold text-text-primary">{item?.value}%</div>
            <div className="text-sm text-text-secondary">{item?.name}</div>
            <div className="text-xs text-text-secondary mt-1">
              {item?.count?.toLocaleString()} users
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AudienceDemographicsChart;