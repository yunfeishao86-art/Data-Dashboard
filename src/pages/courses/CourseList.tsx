import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, MoreVertical, BookOpen, Clock, Users } from 'lucide-react';
import Layout from '../../components/layout/Layout';

const mockMyCourses = [
  {
    id: 1,
    title: '初中数学：一元二次方程全解',
    subject: '数学',
    grade: '九年级',
    students: 120,
    status: '已上架',
    lastModified: '2023-10-25',
    image: 'https://images.unsplash.com/photo-1596495577886-d920f1fb7238?auto=format&fit=crop&q=80&w=300&h=200',
  },
  {
    id: 2,
    title: '初中科学：牛顿第一定律探究',
    subject: '科学',
    grade: '八年级',
    students: 85,
    status: '草稿',
    lastModified: '2023-10-24',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=300&h=200',
  },
  {
    id: 3,
    title: '初中数学：二次函数图像与性质',
    subject: '数学',
    grade: '九年级',
    students: 156,
    status: '已上架',
    lastModified: '2023-10-20',
    image: 'https://images.unsplash.com/photo-1596495578065-6e0763fa1178?auto=format&fit=crop&q=80&w=300&h=200',
  },
  {
    id: 4,
    title: '初中科学：光现象及透镜应用',
    subject: '科学',
    grade: '八年级',
    students: 92,
    status: '已上架',
    lastModified: '2023-10-18',
    image: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=300&h=200',
  }
];

const mockSquareCourses = [
  {
    id: 101,
    title: '初中数学：中考几何压轴题突破',
    subject: '数学',
    grade: '九年级',
    students: 1250,
    author: '王老师',
    tag: '精品AI课',
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=300&h=200',
  },
  {
    id: 102,
    title: '初中科学：酸碱盐综合复习',
    subject: '科学',
    grade: '九年级',
    students: 890,
    author: '李老师',
    tag: '精品微课',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=300&h=200',
  },
  {
    id: 103,
    title: '初中数学：勾股定理及其应用',
    subject: '数学',
    grade: '八年级',
    students: 2100,
    author: '张老师',
    tag: '精品微课',
    image: 'https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?auto=format&fit=crop&q=80&w=300&h=200',
  },
  {
    id: 104,
    title: '初中科学：电路分析与计算',
    subject: '科学',
    grade: '八年级',
    students: 1560,
    author: '赵老师',
    tag: '精品AI课',
    image: 'https://images.unsplash.com/photo-1497493292307-31c376b6e479?auto=format&fit=crop&q=80&w=300&h=200',
  },
  {
    id: 105,
    title: '初中数学：全等三角形基础',
    subject: '数学',
    grade: '八年级',
    students: 3400,
    author: '陈老师',
    tag: '精品AI课',
    image: 'https://images.unsplash.com/photo-1596495578065-6e0763fa1178?auto=format&fit=crop&q=80&w=300&h=200',
  },
  {
    id: 106,
    title: '初中科学：大气压强实验精讲',
    subject: '科学',
    grade: '八年级',
    students: 920,
    author: '刘老师',
    tag: '精品微课',
    image: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=300&h=200',
  },
  {
    id: 107,
    title: '初中数学：圆的切线性质',
    subject: '数学',
    grade: '九年级',
    students: 1100,
    author: '周老师',
    tag: '精品微课',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=300&h=200',
  },
  {
    id: 108,
    title: '初中科学：机械能守恒定律',
    subject: '科学',
    grade: '九年级',
    students: 1850,
    author: '黄老师',
    tag: '精品AI课',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=300&h=200',
  }
];

const CourseList: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('课程广场');

  return (
    <Layout>
      <div className="py-6">
        {/* Header Area */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex space-x-6 border-b border-gray-200">
            {['课程广场', '我的课程'].map((tab) => (
              <button
                key={tab}
                className={`pb-3 text-lg font-medium border-b-2 transition-colors ${
                  activeTab === tab ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          {/* Add Course Button (Only show in 我的课程) */}
          {activeTab === '我的课程' && (
            <button
              onClick={() => navigate('/courses/create')}
              className="bg-primary text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center space-x-2 shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>新建课程</span>
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="bg-white p-4 rounded-lg shadow-sm mb-6 flex items-center space-x-4">
          <div className="relative flex-grow max-w-md">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="搜索课程名称..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <select className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50 text-gray-700 bg-white">
            <option>全部学科</option>
            <option>数学</option>
            <option>科学</option>
          </select>
          <select className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50 text-gray-700 bg-white">
            <option>全部年级</option>
            <option>七年级</option>
            <option>八年级</option>
            <option>九年级</option>
          </select>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {(activeTab === '课程广场' ? mockSquareCourses : mockMyCourses).map((course) => (
            <div 
              key={course.id} 
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group cursor-pointer"
              onClick={() => {
                if (activeTab === '课程广场') {
                  navigate(`/courses/${course.id}`);
                }
              }}
            >
              <div className="relative h-40 overflow-hidden">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                {/* 课程广场特有标签：精品AI课 或 精品微课 */}
                {activeTab === '课程广场' && course.tag && (
                  <div className="absolute top-2 left-2 flex space-x-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-sm shadow-sm ${
                      course.tag === '精品AI课' ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white' : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white'
                    }`}>
                      {course.tag}
                    </span>
                  </div>
                )}
                {/* 我的课程特有标签：状态 */}
                {activeTab === '我的课程' && course.status && (
                  <div className="absolute top-2 right-2 flex space-x-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      course.status === '已上架' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {course.status}
                    </span>
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-bold text-gray-900 mb-2 line-clamp-1" title={course.title}>{course.title}</h3>
                <div className="flex items-center text-xs text-gray-500 mb-4 space-x-3">
                  <span className="flex items-center"><BookOpen className="w-3 h-3 mr-1"/> {course.subject} · {course.grade}</span>
                  <span className="flex items-center"><Users className="w-3 h-3 mr-1"/> {course.students}人</span>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  {activeTab === '我的课程' ? (
                    <>
                      <span className="text-xs text-gray-400 flex items-center"><Clock className="w-3 h-3 mr-1"/> {course.lastModified}</span>
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => navigate(`/courses/${course.id}/edit`)}
                          className="text-primary text-sm font-medium hover:underline"
                        >
                          管理
                        </button>
                        <button className="text-gray-400 hover:text-gray-600">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <span className="text-xs text-gray-500 flex items-center">授课教师：{course.author}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default CourseList;
