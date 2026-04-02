// 数据驾驶舱 - 模拟数据

export const kpiData = [
  { label: '学生总数', value: 3286, unit: '人', trend: 2.3, icon: 'student' },
  { label: '教师总数', value: 218, unit: '人', trend: 0, icon: 'teacher' },
  { label: '本周考试数', value: 12, unit: '场', trend: 20, icon: 'exam' },
  { label: '作业上交率', value: 94.6, unit: '%', trend: 1.2, icon: 'homework' },
  { label: '校本资源数', value: 8432, unit: '份', trend: 5.8, icon: 'resource' },
  { label: '研修活跃度', value: 87.3, unit: '%', trend: 3.1, icon: 'activity' },
  { label: '尖子生占比', value: 12.8, unit: '%', trend: 0.6, icon: 'star' },
  { label: '预警班级数', value: 3, unit: '个', trend: -1, icon: 'warning' },
];

export const gradeNames = ['初一', '初二', '初三', '高一', '高二', '高三'];
export const subjects = ['语文', '数学', '英语', '物理', '化学', '生物', '政治', '历史', '地理'];
export const classNames = Array.from({ length: 12 }, (_, i) => `${i + 1}班`);

// 年级成绩趋势
export const gradeTrendData = {
  exams: ['月考一', '期中', '月考二', '月考三', '期末'],
  series: [
    { name: '初一', data: [78.2, 76.5, 79.1, 80.3, 81.2] },
    { name: '初二', data: [75.6, 74.8, 76.2, 77.5, 78.1] },
    { name: '初三', data: [72.3, 73.1, 74.5, 75.8, 76.9] },
    { name: '高一', data: [71.5, 70.2, 72.8, 73.6, 74.2] },
    { name: '高二', data: [69.8, 68.5, 71.3, 72.1, 73.5] },
    { name: '高三', data: [68.2, 69.1, 70.5, 71.8, 73.2] },
  ],
};

// 班级平均分对比
export const classCompareData = {
  classes: ['1班', '2班', '3班', '4班', '5班', '6班', '7班', '8班', '9班', '10班', '11班', '12班'],
  scores: [86.5, 84.2, 82.8, 88.1, 79.6, 85.3, 81.7, 83.9, 87.2, 80.4, 82.1, 84.6],
};

// 进退步趋势
export const progressData = {
  categories: ['1班', '2班', '3班', '4班', '5班', '6班', '7班', '8班'],
  advance: [18, 22, 15, 25, 12, 20, 16, 19],
  stable: [20, 18, 22, 15, 25, 17, 21, 19],
  decline: [7, 5, 8, 5, 8, 8, 8, 7],
};

// 纵向对比
export const longitudinalData = {
  exams: ['月考一', '期中', '月考二', '月考三', '期末'],
  current: [76.5, 78.2, 79.1, 80.3, 81.5],
  previous: [74.8, 75.6, 76.9, 77.2, 78.8],
};

// 测诊练闭环
export const closedLoopData = [
  { name: '错题本覆盖率', value: 82.5 },
  { name: '相似题推送完成率', value: 71.3 },
  { name: '薄弱点巩固率', value: 68.7 },
];

// 作业上交率热力图
export const homeworkHeatmapData = (() => {
  const days = ['周一', '周二', '周三', '周四', '周五'];
  const classes = ['1班', '2班', '3班', '4班', '5班', '6班', '7班', '8班', '9班', '10班', '11班', '12班'];
  const data: [number, number, number][] = [];
  classes.forEach((_, ci) => {
    days.forEach((_, di) => {
      const base = 85 + Math.random() * 15;
      data.push([di, ci, Math.round(base * 10) / 10]);
    });
  });
  return { days, classes, data };
})();

// 作业订正率
export const correctionRateData = {
  classes: ['1班', '2班', '3班', '4班', '5班', '6班', '7班', '8班', '9班', '10班', '11班', '12班'],
  rates: [78.5, 82.3, 75.1, 88.6, 71.2, 80.4, 76.8, 83.1, 85.7, 72.9, 77.3, 81.6],
};

// 作业负担
export const workloadData = {
  subjects: ['语文', '数学', '英语', '物理', '化学', '生物'],
  durations: [45, 55, 40, 35, 30, 25],
  standard: 40,
};

// 预警学生
export const warningStudents = [
  { name: '张三', class: '高一3班', type: '长期不交作业', level: 'high', days: 12 },
  { name: '李四', class: '初二5班', type: '订正率偏低', level: 'medium', rate: '32%' },
  { name: '王五', class: '高二1班', type: '成绩持续下滑', level: 'high', exams: 3 },
  { name: '赵六', class: '初三2班', type: '作业负担过重', level: 'low', hours: 4.5 },
];

// 教师研修参与度
export const teacherTrainingData = {
  months: ['9月', '10月', '11月', '12月', '1月', '2月'],
  participants: [156, 168, 172, 180, 175, 185],
  hours: [320, 380, 410, 450, 420, 460],
};

