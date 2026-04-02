import React, { useState, useMemo } from 'react';
import Layout from '../../components/layout/Layout';
import { ChevronDown, Search, Download, Settings, BarChart2, Wand2, TrendingUp, AlertCircle, CheckCircle2, PieChart, ArrowUp, ArrowDown, Target, ChevronRight, FileText, LineChart as LineChartIcon, BookOpen, Activity } from 'lucide-react';

// === Mock Data Generator for Stage Report ===
const pseudoRandom = (seed: number) => {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
};

const getStringHash = (str: string) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
};

const generateStageData = (studentName: string) => {
  const hash = getStringHash(studentName);
  const baseScore = 60 + (hash % 30); // 60-90 range
  const trend = hash % 2 === 0 ? 'up' : 'down';
  
  const historyExams = Array.from({ length: 6 }).map((_, i) => ({
    name: `第${10 + i}周 测试`,
    score: Math.min(100, Math.max(0, baseScore + (trend === 'up' ? i * 3 : -i * 2) + (pseudoRandom(hash + i) * 10 - 5))),
    rank: Math.max(1, Math.floor(20 - (trend === 'up' ? i * 2 : -i * 1) + (pseudoRandom(hash + i + 10) * 5 - 2))),
    classAvg: 75 + pseudoRandom(hash + i + 20) * 5
  }));

  const allWeaknesses = [
    { name: '二次函数图像与性质', count: 4, errorRate: '75%', stars: 1 },
    { name: '一元二次方程根的判别式', count: 3, errorRate: '66%', stars: 2 },
    { name: '相似三角形判定', count: 5, errorRate: '60%', stars: 2 },
    { name: '圆的切线性质', count: 3, errorRate: '80%', stars: 1 },
    { name: '反比例函数综合', count: 4, errorRate: '55%', stars: 2 },
    { name: '特殊平行四边形', count: 2, errorRate: '70%', stars: 1 },
  ];
  
  // Pick 2 consistent weaknesses based on hash
  const wIndex1 = hash % allWeaknesses.length;
  const wIndex2 = (hash + 1) % allWeaknesses.length;
  const weaknesses = [allWeaknesses[wIndex1], allWeaknesses[wIndex2]];

  // 知识点掌握度分布数据
  const masteryStats = [
    { 
      level: '熟练掌握', 
      desc: '正确率 > 80%', 
      count: Math.floor(100 + (hash % 50)), 
      trend: 'up',
      bgClass: 'bg-[#F2FCE8]',
      borderClass: 'border-[#D9F5C5]',
      textClass: 'text-gray-900',
      iconClass: 'text-green-500'
    },
    { 
      level: '基本掌握', 
      desc: '60% ≤ 正确率 ≤ 80%', 
      count: Math.floor(30 + (hash % 30)), 
      trend: 'up',
      bgClass: 'bg-[#FFF7E6]',
      borderClass: 'border-[#FDE8B4]',
      textClass: 'text-gray-900',
      iconClass: 'text-orange-400'
    },
    { 
      level: '重点攻克', 
      desc: '正确率 < 60%', 
      count: Math.floor(5 + (hash % 15)), 
      trend: 'down',
      bgClass: 'bg-[#FFF0F0]',
      borderClass: 'border-[#FCDADA]',
      textClass: 'text-gray-900',
      iconClass: 'text-red-500'
    }
  ];

  // Top 5 重点攻克知识点
  const topWeaknesses = [
    { id: 1, name: '二次函数的图像与性质', subject: '数学', mastery: '20%', isHighlight: false, badgeColor: 'bg-red-100 text-red-500' },
    { id: 2, name: '文言文实词与虚词', subject: '语文', mastery: '25%', isHighlight: false, badgeColor: 'bg-orange-100 text-orange-500' },
    { id: 3, name: '牛顿第一定律应用', subject: '科学', mastery: '30%', isHighlight: true, badgeColor: 'bg-yellow-100 text-yellow-600' },
    { id: 4, name: '现在完成时态', subject: '英语', mastery: '35%', isHighlight: false, badgeColor: 'bg-gray-100 text-gray-500' },
    { id: 5, name: '中国古代政治制度', subject: '社会', mastery: '40%', isHighlight: false, badgeColor: 'bg-gray-100 text-gray-500' },
  ];

  // 错题统计数据
  const errorStats = {
    total: Math.floor(10 + (hash % 20)),
    recent: Math.floor(1 + (hash % 5)),
    rate: `${(5 + (hash % 15)).toFixed(1)}%`,
    trendData: [
      { date: '02-18', count: Math.floor(10 + pseudoRandom(hash) * 5) },
      { date: '02-23', count: Math.floor(12 + pseudoRandom(hash + 1) * 5) },
      { date: '02-28', count: Math.floor(8 + pseudoRandom(hash + 2) * 5) },
      { date: '03-05', count: Math.floor(18 + pseudoRandom(hash + 3) * 5) },
      { date: '03-10', count: Math.floor(5 + pseudoRandom(hash + 4) * 3) },
      { date: '03-15', count: Math.floor(2 + pseudoRandom(hash + 5) * 2) },
      { date: '03-19', count: 0 }
    ]
  };

  return {
    overview: {
      examCount: 6,
      avgScoreRate: `${(baseScore + 5).toFixed(1)}%`,
      avgRank: Math.floor(10 + (hash % 15)),
      progress: trend === 'up' ? `上升 ${Math.floor((hash % 5) + 1)} 名` : `下降 ${Math.floor((hash % 3) + 1)} 名`
    },
    historyExams,
    weaknesses,
    masteryStats,
    topWeaknesses,
    errorStats,
    aiInsight: trend === 'up' 
      ? `${studentName}近期学习状态稳步提升，尤其在基础代数运算方面正确率较高。但在综合应用题（如${weaknesses[0].name}）上仍存在审题不清、步骤不严谨的问题。`
      : `${studentName}近期成绩出现小幅波动，主要失分点集中在${weaknesses[0].name}模块。建议重点复习该模块的基础概念，并通过针对性训练巩固记忆。`,
    aiAction: `1. 每日完成 3 道【${weaknesses[0].name}】专项练习题。\n2. 整理本月该模块错题，总结错误原因（计算失误 vs 概念不清）。\n3. 推荐复习教材第 4 章相关例题。`
  };
};

