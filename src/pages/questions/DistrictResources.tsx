import React, { useState } from 'react';
import Header from '../../components/layout/Header';
import { Search, Calculator, FileText } from 'lucide-react';

const DistrictResources: React.FC = () => {
  const [activeTab, setActiveTab] = useState('教辅书');

  const tabs = ['文件', '教辅书', '试卷'];

  const resources = [
    {
      id: 1,
      title: '2022年浙江数学中考汇编',
      questions: 263,
      files: 0,
      coverTitle1: '2022年',
      coverTitle2: '浙江数学中考汇编',
      tag: '整组'
    },
    {
      id: 2,
      title: '浙教版 八年级下册数学作业本（1）',
      questions: 19,
      files: 0,
      coverTitle1: '浙教版 八',
      coverTitle2: '年级下册数学作业本...',
      tag: '整组'
    },
    {
      id: 3,
      title: '浙教版 八年级下册数学作业本（2）',
      questions: 13,
      files: 0,
      coverTitle1: '浙教版 八',
      coverTitle2: '年级下册数学作业本...',
      tag: '整组'
    },
    {
      id: 4,
      title: '2021年浙江数学中考汇编',
      questions: 239,
      files: 0,
      coverTitle1: '2021年',
      coverTitle2: '浙江数学中考汇编',
      tag: '整组'
    },
    {
      id: 5,
      title: '2023年浙江数学中考汇编',
      questions: 298,
      files: 0,
      coverTitle1: '2023年',
      coverTitle2: '浙江数学中考汇编',
      tag: '整组'
    },
    {
      id: 6,
      title: '2023年浙江省初中数学一模汇编',
      questions: 2076,
      files: 0,
      coverTitle1: '2023年',
      coverTitle2: '浙江省初中数学一模...',
      tag: '整组'
    },
    {
      id: 7,
      title: '2023年浙江省初中数学二三轮汇编',
      questions: 535,
      files: 0,
      coverTitle1: '2023年',
      coverTitle2: '浙江省初中数学二模...',
      tag: '整组'
    },
    {
      id: 8,
      title: '2024年5-6月浙江中考数学三模试卷',
      questions: 336,
      files: 0,
      coverTitle1: '2024年',
      coverTitle2: '5-6月浙江中考数学...',
      tag: '整组'
    },
    {
      id: 9,
      title: '浙江数学新中考 黄金8卷',
      questions: 192,
      files: 0,
      coverTitle1: '浙江数学',
      coverTitle2: '新中考 黄金8卷',
      tag: '整组'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      
      {/* Top Navigation Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex space-x-12 h-14">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-2 h-full flex items-center text-base transition-colors ${
                  activeTab === tab 
                    ? 'text-gray-900 font-bold' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[#4285F4]" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 max-w-[1400px] mx-auto w-full px-6 py-6 flex flex-col">
        {/* Filter Area */}
        <div className="bg-white rounded-lg p-6 mb-6 shadow-sm border border-gray-100">
          {/* Search */}
          <div className="relative w-[300px] mb-6">
            <input 
              type="text" 
              placeholder="请输入" 
              className="w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>

          {/* Filter Rows */}
          <div className="space-y-4 text-sm">
            <div className="flex items-center">
              <span className="text-gray-500 w-24 tracking-widest">创 建 者：</span>
              <div className="flex space-x-6">
                <span className="text-[#4285F4] bg-blue-50 px-3 py-1 rounded cursor-pointer">全部</span>
                <span className="text-gray-600 px-3 py-1 cursor-pointer hover:text-gray-900">校本共建</span>
              </div>
            </div>
            <div className="flex items-center">
              <span className="text-gray-500 w-24 tracking-widest">年 级：</span>
              <div className="flex space-x-6">
                <span className="text-[#4285F4] bg-blue-50 px-3 py-1 rounded cursor-pointer">全部</span>
                <span className="text-gray-600 px-3 py-1 cursor-pointer hover:text-gray-900">七上</span>
                <span className="text-gray-600 px-3 py-1 cursor-pointer hover:text-gray-900">八上</span>
              </div>
            </div>
            <div className="flex items-center">
              <span className="text-gray-500 w-24 tracking-widest">教材版本：</span>
              <div className="flex space-x-6">
                <span className="text-[#4285F4] bg-blue-50 px-3 py-1 rounded cursor-pointer">全部</span>
              </div>
            </div>
          </div>
        </div>

        {/* Resource Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((res) => (
            <div key={res.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden flex shadow-sm hover:shadow-md transition-shadow relative h-36">
              
              {/* Purple Tag */}
              <div className="absolute top-0 right-0 bg-purple-700 text-white text-[10px] px-2 py-0.5 rounded-bl-lg z-10 flex items-center">
                <span className="mr-1 bg-white text-purple-700 text-[8px] px-1 rounded-sm">启望</span>教辅
              </div>

              {/* Cover (Left) */}
              <div className="w-1/3 bg-gradient-to-br from-orange-400 to-orange-500 p-4 flex flex-col justify-between relative overflow-hidden shrink-0">
                {/* Gray Tag on Cover */}
                <div className="absolute top-2 left-2 bg-black/20 text-white text-[10px] px-1.5 py-0.5 rounded backdrop-blur-sm">
                  {res.tag}
                </div>
                
                <div className="text-white mt-4">
                  <div className="text-xs font-medium mb-0.5">{res.coverTitle1}</div>
                  <div className="text-sm font-bold leading-tight break-words">{res.coverTitle2}</div>
                </div>

                <div className="text-white/60 font-mono text-xl tracking-widest mt-auto">
                  + = <br/>
                  × ÷
                </div>
              </div>

              {/* Info (Right) */}
              <div className="p-4 flex-1 flex flex-col justify-center">
                <h3 className="text-gray-900 font-bold text-base mb-3 line-clamp-2 pr-8">{res.title}</h3>
                <div className="flex items-center text-xs text-gray-500 space-x-6">
                  <div className="flex items-center">
                    <span>题目：</span>
                    <span className="ml-1">{res.questions} 道</span>
                  </div>
                  <div className="flex items-center">
                    <span>文件：</span>
                    <span className="ml-1">{res.files} 个</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DistrictResources;
