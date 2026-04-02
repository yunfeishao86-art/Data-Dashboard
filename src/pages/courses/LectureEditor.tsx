import React, { useState, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, FileText, Wand2, Upload, MessageSquare, PlusCircle, Play, Mic, AlignLeft, AlignCenter, AlignRight, Bold, Italic, Underline, Type, List, ListOrdered, Image as ImageIcon, ZoomIn, Send, ChevronDown, X } from 'lucide-react';

const LectureEditor: React.FC = () => {
  const navigate = useNavigate();
  const { id, lectureId } = useParams();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // State for editor mode: 'web-office', 'ai-edit', 'zero-design'
  const [mode, setMode] = useState<'selection' | 'ai-edit' | 'zero-design' | 'web-office'>('selection');
  const [activeSlide, setActiveSlide] = useState(1);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);

  // Mock PPT Slides data for "睿达拔尖培优100讲" theme
  const slides = [
    { id: 1, title: '《睿达拔尖培优100讲》', content: '', script: '同学们好，欢迎来到《睿达拔尖培优100讲》。今天我们开始第一讲的学习，主题是“绝对值”。绝对值是初中数学中非常重要的一个概念，它不仅在代数运算中频繁出现，还具有直观的几何意义。通过本节课的学习，大家将深入理解绝对值的本质，掌握相关的运算技巧。', audioStatus: 'generated' },
    { id: 2, title: '一、 绝对值的概念', content: '代数定义与表示方法', script: '首先我们来看绝对值的代数定义。一个正数的绝对值是它本身，一个负数的绝对值是它的相反数，0的绝对值是0。', audioStatus: 'none' },
    { id: 3, title: '二、 绝对值的几何意义', content: '数轴上的距离', script: '从几何角度来看，一个数的绝对值就是数轴上表示这个数的点到原点的距离。距离总是非负的。', audioStatus: 'none' },
    { id: 4, title: '三、 绝对值的性质', content: '非负性与运算规则', script: '绝对值具有非负性，即|a| ≥ 0。此外，我们还要掌握绝对值的乘法和除法运算规则。', audioStatus: 'none' },
    { id: 5, title: '四、 典型例题分析', content: '化简与求值', script: '接下来我们通过几道典型例题，来看看如何运用绝对值的定义和性质进行化简与求值。', audioStatus: 'none' },
    { id: 6, title: '五、 课后练习与总结', content: '巩固与提高', script: '最后，大家请完成课后练习，巩固今天所学的知识。注意总结解题过程中的易错点。', audioStatus: 'none' },
  ];

  if (mode === 'selection') {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <button 
          onClick={() => navigate(`/courses/${id}/edit`)}
          className="absolute top-6 left-6 flex items-center text-gray-500 hover:text-gray-700 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" /> 返回大纲
        </button>
        
        <div className="max-w-4xl w-full text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">选择您的备课方式</h1>
          <p className="text-gray-600">我们为您提供了三种智能备课模式，您可以根据现有的素材灵活选择。</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full">
          {/* Card 1 */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:border-primary hover:shadow-md transition-all cursor-pointer group flex flex-col"
               onClick={() => setMode('ai-edit')}>
            <div className="w-14 h-14 bg-blue-50 text-primary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Wand2 className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">AI 编辑已有 PPT</h3>
            <p className="text-gray-500 text-sm mb-6 flex-grow">
              上传现有的待优化课件。AI 助手将帮您扩写内容、增加互动，进行一键丰富与升级。
            </p>
            <div className="text-primary text-sm font-medium flex items-center">
              选择此方式 <ArrowLeft className="w-4 h-4 ml-1 rotate-180" />
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:border-purple-500 hover:shadow-md transition-all cursor-pointer group flex flex-col"
               onClick={() => setMode('zero-design')}>
            <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <PlusCircle className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">从 0 开始设计</h3>
            <p className="text-gray-500 text-sm mb-6 flex-grow">
              只有想法或部分素材？AI 将分析您的需求，一键为您生成完整的教案大纲与 PPT 课件。
            </p>
            <div className="text-purple-600 text-sm font-medium flex items-center">
              选择此方式 <ArrowLeft className="w-4 h-4 ml-1 rotate-180" />
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:border-green-500 hover:shadow-md transition-all cursor-pointer group flex flex-col"
               onClick={() => setMode('web-office')}>
            <div className="w-14 h-14 bg-green-50 text-green-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <FileText className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">传统 WebOffice</h3>
            <p className="text-gray-500 text-sm mb-6 flex-grow">
              已有终版 PPT，只需上传后进行轻微调整或直接使用，并支持一键生成配套讲稿。
            </p>
            <div className="text-green-600 text-sm font-medium flex items-center">
              选择此方式 <ArrowLeft className="w-4 h-4 ml-1 rotate-180" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Editor View (Mocking the 'ai-edit' combined experience for demonstration based on user image)
  return (
    <div className="h-screen bg-gray-50 flex flex-col overflow-hidden font-sans">
      {/* Global Header */}
      <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0">
        <div 
          className="flex items-center text-sm font-medium text-gray-600 cursor-pointer group"
          onClick={() => setMode('selection')}
        >
          <ArrowLeft className="w-4 h-4 mr-2 text-gray-400 group-hover:text-[#4A148C]" />
          <div className="hover:text-[#4A148C]">选择您的备课方式</div>
          <span className="mx-2 text-gray-300">/</span>
          <span className="text-gray-800">编辑课件</span>
        </div>
        <div className="flex items-center space-x-3">
          <button className="px-4 py-1.5 text-sm font-medium text-[#4A148C] bg-[#F3E8FF] border border-[#E9D5FF] rounded hover:bg-[#E9D5FF] transition-colors flex items-center">
            <Wand2 className="w-4 h-4 mr-1.5" />
            一键生成讲稿
          </button>
          <button className="px-4 py-1.5 text-sm font-medium text-white bg-[#4A148C] rounded hover:bg-[#6A1B9A] transition-colors flex items-center">
            <Save className="w-4 h-4 mr-1.5" />
            保存至课件内容
          </button>
        </div>
      </header>

      {/* Editor Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Slides Thumbnails */}
        <div className="w-48 bg-white border-r border-gray-200 flex flex-col shrink-0">
          <div className="flex border-b border-gray-100 p-2">
            <button 
              onClick={() => setUploadModalOpen(true)}
              className="flex-1 py-1.5 text-sm font-medium border border-gray-200 rounded text-gray-700 bg-gray-50 hover:bg-gray-100 transition-colors"
            >
              + 课件
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-3 bg-[#F8F9FA]">
            {slides.map((slide, index) => (
              <div 
                key={slide.id}
                onClick={() => setActiveSlide(slide.id)}
                className={`relative p-1 rounded cursor-pointer transition-colors ${
                  activeSlide === slide.id ? 'ring-2 ring-orange-400 bg-white shadow-sm' : 'hover:ring-1 ring-gray-300 bg-white'
                }`}
              >
                <div className="absolute -left-3 top-1 text-[10px] text-gray-400">{index + 1}</div>
                {/* Thumbnail Preview */}
                <div className="aspect-[4/3] bg-[#FAF3E8] flex flex-col items-center justify-center p-1 overflow-hidden relative">
                   <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-cover bg-center opacity-40" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?auto=format&fit=crop&q=80&w=200")'}}></div>
                   <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-[#8B4513]/20 to-transparent"></div>
                   {index === 0 ? (
                     <span className="text-[10px] font-bold text-gray-800 z-10">{slide.title}</span>
                   ) : (
                     <div className="w-full text-left pl-2 z-10">
                       <span className="text-[8px] font-bold text-gray-800 block mb-1">{slide.title}</span>
                       <div className="h-0.5 w-1/2 bg-gray-300 mb-1"></div>
                       <div className="h-0.5 w-1/3 bg-gray-300"></div>
                     </div>
                   )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Center: Main Canvas */}
        <div className="flex-1 bg-[#F1F3F5] flex flex-col relative">
          {/* Canvas Toolbar */}
          <div className="h-12 bg-white border-b border-gray-200 flex items-center justify-center px-4 space-x-6 text-gray-600">
             <div className="flex space-x-3">
               <button className="p-1 hover:bg-gray-100 rounded"><Type className="w-4 h-4" /></button>
             </div>
             <div className="w-px h-4 bg-gray-300"></div>
             <div className="flex space-x-1">
               <button className="p-1 hover:bg-gray-100 rounded font-serif font-bold">T</button>
               <button className="p-1 hover:bg-gray-100 rounded"><ChevronDown className="w-3 h-3" /></button>
             </div>
             <div className="w-px h-4 bg-gray-300"></div>
             <div className="flex space-x-2">
               <button className="p-1 hover:bg-gray-100 rounded"><Bold className="w-4 h-4" /></button>
               <button className="p-1 hover:bg-gray-100 rounded"><Italic className="w-4 h-4" /></button>
               <button className="p-1 hover:bg-gray-100 rounded"><Underline className="w-4 h-4" /></button>
             </div>
             <div className="w-px h-4 bg-gray-300"></div>
             <div className="flex space-x-2">
               <button className="p-1 hover:bg-gray-100 rounded"><AlignLeft className="w-4 h-4" /></button>
               <button className="p-1 hover:bg-gray-100 rounded"><AlignCenter className="w-4 h-4" /></button>
               <button className="p-1 hover:bg-gray-100 rounded"><AlignRight className="w-4 h-4" /></button>
             </div>
             <div className="w-px h-4 bg-gray-300"></div>
             <div className="flex space-x-2">
               <button className="p-1 hover:bg-gray-100 rounded"><List className="w-4 h-4" /></button>
               <button className="p-1 hover:bg-gray-100 rounded"><ListOrdered className="w-4 h-4" /></button>
             </div>
             <div className="w-px h-4 bg-gray-300"></div>
             <div className="flex space-x-2">
               <button className="p-1 hover:bg-gray-100 rounded"><ImageIcon className="w-4 h-4" /></button>
               <button className="p-1 hover:bg-gray-100 rounded"><ZoomIn className="w-4 h-4" /></button>
             </div>
          </div>

          {/* Canvas Area */}
          <div className="flex-1 overflow-auto flex flex-col items-center p-8">
            <div className="w-full max-w-4xl aspect-[16/9] bg-[#FAF3E8] shadow-md relative flex items-center justify-center overflow-hidden mb-6">
              {/* Background Art Elements */}
              <div className="absolute right-0 top-0 bottom-0 w-1/2 flex justify-end items-center opacity-80 pointer-events-none">
                 {/* Simulated Lychee Branch */}
                 <div className="w-full h-full bg-no-repeat bg-right bg-contain" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?auto=format&fit=crop&q=80&w=800")'}}></div>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-1/4 bg-no-repeat bg-bottom bg-contain opacity-50" style={{backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")'}}>
                 <div className="absolute bottom-4 right-1/4 w-12 h-12 border-2 border-[#8B4513] rounded-sm opacity-30 transform rotate-45"></div>
              </div>
              
              {/* Content */}
              <div className="z-10 text-center px-16 w-full">
                {activeSlide === 1 ? (
                  <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-wider">《睿达拔尖培优100讲》</h1>
                ) : (
                  <>
                    <h2 className="text-3xl font-bold text-gray-900 mb-8 text-left">{slides.find(s => s.id === activeSlide)?.title}</h2>
                    <div className="bg-white/60 p-6 rounded-lg text-left shadow-sm backdrop-blur-sm">
                      <p className="text-xl text-gray-800">{slides.find(s => s.id === activeSlide)?.content}</p>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Script Text Area (Bottom of canvas) */}
            <div className="w-full max-w-4xl bg-white p-4 border border-gray-200 rounded shadow-sm relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white px-2 text-red-500 text-xs font-bold border border-red-200 rounded">
                讲稿内容
              </div>
              <p className="text-sm text-gray-700 leading-relaxed min-h-[60px]">
                {slides.find(s => s.id === activeSlide)?.script}
              </p>
            </div>
          </div>
        </div>

        {/* Right: AI Editor Side Panel */}
        <div className="w-80 bg-white border-l border-gray-200 flex flex-col shrink-0">
          {/* Panel Tabs */}
          <div className="flex border-b border-gray-200">
            <button className="flex-1 py-3 text-sm font-medium text-gray-500 hover:text-gray-700 border-b-2 border-transparent">
              设计
            </button>
            <button className="flex-1 py-3 text-sm font-medium text-[#4A148C] border-b-2 border-[#4A148C]">
              AI对话
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 flex flex-col space-y-6 bg-gray-50/30">
            {/* Generate Button */}
            <button className="w-full py-3 bg-[#F3E8FF] border border-[#E9D5FF] text-[#4A148C] rounded-lg flex flex-col items-center justify-center hover:bg-[#E9D5FF] transition-colors relative">
              <span className="font-bold mb-1">生成所有讲稿</span>
              <span className="text-xs text-[#6B21A8]">一键生成讲稿</span>
              <div className="absolute -left-2 top-1/2 -translate-x-full -translate-y-1/2 text-red-500 text-xs whitespace-nowrap hidden group-hover:block">
                ← 引用知识库内容辅助生成
              </div>
            </button>

            {/* AI Message */}
            <div className="bg-gray-100 p-4 rounded-lg rounded-tr-none relative text-sm text-gray-700">
              我来为整个模块生成讲稿。这将为模块中的所有 Canvas 页面创建配套的讲解内容。
            </div>

            {/* Generation Status */}
            <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-3 shadow-sm">
              <div className="flex items-center text-sm font-medium text-gray-800">
                <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                一键生成讲稿
              </div>
              <div className="flex items-center text-sm font-medium text-green-600 pl-4">
                <span className="w-4 h-4 bg-green-100 rounded-full flex items-center justify-center mr-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                </span>
                调用完成
              </div>
            </div>

            {/* Success Message */}
            <div className="bg-gray-100 p-4 rounded-lg rounded-tr-none text-sm text-gray-700 space-y-2">
              <p>太好了！已经成功为整个模块生成了讲稿内容。</p>
              <div className="font-bold flex items-center text-green-700 mt-2 mb-1">
                 <div className="bg-green-500 text-white rounded-sm w-4 h-4 flex items-center justify-center mr-2 text-[10px]">✓</div>
                 生成完成
              </div>
              <ul className="list-disc pl-4 space-y-1 text-gray-600">
                <li>共为 6 个页面生成了配套讲稿</li>
                <li>每个页面的讲稿都会结合页面内容进行专业的讲解</li>
                <li>讲稿内容会根据页面的教学重点进行个性化定制</li>
              </ul>
              <p className="mt-2 text-gray-600">
                现在您的模块已经具备完整的教学内容和讲解稿，可以用于课堂教学了。如果您需要对任何页面的讲稿进行调整或优化，请告诉我具体的修改要求！
              </p>
            </div>

            {/* User Message */}
            <div className="bg-[#F3E8FF] p-3 rounded-lg rounded-tl-none text-sm text-[#4A148C] self-end max-w-[90%]">
              在第二页ppt后面加一道互动题
            </div>

            {/* AI Response to User */}
            <div className="bg-gray-100 p-4 rounded-lg rounded-tr-none text-sm text-gray-700">
              我来在第二页后面添加一道互动题。首先让...
            </div>
          </div>

          {/* Prompt Input Area */}
          <div className="p-4 bg-white border-t border-gray-200">
            <div className="relative flex items-end">
              <div className="absolute left-3 bottom-3 text-gray-400 font-bold">@</div>
              <textarea 
                className="w-full pl-8 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#4A148C] focus:ring-1 focus:ring-[#4A148C] resize-none h-20"
                placeholder="提出您的要求"
              ></textarea>
              <button className="absolute right-2 bottom-2 p-2 bg-[#4A148C] text-white rounded-full hover:bg-[#6A1B9A] transition-colors">
                <Send className="w-4 h-4" />
              </button>
            </div>
            <div className="flex justify-between mt-2 px-1">
              <span className="text-xs text-gray-400 font-medium">AI</span>
              <span className="text-xs text-gray-400 font-medium">编程</span>
            </div>
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      {uploadModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden relative">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
              <h3 className="text-lg font-bold text-gray-800 flex items-center">
                <Upload className="w-5 h-5 mr-2 text-primary" />
                上传课件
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
                <label className="block text-sm font-medium text-gray-700 mb-2">选择文件</label>
                <div 
                  className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md hover:border-[#4A148C]/50 transition-colors bg-gray-50/50 cursor-pointer group"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <div className="space-y-2 text-center">
                    <div className="mx-auto h-12 w-12 text-gray-400 group-hover:text-[#4A148C] transition-colors flex items-center justify-center bg-white rounded-full shadow-sm border border-gray-100">
                      <Upload className="w-6 h-6" />
                    </div>
                    <div className="text-sm text-gray-600">
                      <span className="text-[#4A148C] font-medium hover:underline">点击上传</span> 或拖拽文件到此处
                    </div>
                    <p className="text-xs text-gray-500">支持 PPT, PPTX 等常见格式，大小不超过 50MB</p>
                  </div>
                </div>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept=".ppt,.pptx"
                  onChange={(e) => {
                    if (e.target.files && e.target.files.length > 0) {
                      console.log('Selected file:', e.target.files[0].name);
                      setUploadModalOpen(false);
                      // 这里可以处理课件上传解析逻辑
                    }
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LectureEditor;