const StudentBooklet: React.FC = () => {
  const [activeTab, setActiveTab] = useState('学生个册');
  const [activeStudent, setActiveStudent] = useState('姜家林');
  const [activeKnowledgeTab, setActiveKnowledgeTab] = useState('优势知识点');
  const [showStageReport, setShowStageReport] = useState(false);
  
  const tabs = ['原卷', '报告', '共性错题', '学生答卷', '学生个册'];
  const students = ['包新悦', '姜家林', '李俊妍', '张相玮', '纪鹤涵', '张全坤', '王雨菲', '尤若希', '刘弘宁', '何可心', '潘梓钦', '赵亿验', '陈诺', '陈彦杰', '何天宇', '陈哲铭', '王承泽', '张子航', '洪一舟', '李家羽', '雷子烨', '武扬'];

  const stageData = useMemo(() => generateStageData(activeStudent), [activeStudent]);

  return (
    <Layout>
      <div className="flex flex-col min-h-screen bg-[#F5F7FA]">
        {/* Top Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex flex-col space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-800 font-medium mr-8">睿达拔尖培优100讲 第十六讲：二（多）元一次方程组 - 作业详情</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex space-x-6">
              {tabs.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`text-sm pb-1 border-b-2 transition-colors ${
                    activeTab === tab 
                      ? 'border-[#4285F4] text-[#4285F4] font-medium' 
                      : 'border-transparent text-gray-500 hover:text-gray-800'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <button className="text-[#4285F4] text-sm flex items-center hover:text-blue-700">
              报告设置
              <Settings className="w-4 h-4 ml-1" />
            </button>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex flex-1 overflow-hidden">
          {/* Left Column (Main) */}
          <div className="flex-1 overflow-y-auto p-6 relative">
            {showStageReport ? (
              // === 阶段性报告视图 ===
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">{activeStudent} - 阶段性学情报告</h2>
                  <button 
                    onClick={() => setShowStageReport(false)}
                    className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"
                  >
                    返回单次作业
                  </button>
                </div>

                {/* AI 智能诊断模块 (重点突出) */}
                <div className="bg-gradient-to-br from-[#EEF2FF] to-[#E0E7FF] rounded-xl shadow-sm border border-[#C7D2FE] p-6 mb-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Wand2 className="w-32 h-32 text-[#4F46E5]" />
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm mr-3">
                        <Wand2 className="w-5 h-5 text-[#4F46E5]" />
                      </div>
                      <h3 className="text-xl font-bold text-[#312E81]">AI 智能诊断与攻克建议</h3>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-white/80 backdrop-blur rounded-lg p-5 border border-white">
                        <h4 className="font-bold text-[#4338CA] flex items-center mb-3">
                          <AlertCircle className="w-4 h-4 mr-2" /> 学情诊断
                        </h4>
                        <p className="text-gray-700 leading-relaxed text-sm">
                          {stageData.aiInsight}
                        </p>
                      </div>
                      <div className="bg-white/80 backdrop-blur rounded-lg p-5 border border-white">
                        <h4 className="font-bold text-[#059669] flex items-center mb-3">
                          <CheckCircle2 className="w-4 h-4 mr-2" /> 攻克建议 (Action Plan)
                        </h4>
                        <div className="text-gray-700 leading-relaxed text-sm whitespace-pre-line">
                          {stageData.aiAction}
                        </div>
                        <button className="mt-4 px-4 py-2 bg-[#4F46E5] text-white text-sm rounded-md hover:bg-[#4338CA] transition-colors shadow-sm w-full">
                          一键生成靶向练习卷
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 数据概览卡片 */}
                <div className="grid grid-cols-4 gap-4 mb-6">
                  <div className="bg-white p-5 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center justify-center">
                    <span className="text-gray-500 text-sm mb-1">统计次数</span>
                    <span className="text-2xl font-bold text-gray-900">{stageData.overview.examCount} <span className="text-sm font-normal text-gray-500">次</span></span>
                  </div>
                  <div className="bg-white p-5 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center justify-center">
                    <span className="text-gray-500 text-sm mb-1">平均得分率</span>
                    <span className="text-2xl font-bold text-[#4285F4]">{stageData.overview.avgScoreRate}</span>
                  </div>
                  <div className="bg-white p-5 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center justify-center">
                    <span className="text-gray-500 text-sm mb-1">平均班级排名</span>
                    <span className="text-2xl font-bold text-gray-900">第 {stageData.overview.avgRank} <span className="text-sm font-normal text-gray-500">名</span></span>
                  </div>
                  <div className="bg-white p-5 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center justify-center">
                    <span className="text-gray-500 text-sm mb-1">综合进步指数</span>
                    <span className={`text-xl font-bold flex items-center ${stageData.overview.progress.includes('上升') ? 'text-green-600' : 'text-red-500'}`}>
                      {stageData.overview.progress.includes('上升') ? <TrendingUp className="w-5 h-5 mr-1" /> : <TrendingUp className="w-5 h-5 mr-1 transform rotate-180" />}
                      {stageData.overview.progress}
                    </span>
                  </div>
                </div>

                {/* 成绩与排名趋势图 */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-6">
                  <div className="flex items-center mb-6">
                    <div className="w-1 h-4 bg-[#4285F4] rounded mr-2"></div>
                    <h3 className="font-bold text-gray-900">成绩与排名趋势</h3>
                  </div>
                  <div className="h-64 border border-gray-100 rounded-md flex items-center justify-center bg-[#FAFAFA] relative overflow-hidden">
                    <div className="absolute top-4 left-4 text-xs text-gray-400">分数</div>
                    <div className="absolute top-4 right-4 text-xs text-gray-400">排名</div>
                    
                    <div className="w-full h-full pl-12 pr-12 py-8 flex flex-col justify-between">
                      <div className="flex-1 border-b border-gray-200 relative group">
                        {/* Y-axis labels (Score) */}
                        <div className="absolute -left-8 top-0 text-xs text-gray-400 transform -translate-y-1/2">100</div>
                        <div className="absolute -left-8 top-1/2 text-xs text-gray-400 transform -translate-y-1/2">50</div>
                        <div className="absolute -left-8 bottom-0 text-xs text-gray-400 transform translate-y-1/2">0</div>
                        
                        {/* Y-axis labels (Rank - reversed) */}
                        <div className="absolute -right-8 top-0 text-xs text-gray-400 transform -translate-y-1/2">1</div>
                        <div className="absolute -right-8 top-1/2 text-xs text-gray-400 transform -translate-y-1/2">25</div>
                        <div className="absolute -right-8 bottom-0 text-xs text-gray-400 transform translate-y-1/2">50</div>

                        <div className="absolute top-1/2 w-full border-t border-dashed border-gray-200"></div>

                        {/* Chart Lines Generation based on data */}
                        <svg className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 600 100">
                          {/* Score Line */}
                          <polyline 
                            points={stageData.historyExams.map((e, i) => `${(i / 5) * 600},${100 - e.score}`).join(' ')} 
                            fill="none" stroke="#4285F4" strokeWidth="2" 
                          />
                          {stageData.historyExams.map((e, i) => (
                            <circle key={`s-${i}`} cx={(i / 5) * 600} cy={100 - e.score} r="4" fill="#4285F4" />
                          ))}

                          {/* Rank Line */}
                          <polyline 
                            points={stageData.historyExams.map((e, i) => `${(i / 5) * 600},${(e.rank / 50) * 100}`).join(' ')} 
                            fill="none" stroke="#10B981" strokeWidth="2" strokeDasharray="4 4"
                          />
                          {stageData.historyExams.map((e, i) => (
                            <circle key={`r-${i}`} cx={(i / 5) * 600} cy={(e.rank / 50) * 100} r="4" fill="#10B981" />
                          ))}
                        </svg>
                      </div>
                      
                      <div className="flex justify-between mt-4 text-xs text-gray-500">
                        {stageData.historyExams.map((e, i) => <span key={i}>{e.name}</span>)}
                      </div>
                    </div>
                    
                    {/* Legend */}
                    <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-6 text-xs text-gray-600">
                      <div className="flex items-center"><span className="w-3 h-0.5 bg-[#4285F4] mr-1"></span>考试得分</div>
                      <div className="flex items-center"><span className="w-3 h-0.5 bg-[#10B981] border-t border-dashed border-[#10B981] mr-1"></span>班级排名</div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                  {/* 知识点掌握度分布 */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 flex flex-col">
                    <div className="flex items-center mb-6">
                      <PieChart className="w-5 h-5 text-[#4285F4] mr-2" />
                      <h3 className="font-bold text-gray-900 text-lg">知识点掌握度分布</h3>
                    </div>
                    <div className="space-y-4 flex-1 flex flex-col justify-center">
                      {stageData.masteryStats.map((item, i) => (
                        <div key={i} className={`flex items-center justify-between p-5 border ${item.borderClass} ${item.bgClass} rounded-xl`}>
                          <div className="flex flex-col">
                            <span className={`font-bold text-lg mb-1 ${item.textClass}`}>{item.level}</span>
                            <span className="text-sm text-gray-500">{item.desc}</span>
                          </div>
                          <div className="flex items-center">
                            <span className="text-4xl font-bold text-gray-900 mr-2">{item.count}</span>
                            {item.trend === 'up' ? (
                              <ArrowUp className={`w-6 h-6 ${item.iconClass}`} strokeWidth={3} />
                            ) : (
                              <ArrowDown className={`w-6 h-6 ${item.iconClass}`} strokeWidth={3} />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Top 5 重点攻克知识点 */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 flex flex-col">
                    <div className="flex items-center mb-6">
                      <Target className="w-5 h-5 text-red-500 mr-2" />
                      <h3 className="font-bold text-gray-900 text-lg">Top 5重点攻克知识点</h3>
                    </div>
                    <div className="space-y-3 flex-1">
                      {stageData.topWeaknesses.map((item) => (
                        <div 
                          key={item.id} 
                          className={`flex items-center justify-between p-3 rounded-xl border border-transparent transition-colors cursor-pointer group ${
                            item.isHighlight ? 'bg-red-50/50 hover:bg-red-50 border-red-100' : 'bg-gray-50/80 hover:bg-gray-100'
                          }`}
                        >
                          <div className="flex items-center flex-1">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mr-3 ${item.badgeColor}`}>
                              {item.id}
                            </div>
                            <span className={`font-medium mr-3 ${item.isHighlight ? 'text-red-500' : 'text-gray-800'}`}>
                              {item.name}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-gray-200 text-gray-500 text-xs">
                              {item.subject}
                            </span>
                          </div>
                          <div className="flex items-center">
                            <div className="flex flex-col items-end mr-3">
                              <span className="text-[10px] text-gray-400 leading-none mb-1">掌握度</span>
                              <span className="text-red-500 font-bold leading-none">{item.mastery}</span>
                            </div>
                            <ChevronRight className={`w-4 h-4 ${item.isHighlight ? 'text-red-400' : 'text-gray-400'} group-hover:translate-x-0.5 transition-transform`} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                  {/* 错题统计 */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 flex flex-col">
                    <div className="flex items-center mb-1">
                      <FileText className="w-5 h-5 text-gray-500 mr-2" />
                      <h3 className="font-bold text-gray-900 text-lg">错题统计</h3>
                    </div>
                    <p className="text-xs text-gray-400 mb-6 ml-7">错题统计概览</p>
                    
                    {/* Metrics Row */}
                    <div className="grid grid-cols-3 gap-3 mb-8">
                      <div className="bg-[#FFF0F0] rounded-lg p-4 flex flex-col justify-center">
                        <span className="text-xs text-gray-500 mb-1">总错题数</span>
                        <span className="text-2xl font-bold text-gray-900">{stageData.errorStats.total}</span>
                      </div>
                      <div className="bg-[#F0F5FF] rounded-lg p-4 flex flex-col justify-center">
                        <span className="text-xs text-gray-500 mb-1">近7天错题</span>
                        <span className="text-2xl font-bold text-gray-900">{stageData.errorStats.recent}</span>
                      </div>
                      <div className="bg-[#F2FCE8] rounded-lg p-4 flex flex-col justify-center">
                        <span className="text-xs text-gray-500 mb-1">错误率</span>
                        <span className="text-2xl font-bold text-gray-900">{stageData.errorStats.rate}</span>
                      </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="mb-8">
                      <h4 className="text-sm text-gray-500 mb-3">快捷操作</h4>
                      <div className="grid grid-cols-1 gap-4">
                        <button className="flex items-center justify-center py-2.5 bg-[#4285F4] text-white rounded-md hover:bg-blue-600 transition-colors">
                          <BookOpen className="w-4 h-4 mr-2" />
                          <span className="font-medium text-sm">进入错题本</span>
                        </button>
                      </div>
                    </div>

                    {/* Suggestions */}
                    <div>
                      <h4 className="text-sm text-gray-500 mb-3">巩固建议</h4>
                      <ul className="space-y-2 text-sm text-gray-800">
                        <li className="flex items-start">
                          <span className="text-gray-400 mr-2 mt-0.5">•</span>
                          重点复习高频错题
                        </li>
                        <li className="flex items-start">
                          <span className="text-gray-400 mr-2 mt-0.5">•</span>
                          定期回顾错题内容
                        </li>
                        <li className="flex items-start">
                          <span className="text-gray-400 mr-2 mt-0.5">•</span>
                          分析错题原因和知识盲点
                        </li>
                        <li className="flex items-start">
                          <span className="text-gray-400 mr-2 mt-0.5">•</span>
                          制定针对性学习计划
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* 错题趋势 (30天) */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 flex flex-col">
                    <div className="flex items-center mb-1">
                      <LineChartIcon className="w-5 h-5 text-gray-500 mr-2" />
                      <h3 className="font-bold text-gray-900 text-lg">错题趋势 (30天)</h3>
                    </div>
                    <p className="text-xs text-gray-400 mb-6 ml-7">错题数量趋势 (最近30天)</p>
                    
                    <div className="flex-1 relative mt-4">
                      <div className="absolute inset-0 flex flex-col justify-between pb-8">
                        {/* Y-axis lines and labels */}
                        {[20, 15, 10, 5, 0].map((val, idx) => (
                          <div key={idx} className="relative w-full border-t border-dashed border-gray-100 flex-1">
                            <span className="absolute -left-6 -top-2.5 text-[10px] text-gray-400 w-4 text-right">{val}</span>
                          </div>
                        ))}
                      </div>
                      
                      {/* Line Chart */}
                      <div className="absolute inset-0 pl-4 pb-8 h-full">
                        <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 600 200">
                          {/* Smooth curve generation using cubic bezier */}
                          <path 
                            d={`M 0,${200 - (stageData.errorStats.trendData[0].count / 20) * 200} 
                                C 100,${200 - (stageData.errorStats.trendData[0].count / 20) * 200} 
                                  50,${200 - (stageData.errorStats.trendData[1].count / 20) * 200} 
                                  100,${200 - (stageData.errorStats.trendData[1].count / 20) * 200}
                                S 150,${200 - (stageData.errorStats.trendData[2].count / 20) * 200} 
                                  200,${200 - (stageData.errorStats.trendData[2].count / 20) * 200}
                                S 250,${200 - (stageData.errorStats.trendData[3].count / 20) * 200} 
                                  300,${200 - (stageData.errorStats.trendData[3].count / 20) * 200}
                                S 350,${200 - (stageData.errorStats.trendData[4].count / 20) * 200} 
                                  400,${200 - (stageData.errorStats.trendData[4].count / 20) * 200}
                                S 450,${200 - (stageData.errorStats.trendData[5].count / 20) * 200} 
                                  500,${200 - (stageData.errorStats.trendData[5].count / 20) * 200}
                                S 550,${200 - (stageData.errorStats.trendData[6].count / 20) * 200} 
                                  600,${200 - (stageData.errorStats.trendData[6].count / 20) * 200}`}
                            fill="none" 
                            stroke="#EF4444" 
                            strokeWidth="3"
                          />
                          
                          {/* Data Points */}
                          {stageData.errorStats.trendData.map((point, i) => (
                            <circle 
                              key={i} 
                              cx={i * 100} 
                              cy={200 - (point.count / 20) * 200} 
                              r="5" 
                              fill="white" 
                              stroke="#EF4444" 
                              strokeWidth="2" 
                            />
                          ))}
                        </svg>
                        
                        {/* X-axis labels */}
                        <div className="absolute bottom-0 left-0 right-0 flex justify-between transform translate-y-6">
                          {stageData.errorStats.trendData.map((point, i) => (
                            <span key={i} className="text-[10px] text-gray-400 transform -translate-x-1/2" style={{ left: `${(i / 6) * 100}%`, position: i === 0 || i === 6 ? 'relative' : 'absolute' }}>
                              {point.date}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              // === 原作业详情视图 ===
              <div className="animate-in fade-in duration-300">
                {/* Header & Stats */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-6">
                  <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-4">
                <h2 className="text-xl font-bold text-gray-900">{activeStudent}</h2>
                <div className="flex space-x-4">
                  <button className="text-[#4285F4] text-sm flex items-center hover:text-blue-700">
                    <Download className="w-4 h-4 mr-1" />
                    下载报告
                  </button>
                  <button className="text-[#4285F4] text-sm flex items-center hover:text-blue-700">
                    <Download className="w-4 h-4 mr-1" />
                    批量下载
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-3 divide-x divide-gray-100 text-center">
                <div>
                  <div className="text-4xl font-bold text-gray-900 mb-1">100</div>
                  <div className="text-gray-500 text-sm">总分</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-gray-900 mb-1">94</div>
                  <div className="text-gray-500 text-sm">学生得分</div>
                </div>
                <div>
                  <div className="text-4xl font-bold mb-1">
                    <span className="text-red-500">1</span>
                    <span className="text-gray-900">/14</span>
                  </div>
                  <div className="text-gray-500 text-sm">错题数/总题数</div>
                </div>
              </div>
            </div>

            {/* Chart Section */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-6">
              <div className="flex items-center mb-6">
                <div className="w-1 h-4 bg-[#4285F4] rounded mr-2"></div>
                <h3 className="font-bold text-gray-900">成长轨迹</h3>
              </div>
              
              <div className="h-64 border border-gray-100 rounded-md flex items-center justify-center bg-[#FAFAFA] relative">
                <div className="absolute top-4 left-4 text-xs text-gray-400">分数</div>
                {/* Mock Chart Visualization */}
                <div className="w-full h-full pl-12 pr-8 py-8 flex flex-col justify-between">
                  <div className="flex-1 border-b border-gray-200 relative group">
                    {/* Y-axis labels */}
                    <div className="absolute -left-8 top-0 text-xs text-gray-400 transform -translate-y-1/2">100</div>
                    <div className="absolute -left-8 top-1/4 text-xs text-gray-400 transform -translate-y-1/2">75</div>
                    <div className="absolute -left-8 top-2/4 text-xs text-gray-400 transform -translate-y-1/2">50</div>
                    <div className="absolute -left-8 top-3/4 text-xs text-gray-400 transform -translate-y-1/2">25</div>
                    <div className="absolute -left-8 bottom-0 text-xs text-gray-400 transform translate-y-1/2">0</div>

                    <div className="absolute top-0 w-full border-t border-dashed border-gray-200"></div>
                    <div className="absolute top-1/4 w-full border-t border-dashed border-gray-200"></div>
                    <div className="absolute top-2/4 w-full border-t border-dashed border-gray-200"></div>
                    <div className="absolute top-3/4 w-full border-t border-dashed border-gray-200"></div>
                    
                    {/* Lines */}
                    <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 600 100">
                      <polyline points="0,30 150,40 300,20 450,30 600,10" fill="none" stroke="#4285F4" strokeWidth="2" />
                      <polyline points="0,20 150,25 300,15 450,20 600,5" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="4 4" />
                      <circle cx="600" cy="10" r="4" fill="#4285F4" className="cursor-pointer group-hover:scale-150 transition-transform origin-center" />
                    </svg>

                    {/* Tooltip Hover Area */}
                    <div className="absolute right-0 top-0 w-16 h-full flex justify-end cursor-pointer z-20">
                      <div className="absolute hidden group-hover:block right-4 top-2 bg-white border border-gray-200 shadow-lg rounded p-3 text-xs w-48 pointer-events-none">
                        <div className="font-bold text-gray-800 mb-2 border-b border-gray-100 pb-1">第15讲 方程组</div>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-gray-600 flex items-center"><span className="w-2 h-2 rounded-full bg-[#4285F4] mr-1.5"></span>我的成绩</span>
                          <span className="font-medium text-[#4285F4]">94分 (第8名)</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600 flex items-center"><span className="w-2 h-2 rounded-full bg-[#F59E0B] mr-1.5"></span>班级平均分</span>
                          <span className="font-medium text-[#F59E0B]">90.58分</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between mt-2 text-xs text-gray-500 relative z-10">
                    <span>第11讲 绝对值</span>
                    <span>第12讲 乘方</span>
                    <span>第13讲 规律探究</span>
                    <span>第14讲 一元一次方程</span>
                    <span>第15讲 方程组</span>
                  </div>
                </div>
                
                {/* Legend */}
                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-4 text-xs text-gray-600">
                  <div className="flex items-center"><span className="w-3 h-0.5 bg-[#4285F4] mr-1"></span>我的成绩</div>
                  <div className="flex items-center"><span className="w-3 h-0.5 bg-[#F59E0B] border-t border-dashed border-[#F59E0B] mr-1"></span>班级平均分</div>
                </div>
              </div>
            </div>

            {/* Score Details Table */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-6">
              <div className="flex items-center mb-6">
                <div className="w-1 h-4 bg-[#4285F4] rounded mr-2"></div>
                <h3 className="font-bold text-gray-900">得分明细</h3>
              </div>
              
              <div className="border border-gray-200 rounded-md overflow-hidden">
                <table className="w-full text-center text-sm">
                  <tbody className="divide-y divide-gray-200">
                    <tr className="bg-[#F8F9FA] text-gray-600">
                      <td className="py-3 font-medium border-r border-gray-200 w-24">题号</td>
                      <td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td>
                    </tr>
                    <tr>
                      <td className="py-3 font-medium border-r border-gray-200 bg-[#F8F9FA] text-gray-600">得分/满分</td>
                      <td>6/6</td><td>6/6</td><td>6/6</td><td>6/6</td><td>6/6</td><td>6/6</td><td className="text-red-500 font-medium">0/6</td><td>6/6</td>
                    </tr>
                    <tr className="bg-[#F8F9FA] text-gray-600">
                      <td className="py-3 font-medium border-r border-gray-200 w-24">题号</td>
                      <td>9</td><td>10</td><td>11</td><td>12</td><td>13</td><td>14</td><td></td><td></td>
                    </tr>
                    <tr>
                      <td className="py-3 font-medium border-r border-gray-200 bg-[#F8F9FA] text-gray-600">得分/满分</td>
                      <td>6/6</td><td>6/6</td><td>10/10</td><td>10/10</td><td>10/10</td><td>10/10</td><td></td><td></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Knowledge Points */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-6">
              <div className="flex items-center mb-6">
                <div className="w-1 h-4 bg-[#4285F4] rounded mr-2"></div>
                <div className="flex space-x-6">
                  {['优势知识点', '劣势知识点'].map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveKnowledgeTab(tab)}
                      className={`font-bold pb-1 border-b-2 transition-colors ${
                        activeKnowledgeTab === tab 
                          ? 'border-[#4285F4] text-gray-900' 
                          : 'border-transparent text-gray-400 hover:text-gray-600'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {(activeKnowledgeTab === '优势知识点' ? [
                  { title: '二元一次方程组的应用', status: '掌握较好', student: '100%', class: '90.63%', stars: 5, color: 'green' },
                  { title: '二元一次方程组的特殊解法', status: '掌握较好', student: '100%', class: '97.73%', stars: 5, color: 'green' },
                  { title: '三元一次方程组的应用', status: '掌握较好', student: '100%', class: '100%', stars: 5, color: 'green' },
                  { title: '二元一次方程组的解', status: '掌握较好', student: '93.18%', class: '90.34%', stars: 4, color: 'green' },
                ] : [
                  { title: '二元一次方程的解法', status: '需提升', student: '0%', class: '60.5%', stars: 1, color: 'yellow' },
                  { title: '整式的乘法', status: '需提升', student: '0%', class: '55.2%', stars: 1, color: 'yellow' },
                ]).map((item, i) => (
                  <div key={i} className="border border-gray-200 rounded-lg p-4 bg-[#FAFAFA]">
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="font-bold text-gray-800">{item.title}</h4>
                      <span className={`text-${item.color}-600 text-xs px-2 py-0.5 bg-${item.color}-50 rounded-full flex items-center`}>
                        <span className={`w-1.5 h-1.5 rounded-full bg-${item.color}-500 mr-1`}></span>
                        {item.status}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm mb-2">
                      <div className="flex items-center text-gray-600">
                        <span className="text-[#4285F4] mr-2">👤</span> 学生得分率：{item.student}
                      </div>
                      <div className="text-orange-400 text-xs">
                        {'★'.repeat(item.stars)}{'☆'.repeat(5 - item.stars)}
                      </div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <div className="flex items-center text-gray-600">
                        <span className="text-[#4285F4] mr-2">👥</span> 班级得分率：{item.class}
                      </div>
                      <div className="text-orange-400 text-xs opacity-50">
                        {'★'.repeat(item.stars)}{'☆'.repeat(5 - item.stars)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Error Analysis */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-6">
              <div className="flex items-center mb-6">
                <div className="w-1 h-4 bg-[#4285F4] rounded mr-2"></div>
                <h3 className="font-bold text-gray-900">个性错题与训练</h3>
              </div>
              
              <div className="border border-gray-200 rounded-lg p-6 mb-4">
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <span className="font-bold text-gray-900 mr-4">第7题</span>
                  <span className="mr-4">分值：6</span>
                  <span>学生得分：0</span>
                </div>
                
                <div className="text-gray-800 mb-4 leading-relaxed">
                  关于x、y的方程组 <br/>
                  {'{'} x + 5y - 1 = 0 <br/>
                  {'{'} 6x - 2y - 1 = 0 <br/>
                  有无数组解，则 _________
                </div>
                
                <div className="flex items-center text-sm mb-6">
                  <span className="text-gray-500 mr-2">知识点：</span>
                  <span className="text-[#4285F4] bg-[#F4F8FE] px-2 py-0.5 rounded text-xs border border-[#8AB4F8]">二元一次方程组的解</span>
                </div>

                {/* Sub Questions */}
                <div className="space-y-4">
                  <div className="bg-[#FAFAFA] border border-gray-200 rounded-md p-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-bold text-sm">【触类旁通1】</span>
                      <button className="text-[#4285F4] text-sm">巩固题</button>
                    </div>
                    <div className="text-gray-700 text-sm">
                      已知方程组 {'{'} 2x - 2y = 4, ax + 2y = b.<br/>
                      (1) 当 a ___ b ___ 时，方程组有唯一解.<br/>
                      (2) 当 a ___ b ___ 时，方程组有无数组解.<br/>
                      (3) 当 a ___ b ___ 时，方程组无解.
                    </div>
                  </div>

                  <div className="bg-[#FAFAFA] border border-gray-200 rounded-md p-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-bold text-sm">【触类旁通2】</span>
                      <button className="text-[#4285F4] text-sm">巩固题</button>
                    </div>
                    <div className="text-gray-700 text-sm">
                      若方程组 {'{'} 2x + 3y = 2, 6x - my = 6 有无数组解，则 m = ____.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Explanations */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
              <div className="flex items-center mb-6">
                <div className="w-1 h-4 bg-[#4285F4] rounded mr-2"></div>
                <h3 className="font-bold text-gray-900">答案与详解</h3>
              </div>
              
              <div className="border border-gray-200 rounded-lg p-6">
                <div className="font-bold text-sm mb-4">第7题</div>
                <div className="flex mb-4">
                  <span className="font-bold text-gray-700 mr-4 whitespace-nowrap">答 案：</span>
                  <span className="text-red-500">a = -2, b = 1</span>
                </div>
                <div className="flex">
                  <span className="font-bold text-gray-700 mr-4 whitespace-nowrap">解 析：</span>
                  <div className="text-red-500 text-sm leading-relaxed">
                    x + 5y - 1 = 0 ①, 6x - 2y - 1 = 0 ②, ① - ②得：(1 - 6)x + (5 + 2)y = 0.<br/>
                    ∵ 方程组有无数组解，∴ 1 - 6 = 0, 5 + 2 = 0，<br/>
                    解得：a = -2, b = 1<br/>
                    故答案为：a = -2, b = 1。
                  </div>
                </div>

                <div className="border-t border-gray-100 my-6"></div>

                <div className="font-bold text-sm mb-4">【触类旁通1】</div>
                <div className="flex mb-4">
                  <span className="font-bold text-gray-700 mr-4 whitespace-nowrap">答 案：</span>
                  <span className="text-red-500">a = -3; b 为任意实数; a = -3; b = -4; a = -3; b ≠ -4</span>
                </div>
                <div className="flex">
                  <span className="font-bold text-gray-700 mr-4 whitespace-nowrap">解 析：</span>
                  <div className="text-red-500 text-sm leading-relaxed">
                    1. {'{'} 2x - 2y = 4 ①<br/>
                    {'{'} ax + 2y = b ②<br/>
                    ① + ②，得 (2 + a)x = b + 4，∵方程组有唯一解，∴ 2 + a ≠ 0, a ≠ -2，b为任意实数，∴ a ≠ -2，b为任意实数。<br/>
                    2. ∵方程组有无数组解，∴ 2 + a = 0, b + 4 = 0，解得 a = -2, b = -4。<br/>
                    3. ∵方程组无解，∴ 2 + a = 0, b + 4 ≠ 0，解得 a = -2, b ≠ -4。
                  </div>
                </div>
              </div>
            </div>
            </div>
            )}
          </div>

          {/* Right Sidebar (Students List) */}
          <div className="w-64 bg-white border-l border-gray-200 flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <div className="text-sm font-bold text-gray-700 mb-2">班级</div>
              <div className="relative mb-4">
                <select className="w-full appearance-none pl-3 pr-8 py-1.5 border border-gray-300 rounded text-sm text-gray-700 bg-white focus:outline-none focus:border-[#4285F4]">
                  <option>七年级培优班1</option>
                </select>
                <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none" />
              </div>
              
              <div className="text-sm font-bold text-gray-700 mb-2">学生</div>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="输入学生姓名" 
                  className="w-full pl-3 pr-8 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:border-[#4285F4]"
                />
                <Search className="w-4 h-4 text-gray-400 absolute right-2 top-1/2 transform -translate-y-1/2" />
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              <ul className="py-2">
                {students.map((student, idx) => (
                  <li 
                    key={idx} 
                    onClick={() => setActiveStudent(student)}
                    className={`px-6 py-2.5 text-sm cursor-pointer border-l-4 flex justify-between items-center group ${
                      student === activeStudent 
                        ? 'border-[#4285F4] text-[#4285F4] bg-blue-50 font-medium' 
                        : 'border-transparent text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <span>{student}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveStudent(student);
                        setShowStageReport(true);
                      }}
                      className={`text-[10px] px-2 py-0.5 rounded transition-colors ${
                        student === activeStudent
                          ? 'bg-[#4285F4] text-white hover:bg-blue-600'
                          : 'bg-gray-200 text-gray-600 opacity-0 group-hover:opacity-100 hover:bg-gray-300'
                      }`}
                      title="查看阶段性报告"
                    >
                      阶段报告
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default StudentBooklet;