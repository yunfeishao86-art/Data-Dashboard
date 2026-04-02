import React from 'react';

const Statistics: React.FC = () => {
  const stats = [
    { value: '604', unit: '讲', label: '课程' },
    { value: '780,998', unit: '题', label: '题目' },
    { value: '6,984', unit: '份', label: '试卷' },
    { value: '2,467', unit: '份', label: '联考测评卷' },
  ];

  return (
    <div className="bg-white rounded-lg p-8 shadow-sm mb-6">
      <div className="text-gray-400 text-sm mb-6">当前资源</div>
      <div className="grid grid-cols-4 divide-x divide-gray-100">
        {stats.map((stat, index) => (
          <div key={index} className="flex flex-col items-center justify-center">
            <div className="flex items-baseline space-x-2 mb-2">
              <span className="text-4xl font-bold text-primary">{stat.value}</span>
              <span className="text-primary font-medium text-lg">{stat.unit}</span>
            </div>
            <div className="text-gray-500 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Statistics;
