import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronDown, ChevronUp, Unlock, PlayCircle, FileText, PenTool, CheckSquare, X, Download, Printer, ZoomIn, ZoomOut } from 'lucide-react';
import Layout from '../../components/layout/Layout';

const mockCourseDetail = {
  title: '初中数学：二次函数与几何综合',
  teacher: '张老师',
  chaptersCount: 3,
  status: '已加入',
  image: 'https://images.unsplash.com/photo-1596495577886-d920f1fb7238?auto=format&fit=crop&q=80&w=600&h=400',
  tag: '必修',
  subject: '数学',
  description: `1. 睿达数智化精准教学系统平台全程赋能。
2. 提供数字化讲义资料、同步练习、单元测评、综合测评。
3. 提供名师课堂直播/录播，重点题/难题/经典题的文字解析和视频解析。
4. 结合县域多校、初中+小学等使用场景，在精准化教学系统内进行“建校”、“建班”，满足数智化教学管理，并提供多维度数据报告。
5. 学生练习、单元测评、综合评价等实现全程信息采集，提供错题集、推题（同层次题2题、提高拓展题1题）、学情报告等。`,
  syllabus: [
    {
      id: 'chap-1',
      title: '第一章：数与式',
      isExpanded: true,
      items: [
        { 
          id: 'lec-1', 
          title: '第01讲：有理数的巧妙计算', 
          status: 'unlocked',
          isActive: true,
          resources: ['讲义', '练习', '答题卡', '观看视频']
        },
        { 
          id: 'lec-2', 
          title: '第02讲：绝对值与数轴综合', 
          status: 'unlocked',
          isActive: false,
          resources: ['讲义', '练习', '答题卡', '观看视频']
        },
        { 
          id: 'lec-3', 
          title: '第03讲：整式的加减与化简求值', 
          status: 'unlocked',
          isActive: false,
          resources: ['讲义', '练习', '答题卡', '观看视频']
        }
      ]
    },
    {
      id: 'chap-2',
      title: '第二章：方程与不等式',
      isExpanded: false,
      items: [
        { 
          id: 'lec-4', 
          title: '第04讲：一元一次方程的解法进阶', 
          status: 'unlocked',
          isActive: false,
          resources: ['讲义', '练习', '答题卡', '观看视频']
        },
        { 
          id: 'lec-5', 
          title: '第05讲：方程的实际应用题', 
          status: 'unlocked',
          isActive: false,
          resources: ['讲义', '练习', '答题卡', '观看视频']
        }
      ]
    },
    {
      id: 'chap-3',
      title: '第三章：函数初步',
      isExpanded: true,
      items: [
        { 
          id: 'lec-6', 
          title: '第06讲：平面直角坐标系', 
          status: 'unlocked',
          isActive: false,
          resources: ['讲义', '练习', '答题卡', '观看视频']
        },
        { 
          id: 'lec-7', 
          title: '第07讲：一次函数的图像与性质', 
          status: 'unlocked',
          isActive: false,
          resources: ['讲义', '练习', '答题卡', '观看视频']
        }
      ]
    }
  ]
};

