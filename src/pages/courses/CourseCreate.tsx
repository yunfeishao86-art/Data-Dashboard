import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Upload, Save, Info } from 'lucide-react';
import Layout from '../../components/layout/Layout';

const CourseCreate: React.FC = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState({
    title: '',
    teacher: '张老师 (当前账号)',
    description: '',
    learningMode: 'free'
  });

  return (
    <Layout>
      <div className="py-6 max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-8">
          <button 
            onClick={() => navigate('/courses')}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">新建课程</h1>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
          <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); navigate('/courses/1/edit'); }}>
            
            {/* Section 1: 基本信息 */}
            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center border-b pb-2">
                <span className="w-1 h-4 bg-primary rounded mr-2"></span>
                基本信息
              </h2>
              
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <span className="text-red-500 mr-1">*</span>课程名称
                  </label>
                  <input 
                    type="text" 
                    placeholder="例如：初中数学：二次函数与几何综合"
                    className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <span className="text-red-500 mr-1">*</span>授课教师
                  </label>
                  <input 
                    type="text" 
                    className="w-full border border-gray-300 rounded-md px-4 py-2 bg-gray-50 text-gray-600 cursor-not-allowed"
                    value={formData.teacher}
                    disabled
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">课程描述</label>
                  <textarea 
                    rows={4}
                    placeholder="简要描述课程的内容、目标或适用人群，将展示在课程卡片上..."
                    className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all resize-none"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">课程封面图</label>
                  <div 
                    className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md hover:border-primary/50 transition-colors bg-gray-50/50 cursor-pointer group"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <div className="space-y-2 text-center">
                      <div className="mx-auto h-12 w-12 text-gray-400 group-hover:text-primary transition-colors flex items-center justify-center bg-white rounded-full shadow-sm border border-gray-100">
                        <Upload className="w-6 h-6" />
                      </div>
                      <div className="text-sm text-gray-600">
                        <span className="text-primary font-medium hover:underline">点击上传</span> 或拖拽图片到此处
                      </div>
                      <p className="text-xs text-gray-500">建议比例 16:9，支持 PNG/JPG 格式，大小不超过 5MB</p>
                    </div>
                  </div>
                  {/* 隐藏的文件输入框 */}
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/png, image/jpeg, image/jpg" 
                    onChange={(e) => {
                      if (e.target.files && e.target.files.length > 0) {
                        console.log('Selected file:', e.target.files[0].name);
                        // 这里可以处理文件上传逻辑，目前只做展示用
                      }
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Section 2: 教学规则配置 */}
            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center border-b pb-2">
                <span className="w-1 h-4 bg-primary rounded mr-2"></span>
                教学规则配置
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3 flex items-center">
                    学习模式
                    <div className="ml-2 text-gray-400 cursor-help" title="决定学生解锁章节的规则"><Info className="w-4 h-4"/></div>
                  </label>
                  <div className="flex space-x-6">
                    <label className="flex items-center cursor-pointer group">
                      <input 
                        type="radio" 
                        name="learningMode" 
                        value="free" 
                        checked={formData.learningMode === 'free'}
                        onChange={(e) => setFormData({...formData, learningMode: e.target.value})}
                        className="w-4 h-4 text-primary focus:ring-primary border-gray-300" 
                      />
                      <span className="ml-2 text-gray-700 group-hover:text-gray-900">自由学 (学生可自由选择章节)</span>
                    </label>
                    <label className="flex items-center cursor-pointer group">
                      <input 
                        type="radio" 
                        name="learningMode" 
                        value="sequence"
                        checked={formData.learningMode === 'sequence'}
                        onChange={(e) => setFormData({...formData, learningMode: e.target.value})}
                        className="w-4 h-4 text-primary focus:ring-primary border-gray-300" 
                      />
                      <span className="ml-2 text-gray-700 group-hover:text-gray-900">顺序学 (必须按顺序解锁后续内容)</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-6 border-t border-gray-200 flex justify-end space-x-4">
              <button 
                type="button"
                onClick={() => navigate('/courses')}
                className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
              >
                取消
              </button>
              <button 
                type="submit"
                className="px-6 py-2 bg-primary text-white rounded-md hover:bg-blue-700 transition-colors flex items-center shadow-sm"
              >
                <Save className="w-4 h-4 mr-2" />
                保存并编辑大纲
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default CourseCreate;