// 备课组活跃度
export const prepGroupData = [
  { name: '高中数学组', discussions: 28, uploads: 156, score: 95 },
  { name: '初中语文组', discussions: 25, uploads: 132, score: 90 },
  { name: '高中英语组', discussions: 22, uploads: 128, score: 87 },
  { name: '初中数学组', discussions: 20, uploads: 118, score: 84 },
  { name: '高中物理组', discussions: 18, uploads: 105, score: 80 },
  { name: '初中英语组', discussions: 17, uploads: 98, score: 78 },
  { name: '高中化学组', discussions: 15, uploads: 92, score: 75 },
  { name: '初中物理组', discussions: 14, uploads: 88, score: 72 },
];

// 研修贡献度TOP10
export const contributionRankData = [
  { name: '王老师', subject: '数学', score: 980 },
  { name: '李老师', subject: '语文', score: 920 },
  { name: '张老师', subject: '英语', score: 875 },
  { name: '刘老师', subject: '物理', score: 840 },
  { name: '陈老师', subject: '化学', score: 810 },
  { name: '赵老师', subject: '生物', score: 785 },
  { name: '周老师', subject: '历史', score: 760 },
  { name: '吴老师', subject: '数学', score: 735 },
  { name: '孙老师', subject: '地理', score: 710 },
  { name: '杨老师', subject: '政治', score: 690 },
];

// 校本教辅书统计
export const textbookData = [
  { subject: '数学', count: 45 },
  { subject: '语文', count: 38 },
  { subject: '英语', count: 42 },
  { subject: '物理', count: 28 },
  { subject: '化学', count: 25 },
  { subject: '生物', count: 20 },
  { subject: '历史', count: 18 },
  { subject: '政治', count: 15 },
  { subject: '地理', count: 16 },
];

// 资源分布热力图
export const resourceHeatmapData = (() => {
  const grades = ['初一', '初二', '初三', '高一', '高二', '高三'];
  const subs = ['语文', '数学', '英语', '物理', '化学', '生物', '政治', '历史', '地理'];
  const data: [number, number, number][] = [];
  grades.forEach((_, gi) => {
    subs.forEach((_, si) => {
      data.push([si, gi, Math.round(20 + Math.random() * 180)]);
    });
  });
  return { grades, subjects: subs, data };
})();

// 拔尖创新班数据
export const eliteClassData = {
  dimensions: ['语文', '数学', '英语', '物理', '化学', '综合'],
  eliteClass: [88, 95, 90, 92, 91, 93],
  normalClass: [78, 80, 76, 75, 74, 77],
};

// 尖子生排名
export const topStudentsData = [
  { rank: 1, name: '陈明辉', class: '高三1班', total: 698, trend: 'up' },
  { rank: 2, name: '林雨薇', class: '高三2班', total: 695, trend: 'up' },
  { rank: 3, name: '王子轩', class: '高三1班', total: 692, trend: 'stable' },
  { rank: 4, name: '张诗涵', class: '高三3班', total: 688, trend: 'down' },
  { rank: 5, name: '刘宇航', class: '高三1班', total: 685, trend: 'up' },
  { rank: 6, name: '赵思远', class: '高三2班', total: 682, trend: 'stable' },
  { rank: 7, name: '孙晓峰', class: '高三4班', total: 679, trend: 'up' },
  { rank: 8, name: '杨慧敏', class: '高三1班', total: 676, trend: 'down' },
  { rank: 9, name: '吴志强', class: '高三3班', total: 673, trend: 'up' },
  { rank: 10, name: '周雨欣', class: '高三2班', total: 670, trend: 'stable' },
];

// 尖子生薄弱学科
export const eliteWeaknessData = {
  dimensions: ['语文', '数学', '英语', '物理', '化学', '生物'],
  student1: [92, 98, 88, 95, 93, 86],
  student2: [88, 95, 92, 85, 90, 94],
  student3: [95, 88, 90, 92, 85, 91],
};

// 教师效能 - 教学质量
export const teacherEfficiencyData = [
  { name: '王老师', avgScore: 88.5, improvement: 5.2, satisfaction: 95 },
  { name: '李老师', avgScore: 86.2, improvement: 4.8, satisfaction: 92 },
  { name: '张老师', avgScore: 85.8, improvement: 6.1, satisfaction: 90 },
  { name: '刘老师', avgScore: 84.5, improvement: 3.9, satisfaction: 88 },
  { name: '陈老师', avgScore: 83.2, improvement: 4.5, satisfaction: 91 },
];

// 教师工作负荷
export const teacherWorkloadData = {
  names: ['王老师', '李老师', '张老师', '刘老师', '陈老师', '赵老师'],
  grading: [12, 15, 10, 18, 14, 11],
  prep: [8, 6, 9, 5, 7, 10],
  training: [4, 3, 5, 2, 4, 3],
};