const CourseDetail: React.FC = () => {
  const navigate = useNavigate();
  const [expandedSections, setExpandedSections] = useState<string[]>(
    mockCourseDetail.syllabus.filter(s => s.isExpanded).map(s => s.id)
  );
  // 新增：用于记录当前展开的“讲”（lesson）的 ID，初始默认展开第一讲 'lec-1'
  const [expandedLesson, setExpandedLesson] = useState<string>('lec-1');
  
  // 新增：用于控制文档预览弹窗的状态
  const [previewDoc, setPreviewDoc] = useState<{ type: string, url: string } | null>(null);
  
  // 新增：用于控制视频弹窗的状态
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  const toggleSection = (id: string) => {
    setExpandedSections(prev => 
      prev.includes(id) ? prev.filter(secId => secId !== id) : [...prev, id]
    );
  };

  const toggleLesson = (id: string) => {
    // 如果点击的已经是展开状态，则折叠（置空），否则展开点击的讲
    setExpandedLesson(prev => prev === id ? '' : id);
  };

  const collapseAll = () => {
    setExpandedSections([]);
  };

  const handlePreview = (type: string) => {
    setPreviewDoc({ type, url: '' });
  };

  const renderPill = (resourceType: string) => {
    switch (resourceType) {
      case '讲义':
        return (
          <button 
            className="flex-1 flex items-center justify-center py-2 px-2 bg-[#F2F7FE] border border-[#D5E3F7] rounded-md hover:bg-[#E8F0FB] transition-colors"
            onClick={(e) => { e.stopPropagation(); handlePreview('讲义'); }}
          >
            <FileText className="w-3.5 h-3.5 mr-1.5 text-[#3C82F6]" />
            <span className="text-[#3C82F6] text-sm font-medium">讲义</span>
          </button>
        );
      case '练习':
        return (
          <button 
            className="flex-1 flex items-center justify-center py-2 px-2 bg-[#FFF6EF] border border-[#FDE3D2] rounded-md hover:bg-[#FFEBDC] transition-colors"
            onClick={(e) => { e.stopPropagation(); handlePreview('练习'); }}
          >
            <PenTool className="w-3.5 h-3.5 mr-1.5 text-[#F28C38]" />
            <span className="text-[#F28C38] text-sm font-medium">练习</span>
          </button>
        );
      case '答题卡':
        return (
          <button 
            className="flex-1 flex items-center justify-center py-2 px-2 bg-[#F0FDF4] border border-[#DCFCE7] rounded-md hover:bg-[#DCFCE7] transition-colors"
            onClick={(e) => { e.stopPropagation(); handlePreview('答题卡'); }}
          >
            <CheckSquare className="w-3.5 h-3.5 mr-1.5 text-[#22C55E]" />
            <span className="text-[#22C55E] text-sm font-medium">答题卡</span>
          </button>
        );
      case '观看视频':
        return (
          <button 
            className="flex-1 flex items-center justify-center py-2 px-2 bg-[#F9F5FF] border border-[#E9D5FF] rounded-md hover:bg-[#F3E8FF] transition-colors"
            onClick={(e) => { e.stopPropagation(); setVideoUrl('https://open.maic.chat/classroom/HJDFdjKe04'); }}
          >
            <PlayCircle className="w-3.5 h-3.5 mr-1.5 text-[#A855F7]" />
            <span className="text-[#A855F7] text-sm font-medium">观看视频</span>
          </button>
        );
      default:
        return null;
    }
  };

  return (
    <Layout>
      <div className="py-6 max-w-7xl mx-auto font-sans">
        {/* Breadcrumb Navigation */}
        <div className="mb-6 flex items-center text-sm text-gray-500 hover:text-gray-800 cursor-pointer w-fit transition-colors" onClick={() => navigate('/courses')}>
          <ArrowLeft className="w-4 h-4 mr-1" />
          {mockCourseDetail.title}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Course Info & Description */}
          <div className="lg:col-span-7 space-y-8">
            {/* Header Card */}
            <div className="flex bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              {/* Thumbnail Area */}
              <div className="w-64 shrink-0 relative bg-gray-900">
                <img 
                  src={mockCourseDetail.image} 
                  alt={mockCourseDetail.title} 
                  className="w-full h-full object-cover opacity-80"
                />
                {/* Subject Vertical Callout */}
                <div className="absolute top-0 left-0 bottom-0 w-16 bg-white/90 backdrop-blur-sm border-r border-white/20 flex flex-col items-center py-6 shadow-[2px_0_10px_rgba(0,0,0,0.1)]">
                   <div className="writing-vertical-rl text-3xl font-black tracking-widest text-gray-900" style={{ fontFamily: 'Georgia, serif' }}>
                     {mockCourseDetail.subject}
                   </div>
                </div>
                {/* Tag */}
                <div className="absolute bottom-4 left-20 bg-[#C39B77] text-white text-xs px-2 py-1 rounded-sm shadow">
                  {mockCourseDetail.tag}
                </div>
              </div>

              {/* Info Area */}
              <div className="p-8 flex flex-col justify-center flex-grow relative">
                <h1 className="text-2xl font-bold text-gray-900 mb-6">{mockCourseDetail.title}</h1>
                <div className="space-y-2 text-sm text-gray-500">
                  <p>授课教师：{(mockCourseDetail as any).author || mockCourseDetail.teacher}</p>
                  <p>上架章节：{mockCourseDetail.chaptersCount} 章节</p>
                </div>
              </div>
            </div>

            {/* Description Section */}
            <div>
              <h2 className="text-lg font-bold text-primary mb-4 pb-2 border-b border-gray-100 inline-block">课程简介</h2>
              <div className="text-gray-700 text-[15px] leading-relaxed space-y-4 whitespace-pre-line">
                {mockCourseDetail.description}
              </div>
            </div>
          </div>

          {/* Right Column: Syllabus Sidebar */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              {/* Sidebar Header */}
              <div className="mb-6">
                <h2 className="text-lg font-bold text-gray-900">课程目录</h2>
              </div>

              {/* Syllabus Sections */}
              <div className="space-y-4">
                {mockCourseDetail.syllabus.map((section) => (
                  <div key={section.id} className="border-b border-gray-100 last:border-0 pb-4 last:pb-0">
                    <button 
                      className={`w-full px-4 py-3 flex items-center justify-between transition-colors rounded-md ${
                        expandedSections.includes(section.id) ? 'bg-gray-50' : 'hover:bg-gray-50'
                      }`}
                      onClick={() => toggleSection(section.id)}
                    >
                      <span className="font-bold text-gray-900 text-[16px]">{section.title}</span>
                      {expandedSections.includes(section.id) ? (
                        <ChevronUp className="w-5 h-5 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      )}
                    </button>

                    {expandedSections.includes(section.id) && (
                      <div className="mt-2 space-y-2">
                        {section.items.map((item) => {
                          const isLessonExpanded = expandedLesson === item.id;
                          return (
                            <div key={item.id} className="flex flex-col">
                              {/* Lesson Row */}
                              <div 
                                onClick={() => toggleLesson(item.id)}
                                className={`flex items-center px-4 py-3 rounded-lg cursor-pointer transition-colors ${
                                  isLessonExpanded ? 'bg-[#E8F0FB]' : 'hover:bg-gray-50'
                                }`}
                              >
                                {/* Status Icon */}
                                <div className="mr-3 shrink-0">
                                  <Unlock className="w-4 h-4 text-green-500" />
                                </div>
                                
                                {/* Title */}
                                <span className={`text-[15px] ${
                                  isLessonExpanded ? 'font-bold text-gray-900' : 'text-gray-700'
                                }`}>
                                  {item.title}
                                </span>
                              </div>

                              {/* Action Pills */}
                              {isLessonExpanded && item.resources && (
                                <div className="grid grid-cols-2 gap-3 pl-11 pr-4 mt-2 mb-2">
                                  {item.resources.map((res, idx) => (
                                    <React.Fragment key={idx}>
                                      {renderPill(res)}
                                    </React.Fragment>
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Document Preview Modal (PDF Viewer Style) */}
      {previewDoc && (
        <div className="fixed inset-0 z-[100] flex flex-col bg-[#323639]">
          {/* PDF Viewer Toolbar */}
          <div className="h-14 bg-[#323639] border-b border-[#282c2f] flex items-center justify-between px-4 shadow-md text-gray-200 shrink-0">
            <div className="flex items-center space-x-4 w-1/3">
              <div className="flex items-center">
                {previewDoc.type === '讲义' && <FileText className="w-5 h-5 mr-2 text-blue-400" />}
                {previewDoc.type === '练习' && <PenTool className="w-5 h-5 mr-2 text-orange-400" />}
                {previewDoc.type === '答题卡' && <CheckSquare className="w-5 h-5 mr-2 text-green-400" />}
                <span className="text-sm font-medium truncate">
                  {previewDoc.type === '讲义' && '第1讲_绝对值_知识概要.pdf'}
                  {previewDoc.type === '练习' && '鲁达初中数学提优_练习.pdf'}
                  {previewDoc.type === '答题卡' && '第一讲_绝对值_答题卡.pdf'}
                </span>
              </div>
            </div>
            
            <div className="flex items-center justify-center space-x-4 w-1/3">
              <span className="text-sm">1 / 1</span>
              <div className="h-4 w-px bg-gray-600"></div>
              <button className="p-1.5 hover:bg-white/10 rounded transition-colors"><ZoomOut className="w-4 h-4" /></button>
              <span className="text-sm w-12 text-center">100%</span>
              <button className="p-1.5 hover:bg-white/10 rounded transition-colors"><ZoomIn className="w-4 h-4" /></button>
            </div>
            
            <div className="flex items-center justify-end space-x-2 w-1/3">
              <button className="p-1.5 hover:bg-white/10 rounded transition-colors" title="下载"><Download className="w-5 h-5" /></button>
              <button className="p-1.5 hover:bg-white/10 rounded transition-colors" title="打印"><Printer className="w-5 h-5" /></button>
              <div className="h-4 w-px bg-gray-600 mx-2"></div>
              <button 
                onClick={() => setPreviewDoc(null)} 
                className="p-1.5 hover:bg-white/10 rounded transition-colors text-gray-300 hover:text-white"
                title="关闭"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>
          
          {/* PDF Viewer Body */}
          <div className="flex-1 overflow-auto flex justify-center p-8 bg-[#525659]">
            {/* Simulate A4 Document Page */}
            <div className="bg-white shadow-2xl w-full max-w-[800px] min-h-[1131px] relative flex flex-col items-center justify-start p-10 font-serif">
              {previewDoc.type === '讲义' && (
                 <div className="w-full h-full text-center space-y-6 pt-4">
                   <h1 className="text-3xl font-bold text-blue-800 underline underline-offset-8 mb-8">第 1 讲 绝对值</h1>
                   
                   <div className="text-left mt-8">
                     <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-sm">知识概要</span>
                     <div className="mt-4 text-gray-900 leading-loose space-y-2 text-[15px]">
                       <p>1. 绝对值的几何意义：一般地，数轴上表示数 a 的点到原点的距离叫做数 a 的绝对值，记作 |a|。</p>
                       <p>2. 绝对值的代数意义：① 正数的绝对值是它的本身；② 负数的绝对值是它的相反数；③ 零的绝对值是零。</p>
                       <div className="pl-4 py-2 bg-gray-50 border-l-4 border-blue-500 my-2">
                         也可以写成：<br/>
                         |a| = a (当 a 为正数)<br/>
                         |a| = 0 (当 a 为 0)<br/>
                         |a| = -a (当 a 为负数)
                       </div>
                       <p className="text-sm text-gray-700">说明：（Ⅰ）|a|≥0 即 |a| 是一个非负数；（Ⅱ）|a| 概念中蕴含分类讨论思想。</p>
                       <p>3. |a-b| 表示数 a 和数 b 的两点间的距离，解与绝对值有关的问题，借助数轴形象而直观。</p>
                     </div>
                   </div>

                   <div className="text-left mt-10">
                     <span className="text-blue-700 font-bold text-lg border-b-2 border-blue-700 pb-1">典型例题</span>
                     
                     <div className="mt-6">
                       <p className="text-gray-900 font-bold mb-2">例 1 有理数 a,b,c 在数轴上的点如图所示，则</p>
                       <div className="bg-gray-50 p-4 flex justify-center border border-gray-200 my-4">
                         {/* Mock Number Line */}
                         <div className="relative w-full max-w-md h-12 flex items-center">
                           <div className="w-full h-0.5 bg-black absolute top-1/2"></div>
                           <div className="absolute right-0 top-1/2 -mt-1.5 border-l-8 border-l-black border-y-4 border-y-transparent"></div>
                           {/* Ticks */}
                           <div className="absolute left-[10%] flex flex-col items-center"><div className="h-3 w-0.5 bg-black"></div><span className="text-xs mt-1">a</span></div>
                           <div className="absolute left-[30%] flex flex-col items-center"><div className="h-3 w-0.5 bg-black"></div><span className="text-xs mt-1">b</span></div>
                           <div className="absolute left-[50%] flex flex-col items-center"><div className="h-3 w-0.5 bg-black"></div><span className="text-xs mt-1">0</span></div>
                           <div className="absolute left-[70%] flex flex-col items-center"><div className="h-3 w-0.5 bg-black"></div><span className="text-xs mt-1">c</span></div>
                         </div>
                       </div>
                       <p className="text-gray-900 my-4">
                         (a - b) / |a - b| + (b - c) / |b - c| + (c - a) / |c - a| + (ab - ac) / |ab - ac| = （  ）
                       </p>
                       <div className="flex space-x-12 text-gray-900 mt-2">
                         <span>A. -1</span>
                         <span>B. 1</span>
                         <span>C. 2</span>
                         <span>D. 3</span>
                       </div>

                       <div className="mt-6 space-y-2">
                         <p className="text-gray-900"><span className="font-bold text-blue-700">【分析】</span> 先根据数轴，求出 a,b,c 的取值范围，按此确定 a-b、b-c、c-a、ab-ac 取值范围，再注意分母符号并计算。</p>
                         <p className="text-gray-900"><span className="font-bold text-blue-700">【解】</span> 根据数轴得 a&lt;b&lt;0&lt;c，</p>
                         <p className="text-gray-900 pl-10">则 a-b&lt;0，b-c&lt;0，c-a&gt;0，ab-ac&gt;0，</p>
                         <p className="text-gray-900 pl-10">则原式 = -1 -1 +1 +1 +1 = 2。</p>
                         <p className="text-gray-900 pl-10">故选：C。</p>
                       </div>
                     </div>
                   </div>
                   
                   {/* Footer Page Number */}
                   <div className="absolute bottom-10 right-10">
                     <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 font-bold">1</div>
                   </div>
                 </div>
              )}
              {previewDoc.type === '练习' && (
                 <div className="w-full h-full text-left space-y-6 pt-4 px-4">
                   <div className="flex justify-between items-center border-b-2 border-blue-600 pb-2 mb-6">
                     <h2 className="text-lg font-bold text-blue-800">鲁达初中数学提尖/提优 100 讲</h2>
                   </div>
                   
                   <div className="mt-6 space-y-8 text-[15px]">
                     {/* 例2 */}
                     <div>
                       <div className="flex items-start">
                         <span className="bg-blue-600 text-white px-2 py-0.5 rounded text-sm font-bold mr-2 shrink-0 mt-0.5">例 2</span>
                         <p className="text-gray-900">(1) 比较下列各式的大小（用“&gt;”“&lt;”或“=”连接）：</p>
                       </div>
                       <div className="grid grid-cols-3 gap-4 mt-4 pl-10 font-mono text-gray-800">
                         <div>|-2|+|3| <span className="border-b border-gray-400 w-8 inline-block"></span> |-2+3|</div>
                         <div>|-1/2| <span className="border-b border-gray-400 w-8 inline-block"></span> |1/3|</div>
                         <div>|-1/2 - 1/3| <span className="border-b border-gray-400 w-8 inline-block"></span> |-1/2 - 1/3|</div>
                         <div className="col-span-3 mt-2">|0|+|-8| <span className="border-b border-gray-400 w-8 inline-block"></span> |0-8|</div>
                       </div>
                       <p className="mt-4 text-gray-900 pl-10">(2) 通过以上比较，请你分析，归纳得出当 a、b 为有理数时，|a|+|b| 与 |a+b| 的大小关系。</p>
                       <p className="mt-4 text-gray-900 pl-10">(3) 根据(2)中得出的结论，当 |x|+2020 = |x-2020| 时，x 的取值范围是 <span className="border-b border-gray-400 w-16 inline-block"></span>。</p>
                       
                       <div className="mt-4 bg-gray-50 p-4 rounded border border-gray-200 ml-10">
                         <p className="text-gray-900"><span className="font-bold text-blue-700">【解】</span> (1) &gt;；&gt;；=；</p>
                         <p className="text-gray-900 mt-2">(2) 当 a、b 异号时，|a|+|b| &gt; |a+b|；当 a、b 同号时（包括零），|a|+|b| = |a+b|，所以 |a|+|b| ≥ |a+b|。</p>
                         <p className="text-gray-900 mt-2">(3) x≤0；=10 或 10 或 5 或 -5</p>
                       </div>
                     </div>

                     {/* 例3 */}
                     <div>
                       <div className="flex items-start">
                         <span className="bg-blue-600 text-white px-2 py-0.5 rounded text-sm font-bold mr-2 shrink-0 mt-0.5">例 3</span>
                         <div className="text-gray-900">
                           <p>(1) 已知 |a|=1，|b|=2，|c|=3，且 a&gt;b&gt;c，那么 a+b-c = <span className="border-b border-gray-400 w-16 inline-block"></span>。</p>
                           <p className="mt-2">(2) 已知 a,b,c,d 是有理数，|a-b|≤9，|c-d|≤16，且 |a-b-c+d|=25，那么 |b-a| - |d-c| = <span className="border-b border-gray-400 w-16 inline-block"></span>。</p>
                         </div>
                       </div>
                       
                       <div className="mt-4 ml-10">
                         <p className="text-gray-900"><span className="font-bold text-blue-700">【分析】</span>(1) 由已知条件求 a,b,c 的值，注意条件 a&gt;b&gt;c 的约束；(2) 注意 25 拆到 9+16=25 这一条件，结合绝对值的性质，判断或取值。</p>
                         <div className="mt-2 bg-gray-50 p-4 rounded border border-gray-200">
                           <p className="text-gray-900"><span className="font-bold text-blue-700">【解】</span> (1) a=±1，b=...，c=... 可得 a+b-c = 2 或 0；</p>
                           <p className="text-gray-900 mt-2">(2) ∵ |a-b|≤9，|c-d|≤16，</p>
                           <p className="text-gray-900 mt-1">∴ |a-b| + |c-d| ≤ 9 + 16 = 25， ①</p>
                           <p className="text-gray-900 mt-1">又 |a-b-c+d| = |(a-b) - (c-d)| = 25， ②</p>
                           <p className="text-gray-900 mt-1">由 ① 与 ② 符号相反且取等，且 |a-b|=9，|c-d|=16，③（由①②得）</p>
                           <p className="text-gray-900 mt-1">则 |b-a| - |d-c| = 9 - 16 = -7，故答案为：-7。</p>
                         </div>
                       </div>
                     </div>
                   </div>
                   
                   {/* Footer Page Number */}
                   <div className="absolute bottom-10 right-10">
                     <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 font-bold">2</div>
                   </div>
                 </div>
              )}
              {previewDoc.type === '答题卡' && (
                 <div className="w-full h-full text-center pt-8 px-8 border-2 border-black m-4 shadow-sm relative">
                   <h1 className="text-2xl font-bold text-black tracking-widest border-b-2 border-black pb-4">第一讲绝对值 答题卡</h1>
                   
                   <div className="flex justify-between items-start mt-6 text-sm text-black font-bold">
                     <div className="flex flex-col space-y-6 text-left">
                       <div className="flex items-center space-x-2">
                         <span className="w-12 text-justify text-justify-last">姓名</span>
                         <span className="border-b border-black w-32 inline-block"></span>
                       </div>
                       <div className="flex items-center space-x-2">
                         <span className="w-12 text-justify text-justify-last">学校</span>
                         <span className="border-b border-black w-32 inline-block"></span>
                       </div>
                       <div className="flex items-center space-x-2">
                         <span className="w-12 text-justify text-justify-last">班级</span>
                         <span className="border-b border-black w-32 inline-block"></span>
                       </div>
                     </div>
                     
                     <div className="border border-black p-2 flex bg-white z-10">
                       <div className="w-6 border-r border-black flex items-center justify-center writing-vertical-rl text-xs">准考证号</div>
                       <div className="flex space-x-1 pl-2">
                         {[...Array(10)].map((_, i) => (
                           <div key={i} className="w-5 border border-black flex flex-col items-center">
                             <div className="h-6 border-b border-black w-full bg-white"></div>
                             <div className="text-[10px] space-y-1 py-1 font-mono">
                               <div>[0]</div><div>[1]</div><div>[2]</div><div>[3]</div><div>[4]</div>
                               <div>[5]</div><div>[6]</div><div>[7]</div><div>[8]</div><div>[9]</div>
                             </div>
                           </div>
                         ))}
                       </div>
                     </div>
                   </div>

                   <div className="mt-8 border border-black p-4 text-left text-sm text-black flex">
                     <div className="w-10 border-r border-black mr-4 flex items-center justify-center font-bold">注意事项</div>
                     <div className="flex-1 space-y-1">
                       <p>1. 答题前，先填写自己的姓名，准考证号与学校。</p>
                       <p>2. 填涂答题卡必须用 2B 铅笔涂黑，填写信息及主观题部分必须使用 0.5 毫米的黑色签字笔书写，字迹工整清楚。</p>
                       <p>3. 请按照题目指令在答题区域内作答，答案超出答题区域将内容无效；若涂错，请使用橡皮擦干净。</p>
                       <p>4. 保持卡面整洁，不要折叠，不要弄湿，严禁使用涂改液、涂改带、涂改条。</p>
                     </div>
                   </div>

                   {/* Objective Questions Area */}
                   <div className="mt-6 border-2 border-black text-left">
                     <div className="bg-gray-100 border-b border-black py-1 px-4 font-bold text-sm">客观题答题区</div>
                     <div className="grid grid-cols-4 gap-6 p-6">
                       {[...Array(8)].map((_, i) => (
                         <div key={i} className="flex items-center space-x-2 font-mono text-sm">
                           <span className="font-bold w-4">{i + 1}</span>
                           <span className="text-black border border-black px-1">[A]</span>
                           <span className="text-black border border-black px-1">[B]</span>
                           <span className="text-black border border-black px-1">[C]</span>
                           <span className="text-black border border-black px-1">[D]</span>
                         </div>
                       ))}
                     </div>
                   </div>
                   
                   {/* Subjective Questions Area */}
                   <div className="mt-6 border-2 border-black text-left flex-1 min-h-[300px]">
                     <div className="bg-gray-100 border-b border-black py-1 px-4 font-bold text-sm">主观题/填空题区</div>
                     <div className="p-6 space-y-16">
                       <div className="relative">
                         <span className="absolute -left-2 font-bold">9</span>
                         <div className="border-b border-black w-full mt-4"></div>
                         <div className="border-b border-black w-full mt-8"></div>
                         <div className="border-b border-black w-full mt-8"></div>
                       </div>
                       <div className="relative">
                         <span className="absolute -left-4 font-bold">10</span>
                         <div className="border-b border-black w-full mt-4"></div>
                         <div className="border-b border-black w-full mt-8"></div>
                         <div className="border-b border-black w-full mt-8"></div>
                       </div>
                     </div>
                   </div>

                   <div className="absolute bottom-4 left-0 w-full text-center text-xs text-gray-600">
                     请在各题目的答题区域内作答，超出答题区域的答案无效
                     <div className="mt-2">第1页</div>
                   </div>
                  </div>
               )}
             </div>
           </div>
         </div>
      )}

      {/* Video / External Link Modal */}
      {videoUrl && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-6xl h-[85vh] flex flex-col overflow-hidden relative">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
              <h3 className="text-lg font-bold text-gray-800 flex items-center">
                <PlayCircle className="w-5 h-5 mr-2 text-[#A855F7]" />
                视频讲解
              </h3>
              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => window.open(videoUrl, '_blank', 'width=1200,height=800')}
                  className="px-3 py-1.5 text-gray-500 hover:text-[#A855F7] hover:bg-purple-50 rounded-md transition-colors text-sm flex items-center"
                  title="在新窗口打开"
                >
                  新窗口打开
                </button>
                <div className="w-px h-4 bg-gray-300 mx-2"></div>
                <button 
                  onClick={() => setVideoUrl(null)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                  title="关闭"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="flex-1 bg-gray-100 relative">
              <iframe 
                src={videoUrl} 
                className="absolute inset-0 w-full h-full border-0" 
                allow="microphone; camera; display-capture; autoplay; fullscreen"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default CourseDetail;