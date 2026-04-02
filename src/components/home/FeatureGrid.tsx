import React from 'react';
import { 
  BookOpen, 
  Database, 
  LineChart, 
  FileCheck, 
  Presentation, 
  Video 
} from 'lucide-react';
import FeatureCard, { FeatureCardProps } from './FeatureCard';

const FeatureGrid: React.FC = () => {
  const features: FeatureCardProps[] = [
    {
      title: '课程学习',
      description: '优质的课程资源，录播/直播/双师等丰富的课程形式，随时随地教学',
      icon: BookOpen,
      iconColor: 'text-primary',
      iconBgColor: 'bg-blue-100',
      links: [{ text: '去上课 >>', href: '#' }]
    },
    {
      title: '题库中心',
      description: '海量精品题库，智能推荐练习，巩固知识点',
      icon: Database,
      iconColor: 'text-purple-500',
      iconBgColor: 'bg-purple-100',
      links: [{ text: '去组卷 >>', href: '#' }]
    },
    {
      title: '学情分析',
      description: '全方位学习分析，掌握知识点情况，科学指导方向',
      icon: LineChart,
      iconColor: 'text-orange-500',
      iconBgColor: 'bg-orange-100',
      links: [
        { text: '数据驾驶舱 >>', href: '/analysis/dashboard' },
        { text: '校级报告 >>', href: '/analysis/school' },
        { text: '班级报告 >>', href: '/analysis/class' }
      ]
    },
    {
      title: '智慧阅卷',
      description: '智能识别批改，自动评分统计，提高阅卷效率',
      icon: FileCheck,
      iconColor: 'text-red-500',
      iconBgColor: 'bg-red-100',
      links: [
        { text: '去刷卷 >>', href: '#' },
        { text: '去阅卷 >>', href: '#' }
      ]
    },
    {
      title: '备课研修',
      description: '提供多样的教学资源和便捷的研修工具，提升备课、研修质量和效率',
      icon: Presentation,
      iconColor: 'text-primary',
      iconBgColor: 'bg-blue-100',
      links: [
        { text: '找课件 >>', href: '#' }
      ]
    },
    {
      title: '微课中心',
      description: '自定义的微课资源，支持快速上传和分享，提升教学效果',
      icon: Video,
      iconColor: 'text-green-500',
      iconBgColor: 'bg-green-100',
      links: [{ text: '传微课 >>', href: '#' }]
    }
  ];

  return (
    <div className="grid grid-cols-3 gap-6">
      {features.map((feature, index) => (
        <FeatureCard key={index} {...feature} />
      ))}
    </div>
  );
};

export default FeatureGrid;