// 题库使用
export const questionBankData = {
  months: ['9月', '10月', '11月', '12月', '1月', '2月'],
  paperCount: [45, 52, 58, 65, 48, 55],
  selfBuilt: 42,
  platform: 58,
};

// 课件使用
export const coursewareData = {
  subjects: ['语文', '数学', '英语', '物理', '化学', '生物', '历史', '地理', '政治'],
  uploads: [120, 156, 135, 88, 75, 62, 55, 48, 42],
  downloads: [580, 720, 650, 420, 380, 310, 280, 240, 210],
};

// 预警中心
export const alertsData = {
  academic: [
    { level: 'high', title: '成绩连续下滑', desc: '高二3班 王五 连续3次考试退步', time: '2小时前' },
    { level: 'high', title: '长期缺交作业', desc: '初三1班 张三 累计缺交12次', time: '3小时前' },
    { level: 'medium', title: '订正率偏低', desc: '高一5班 整体订正率仅62%', time: '5小时前' },
    { level: 'medium', title: '薄弱点未巩固', desc: '初二2班 函数知识点掌握率仅45%', time: '1天前' },
  ],
  teaching: [
    { level: 'high', title: '班级均分异常', desc: '高一4班 本次月考均分下降8.5分', time: '1小时前' },
    { level: 'medium', title: '作业上交率偏低', desc: '初二6班 本周上交率仅72%', time: '4小时前' },
    { level: 'low', title: '教师负荷过高', desc: '数学组 刘老师 周均批改量超标', time: '1天前' },
  ],
  resource: [
    { level: 'medium', title: '资源空白', desc: '高三地理 校本资源为空', time: '3天前' },
    { level: 'low', title: '资源使用率低', desc: '初一政治 课件下载率不足10%', time: '5天前' },
  ],
};

// 学科雷达图
export const subjectRadarData = {
  indicators: ['语文', '数学', '英语', '物理', '化学', '生物', '政治', '历史', '地理'],
  values: [82, 78, 85, 76, 74, 79, 81, 77, 73],
};

// 学科贡献度
export const subjectContributionData = {
  exams: ['月考一', '期中', '月考二', '月考三', '期末'],
  series: [
    { name: '语文', data: [15.2, 14.8, 15.5, 15.1, 15.3] },
    { name: '数学', data: [14.5, 15.2, 14.8, 15.6, 15.1] },
    { name: '英语', data: [14.8, 14.5, 15.1, 14.9, 15.2] },
    { name: '物理', data: [12.5, 12.8, 12.2, 12.9, 12.6] },
    { name: '化学', data: [11.8, 11.5, 12.1, 11.6, 11.9] },
    { name: '其他', data: [31.2, 31.2, 30.3, 29.9, 29.9] },
  ],
};

// 班级综合排行
export const classRankingData = [
  { rank: 1, name: '高一1班', avgScore: 88.1, homeworkRate: 97.2, progress: 5.3, activity: 92 },
  { rank: 2, name: '初三2班', avgScore: 87.2, homeworkRate: 96.8, progress: 4.8, activity: 90 },
  { rank: 3, name: '高二4班', avgScore: 86.5, homeworkRate: 95.5, progress: 6.1, activity: 88 },
  { rank: 4, name: '初一1班', avgScore: 86.2, homeworkRate: 96.1, progress: 3.9, activity: 91 },
  { rank: 5, name: '高三1班', avgScore: 85.8, homeworkRate: 94.8, progress: 4.2, activity: 87 },
  { rank: 6, name: '初二3班', avgScore: 85.3, homeworkRate: 95.2, progress: 5.5, activity: 86 },
  { rank: 7, name: '高一3班', avgScore: 84.9, homeworkRate: 93.6, progress: 3.5, activity: 89 },
  { rank: 8, name: '初三4班', avgScore: 84.5, homeworkRate: 94.1, progress: 4.1, activity: 85 },
];

// 学期成绩趋势
export const semesterTrendData = {
  semesters: ['2023秋', '2024春', '2024秋', '2025春', '2025秋', '2026春'],
  series: [
    { name: '初中部', data: [76.2, 77.5, 78.1, 79.3, 80.2, 81.5] },
    { name: '高中部', data: [72.8, 73.5, 74.2, 75.1, 76.3, 77.8] },
  ],
};

// 关键指标趋势
export const kpiTrendData = {
  months: ['9月', '10月', '11月', '12月', '1月', '2月', '3月'],
  homeworkRate: [91.2, 92.5, 93.1, 94.2, 93.8, 94.6, 95.1],
  correctionRate: [72.5, 74.8, 76.2, 78.1, 77.5, 79.3, 80.6],
  trainingRate: [80.1, 82.3, 84.5, 86.2, 85.8, 87.3, 88.1],
};
