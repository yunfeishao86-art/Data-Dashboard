import React, { useState, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Plus, Edit2, GripVertical, FileText, ClipboardList, PenTool, Trash2, Settings, PlayCircle, Info, Upload, X, ChevronDown, ChevronRight } from 'lucide-react';
import Layout from '../../components/layout/Layout';

const CourseOutline: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('outline');

  const [mockOutline, setMockOutline] = useState([
    {
      id: 'chap-1',
      title: '第一章：数与式',
      type: 'chapter',
      children: [
        { 
          id: 'lec-1', 
          title: '第01讲：有理数的巧妙计算', 
          type: 'lecture', 
          status: 'published',
          resources: [
            { id: 'res-1', title: '睿达拔尖培优第1讲 绝对值讲义.pdf', type: '讲义' },
            { id: 'res-2', title: '睿达拔尖培优第1讲 绝对值练习.pdf', type: '练习' },
            { id: 'res-3', title: '睿达拔尖培优第1讲 绝对值答题卡.pdf', type: '答题卡' },
            { id: 'res-4', title: '睿达拔尖培优第1讲 绝对值视频课程.mp4', type: '视频' },
          ]
        },
        { 
          id: 'lec-2', 
          title: '第02讲：绝对值与数轴综合', 
          type: 'lecture', 
          status: 'published',
          resources: [
            { id: 'res-2-1', title: '睿达拔尖培优第2讲 绝对值综合讲义.pdf', type: '讲义' },
            { id: 'res-2-2', title: '睿达拔尖培优第2讲 绝对值综合练习.pdf', type: '练习' },
            { id: 'res-2-3', title: '睿达拔尖培优第2讲 绝对值综合答题卡.pdf', type: '答题卡' },
            { id: 'res-2-4', title: '睿达拔尖培优第2讲 绝对值综合视频课程.mp4', type: '视频' },
          ]
        },
      ]
    },
    {
      id: 'chap-2',
      title: '第二章：方程与不等式',
      type: 'chapter',
      children: [
        { 
          id: 'lec-3', 
          title: '第03讲：一元一次方程进阶', 
          type: 'lecture', 
          status: 'draft',
          resources: [
            { id: 'res-3-1', title: '睿达拔尖培优第3讲 方程进阶讲义.pdf', type: '讲义' },
            { id: 'res-3-2', title: '睿达拔尖培优第3讲 方程进阶练习.pdf', type: '练习' },
            { id: 'res-3-3', title: '睿达拔尖培优第3讲 方程进阶答题卡.pdf', type: '答题卡' },
          ]
        },
      ]
    }
  ]);

  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [currentUploadLecture, setCurrentUploadLecture] = useState<{chapterId: string, lectureId: string} | null>(null);
  const [uploadType, setUploadType] = useState('讲义');
  const [expandedLectureId, setExpandedLectureId] = useState<string | null>('lec-1');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const toggleLecture = (lectureId: string) => {
    setExpandedLectureId(prev => prev === lectureId ? null : lectureId);
  };

  const handleAddChapter = () => {
    const newChapterId = `chap-${Date.now()}`;
    const newChapterTitle = `第${['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'][mockOutline.length] || (mockOutline.length + 1)}章：新建章节`;
    setMockOutline([...mockOutline, { id: newChapterId, title: newChapterTitle, type: 'chapter', children: [] }]);
  };

  const handleAddLecture = (chapterId: string) => {
    setMockOutline(mockOutline.map(chapter => {
      if (chapter.id === chapterId) {
        const newLectureId = `lec-${Date.now()}`;
        // 计算当前是所有讲次中的第几讲（简单模拟，这里只计算本章内的讲次数量 + 1）
        // 更严谨的做法是遍历整个 mockOutline 计算总讲数
        let totalLectures = 0;
        mockOutline.forEach(c => totalLectures += c.children.length);
        
        const lectureIndex = totalLectures + 1;
        const formattedIndex = lectureIndex < 10 ? `0${lectureIndex}` : `${lectureIndex}`;
        
        return {
          ...chapter,
          children: [
            ...chapter.children,
            { 
              id: newLectureId, 
              title: `第${formattedIndex}讲：新建讲次`, 
              type: 'lecture', 
              status: 'draft',
              resources: []
            }
          ]
        };
      }
      return chapter;
    }));
  };

  const handleEditChapter = (id: string) => {
    const newTitle = prompt('请输入新的章节名称：');
    if (newTitle) {
      setMockOutline(mockOutline.map(chapter => 
        chapter.id === id ? { ...chapter, title: newTitle } : chapter
      ));
    }
  };

  const handleDeleteChapter = (id: string) => {
    if (window.confirm('确定要删除这个章节及其所有内容吗？')) {
      setMockOutline(mockOutline.filter(chapter => chapter.id !== id));
    }
  };

  const handleEditLecture = (chapterId: string, lectureId: string) => {
    const newTitle = prompt('请输入新的讲次名称：');
    if (newTitle) {
      setMockOutline(mockOutline.map(chapter => {
        if (chapter.id === chapterId) {
          return {
            ...chapter,
            children: chapter.children.map(lecture => 
              lecture.id === lectureId ? { ...lecture, title: newTitle } : lecture
            )
          };
        }
        return chapter;
      }));
    }
  };

  const handleDeleteLecture = (chapterId: string, lectureId: string) => {
    if (window.confirm('确定要删除这个讲次吗？')) {
      setMockOutline(mockOutline.map(chapter => {
        if (chapter.id === chapterId) {
          return {
            ...chapter,
            children: chapter.children.filter(lecture => lecture.id !== lectureId)
          };
        }
        return chapter;
      }));
    }
  };

  const handleUploadClick = (chapterId: string, lectureId: string) => {
    setCurrentUploadLecture({ chapterId, lectureId });
    setUploadModalOpen(true);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0 && currentUploadLecture) {
      const file = e.target.files[0];
      const newResource = {
        id: `res-${Date.now()}`,
        title: file.name,
        type: uploadType
      };

      setMockOutline(mockOutline.map(chapter => {
        if (chapter.id === currentUploadLecture.chapterId) {
          return {
            ...chapter,
            children: chapter.children.map(lecture => {
              if (lecture.id === currentUploadLecture.lectureId) {
                return {
                  ...lecture,
                  resources: [...(lecture.resources || []), newResource]
                };
              }
              return lecture;
            })
          };
        }
        return chapter;
      }));
      setUploadModalOpen(false);
      setCurrentUploadLecture(null);
    }
  };

  const handleDeleteResource = (chapterId: string, lectureId: string, resourceId: string) => {
    if (window.confirm('确定要删除这个资料吗？')) {
      setMockOutline(mockOutline.map(chapter => {
        if (chapter.id === chapterId) {
          return {
            ...chapter,
            children: chapter.children.map(lecture => {
              if (lecture.id === lectureId) {
                return {
                  ...lecture,
                  resources: lecture.resources.filter((res: any) => res.id !== resourceId)
                };
              }
              return lecture;
            })
          };
        }
        return chapter;
      }));
    }
  };

  return (
    <Layout>
      <div className="py-6 max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => navigate('/courses')}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                初中数学：二次函数与几何综合
                <span className="ml-3 px-2 py-0.5 text-xs font-medium bg-yellow-100 text-yellow-700 rounded-full border border-yellow-200">编辑中</span>
              </h1>
              <p className="text-sm text-gray-500 mt-1">创建于 2023-10-25 · 自由学模式</p>
            </div>
          </div>
          <div className="flex space-x-3">
            <button 
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 flex items-center transition-colors"
              onClick={() => navigate('/courses/create')}
            >
              <Settings className="w-4 h-4 mr-2" />
              课程设置
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-8 border-b border-gray-200 mb-6 px-2">
          {[
            { id: 'outline', label: '课程大纲' },
            { id: 'data', label: '课堂数据' },
            { id: 'homework', label: '作业批改' },
            { id: 'students', label: '学员管理' }
          ].map((tab) => (
            <button
              key={tab.id}
              className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content - Outline Editor */}
        {activeTab === 'outline' && (
          <div className="grid grid-cols-12 gap-6">
            {/* Left Sidebar - Actions */}
            <div className="col-span-3 space-y-4">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-sm font-bold text-gray-800 mb-3">课程大纲</h3>
                <button 
                  onClick={handleAddChapter}
                  className="w-full flex items-center justify-center space-x-2 py-2 border border-dashed border-gray-300 rounded text-gray-600 hover:border-primary hover:text-primary transition-colors"
                >
                  <Plus className="w-4 h-4" /> <span>新建章</span>
                </button>
              </div>
            </div>

            {/* Right Main - Outline Tree */}
            <div className="col-span-9 bg-white rounded-xl shadow-sm border border-gray-100 p-6 min-h-[500px]">
              <div className="space-y-4">
                {mockOutline.map((chapter) => (
                  <div key={chapter.id} className="border border-gray-200 rounded-lg overflow-hidden bg-gray-50/30">
                    {/* Chapter Header */}
                    <div className="flex items-center justify-between p-4 bg-gray-100/50 border-b border-gray-200 group">
                      <div className="flex items-center space-x-3">
                        <GripVertical className="w-4 h-4 text-gray-400 cursor-move hover:text-gray-600" />
                        <span className="font-bold text-gray-800 text-lg">{chapter.title}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <button 
                          className="text-sm text-primary hover:underline font-medium flex items-center"
                          onClick={() => handleAddLecture(String(chapter.id))}
                        >
                          <Plus className="w-3.5 h-3.5 mr-1" /> 添加讲次
                        </button>
                        <span className="text-gray-300">|</span>
                        <button 
                          className="text-gray-500 hover:text-primary transition-colors text-sm"
                          onClick={() => handleEditChapter(String(chapter.id))}
                        >
                          编辑名称
                        </button>
                        <button 
                          className="text-gray-500 hover:text-red-500 transition-colors text-sm"
                          onClick={() => handleDeleteChapter(String(chapter.id))}
                        >
                          删除
                        </button>
                      </div>
                    </div>

                    {/* Lectures List */}
                    <div className="p-2 space-y-2">
                      {chapter.children.map((item) => {
                        const isExpanded = expandedLectureId === item.id;
                        return (
                        <div key={item.id} className={`border rounded-md overflow-hidden group transition-all ${isExpanded ? 'border-primary/30 shadow-sm' : 'border-gray-100'}`}>
                          <div 
                            className={`flex items-center justify-between p-3 bg-white cursor-pointer hover:bg-gray-50/50 ${isExpanded ? 'bg-blue-50/30' : ''}`}
                            onClick={() => toggleLecture(String(item.id))}
                          >
                            <div className="flex items-center space-x-3">
                              <div onClick={(e) => e.stopPropagation()} className="cursor-move">
                                <GripVertical className="w-4 h-4 text-gray-300 hover:text-gray-500" />
                              </div>
                              {isExpanded ? (
                                <ChevronDown className="w-4 h-4 text-gray-400" />
                              ) : (
                                <ChevronRight className="w-4 h-4 text-gray-400" />
                              )}
                              <span className={`text-sm font-medium ${isExpanded ? 'text-primary' : 'text-gray-700'}`}>{item.title}</span>
                              <button 
                                onClick={(e) => { e.stopPropagation(); handleEditLecture(String(chapter.id), String(item.id)); }}
                                className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-primary transition-opacity"
                              >
                                <Edit2 className="w-3 h-3" />
                              </button>
                            </div>
                            <div className="flex items-center space-x-4">
                              <span className={`text-xs px-2 py-0.5 rounded-full ${
                                item.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                              }`}>
                                {item.status === 'published' ? '已发布' : '草稿'}
                              </span>
                              
                              <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center space-x-2">
                                <button 
                                  onClick={(e) => { e.stopPropagation(); navigate(`/courses/${id || '1'}/lecture/${item.id}`); }}
                                  className="px-3 py-1.5 bg-purple-50 text-purple-500 text-xs font-medium rounded hover:bg-purple-100 transition-colors flex items-center"
                                >
                                  <PlayCircle className="w-3.5 h-3.5 mr-1" />
                                  创建视频
                                </button>
                                <button 
                                  onClick={(e) => { e.stopPropagation(); handleUploadClick(String(chapter.id), String(item.id)); }}
                                  className="px-3 py-1.5 bg-blue-50 text-primary text-xs font-medium rounded hover:bg-blue-100 transition-colors flex items-center"
                                >
                                  <Upload className="w-3.5 h-3.5 mr-1" />
                                  上传资料
                                </button>
                                <span className="text-gray-300">|</span>
                                <button 
                                  onClick={(e) => { e.stopPropagation(); handleDeleteLecture(String(chapter.id), String(item.id)); }}
                                  className="p-1.5 text-gray-400 hover:text-red-500 rounded hover:bg-red-50 transition-colors"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Resources List (Sub-level) - Only visible when expanded */}
                          {isExpanded && item.resources && item.resources.length > 0 && (
                            <div className="bg-gray-50/80 pl-14 pr-4 py-3 border-t border-gray-100 space-y-2">
                              {item.resources.map((res: any) => (
                                <div key={res.id} className="flex items-center justify-between py-1.5 text-sm group/res bg-white px-3 rounded border border-gray-100 hover:border-primary/30 transition-colors shadow-sm">
                                  <div className="flex items-center text-gray-700">
                                    {res.type === '讲义' && <FileText className="w-4 h-4 mr-3 text-blue-500" />}
                                    {res.type === '练习' && <ClipboardList className="w-4 h-4 mr-3 text-purple-500" />}
                                    {res.type === '答题卡' && <PenTool className="w-4 h-4 mr-3 text-orange-500" />}
                                    {res.type === '视频' && <PlayCircle className="w-4 h-4 mr-3 text-[#A855F7]" />}
                                    {res.type === '其他' && <FileText className="w-4 h-4 mr-3 text-gray-400" />}
                                    <span className="truncate max-w-md font-medium">{res.title}</span>
                                  </div>
                                  <div className="flex items-center space-x-3 opacity-0 group-hover/res:opacity-100 transition-opacity">
                                    <span className={`text-xs px-2 py-0.5 rounded border ${
                                      res.type === '讲义' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                                      res.type === '练习' ? 'bg-purple-50 text-purple-600 border-purple-100' :
                                      res.type === '答题卡' ? 'bg-orange-50 text-orange-600 border-orange-100' :
                                      res.type === '视频' ? 'bg-purple-50 text-[#A855F7] border-purple-100' :
                                      'bg-gray-50 text-gray-600 border-gray-200'
                                    }`}>
                                      {res.type}
                                    </span>
                                    <button 
                                      onClick={(e) => { e.stopPropagation(); handleDeleteResource(String(chapter.id), String(item.id), res.id); }}
                                      className="p-1.5 text-gray-400 hover:text-red-500 rounded hover:bg-red-50 transition-colors"
                                      title="删除资料"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )})}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Empty States for other tabs */}
        {activeTab !== 'outline' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-24 flex flex-col items-center justify-center text-gray-500">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
              <Info className="w-10 h-10 text-gray-400" />
            </div>
            <p className="text-lg font-medium text-gray-700 mb-2">
              {activeTab === 'data' && '课堂数据模块正在开发中...'}
              {activeTab === 'homework' && '作业批改模块正在开发中...'}
              {activeTab === 'students' && '学员管理模块正在开发中...'}
            </p>
            <p className="text-sm text-gray-400">敬请期待后续更新</p>
          </div>
        )}
      </div>
      {/* Upload Modal */}
      {uploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden relative">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
              <h3 className="text-lg font-bold text-gray-800 flex items-center">
                <Upload className="w-5 h-5 mr-2 text-primary" />
                上传资料
              </h3>
              <button 
                onClick={() => setUploadModalOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">资料类型</label>
                <div className="grid grid-cols-4 gap-3">
                  {['讲义', '练习', '答题卡', '其他'].map(type => (
                    <button
                      key={type}
                      onClick={() => setUploadType(type)}
                      className={`py-2 text-sm font-medium rounded-md border transition-colors ${
                        uploadType === type 
                          ? 'bg-blue-50 border-primary text-primary' 
                          : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">选择文件</label>
                <div 
                  className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md hover:border-primary/50 transition-colors bg-gray-50/50 cursor-pointer group"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <div className="space-y-2 text-center">
                    <div className="mx-auto h-12 w-12 text-gray-400 group-hover:text-primary transition-colors flex items-center justify-center bg-white rounded-full shadow-sm border border-gray-100">
                      <Upload className="w-6 h-6" />
                    </div>
                    <div className="text-sm text-gray-600">
                      <span className="text-primary font-medium hover:underline">点击上传</span> 或拖拽文件到此处
                    </div>
                    <p className="text-xs text-gray-500">支持 PDF, Word, PPT 等常见格式，大小不超过 50MB</p>
                  </div>
                </div>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  onChange={handleFileUpload}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default CourseOutline;