import React, { useState } from 'react';
import Layout from '../../components/layout/Layout';
import { Search, Info, FileText, BarChart2, AlertCircle, Download, BookOpen, ChevronDown, CheckSquare, Square } from 'lucide-react';

const mockReports = [
  {
    id: 1,
    title: '0226模拟考试（测试用）',
    questionCount: 9,
    type: '考试',
    time: '2026-02-26 15:35:01',
    count: 10,
    target: '八年级1班'
  },
  {
    id: 2,
    title: '睿达拔尖培优100讲—第11讲 绝对值',
    questionCount: 14,
    type: '作业',
    time: '2026-02-05 13:18:24',
    count: 1,
    target: '启望学校测试初中—数学竞赛班/七年级1班'
  },
  {
    id: 3,
    title: '浙江省创新教育初中协作体2025学年第一学期 七年级数学一试',
    questionCount: 16,
    type: '考试',
    typeExtra: '跨班',
    time: '2025-11-04 16:00:52',
    count: 3,
    target: '七年级1班'
  },
  {
    id: 4,
    title: '睿达拔尖培优100讲 第二十一讲：可化为一元二次方程的方程',
    questionCount: 14,
    type: '作业',
    time: '2026-02-05 08:40:44',
    count: 1,
    target: '启望学校测试初中—数学竞赛班'
  }
];

const ClassReport: React.FC = () => {
  const [activeTab, setActiveTab] = useState('全部');
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const toggleSelectAll = () => {
    if (selectedIds.length === mockReports.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(mockReports.map(r => r.id));
    }
  };

  const toggleSelect = (id: number) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(i => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Notice Bar */}
        <div className="bg-[#EEF2FF] border border-[#D0D7F6] rounded-md p-3 flex items-start mb-6">
          <Info className="w-5 h-5 text-[#4285F4] mr-2 mt-0.5 flex-shrink-0" />
          <p className="text-[#5F6368] text-sm">
            您可以在这里查看作业详情、班级报告、错题，并且可以导出班级报告、作业共性错题和学生个性错题。
          </p>
        </div>

        {/* Filter Controls */}
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex flex-wrap items-center gap-6 mb-6">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="请输入关键字搜索作业" 
              className="pl-9 pr-4 py-2 border border-gray-300 rounded-md text-sm w-64 focus:outline-none focus:border-[#4285F4] focus:ring-1 focus:ring-[#4285F4]"
            />
          </div>

          <div className="flex items-center">
            <span className="text-gray-600 text-sm mr-3">类型：</span>
            <div className="flex space-x-2">
              {['全部', '作业', '考试'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 text-sm rounded-md transition-colors ${
                    activeTab === tab 
                      ? 'bg-[#4285F4] text-white' 
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center">
            <span className="text-gray-600 text-sm mr-3">布置时间：</span>
            <div className="relative mr-4">
              <select className="appearance-none pl-4 pr-8 py-2 border border-gray-300 rounded-md text-sm text-gray-700 bg-white focus:outline-none focus:border-[#4285F4]">
                <option>最近一学期</option>
                <option>最近一月</option>
                <option>最近一周</option>
              </select>
              <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none" />
            </div>
            <div className="px-4 py-2 border border-gray-300 rounded-md text-sm text-gray-600 bg-white">
              2025-09-24 ~ 2026-03-23
            </div>
          </div>
        </div>

        {/* List Header */}
        <div className="bg-white rounded-t-lg border border-gray-200 p-4 flex items-center justify-between border-b-0">
          <div className="flex items-center cursor-pointer" onClick={toggleSelectAll}>
            {selectedIds.length === mockReports.length && mockReports.length > 0 ? (
              <CheckSquare className="w-5 h-5 text-[#4285F4] mr-3" />
            ) : (
              <Square className="w-5 h-5 text-gray-300 mr-3" />
            )}
            <span className="text-gray-600 text-sm">全选</span>
          </div>
          <button className="flex items-center text-[#4285F4] text-sm hover:text-blue-700 transition-colors">
            <BarChart2 className="w-4 h-4 mr-1.5" />
            生成阶段报告
          </button>
        </div>

        {/* List Items */}
        <div className="bg-white border border-gray-200 rounded-b-lg divide-y divide-gray-100">
          {mockReports.map(report => (
            <div key={report.id} className="p-6 flex items-start hover:bg-gray-50 transition-colors">
              <div className="cursor-pointer mt-1" onClick={() => toggleSelect(report.id)}>
                {selectedIds.includes(report.id) ? (
                  <CheckSquare className="w-5 h-5 text-[#4285F4] mr-4" />
                ) : (
                  <Square className="w-5 h-5 text-gray-300 mr-4" />
                )}
              </div>
              
              <div className="w-12 h-14 bg-[#EEF2FF] rounded-md flex items-center justify-center mr-5 flex-shrink-0">
                <FileText className="w-7 h-7 text-[#4285F4]" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center mb-3">
                  <h3 className="text-[16px] font-bold text-gray-900 mr-3">{report.title}</h3>
                  <span className="text-gray-400 text-sm mr-3">({report.questionCount}题)</span>
                  <span className="px-2 py-0.5 border border-[#8AB4F8] text-[#4285F4] bg-[#F4F8FE] rounded text-xs">
                    {report.type}
                  </span>
                  {report.typeExtra && (
                    <span className="ml-2 px-2 py-0.5 border border-[#8AB4F8] text-[#4285F4] bg-[#F4F8FE] rounded text-xs">
                      {report.typeExtra}
                    </span>
                  )}
                </div>
                
                <div className="space-y-1.5">
                  <div className="text-sm text-gray-500">
                    统计时间：<span className="text-gray-600">{report.time}</span>
                  </div>
                  <div className="text-sm text-gray-500">
                    完成人数：<span className="text-gray-600">{report.count}</span>
                  </div>
                  <div className="text-sm text-gray-500">
                    布置对象：<span className="text-gray-600">{report.target}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col space-y-4 ml-6 pl-6 border-l border-gray-100">
                <div className="flex space-x-6">
                  <button className="flex items-center text-gray-600 hover:text-[#4285F4] transition-colors text-sm">
                    <FileText className="w-4 h-4 mr-1.5 text-[#4285F4]" />
                    原卷
                  </button>
                  <button className="flex items-center text-gray-600 hover:text-[#4285F4] transition-colors text-sm">
                    <Download className="w-4 h-4 mr-1.5 text-[#4285F4]" />
                    导出试卷
                  </button>
                </div>
                <div className="flex space-x-6">
                  <button className="flex items-center text-gray-600 hover:text-[#4285F4] transition-colors text-sm">
                    <BarChart2 className="w-4 h-4 mr-1.5 text-[#4285F4]" />
                    报告
                  </button>
                  <button 
                    className="flex items-center text-gray-600 hover:text-[#4285F4] transition-colors text-sm"
                    onClick={() => window.location.href = '/analysis/student-booklet'}
                  >
                    <BookOpen className="w-4 h-4 mr-1.5 text-[#4285F4]" />
                    学生个册
                  </button>
                </div>
                <div className="flex space-x-6">
                  <button className="flex items-center text-gray-600 hover:text-[#4285F4] transition-colors text-sm">
                    <AlertCircle className="w-4 h-4 mr-1.5 text-[#4285F4]" />
                    错题
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default ClassReport;
