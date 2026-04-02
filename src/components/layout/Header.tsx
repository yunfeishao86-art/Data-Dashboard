import React, { useState } from 'react';
import { Shield, ChevronDown, Bell, HelpCircle, History } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const location = useLocation();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const navItems = [
    { label: '首页', path: '/' },
    { label: '课程学习', path: '/courses' },
    { 
      label: '题库中心', 
      path: '/questions',
      children: [
        { label: '我的资源', path: '/questions/my' },
        { label: '校本资源', path: '/questions/school' },
        { label: '区本资源', path: '/questions/district' },
        { label: '启望培优资源', path: '/questions/peiyou' },
        { label: '启望拔尖资源', path: '/questions/bajian' },
        { label: '第三方资源', path: '/questions/third-party' },
      ]
    },
    { 
      label: '学情分析', 
      path: '/analysis',
      children: [
        { label: '班级报告', path: '/analysis/class' },
        { label: '校级报告', path: '/analysis/school' },
        { label: '联考报告', path: '/analysis/joint-exam' },
      ]
    },
    { label: '智慧阅卷', path: '/grading' },
    { label: '备课研修', path: '/prep' },
    { label: '微课中心', path: '/micro-classes' },
  ];

  const isActive = (item: typeof navItems[0]) => {
    if (item.path === '/' && location.pathname === '/') return true;
    if (item.path !== '/' && location.pathname.startsWith(item.path)) return true;
    if (item.children && item.children.some(child => location.pathname.startsWith(child.path))) return true;
    return false;
  };

  return (
    <header className="bg-primary text-white h-20 w-full flex items-center justify-between px-8 shadow-md relative z-50">
      <div className="flex items-center w-full">
        {/* Logo Section */}
        <Link to="/" className="flex items-center space-x-3 shrink-0 mr-8 lg:mr-16">
          <img src="/logo.png" alt="启望教育" className="h-10 w-auto object-contain" />
          <span className="text-xl font-bold tracking-wide whitespace-nowrap">数智化精准教学管理系统</span>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center space-x-1 lg:space-x-2 xl:space-x-4">
          {/* Dropdown Button */}
          <div className="mr-3">
            <button className="flex items-center bg-white text-primary px-4 py-1.5 rounded-full text-sm font-medium hover:bg-gray-100 transition-colors whitespace-nowrap">
              高中教学
              <ChevronDown className="w-4 h-4 ml-1" />
            </button>
          </div>

          {/* Nav Links */}
          {navItems.map((item, index) => (
            <div 
              key={index} 
              className="relative group shrink-0"
              onMouseEnter={() => item.children && setActiveDropdown(item.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              {item.path === '/analysis' || item.path === '/questions' ? (
                <div
                  className={`px-3 py-2 text-lg font-medium rounded-md transition-colors block cursor-pointer whitespace-nowrap ${
                    isActive(item)
                      ? 'bg-blue-800/40 text-white font-bold' 
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </div>
              ) : (
                <Link
                  to={item.path}
                  className={`px-3 py-2 text-lg font-medium rounded-md transition-colors block whitespace-nowrap ${
                    isActive(item)
                      ? 'bg-blue-800/40 text-white font-bold' 
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </Link>
              )}
              
              {/* Dropdown Menu */}
              {item.children && (
                <div className={`absolute top-full left-0 ${item.path === '/questions' ? 'w-40' : 'w-32'} bg-white rounded-md shadow-lg py-2 mt-1 transition-all duration-200 transform origin-top-left ${
                  activeDropdown === item.label ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'
                }`}>
                  {item.children.map((child, childIndex) => (
                    <Link
                      key={childIndex}
                      to={child.path}
                      className="block px-5 py-3 text-base text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors whitespace-nowrap"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* Right Actions */}
      <div className="flex items-center space-x-6">
        <button className="text-blue-100 hover:text-white transition-colors">
          <History className="w-5 h-5" />
        </button>
        <button className="text-blue-100 hover:text-white transition-colors">
          <HelpCircle className="w-5 h-5" />
        </button>
        <div className="flex items-center space-x-2 cursor-pointer hover:opacity-90">
          <div className="w-8 h-8 rounded-full bg-blue-400 flex items-center justify-center text-xs font-bold border-2 border-white/30">
            1V
          </div>
          <span className="text-sm font-medium">高中演示账号1V</span>
          <ChevronDown className="w-4 h-4 text-blue-200" />
        </div>
      </div>
    </header>
  );
};

export default Header;
