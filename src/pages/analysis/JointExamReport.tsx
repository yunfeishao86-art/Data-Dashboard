import React, { useState } from 'react';
import { Calendar, Search, RotateCcw, FileText, ChevronLeft, ChevronRight, ChevronDown, ChevronUp, ChevronsUpDown } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import * as XLSX from 'xlsx';
import Layout from '../../components/layout/Layout';

const JointExamReport: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'project' | 'analysis'>('project');
  const [comparisonScope, setComparisonScope] = useState<'same' | 'previous'>('same');
  const [activeSubject, setActiveSubject] = useState('总分');
  const [analysisType, setAnalysisType] = useState<'internal' | 'external'>('internal');
  
  const examOptions = [
    '2025学年第一学期9+1高中联盟高三期中联考',
    '2024学年第二学期9+1高中联盟高二期中联考',
    '2024学年第一学期9+1高中联盟高二期中联考',
    '2023学年第二学期9+1高中联盟高一期中联考',
    '2023学年第一学期9+1高中联盟高一期中联考',
  ];

  // Comparison rows state
  const [comparisonRows, setComparisonRows] = useState([
    { id: 1, grade: '2024级', school: '衢州二中', exam: '2025学年第一学期9+1高中联盟高三期中联考' },
    { id: 2, grade: '2023级', school: '衢州二中', exam: '2025学年第一学期9+1高中联盟高三期中联考' }
  ]);

  const addComparisonRow = () => {
    const newId = comparisonRows.length > 0 ? Math.max(...comparisonRows.map(r => r.id)) + 1 : 1;
    const lastRow = comparisonRows[comparisonRows.length - 1] || { grade: '2024级', school: '衢州二中', exam: '2025学年第一学期9+1高中联盟高三期中联考' };
    setComparisonRows([...comparisonRows, { ...lastRow, id: newId }]);
  };

  const removeComparisonRow = (id: number) => {
    setComparisonRows(comparisonRows.filter(row => row.id !== id));
  };

  // External comparison rows state
  const schoolGroups = [
    {
      name: '核心九校',
      schools: ['富阳中学', '慈溪中学', '长兴中学', '衢州二中', '台州中学', '桐乡高级中学', '新昌中学', '义乌中学', '舟山中学']
    },
    {
      name: '嘉宾校',
      schools: ['北师大台州附中', '浦江中学', '玉环中学', '嘉兴一实']
    }
  ];

  const [externalComparisonRows, setExternalComparisonRows] = useState([
    { 
      id: 1, 
      grade: '2024级', 
      school: schoolGroups.find(g => g.name === '核心九校')?.schools || [], 
      exam: '2025学年第一学期9+1高中联盟高三期中联考' 
    }
  ]);

  const addExternalComparisonRow = () => {
    const newId = externalComparisonRows.length > 0 ? Math.max(...externalComparisonRows.map(r => r.id)) + 1 : 1;
    const defaultSchools = schoolGroups.find(g => g.name === '核心九校')?.schools || [];
    const lastRow = externalComparisonRows[externalComparisonRows.length - 1] || { 
      grade: '2024级', 
      school: defaultSchools, 
      exam: '2025学年第一学期9+1高中联盟高三期中联考' 
    };
    setExternalComparisonRows([...externalComparisonRows, { ...lastRow, id: newId }]);
  };

  const removeExternalComparisonRow = (id: number) => {
    setExternalComparisonRows(externalComparisonRows.filter(row => row.id !== id));
  };

  // School dropdown visibility state for external comparison
  const [isExternalSchoolDropdownOpen, setIsExternalSchoolDropdownOpen] = useState<Record<number, boolean>>({});

  const toggleExternalSchoolDropdown = (rowId: number) => {
    setIsExternalSchoolDropdownOpen(prev => ({
      ...prev,
      [rowId]: !prev[rowId]
    }));
  };

  const [externalTotalScoreFilter, setExternalTotalScoreFilter] = useState('total');
  const [externalSubjectFilter, setExternalSubjectFilter] = useState('all');

  const externalTotalScoreOptions = [
    { value: 'total', label: '总分' },
  ];

  const externalSubjectOptions = [
    { value: 'chinese', label: '语文' },
    { value: 'math', label: '数学' },
    { value: 'english', label: '英语' },
    { value: 'physics', label: '物理' },
    { value: 'chemistry', label: '化学' },
    { value: 'biology', label: '生物' },
    { value: 'politics', label: '政治' },
    { value: 'history', label: '历史' },
    { value: 'geography', label: '地理' },
    { value: 'technology', label: '技术' },
  ];

  const [expandedSchoolGroups, setExpandedSchoolGroups] = useState<Record<string, boolean>>({});

  const toggleSchoolGroupExpansion = (groupName: string) => {
    setExpandedSchoolGroups(prev => ({
      ...prev,
      [groupName]: !prev[groupName]
    }));
  };

  const getSelectedSchoolsDisplayText = (selectedSchools: string[]) => {
    if (selectedSchools.length === 0) return <span className="text-gray-400">请选择学校</span>;
    
    // Check if all schools are selected
    const allSchools = schoolGroups.flatMap(g => g.schools);
    if (selectedSchools.length === allSchools.length) return '全部学校';

    const parts: string[] = [];
    schoolGroups.forEach(group => {
      const groupSchools = group.schools;
      const selectedInGroup = groupSchools.filter(s => selectedSchools.includes(s));
      
      if (selectedInGroup.length === groupSchools.length) {
        parts.push(group.name);
      } else {
        parts.push(...selectedInGroup);
      }
    });
    
    return parts.join('、');
  };

  const toggleExternalRowSchool = (rowId: number, schoolName: string) => {
    setExternalComparisonRows(rows => rows.map(row => {
      if (row.id !== rowId) return row;
      const currentSchools = Array.isArray(row.school) ? row.school : [];
      const newSchools = currentSchools.includes(schoolName)
        ? currentSchools.filter(s => s !== schoolName)
        : [...currentSchools, schoolName];
      return { ...row, school: newSchools };
    }));
  };

  const toggleGroupSchools = (rowId: number, groupName: string) => {
    const group = schoolGroups.find(g => g.name === groupName);
    if (!group) return;

    setExternalComparisonRows(rows => rows.map(row => {
      if (row.id !== rowId) return row;
      const currentSchools = Array.isArray(row.school) ? row.school : [];
      const groupSchools = group.schools;
      
      const allSelected = groupSchools.every(s => currentSchools.includes(s));
      
      let newSchools;
      if (allSelected) {
        newSchools = currentSchools.filter(s => !groupSchools.includes(s));
      } else {
        newSchools = [...new Set([...currentSchools, ...groupSchools])];
      }
      return { ...row, school: newSchools };
    }));
  };

  // Exam dropdown visibility state for external comparison
  const [isExternalExamDropdownOpen, setIsExternalExamDropdownOpen] = useState<Record<number, boolean>>({});

  const toggleExternalExamDropdown = (rowId: number) => {
    setIsExternalExamDropdownOpen(prev => ({
      ...prev,
      [rowId]: !prev[rowId]
    }));
  };

  const updateExternalRowExam = (id: number, exam: string) => {
    setExternalComparisonRows(externalComparisonRows.map(row => 
      row.id === id ? { ...row, exam } : row
    ));
    setIsExternalExamDropdownOpen(prev => ({ ...prev, [id]: false }));
  };

  // Exam dropdown visibility state for internal comparison (Previous)
  const [isComparisonExamDropdownOpen, setIsComparisonExamDropdownOpen] = useState<Record<number, boolean>>({});

  const toggleComparisonExamDropdown = (rowId: number) => {
    setIsComparisonExamDropdownOpen(prev => ({
      ...prev,
      [rowId]: !prev[rowId]
    }));
  };

  const updateComparisonRowExam = (id: number, exam: string) => {
    setComparisonRows(comparisonRows.map(row => 
      row.id === id ? { ...row, exam } : row
    ));
    setIsComparisonExamDropdownOpen(prev => ({ ...prev, [id]: false }));
  };

  const [selectedExams, setSelectedExams] = useState<string[]>([examOptions[0]]);
  const [isExamDropdownOpen, setIsExamDropdownOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isAdmissionDetailModalOpen, setIsAdmissionDetailModalOpen] = useState(false);
  const [visibleLines, setVisibleLines] = useState<Record<string, boolean>>({
    '平均分': true,
    '最高分': true,
    '最低分': true,
    '联考排名': false,
  });

  const toggleLine = (dataKey: string) => {
    setVisibleLines(prev => ({
      ...prev,
      [dataKey]: !prev[dataKey]
    }));
  };

  const toggleExam = (exam: string) => {
    setSelectedExams(prev => 
      prev.includes(exam)
        ? prev.filter(e => e !== exam)
        : [...prev, exam]
    );
  };

  const toggleAllExams = () => {
    if (selectedExams.length === examOptions.length) {
      setSelectedExams([]);
    } else {
      setSelectedExams([...examOptions]);
    }
  };

  const handleExport = (data: any[], fileName: string) => {
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
    XLSX.writeFile(wb, `${fileName}.xlsx`);
  };

  // Mock data for the exam list
  const exams = [
    {
      id: 1,
      title: '2025学年第一学期9+1高中联盟高三期中联考',
      time: '2025-11-27',
      grade: '高三',
      subjects: ['语文', '数学', '英语', '物理', '化学', '生物', '政治', '历史', '地理', '技术'],
    },
    {
      id: 2,
      title: '2024学年第二学期9+1高中联盟高二期中联考',
      time: '2025-07-14',
      grade: '高二',
      subjects: ['语文', '数学', '英语', '物理', '化学', '生物', '政治', '历史', '地理', '技术'],
    },
  ];

  // Chart data
  const lineChartData = [
    { name: '2023学年第一学期9+1高中联盟高一期中联考', avg: 78, max: 95, min: 45, rank: 12 },
    { name: '2023学年第二学期9+1高中联盟高一期中联考', avg: 82, max: 98, min: 52, rank: 8 },
    { name: '2024学年第一学期9+1高中联盟高二期中联考', avg: 80, max: 96, min: 48, rank: 10 },
    { name: '2024学年第二学期9+1高中联盟高二期中联考', avg: 85, max: 99, min: 58, rank: 5 },
    { name: '2025学年第一学期9+1高中联盟高三期中联考', avg: 84, max: 97, min: 55, rank: 6 },
  ];

  // Mock data for admission rate chart
  const admissionRateData = [
    { name: '2023学年第一学期9+1高中联盟高一期中联考', top2: 15, zju: 45, '985': 120, '211': 280, special: 450, first: 680 },
    { name: '2023学年第二学期9+1高中联盟高一期中联考', top2: 18, zju: 48, '985': 125, '211': 290, special: 460, first: 700 },
    { name: '2024学年第一学期9+1高中联盟高二期中联考', top2: 16, zju: 46, '985': 122, '211': 285, special: 455, first: 690 },
    { name: '2024学年第二学期9+1高中联盟高二期中联考', top2: 20, zju: 50, '985': 130, '211': 300, special: 470, first: 710 },
    { name: '2025学年第一学期9+1高中联盟高三期中联考', top2: 19, zju: 49, '985': 128, '211': 295, special: 465, first: 705 },
  ];

  const [visibleAdmissionLines, setVisibleAdmissionLines] = useState<Record<string, boolean>>({
    '清北+华东五校线': true,
    '浙大线': true,
    '985院校线': true,
    '211院校线': true,
    '特控线': true,
    '一段线': true,
  });

  const toggleAdmissionLine = (dataKey: string) => {
    setVisibleAdmissionLines(prev => ({
      ...prev,
      [dataKey]: !prev[dataKey]
    }));
  };

  // Custom Tooltip for admission rate
  const AdmissionTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 shadow-lg rounded-lg">
          <p className="text-sm font-medium text-gray-900 mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value}人
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const admissionLegendPayload = [
    { value: '清北+华东五校线', color: '#ef4444' },
    { value: '浙大线', color: '#f97316' },
    { value: '985院校线', color: '#eab308' },
    { value: '211院校线', color: '#10b981' },
    { value: '特控线', color: '#3b82f6' },
    { value: '一段线', color: '#8b5cf6' },
  ].map(item => ({
    value: item.value,
    type: 'circle',
    id: item.value,
    color: visibleAdmissionLines[item.value] ? item.color : '#ccc'
  }));

  const renderAdmissionLegend = () => {
    return (
      <ul className="recharts-default-legend" style={{ padding: '0px', margin: '0px', textAlign: 'center' }}>
        {admissionLegendPayload.map((entry, index) => (
          <li 
            key={`item-${index}`}
            className={`recharts-legend-item legend-item-${index}`}
            style={{ display: 'inline-block', marginRight: '10px', cursor: 'pointer' }}
            onClick={() => toggleAdmissionLine(entry.value)}
          >
            <svg className="recharts-surface" width="10" height="10" viewBox="0 0 32 32" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '4px' }}>
              <path 
                fill={entry.color} 
                className="recharts-symbols" 
                transform="translate(16, 16)" 
                d="M16,0A16,16,0,1,1,-16,0A16,16,0,1,1,16,0" 
              />
            </svg>
            <span className="recharts-legend-item-text" style={{ color: entry.color, fontSize: '12px' }}>
              {entry.value}
            </span>
          </li>
        ))}
      </ul>
    );
  };

  // Mock data for top students distribution chart
  const topStudentsData = [
    { name: '2023学年第一学期9+1高中联盟高一期中联考', top10: 2, top20: 5, top50: 12, top100: 25 },
    { name: '2023学年第二学期9+1高中联盟高一期中联考', top10: 3, top20: 6, top50: 15, top100: 28 },
    { name: '2024学年第一学期9+1高中联盟高二期中联考', top10: 1, top20: 4, top50: 10, top100: 22 },
    { name: '2024学年第二学期9+1高中联盟高二期中联考', top10: 4, top20: 8, top50: 18, top100: 35 },
    { name: '2025学年第一学期9+1高中联盟高三期中联考', top10: 3, top20: 7, top50: 16, top100: 30 },
  ];

  const [isTopStudentsDetailModalOpen, setIsTopStudentsDetailModalOpen] = useState(false);
  const [visibleTopStudentsLines, setVisibleTopStudentsLines] = useState<Record<string, boolean>>({
    '前10名': true,
    '前20名': true,
    '前50名': true,
    '前100名': true,
  });

  const toggleTopStudentsLine = (dataKey: string) => {
    setVisibleTopStudentsLines(prev => ({
      ...prev,
      [dataKey]: !prev[dataKey]
    }));
  };

  const topStudentLegendPayload = [
    { value: '前10名', color: '#3b82f6' },
    { value: '前20名', color: '#10b981' },
    { value: '前50名', color: '#f97316' },
    { value: '前100名', color: '#ec4899' },
  ];

  const renderTopStudentsLegend = () => {
    return (
      <ul className="recharts-default-legend" style={{ padding: '0px', margin: '0px', textAlign: 'center' }}>
        {topStudentLegendPayload.map((entry, index) => (
          <li 
            key={`item-${index}`}
            className={`recharts-legend-item legend-item-${index}`}
            style={{ display: 'inline-block', marginRight: '10px', cursor: 'pointer' }}
            onClick={() => toggleTopStudentsLine(entry.value)}
          >
            <svg className="recharts-surface" width="10" height="10" viewBox="0 0 32 32" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '4px' }}>
              <path 
                fill={visibleTopStudentsLines[entry.value] ? entry.color : '#ccc'} 
                className="recharts-symbols" 
                transform="translate(16, 16)" 
                d="M16,0A16,16,0,1,1,-16,0A16,16,0,1,1,16,0" 
              />
            </svg>
            <span className="recharts-legend-item-text" style={{ color: visibleTopStudentsLines[entry.value] ? entry.color : '#ccc', fontSize: '12px' }}>
              {entry.value}
            </span>
          </li>
        ))}
      </ul>
    );
  };

  // Custom Tooltip for top students
  const TopStudentsTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 shadow-lg rounded-lg">
          <p className="text-sm font-medium text-gray-900 mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value}人
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const barChartData = [
    { name: '1班', avg: 78, max: 92, min: 54 },
    { name: '2班', avg: 75, max: 91, min: 48 },
    { name: '3班', avg: 73, max: 89, min: 44 },
    { name: '4班', avg: 79, max: 93, min: 51 },
    { name: '5班', avg: 75, max: 90, min: 45 },
    { name: '6班', avg: 80, max: 95, min: 49 },
    { name: '7班', avg: 70, max: 87, min: 39 },
    { name: '8班', avg: 83, max: 96, min: 53 },
  ];

  const subjects = ['总分', '语文', '数学', '英语', '物理', '化学', '生物', '政治', '历史', '地理', '技术'];

  // Custom Tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      // Find the data object to access 'rank'
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-gray-200 shadow-lg rounded-lg">
          <p className="text-sm font-medium text-gray-900 mb-2">{label}</p>
          <p className="text-sm text-blue-600">
            平均分: {data.avg}
          </p>
          <p className="text-sm text-emerald-500">
            最高分: {data.max}
          </p>
          <p className="text-sm text-red-500">
            最低分: {data.min}
          </p>
          <p className="text-sm text-purple-500">
            联考排名: {data.rank}
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom XAxis tick
  const CustomXAxisTick = ({ x, y, payload }: any) => {
    // Split text into two lines if it contains specific keywords or is too long
    // For this specific case, we'll try to split at reasonable points
    const text = payload.value;
    let line1 = text;
    let line2 = '';

    if (text.includes('9+1高中联盟')) {
      const parts = text.split('9+1高中联盟');
      line1 = parts[0] + '9+1高中联盟';
      line2 = parts[1];
    } else if (text.length > 10) {
      const mid = Math.floor(text.length / 2);
      line1 = text.slice(0, mid);
      line2 = text.slice(mid);
    }

    return (
      <g transform={`translate(${x},${y})`}>
        <text x={0} y={0} dy={16} textAnchor="middle" fill="#666" fontSize={12}>
          <tspan x={0} dy="0.71em">{line1}</tspan>
          {line2 && <tspan x={0} dy="1.2em">{line2}</tspan>}
        </text>
      </g>
    );
  };

  // Mock data for grade score comparison chart
  const gradeScoreComparisonData = [
    { name: '2021级', avg: 76, max: 94, min: 42, rank: 14 },
    { name: '2022级', avg: 79, max: 96, min: 46, rank: 11 },
    { name: '2023级', avg: 78, max: 95, min: 45, rank: 12 },
    { name: '2024级', avg: 82, max: 98, min: 52, rank: 8 },
    { name: '2025级', avg: 80, max: 96, min: 48, rank: 10 },
  ];

  const [isGradeScoreDetailModalOpen, setIsGradeScoreDetailModalOpen] = useState(false);

  // Mock data for school score comparison chart (External)
  const schoolScoreComparisonData = [
    { name: '富阳中学', avg: 81, max: 97, min: 50, rank: 3 },
    { name: '慈溪中学', avg: 83, max: 98, min: 55, rank: 2 },
    { name: '长兴中学', avg: 79, max: 95, min: 48, rank: 6 },
    { name: '衢州二中', avg: 84, max: 99, min: 58, rank: 1 },
    { name: '台州中学', avg: 80, max: 96, min: 52, rank: 4 },
    { name: '桐乡高级中学', avg: 78, max: 94, min: 46, rank: 7 },
    { name: '新昌中学', avg: 77, max: 93, min: 45, rank: 8 },
    { name: '义乌中学', avg: 80, max: 96, min: 51, rank: 5 },
    { name: '舟山中学', avg: 76, max: 92, min: 42, rank: 9 },
  ];

  const [isSchoolScoreDetailModalOpen, setIsSchoolScoreDetailModalOpen] = useState(false);

  // Mock data for school admission rate chart (External)
  const schoolAdmissionRateData = [
    { name: '富阳中学', top2: 12, zju: 40, '985': 110, '211': 260, special: 430, first: 650 },
    { name: '慈溪中学', top2: 15, zju: 45, '985': 120, '211': 280, special: 450, first: 680 },
    { name: '长兴中学', top2: 10, zju: 38, '985': 105, '211': 250, special: 420, first: 640 },
    { name: '衢州二中', top2: 18, zju: 50, '985': 130, '211': 290, special: 460, first: 700 },
    { name: '台州中学', top2: 11, zju: 39, '985': 108, '211': 255, special: 425, first: 645 },
    { name: '桐乡高级中学', top2: 9, zju: 35, '985': 100, '211': 240, special: 410, first: 630 },
    { name: '新昌中学', top2: 8, zju: 32, '985': 95, '211': 230, special: 400, first: 620 },
    { name: '义乌中学', top2: 13, zju: 42, '985': 115, '211': 270, special: 440, first: 660 },
    { name: '舟山中学', top2: 7, zju: 30, '985': 90, '211': 220, special: 390, first: 610 },
  ];

  const [isSchoolAdmissionDetailModalOpen, setIsSchoolAdmissionDetailModalOpen] = useState(false);

  // Mock data for school top students distribution chart (External)
  const schoolTopStudentsData = [
    { name: '富阳中学', top10: 2, top20: 5, top50: 12, top100: 25 },
    { name: '慈溪中学', top10: 3, top20: 6, top50: 15, top100: 28 },
    { name: '长兴中学', top10: 1, top20: 4, top50: 10, top100: 22 },
    { name: '衢州二中', top10: 4, top20: 8, top50: 18, top100: 35 },
    { name: '台州中学', top10: 3, top20: 7, top50: 16, top100: 30 },
    { name: '桐乡高级中学', top10: 2, top20: 5, top50: 11, top100: 24 },
    { name: '新昌中学', top10: 1, top20: 4, top50: 9, top100: 20 },
    { name: '义乌中学', top10: 3, top20: 6, top50: 14, top100: 26 },
    { name: '舟山中学', top10: 1, top20: 3, top50: 8, top100: 18 },
  ];

  const [isSchoolTopStudentsDetailModalOpen, setIsSchoolTopStudentsDetailModalOpen] = useState(false);
  const [visibleSchoolTopStudentsLines, setVisibleSchoolTopStudentsLines] = useState<Record<string, boolean>>({
    '前10名': true,
    '前20名': true,
    '前50名': true,
    '前100名': true,
  });

  const toggleSchoolTopStudentsLine = (dataKey: string) => {
    setVisibleSchoolTopStudentsLines(prev => ({
      ...prev,
      [dataKey]: !prev[dataKey]
    }));
  };

  const renderSchoolTopStudentsLegend = () => {
    return (
      <ul className="recharts-default-legend" style={{ padding: '0px', margin: '0px', textAlign: 'center' }}>
        {topStudentLegendPayload.map((entry, index) => (
          <li 
            key={`item-${index}`}
            className={`recharts-legend-item legend-item-${index}`}
            style={{ display: 'inline-block', marginRight: '10px', cursor: 'pointer' }}
            onClick={() => toggleSchoolTopStudentsLine(entry.value)}
          >
            <svg className="recharts-surface" width="10" height="10" viewBox="0 0 32 32" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '4px' }}>
              <path 
                fill={visibleSchoolTopStudentsLines[entry.value] ? entry.color : '#ccc'} 
                className="recharts-symbols" 
                transform="translate(16, 16)" 
                d="M16,0A16,16,0,1,1,-16,0A16,16,0,1,1,16,0" 
              />
            </svg>
            <span className="recharts-legend-item-text" style={{ color: visibleSchoolTopStudentsLines[entry.value] ? entry.color : '#ccc', fontSize: '12px' }}>
              {entry.value}
            </span>
          </li>
        ))}
      </ul>
    );
  };

  // Mock data for school subject combination chart (External)
  const schoolSubjectCombinationData = [
     { name: '物化生', top10: 5, top20: 12, top50: 25, top100: 45 },
     { name: '物化技', top10: 4, top20: 10, top50: 22, top100: 40 },
     { name: '物化地', top10: 3, top20: 8, top50: 20, top100: 35 },
     { name: '物生政', top10: 2, top20: 6, top50: 15, top100: 28 },
     { name: '物生地', top10: 1, top20: 5, top50: 12, top100: 25 },
     { name: '历生政', top10: 0, top20: 2, top50: 8, top100: 15 },
     { name: '历地政', top10: 0, top20: 1, top50: 5, top100: 10 },
   ];

  const [isSchoolSubjectCombinationDetailModalOpen, setIsSchoolSubjectCombinationDetailModalOpen] = useState(false);
  const [visibleSchoolSubjectLines, setVisibleSchoolSubjectLines] = useState<Record<string, boolean>>({
    '前10名': true,
    '前20名': true,
    '前50名': true,
    '前100名': true,
  });

  const toggleSchoolSubjectLine = (dataKey: string) => {
    setVisibleSchoolSubjectLines(prev => ({
      ...prev,
      [dataKey]: !prev[dataKey]
    }));
  };

  const renderSchoolSubjectCombinationLegend = () => {
    return (
      <ul className="recharts-default-legend" style={{ padding: '0px', margin: '0px', textAlign: 'center' }}>
        {topStudentLegendPayload.map((entry, index) => (
          <li 
            key={`item-${index}`}
            className={`recharts-legend-item legend-item-${index}`}
            style={{ display: 'inline-block', marginRight: '10px', cursor: 'pointer' }}
            onClick={() => toggleSchoolSubjectLine(entry.value)}
          >
            <svg className="recharts-surface" width="10" height="10" viewBox="0 0 32 32" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '4px' }}>
              <path 
                fill={visibleSchoolSubjectLines[entry.value] ? entry.color : '#ccc'} 
                className="recharts-symbols" 
                transform="translate(16, 16)" 
                d="M16,0A16,16,0,1,1,-16,0A16,16,0,1,1,16,0" 
              />
            </svg>
            <span className="recharts-legend-item-text" style={{ color: visibleSchoolSubjectLines[entry.value] ? entry.color : '#ccc', fontSize: '12px' }}>
              {entry.value}
            </span>
          </li>
        ))}
      </ul>
    );
  };

  const [visibleSchoolAdmissionLines, setVisibleSchoolAdmissionLines] = useState<Record<string, boolean>>({
    '清北+华东五校线': true,
    '浙大线': true,
    '985院校线': true,
    '211院校线': true,
    '特控线': true,
    '一段线': true,
  });

  const toggleSchoolAdmissionLine = (dataKey: string) => {
    setVisibleSchoolAdmissionLines(prev => ({
      ...prev,
      [dataKey]: !prev[dataKey]
    }));
  };

  const schoolAdmissionLegendPayload = [
    { value: '清北+华东五校线', color: '#ef4444' },
    { value: '浙大线', color: '#f97316' },
    { value: '985院校线', color: '#eab308' },
    { value: '211院校线', color: '#10b981' },
    { value: '特控线', color: '#3b82f6' },
    { value: '一段线', color: '#8b5cf6' },
  ].map(item => ({
    value: item.value,
    type: 'circle',
    id: item.value,
    color: visibleSchoolAdmissionLines[item.value] ? item.color : '#ccc'
  }));

  const renderSchoolAdmissionLegend = () => {
    return (
      <ul className="recharts-default-legend" style={{ padding: '0px', margin: '0px', textAlign: 'center' }}>
        {schoolAdmissionLegendPayload.map((entry, index) => (
          <li 
            key={`item-${index}`}
            className={`recharts-legend-item legend-item-${index}`}
            style={{ display: 'inline-block', marginRight: '10px', cursor: 'pointer' }}
            onClick={() => toggleSchoolAdmissionLine(entry.value)}
          >
            <svg className="recharts-surface" width="10" height="10" viewBox="0 0 32 32" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '4px' }}>
              <path 
                fill={entry.color} 
                className="recharts-symbols" 
                transform="translate(16, 16)" 
                d="M16,0A16,16,0,1,1,-16,0A16,16,0,1,1,16,0" 
              />
            </svg>
            <span className="recharts-legend-item-text" style={{ color: entry.color, fontSize: '12px' }}>
              {entry.value}
            </span>
          </li>
        ))}
      </ul>
    );
  };

  // Mock data for grade admission rate chart
  const gradeAdmissionRateData = [
    { name: '2021级', top2: 14, '985': 118, '211': 275, special: 445, first: 670 },
    { name: '2022级', top2: 17, '985': 123, '211': 288, special: 458, first: 695 },
    { name: '2023级', top2: 15, '985': 120, '211': 280, special: 450, first: 680 },
    { name: '2024级', top2: 18, '985': 125, '211': 290, special: 460, first: 700 },
    { name: '2025级', top2: 16, '985': 122, '211': 285, special: 455, first: 690 },
  ];

  const [isGradeAdmissionDetailModalOpen, setIsGradeAdmissionDetailModalOpen] = useState(false);

  const [visibleGradeAdmissionLines, setVisibleGradeAdmissionLines] = useState<Record<string, boolean>>({
    '清北+华东五校线': true,
    '985院校线': true,
    '211院校线': true,
    '特控线': true,
    '一段线': true,
  });

  const toggleGradeAdmissionLine = (dataKey: string) => {
    setVisibleGradeAdmissionLines(prev => ({
      ...prev,
      [dataKey]: !prev[dataKey]
    }));
  };

  const gradeAdmissionLegendPayload = [
    { value: '清北+华东五校线', color: '#ef4444' },
    { value: '985院校线', color: '#eab308' },
    { value: '211院校线', color: '#10b981' },
    { value: '特控线', color: '#3b82f6' },
    { value: '一段线', color: '#8b5cf6' },
  ].map(item => ({
    value: item.value,
    type: 'circle',
    id: item.value,
    color: visibleGradeAdmissionLines[item.value] ? item.color : '#ccc'
  }));

  const renderGradeAdmissionLegend = () => {
    return (
      <ul className="recharts-default-legend" style={{ padding: '0px', margin: '0px', textAlign: 'center' }}>
        {gradeAdmissionLegendPayload.map((entry, index) => (
          <li 
            key={`item-${index}`}
            className={`recharts-legend-item legend-item-${index}`}
            style={{ display: 'inline-block', marginRight: '10px', cursor: 'pointer' }}
            onClick={() => toggleGradeAdmissionLine(entry.value)}
          >
            <svg className="recharts-surface" width="10" height="10" viewBox="0 0 32 32" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '4px' }}>
              <path 
                fill={entry.color} 
                className="recharts-symbols" 
                transform="translate(16, 16)" 
                d="M16,0A16,16,0,1,1,-16,0A16,16,0,1,1,16,0" 
              />
            </svg>
            <span className="recharts-legend-item-text" style={{ color: entry.color, fontSize: '12px' }}>
              {entry.value}
            </span>
          </li>
        ))}
      </ul>
    );
  };

  // Detail Modal Component
  const DetailModal = () => {
    if (!isDetailModalOpen) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h3 className="text-lg font-bold text-gray-800">年级得分对比明细</h3>
            <button 
              onClick={() => setIsDetailModalOpen(false)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="p-4 flex-1 overflow-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    联考名称
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    平均分
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    最高分
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    最低分
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    联考排名
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {lineChartData.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {row.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {row.avg}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {row.max}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {row.min}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {row.rank}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 border-t border-gray-200 flex justify-end">
            <button 
              onClick={() => handleExport(lineChartData, '年级得分对比明细')}
              className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded flex items-center space-x-2 transition-colors text-sm"
            >
              <FileText className="w-4 h-4" />
              <span>导出Excel</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Grade Score Comparison Detail Modal Component
  const GradeScoreComparisonDetailModal = () => {
    if (!isGradeScoreDetailModalOpen) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h3 className="text-lg font-bold text-gray-800">学级得分对比明细</h3>
            <button 
              onClick={() => setIsGradeScoreDetailModalOpen(false)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="p-4 flex-1 overflow-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    学级
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    平均分
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    最高分
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    最低分
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    联考排名
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {gradeScoreComparisonData.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {row.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {row.avg}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {row.max}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {row.min}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {row.rank}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 border-t border-gray-200 flex justify-end">
            <button 
              onClick={() => handleExport(gradeScoreComparisonData, '学级得分对比明细')}
              className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded flex items-center space-x-2 transition-colors text-sm"
            >
              <FileText className="w-4 h-4" />
              <span>导出Excel</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  // School Score Comparison Detail Modal Component
  const SchoolScoreComparisonDetailModal = () => {
    if (!isSchoolScoreDetailModalOpen) return null;

    const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' }>({
      key: 'avg',
      direction: 'desc',
    });

    const sortedData = [...schoolScoreComparisonData].sort((a, b) => {
      const aValue = a[sortConfig.key as keyof typeof a];
      const bValue = b[sortConfig.key as keyof typeof b];

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });

    const requestSort = (key: string) => {
      let direction: 'asc' | 'desc' = 'desc';
      if (sortConfig.key === key && sortConfig.direction === 'desc') {
        direction = 'asc';
      }
      setSortConfig({ key, direction });
    };

    const getSortIcon = (key: string) => {
      if (sortConfig.key !== key) {
        return <ChevronsUpDown className="w-3 h-3 ml-1 text-gray-400" />;
      }
      return sortConfig.direction === 'asc' 
        ? <ChevronUp className="w-3 h-3 ml-1 text-primary" />
        : <ChevronDown className="w-3 h-3 ml-1 text-primary" />;
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h3 className="text-lg font-bold text-gray-800">学校得分对比明细</h3>
            <button 
              onClick={() => setIsSchoolScoreDetailModalOpen(false)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="p-4 flex-1 overflow-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    学校
                  </th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => requestSort('avg')}
                  >
                    <div className="flex items-center">
                      平均分
                      {getSortIcon('avg')}
                    </div>
                  </th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => requestSort('max')}
                  >
                    <div className="flex items-center">
                      最高分
                      {getSortIcon('max')}
                    </div>
                  </th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => requestSort('min')}
                  >
                    <div className="flex items-center">
                      最低分
                      {getSortIcon('min')}
                    </div>
                  </th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => requestSort('rank')}
                  >
                    <div className="flex items-center">
                      联考排名
                      {getSortIcon('rank')}
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {sortedData.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {row.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {row.avg}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {row.max}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {row.min}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {row.rank}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 border-t border-gray-200 flex justify-end">
            <button 
              onClick={() => handleExport(sortedData, '学校得分对比明细')}
              className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded flex items-center space-x-2 transition-colors text-sm"
            >
              <FileText className="w-4 h-4" />
              <span>导出Excel</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  // School Admission Detail Modal Component
  const SchoolAdmissionDetailModal = () => {
    if (!isSchoolAdmissionDetailModalOpen) return null;

    const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' }>({
      key: 'top2',
      direction: 'desc',
    });

    const sortedData = [...schoolAdmissionRateData].sort((a, b) => {
      const aValue = a[sortConfig.key as keyof typeof a];
      const bValue = b[sortConfig.key as keyof typeof b];

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });

    const requestSort = (key: string) => {
      let direction: 'asc' | 'desc' = 'desc';
      if (sortConfig.key === key && sortConfig.direction === 'desc') {
        direction = 'asc';
      }
      setSortConfig({ key, direction });
    };

    const getSortIcon = (key: string) => {
      if (sortConfig.key !== key) {
        return <ChevronsUpDown className="w-3 h-3 ml-1 text-gray-400" />;
      }
      return sortConfig.direction === 'asc' 
        ? <ChevronUp className="w-3 h-3 ml-1 text-primary" />
        : <ChevronDown className="w-3 h-3 ml-1 text-primary" />;
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h3 className="text-lg font-bold text-gray-800">学校上线率对比明细</h3>
            <button 
              onClick={() => setIsSchoolAdmissionDetailModalOpen(false)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="p-4 flex-1 overflow-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">学校</th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => requestSort('top2')}
                  >
                    <div className="flex items-center">
                      清北+华东五校线
                      {getSortIcon('top2')}
                    </div>
                  </th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => requestSort('zju')}
                  >
                    <div className="flex items-center">
                      浙大线
                      {getSortIcon('zju')}
                    </div>
                  </th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => requestSort('985')}
                  >
                    <div className="flex items-center">
                      985院校线
                      {getSortIcon('985')}
                    </div>
                  </th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => requestSort('211')}
                  >
                    <div className="flex items-center">
                      211院校线
                      {getSortIcon('211')}
                    </div>
                  </th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => requestSort('special')}
                  >
                    <div className="flex items-center">
                      特控线
                      {getSortIcon('special')}
                    </div>
                  </th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => requestSort('first')}
                  >
                    <div className="flex items-center">
                      一段线
                      {getSortIcon('first')}
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {sortedData.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{row.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.top2}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.zju}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row['985']}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row['211']}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.special}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.first}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 border-t border-gray-200 flex justify-end">
            <button 
              onClick={() => handleExport(sortedData, '学校上线率对比明细')}
              className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded flex items-center space-x-2 transition-colors text-sm"
            >
              <FileText className="w-4 h-4" />
              <span>导出Excel</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  // School Top Students Detail Modal Component
  const SchoolTopStudentsDetailModal = () => {
    if (!isSchoolTopStudentsDetailModalOpen) return null;

    const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' }>({
      key: 'top10',
      direction: 'desc',
    });

    const sortedData = [...schoolTopStudentsData].sort((a, b) => {
      const aValue = a[sortConfig.key as keyof typeof a];
      const bValue = b[sortConfig.key as keyof typeof b];

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });

    const requestSort = (key: string) => {
      let direction: 'asc' | 'desc' = 'desc';
      if (sortConfig.key === key && sortConfig.direction === 'desc') {
        direction = 'asc';
      }
      setSortConfig({ key, direction });
    };

    const getSortIcon = (key: string) => {
      if (sortConfig.key !== key) {
        return <ChevronsUpDown className="w-3 h-3 ml-1 text-gray-400" />;
      }
      return sortConfig.direction === 'asc' 
        ? <ChevronUp className="w-3 h-3 ml-1 text-primary" />
        : <ChevronDown className="w-3 h-3 ml-1 text-primary" />;
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h3 className="text-lg font-bold text-gray-800">学校尖子生分布对比明细</h3>
            <button 
              onClick={() => setIsSchoolTopStudentsDetailModalOpen(false)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="p-4 flex-1 overflow-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">学校</th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => requestSort('top10')}
                  >
                    <div className="flex items-center">
                      前10名
                      {getSortIcon('top10')}
                    </div>
                  </th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => requestSort('top20')}
                  >
                    <div className="flex items-center">
                      前20名
                      {getSortIcon('top20')}
                    </div>
                  </th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => requestSort('top50')}
                  >
                    <div className="flex items-center">
                      前50名
                      {getSortIcon('top50')}
                    </div>
                  </th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => requestSort('top100')}
                  >
                    <div className="flex items-center">
                      前100名
                      {getSortIcon('top100')}
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {sortedData.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{row.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.top10}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.top20}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.top50}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.top100}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 border-t border-gray-200 flex justify-end">
            <button 
              onClick={() => handleExport(sortedData, '学校尖子生分布对比明细')}
              className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded flex items-center space-x-2 transition-colors text-sm"
            >
              <FileText className="w-4 h-4" />
              <span>导出Excel</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  // School Subject Combination Detail Modal Component
  const SchoolSubjectCombinationDetailModal = () => {
    if (!isSchoolSubjectCombinationDetailModalOpen) return null;

    const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' }>({
      key: 'top10',
      direction: 'desc',
    });

    const sortedData = [...schoolSubjectCombinationData].sort((a, b) => {
      const aValue = a[sortConfig.key as keyof typeof a];
      const bValue = b[sortConfig.key as keyof typeof b];

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });

    const requestSort = (key: string) => {
      let direction: 'asc' | 'desc' = 'desc';
      if (sortConfig.key === key && sortConfig.direction === 'desc') {
        direction = 'asc';
      }
      setSortConfig({ key, direction });
    };

    const getSortIcon = (key: string) => {
      if (sortConfig.key !== key) {
        return <ChevronsUpDown className="w-3 h-3 ml-1 text-gray-400" />;
      }
      return sortConfig.direction === 'asc' 
        ? <ChevronUp className="w-3 h-3 ml-1 text-primary" />
        : <ChevronDown className="w-3 h-3 ml-1 text-primary" />;
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h3 className="text-lg font-bold text-gray-800">学校尖子生选科组合明细</h3>
            <button 
              onClick={() => setIsSchoolSubjectCombinationDetailModalOpen(false)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="p-4 flex-1 overflow-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">选科组合</th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => requestSort('top10')}
                  >
                    <div className="flex items-center">
                      前10名
                      {getSortIcon('top10')}
                    </div>
                  </th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => requestSort('top20')}
                  >
                    <div className="flex items-center">
                      前20名
                      {getSortIcon('top20')}
                    </div>
                  </th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => requestSort('top50')}
                  >
                    <div className="flex items-center">
                      前50名
                      {getSortIcon('top50')}
                    </div>
                  </th>
                  <th 
                    scope="col" 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => requestSort('top100')}
                  >
                    <div className="flex items-center">
                      前100名
                      {getSortIcon('top100')}
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {sortedData.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{row.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.top10}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.top20}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.top50}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.top100}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 border-t border-gray-200 flex justify-end">
            <button 
              onClick={() => handleExport(sortedData, '学校尖子生选科组合明细')}
              className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded flex items-center space-x-2 transition-colors text-sm"
            >
              <FileText className="w-4 h-4" />
              <span>导出Excel</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Grade Admission Detail Modal Component
  const GradeAdmissionDetailModal = () => {
    if (!isGradeAdmissionDetailModalOpen) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h3 className="text-lg font-bold text-gray-800">学级上线率对比明细</h3>
            <button 
              onClick={() => setIsGradeAdmissionDetailModalOpen(false)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="p-4 flex-1 overflow-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">学级</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">清北+华东五校线</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">985院校线</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">211院校线</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">特控线</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">一段线</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {gradeAdmissionRateData.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{row.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.top2}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row['985']}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row['211']}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.special}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.first}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 border-t border-gray-200 flex justify-end">
            <button 
              onClick={() => handleExport(gradeAdmissionRateData, '学级上线率对比明细')}
              className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded flex items-center space-x-2 transition-colors text-sm"
            >
              <FileText className="w-4 h-4" />
              <span>导出Excel</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Mock data for grade top students distribution chart
  const gradeTopStudentsData = [
    { name: '2021级', top10: 2, top20: 5, top50: 12, top100: 25 },
    { name: '2022级', top10: 3, top20: 6, top50: 15, top100: 28 },
    { name: '2023级', top10: 1, top20: 4, top50: 10, top100: 22 },
    { name: '2024级', top10: 4, top20: 8, top50: 18, top100: 35 },
    { name: '2025级', top10: 3, top20: 7, top50: 16, top100: 30 },
  ];

  const [isGradeTopStudentsDetailModalOpen, setIsGradeTopStudentsDetailModalOpen] = useState(false);
  const [visibleGradeTopStudentsLines, setVisibleGradeTopStudentsLines] = useState<Record<string, boolean>>({
    '前10名': true,
    '前20名': true,
    '前50名': true,
    '前100名': true,
  });

  const toggleGradeTopStudentsLine = (dataKey: string) => {
    setVisibleGradeTopStudentsLines(prev => ({
      ...prev,
      [dataKey]: !prev[dataKey]
    }));
  };

  const renderGradeTopStudentsLegend = () => {
    return (
      <ul className="recharts-default-legend" style={{ padding: '0px', margin: '0px', textAlign: 'center' }}>
        {topStudentLegendPayload.map((entry, index) => (
          <li 
            key={`item-${index}`}
            className={`recharts-legend-item legend-item-${index}`}
            style={{ display: 'inline-block', marginRight: '10px', cursor: 'pointer' }}
            onClick={() => toggleGradeTopStudentsLine(entry.value)}
          >
            <svg className="recharts-surface" width="10" height="10" viewBox="0 0 32 32" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '4px' }}>
              <path 
                fill={visibleGradeTopStudentsLines[entry.value] ? entry.color : '#ccc'} 
                className="recharts-symbols" 
                transform="translate(16, 16)" 
                d="M16,0A16,16,0,1,1,-16,0A16,16,0,1,1,16,0" 
              />
            </svg>
            <span className="recharts-legend-item-text" style={{ color: visibleGradeTopStudentsLines[entry.value] ? entry.color : '#ccc', fontSize: '12px' }}>
              {entry.value}
            </span>
          </li>
        ))}
      </ul>
    );
  };

  // Grade Top Students Detail Modal Component
  const GradeTopStudentsDetailModal = () => {
    if (!isGradeTopStudentsDetailModalOpen) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h3 className="text-lg font-bold text-gray-800">学级尖子生分布对比明细</h3>
            <button 
              onClick={() => setIsGradeTopStudentsDetailModalOpen(false)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="p-4 flex-1 overflow-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">学级</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">前10名</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">前20名</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">前50名</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">前100名</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {gradeTopStudentsData.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{row.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.top10}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.top20}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.top50}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.top100}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 border-t border-gray-200 flex justify-end">
            <button 
              onClick={() => handleExport(gradeTopStudentsData, '学级尖子生分布对比明细')}
              className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded flex items-center space-x-2 transition-colors text-sm"
            >
              <FileText className="w-4 h-4" />
              <span>导出Excel</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Mock data for grade subject combination chart
  const gradeSubjectCombinationData = [
     { name: '物化生', top10: 5, top20: 12, top50: 25, top100: 45 },
     { name: '物化技', top10: 4, top20: 10, top50: 22, top100: 40 },
     { name: '物化地', top10: 3, top20: 8, top50: 20, top100: 35 },
     { name: '物生政', top10: 2, top20: 6, top50: 15, top100: 28 },
     { name: '物生地', top10: 1, top20: 5, top50: 12, top100: 25 },
     { name: '历生政', top10: 0, top20: 2, top50: 8, top100: 15 },
     { name: '历地政', top10: 0, top20: 1, top50: 5, top100: 10 },
   ];

  const [isGradeSubjectCombinationDetailModalOpen, setIsGradeSubjectCombinationDetailModalOpen] = useState(false);
  const [visibleGradeSubjectLines, setVisibleGradeSubjectLines] = useState<Record<string, boolean>>({
    '前10名': true,
    '前20名': true,
    '前50名': true,
    '前100名': true,
  });

  const toggleGradeSubjectLine = (dataKey: string) => {
    setVisibleGradeSubjectLines(prev => ({
      ...prev,
      [dataKey]: !prev[dataKey]
    }));
  };

  const renderGradeSubjectCombinationLegend = () => {
    return (
      <ul className="recharts-default-legend" style={{ padding: '0px', margin: '0px', textAlign: 'center' }}>
        {topStudentLegendPayload.map((entry, index) => (
          <li 
            key={`item-${index}`}
            className={`recharts-legend-item legend-item-${index}`}
            style={{ display: 'inline-block', marginRight: '10px', cursor: 'pointer' }}
            onClick={() => toggleGradeSubjectLine(entry.value)}
          >
            <svg className="recharts-surface" width="10" height="10" viewBox="0 0 32 32" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '4px' }}>
              <path 
                fill={visibleGradeSubjectLines[entry.value] ? entry.color : '#ccc'} 
                className="recharts-symbols" 
                transform="translate(16, 16)" 
                d="M16,0A16,16,0,1,1,-16,0A16,16,0,1,1,16,0" 
              />
            </svg>
            <span className="recharts-legend-item-text" style={{ color: visibleGradeSubjectLines[entry.value] ? entry.color : '#ccc', fontSize: '12px' }}>
              {entry.value}
            </span>
          </li>
        ))}
      </ul>
    );
  };

  // Grade Subject Combination Detail Modal Component
  const GradeSubjectCombinationDetailModal = () => {
    if (!isGradeSubjectCombinationDetailModalOpen) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h3 className="text-lg font-bold text-gray-800">学级尖子生选科组合明细</h3>
            <button 
              onClick={() => setIsGradeSubjectCombinationDetailModalOpen(false)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="p-4 flex-1 overflow-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">选科组合</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">前10名</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">前20名</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">前50名</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">前100名</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {gradeSubjectCombinationData.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{row.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.top10}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.top20}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.top50}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.top100}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 border-t border-gray-200 flex justify-end">
            <button 
              onClick={() => handleExport(gradeSubjectCombinationData, '学级尖子生选科组合明细')}
              className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded flex items-center space-x-2 transition-colors text-sm"
            >
              <FileText className="w-4 h-4" />
              <span>导出Excel</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Admission Detail Modal Component
  const AdmissionDetailModal = () => {
    if (!isAdmissionDetailModalOpen) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h3 className="text-lg font-bold text-gray-800">年级上线率对比明细</h3>
            <button 
              onClick={() => setIsAdmissionDetailModalOpen(false)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="p-4 flex-1 overflow-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">联考名称</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">清北+华东五校线</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">浙大线</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">985院校线</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">211院校线</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">特控线</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">一段线</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {admissionRateData.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{row.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.top2}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.zju}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row['985']}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row['211']}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.special}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.first}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 border-t border-gray-200 flex justify-end">
            <button 
              onClick={() => handleExport(admissionRateData, '年级上线率对比明细')}
              className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded flex items-center space-x-2 transition-colors text-sm"
            >
              <FileText className="w-4 h-4" />
              <span>导出Excel</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Top Students Detail Modal Component
  const TopStudentsDetailModal = () => {
    if (!isTopStudentsDetailModalOpen) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h3 className="text-lg font-bold text-gray-800">尖子生分布对比明细</h3>
            <button 
              onClick={() => setIsTopStudentsDetailModalOpen(false)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="p-4 flex-1 overflow-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">联考名称</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">前10名</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">前20名</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">前50名</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">前100名</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {topStudentsData.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{row.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.top10}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.top20}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.top50}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.top100}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 border-t border-gray-200 flex justify-end">
            <button 
              onClick={() => handleExport(topStudentsData, '尖子生分布对比明细')}
              className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded flex items-center space-x-2 transition-colors text-sm"
            >
              <FileText className="w-4 h-4" />
              <span>导出Excel</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Mock data for subject combination chart
  const subjectCombinationData = [
     { name: '物化生', top10: 5, top20: 12, top50: 25, top100: 45 },
     { name: '物化技', top10: 4, top20: 10, top50: 22, top100: 40 },
     { name: '物化地', top10: 3, top20: 8, top50: 20, top100: 35 },
     { name: '物生政', top10: 2, top20: 6, top50: 15, top100: 28 },
     { name: '物生地', top10: 1, top20: 5, top50: 12, top100: 25 },
     { name: '历生政', top10: 0, top20: 2, top50: 8, top100: 15 },
     { name: '历地政', top10: 0, top20: 1, top50: 5, top100: 10 },
   ];

  const [isSubjectCombinationDetailModalOpen, setIsSubjectCombinationDetailModalOpen] = useState(false);
  const [visibleSubjectLines, setVisibleSubjectLines] = useState<Record<string, boolean>>({
    '前10名': true,
    '前20名': true,
    '前50名': true,
    '前100名': true,
  });

  const toggleSubjectLine = (dataKey: string) => {
    setVisibleSubjectLines(prev => ({
      ...prev,
      [dataKey]: !prev[dataKey]
    }));
  };

  const renderSubjectCombinationLegend = () => {
    return (
      <ul className="recharts-default-legend" style={{ padding: '0px', margin: '0px', textAlign: 'center' }}>
        {topStudentLegendPayload.map((entry, index) => (
          <li 
            key={`item-${index}`}
            className={`recharts-legend-item legend-item-${index}`}
            style={{ display: 'inline-block', marginRight: '10px', cursor: 'pointer' }}
            onClick={() => toggleSubjectLine(entry.value)}
          >
            <svg className="recharts-surface" width="10" height="10" viewBox="0 0 32 32" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '4px' }}>
              <path 
                fill={visibleSubjectLines[entry.value] ? entry.color : '#ccc'} 
                className="recharts-symbols" 
                transform="translate(16, 16)" 
                d="M16,0A16,16,0,1,1,-16,0A16,16,0,1,1,16,0" 
              />
            </svg>
            <span className="recharts-legend-item-text" style={{ color: visibleSubjectLines[entry.value] ? entry.color : '#ccc', fontSize: '12px' }}>
              {entry.value}
            </span>
          </li>
        ))}
      </ul>
    );
  };

  // Custom Tooltip for subject combination
  const SubjectCombinationTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 shadow-lg rounded-lg">
          <p className="text-sm font-medium text-gray-900 mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value}人
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  // Subject Combination Detail Modal Component
  const SubjectCombinationDetailModal = () => {
    if (!isSubjectCombinationDetailModalOpen) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h3 className="text-lg font-bold text-gray-800">尖子生选科组合明细</h3>
            <button 
              onClick={() => setIsSubjectCombinationDetailModalOpen(false)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="p-4 flex-1 overflow-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">选科组合</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">前10名</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">前20名</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">前50名</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">前100名</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {subjectCombinationData.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{row.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.top10}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.top20}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.top50}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.top100}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 border-t border-gray-200 flex justify-end">
            <button 
              onClick={() => handleExport(subjectCombinationData, '尖子生选科组合明细')}
              className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded flex items-center space-x-2 transition-colors text-sm"
            >
              <FileText className="w-4 h-4" />
              <span>导出Excel</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <Layout showFloatingTools={activeTab !== 'analysis'}>
      <DetailModal />
      <GradeScoreComparisonDetailModal />
      <SchoolScoreComparisonDetailModal />
      <SchoolAdmissionDetailModal />
      <SchoolTopStudentsDetailModal />
      <SchoolSubjectCombinationDetailModal />
      <GradeAdmissionDetailModal />
      <GradeTopStudentsDetailModal />
      <GradeSubjectCombinationDetailModal />
      <AdmissionDetailModal />
      <TopStudentsDetailModal />
      <SubjectCombinationDetailModal />
      <div className="pt-6">
        {/* Tab Navigation */}
        <div className="flex space-x-6 mb-4 border-b border-gray-200">
          <button
            className={`pb-2 text-sm font-medium transition-colors relative ${
              activeTab === 'project'
                ? 'text-primary'
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('project')}
          >
            联考项目
            {activeTab === 'project' && (
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-t-full" />
            )}
          </button>
          <button
            className={`pb-2 text-sm font-medium transition-colors relative ${
              activeTab === 'analysis'
                ? 'text-primary'
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('analysis')}
          >
            联考分析
            {activeTab === 'analysis' && (
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-t-full" />
            )}
          </button>
        </div>

        {activeTab === 'project' ? (
          <>
            {/* Filter Section */}
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 mb-6">
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <span className="whitespace-nowrap font-medium text-gray-700">联考名称:</span>
                  <input 
                    type="text" 
                    placeholder="请输入联考名称" 
                    className="border border-gray-300 rounded px-3 py-1.5 w-48 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className="whitespace-nowrap font-medium text-gray-700">年级:</span>
                  <div className="relative">
                    <select className="border border-gray-300 rounded px-3 py-1.5 w-32 appearance-none bg-white pr-8 focus:outline-none focus:border-primary">
                      <option value="">请选择年级</option>
                      <option value="高一">高一</option>
                      <option value="高二">高二</option>
                      <option value="高三">高三</option>
                    </select>
                    <ChevronDown className="w-4 h-4 absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="whitespace-nowrap font-medium text-gray-700">考试时间:</span>
                  <div className="relative flex items-center">
                    <input 
                      type="text" 
                      placeholder="请选择开始时间" 
                      className="border border-gray-300 rounded px-3 py-1.5 w-36 focus:outline-none focus:border-primary pl-9"
                    />
                    <Calendar className="w-4 h-4 absolute left-3 text-gray-400" />
                  </div>
                  <span className="text-gray-400">~</span>
                  <div className="relative flex items-center">
                    <input 
                      type="text" 
                      placeholder="请选择结束时间" 
                      className="border border-gray-300 rounded px-3 py-1.5 w-36 focus:outline-none focus:border-primary pl-9"
                    />
                    <Calendar className="w-4 h-4 absolute left-3 text-gray-400" />
                  </div>
                </div>

                <div className="flex items-center space-x-2 ml-auto">
                  <button className="bg-primary hover:bg-blue-600 text-white px-5 py-1.5 rounded flex items-center space-x-1 transition-colors">
                    <span className="font-medium">查询</span>
                  </button>
                  <button className="bg-gray-100 hover:bg-gray-200 text-gray-600 px-5 py-1.5 rounded flex items-center space-x-1 transition-colors border border-gray-200">
                    <span className="font-medium">重置</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Exam List */}
            <div className="space-y-4">
              {exams.map((exam) => (
                <div key={exam.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-start justify-between">
                  <div className="space-y-3">
                    <h3 className="text-lg font-bold text-gray-800">{exam.title}</h3>
                    <div className="flex flex-col space-y-2 text-sm text-gray-500">
                      <div className="flex items-center">
                        <span className="w-20">考试时间:</span>
                        <span>{exam.time}</span>
                      </div>
                      <div className="flex items-center">
                        <span className="w-20">年级:</span>
                        <span>{exam.grade}</span>
                      </div>
                      <div className="flex items-center">
                        <span className="w-20">学科:</span>
                        <span>{exam.subjects.join('、')}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-2 space-y-2">
                    <button 
                      className="flex items-center space-x-1 px-4 py-2 border border-blue-100 bg-blue-50/50 text-blue-600 rounded hover:bg-blue-50 transition-colors w-full justify-center"
                      onClick={() => window.open(`/raw_report.html?title=${encodeURIComponent(exam.title)}`, '_self')}
                    >
                       <FileText className="w-4 h-4" />
                       <span>原始分报告</span>
                    </button>
                    <button 
                      className="flex items-center space-x-1 px-4 py-2 border border-blue-100 bg-blue-50/50 text-blue-600 rounded hover:bg-blue-50 transition-colors w-full justify-center"
                      onClick={() => window.open('/report.html', '_self')}
                    >
                       <FileText className="w-4 h-4" />
                       <span>联考报告</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-end mt-6 space-x-4 text-sm text-gray-600">
              <span>共 {exams.length} 条</span>
              <div className="flex items-center space-x-1">
                <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button className="w-8 h-8 flex items-center justify-center bg-primary text-white rounded font-medium">
                  1
                </button>
                <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-gray-50">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="relative">
                 <select className="border border-gray-200 rounded px-2 py-1 bg-white appearance-none pr-6 focus:outline-none">
                   <option>10 条/页</option>
                   <option>20 条/页</option>
                   <option>50 条/页</option>
                 </select>
                 <ChevronDown className="w-3 h-3 absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
               </div>
               </>
            ) : (
          <div className="space-y-6">
            {/* Analysis Top Navigation */}
            <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100 flex space-x-2">
               <button 
                 className={`px-6 py-1.5 rounded text-sm font-medium transition-colors ${
                   analysisType === 'internal' 
                     ? 'bg-primary text-white' 
                     : 'bg-white text-gray-600 hover:bg-gray-50'
                 }`}
                 onClick={() => setAnalysisType('internal')}
               >
                 校内对比
               </button>
               <button 
                 className={`px-6 py-1.5 rounded text-sm font-medium transition-colors ${
                   analysisType === 'external' 
                     ? 'bg-primary text-white' 
                     : 'bg-white text-gray-600 hover:bg-gray-50'
                 }`}
                 onClick={() => setAnalysisType('external')}
               >
                 校外对比
               </button>
            </div>

            {analysisType === 'external' ? (
              <>
               <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 mt-4">
                 <div className="flex flex-col space-y-4 w-full">
                    {externalComparisonRows.map((row) => (
                      <div key={row.id} className="flex flex-wrap items-center gap-4 text-sm">
                         <div className="flex items-center space-x-2">
                            <span className="text-gray-600">学级：</span>
                            <div className="relative">
                               <select 
                                 className="border border-gray-300 rounded px-3 py-1.5 w-32 appearance-none bg-white pr-8 focus:outline-none focus:border-primary"
                                 defaultValue={row.grade}
                               >
                                  <option>2023级</option>
                                  <option>2024级</option>
                                  <option>2025级</option>
                               </select>
                               <ChevronDown className="w-4 h-4 absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                            </div>
                         </div>
                         
                         <div className="flex items-center space-x-2">
                            <span className="text-gray-600">学校：</span>
                            <div className="relative">
                               <button 
                                 className="border border-gray-300 rounded px-3 py-1.5 w-48 bg-white pr-8 text-left focus:outline-none focus:border-primary truncate text-sm relative"
                                 onClick={() => toggleExternalSchoolDropdown(row.id)}
                               >
                                 <span className="truncate block" title={Array.isArray(row.school) ? row.school.join('、') : ''}>
                                   {Array.isArray(row.school) ? getSelectedSchoolsDisplayText(row.school) : <span className="text-gray-400">请选择学校</span>}
                                 </span>
                                  <ChevronDown className="w-4 h-4 absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                               </button>
                               
                               {isExternalSchoolDropdownOpen[row.id] && (
                                 <div className="absolute top-full left-0 w-64 bg-white border border-gray-200 rounded-md shadow-lg mt-1 z-10 max-h-96 overflow-y-auto">
                                   <div className="px-3 py-2 border-b border-gray-100 hover:bg-gray-50 sticky top-0 z-20 bg-white">
                                      <label className="flex items-center space-x-2 cursor-pointer w-full">
                                        <input 
                                          type="checkbox" 
                                          checked={schoolGroups.every(g => g.schools.every(s => Array.isArray(row.school) && row.school.includes(s)))}
                                          onChange={() => {
                                             const allSchools = schoolGroups.flatMap(g => g.schools);
                                             const currentSchools = Array.isArray(row.school) ? row.school : [];
                                             const isAllSelected = allSchools.every(s => currentSchools.includes(s));
                                             setExternalComparisonRows(rows => rows.map(r => r.id === row.id ? { ...r, school: isAllSelected ? [] : allSchools } : r));
                                          }}
                                          className="rounded border-gray-300 text-primary focus:ring-primary"
                                        />
                                        <span className="text-sm font-medium text-gray-700">全选</span>
                                      </label>
                                   </div>
                                   {schoolGroups.map((group, groupIndex) => {
                                      const currentSchools = Array.isArray(row.school) ? row.school : [];
                                      const isGroupAllSelected = group.schools.every(s => currentSchools.includes(s));
                                      const isGroupIndeterminate = group.schools.some(s => currentSchools.includes(s)) && !isGroupAllSelected;
                                      
                                      return (
                                        <div key={groupIndex} className="border-b border-gray-100 last:border-0">
                                          <div className="flex items-center justify-between px-3 py-2 bg-gray-50 hover:bg-gray-100 cursor-pointer" onClick={() => toggleSchoolGroupExpansion(group.name)}>
                                            <div className="flex items-center">
                                              <label 
                                                className="flex items-center space-x-2 cursor-pointer"
                                                onClick={(e) => e.stopPropagation()}
                                              >
                                                <input 
                                                  type="checkbox" 
                                                  checked={isGroupAllSelected}
                                                  ref={input => {
                                                    if (input) input.indeterminate = isGroupIndeterminate;
                                                  }}
                                                  onChange={() => toggleGroupSchools(row.id, group.name)}
                                                  className="rounded border-gray-300 text-primary focus:ring-primary"
                                                />
                                                <span className="text-sm font-bold text-gray-800">{group.name}</span>
                                              </label>
                                            </div>
                                            {expandedSchoolGroups[group.name] ? (
                                              <ChevronUp className="w-4 h-4 text-gray-400" />
                                            ) : (
                                              <ChevronDown className="w-4 h-4 text-gray-400" />
                                            )}
                                          </div>
                                          {expandedSchoolGroups[group.name] && (
                                            <div className="py-1">
                                              {group.schools.map((school, schoolIndex) => (
                                                <div key={schoolIndex} className="px-3 py-1.5 pl-8 hover:bg-gray-50">
                                                  <label className="flex items-center space-x-2 cursor-pointer w-full">
                                                    <input 
                                                      type="checkbox" 
                                                      checked={currentSchools.includes(school)}
                                                      onChange={() => toggleExternalRowSchool(row.id, school)}
                                                      className="rounded border-gray-300 text-primary focus:ring-primary"
                                                    />
                                                    <span className="text-sm text-gray-700 truncate" title={school}>{school}</span>
                                                  </label>
                                                </div>
                                              ))}
                                            </div>
                                          )}
                                        </div>
                                      );
                                   })}
                                 </div>
                               )}
                               
                               {isExternalSchoolDropdownOpen[row.id] && (
                                 <div 
                                   className="fixed inset-0 z-0" 
                                   onClick={() => toggleExternalSchoolDropdown(row.id)} 
                                 />
                               )}
                            </div>
                         </div>

                         <div className="flex items-center space-x-2">
                            <span className="text-gray-600">联考项目：</span>
                            <div className="relative">
                               <button 
                                 className="border border-gray-300 rounded px-3 py-1.5 w-96 bg-white pr-8 text-left focus:outline-none focus:border-primary truncate text-sm relative"
                                 onClick={() => toggleExternalExamDropdown(row.id)}
                               >
                                  <span className="truncate block" title={row.exam}>
                                    {row.exam || <span className="text-gray-400">请选择联考项目</span>}
                                  </span>
                                  <ChevronDown className="w-4 h-4 absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                               </button>
                               
                               {isExternalExamDropdownOpen[row.id] && (
                                 <div className="absolute top-full left-0 w-96 bg-white border border-gray-200 rounded-md shadow-lg mt-1 z-10 max-h-64 overflow-y-auto">
                                   {examOptions.map((option, index) => (
                                     <div 
                                       key={index} 
                                       className={`px-3 py-2 hover:bg-gray-50 cursor-pointer ${row.exam === option ? 'bg-blue-50 text-primary' : 'text-gray-700'}`}
                                       onClick={() => updateExternalRowExam(row.id, option)}
                                     >
                                       <span className="text-sm truncate block" title={option}>{option}</span>
                                     </div>
                                   ))}
                                 </div>
                               )}
                               
                               {isExternalExamDropdownOpen[row.id] && (
                                 <div 
                                   className="fixed inset-0 z-0" 
                                   onClick={() => toggleExternalExamDropdown(row.id)} 
                                 />
                               )}
                            </div>
                         </div>
                         
                         {row.id > 2 && (
                           <button 
                             onClick={() => removeExternalComparisonRow(row.id)}
                             className="text-gray-400 hover:text-red-500 transition-colors"
                             title="删除"
                           >
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                             </svg>
                           </button>
                         )}
                      </div>
                    ))}

                    {/* Action Row */}
                    <div className="flex items-center justify-between pt-2">
                       <div className="flex flex-col space-y-4">
                         <button 
                           className="text-primary hover:text-blue-700 font-medium text-sm flex items-center transition-colors w-fit"
                           onClick={addExternalComparisonRow}
                         >
                            <span className="mr-1">+</span> 添加对比学生
                         </button>
                         <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-2 bg-gray-100 p-1 rounded-lg">
                              {externalTotalScoreOptions.map((option) => (
                                <button
                                  key={option.value}
                                  onClick={() => setExternalTotalScoreFilter(option.value)}
                                  className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                                    externalTotalScoreFilter === option.value
                                      ? 'bg-white text-primary shadow-sm'
                                      : 'text-gray-500 hover:text-gray-700'
                                  }`}
                                >
                                  {option.label}
                                </button>
                              ))}
                            </div>
                            <div className="w-px h-6 bg-gray-200 mx-2"></div>
                            <div className="flex items-center space-x-1 overflow-x-auto no-scrollbar">
                              {externalSubjectOptions.map((option) => (
                                <button
                                  key={option.value}
                                  onClick={() => setExternalSubjectFilter(option.value)}
                                  className={`px-3 py-1 text-xs font-medium rounded-full transition-all whitespace-nowrap ${
                                    externalSubjectFilter === option.value
                                      ? 'bg-primary/10 text-primary border border-primary/20'
                                      : 'text-gray-600 hover:bg-gray-100 border border-transparent'
                                  }`}
                                >
                                  {option.label}
                                </button>
                              ))}
                            </div>
                         </div>
                       </div>
                       <div className="flex items-center space-x-2 self-end">
                          <button className="bg-primary hover:bg-blue-600 text-white px-5 py-1.5 rounded flex items-center space-x-1 transition-colors text-sm">
                            <span>查询</span>
                          </button>
                          <button className="bg-white hover:bg-gray-50 text-gray-600 px-5 py-1.5 rounded flex items-center space-x-1 transition-colors border border-gray-200 text-sm">
                            <span>重置</span>
                          </button>
                       </div>
                    </div>
                 </div>
               </div>

               {/* Charts Section for External Comparison */}
               <div className="grid grid-cols-1 gap-6 mt-6">
                  {/* School Score Comparison Analysis Chart */}
                  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                     <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-gray-800">学校得分对比分析</h3>
                     </div>
                     <div className="h-80 w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                           <LineChart data={schoolScoreComparisonData} margin={{ top: 5, right: 30, left: 0, bottom: 50 }}>
                              <CartesianGrid strokeDasharray="3 3" vertical={false} />
                              <XAxis 
                                dataKey="name" 
                                interval={0} 
                                axisLine={{ stroke: '#e5e7eb' }} 
                                tickLine={false} 
                                tick={{ fill: '#666', fontSize: 12 }}
                              />
                              <YAxis label={{ value: '分数', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#666', fontSize: 12 } }} axisLine={false} tickLine={false} />
                              <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#e5e7eb', strokeWidth: 1 }} />
                              <Legend 
                                verticalAlign="bottom" 
                                height={36} 
                                iconType="circle" 
                                wrapperStyle={{ paddingTop: '20px', cursor: 'pointer', fontSize: '12px' }}
                                onClick={(e) => toggleLine(e.value)}
                              />
                              <Line hide={!visibleLines['平均分']} type="monotone" dataKey="avg" name="平均分" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                              <Line hide={!visibleLines['最高分']} type="monotone" dataKey="max" name="最高分" stroke="#10b981" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                              <Line hide={!visibleLines['最低分']} type="monotone" dataKey="min" name="最低分" stroke="#ef4444" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                              <Line hide={!visibleLines['联考排名']} type="monotone" dataKey="rank" name="联考排名" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} yAxisId="right" />
                              <YAxis 
                                yAxisId="right" 
                                orientation="right" 
                                reversed 
                                domain={[1, 15]}
                                ticks={[1, 3, 6, 9, 12]}
                                label={{ value: '排名', angle: 90, position: 'insideRight', style: { textAnchor: 'middle', fill: '#666', fontSize: 12 } }} 
                                axisLine={false} 
                                tickLine={false} 
                              />
                           </LineChart>
                        </ResponsiveContainer>
                        <button 
                          onClick={() => setIsSchoolScoreDetailModalOpen(true)}
                          className="absolute bottom-0 right-0 text-sm text-primary hover:text-blue-700 font-medium cursor-pointer"
                        >查看明细</button>
                     </div>
                  </div>
               </div>

                  {/* School Admission Rate Comparison Analysis Chart */}
                  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                     <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-gray-800">学校上线率对比分析</h3>
                     </div>
                     <div className="h-80 w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                           <LineChart data={schoolAdmissionRateData} margin={{ top: 5, right: 30, left: 0, bottom: 50 }}>
                              <CartesianGrid strokeDasharray="3 3" vertical={false} />
                              <XAxis 
                                dataKey="name" 
                                interval={0} 
                                axisLine={{ stroke: '#e5e7eb' }} 
                                tickLine={false} 
                                tick={{ fill: '#666', fontSize: 12 }}
                              />
                              <YAxis label={{ value: '人数', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#666', fontSize: 12 } }} axisLine={false} tickLine={false} />
                              <Tooltip content={<AdmissionTooltip />} cursor={{ stroke: '#e5e7eb', strokeWidth: 1 }} />
                              <Legend 
                                verticalAlign="bottom" 
                                height={36} 
                                content={renderSchoolAdmissionLegend}
                                wrapperStyle={{ paddingTop: '20px' }}
                              />
                              <Line hide={!visibleSchoolAdmissionLines['清北+华东五校线']} type="monotone" dataKey="top2" name="清北+华东五校线" stroke="#ef4444" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                              <Line hide={!visibleSchoolAdmissionLines['浙大线']} type="monotone" dataKey="zju" name="浙大线" stroke="#f97316" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                              <Line hide={!visibleSchoolAdmissionLines['985院校线']} type="monotone" dataKey="985" name="985院校线" stroke="#eab308" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                              <Line hide={!visibleSchoolAdmissionLines['211院校线']} type="monotone" dataKey="211" name="211院校线" stroke="#10b981" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                              <Line hide={!visibleSchoolAdmissionLines['特控线']} type="monotone" dataKey="special" name="特控线" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                              <Line hide={!visibleSchoolAdmissionLines['一段线']} type="monotone" dataKey="first" name="一段线" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                           </LineChart>
                        </ResponsiveContainer>
                        <button 
                          onClick={() => setIsSchoolAdmissionDetailModalOpen(true)}
                          className="absolute bottom-0 right-0 text-sm text-primary hover:text-blue-700 font-medium cursor-pointer"
                        >
                          查看明细
                        </button>
                     </div>
                  </div>

                  {/* School Top Students Distribution Comparison Analysis Chart */}
                  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                     <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-gray-800">学校尖子生分布对比分析</h3>
                     </div>
                     <div className="h-80 w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                           <BarChart data={schoolTopStudentsData} margin={{ top: 5, right: 30, left: 0, bottom: 50 }}>
                              <CartesianGrid strokeDasharray="3 3" vertical={false} />
                              <XAxis 
                                dataKey="name" 
                                interval={0} 
                                axisLine={{ stroke: '#e5e7eb' }} 
                                tickLine={false} 
                                tick={{ fill: '#666', fontSize: 12 }}
                              />
                              <YAxis label={{ value: '人数', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#666', fontSize: 12 } }} axisLine={false} tickLine={false} />
                              <Tooltip content={<TopStudentsTooltip />} cursor={{ fill: '#f9fafb' }} />
                              <Legend 
                                verticalAlign="bottom" 
                                height={36} 
                                iconType="circle" 
                                iconSize={10}
                                content={renderSchoolTopStudentsLegend}
                                wrapperStyle={{ paddingTop: '20px', cursor: 'pointer', fontSize: '12px' }}
                              />
                              <Bar hide={!visibleSchoolTopStudentsLines['前10名']} dataKey="top10" name="前10名" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                              <Bar hide={!visibleSchoolTopStudentsLines['前20名']} dataKey="top20" name="前20名" fill="#10b981" radius={[4, 4, 0, 0]} />
                              <Bar hide={!visibleSchoolTopStudentsLines['前50名']} dataKey="top50" name="前50名" fill="#f97316" radius={[4, 4, 0, 0]} />
                              <Bar hide={!visibleSchoolTopStudentsLines['前100名']} dataKey="top100" name="前100名" fill="#ec4899" radius={[4, 4, 0, 0]} />
                           </BarChart>
                        </ResponsiveContainer>
                        <button 
                          className="absolute bottom-0 right-0 text-sm text-primary hover:text-blue-700 font-medium cursor-pointer"
                          onClick={() => setIsSchoolTopStudentsDetailModalOpen(true)}
                        >查看明细</button>
                     </div>
                  </div>

                  {/* School Top Students Subject Combination Analysis Chart */}
                  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                     <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-gray-800">学校尖子生选科组合分析</h3>
                     </div>
                     <div className="h-80 w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                           <AreaChart data={schoolSubjectCombinationData} margin={{ top: 5, right: 30, left: 0, bottom: 50 }}>
                              <defs>
                                <linearGradient id="colorSchoolTop10" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                                </linearGradient>
                                <linearGradient id="colorSchoolTop20" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                                </linearGradient>
                                <linearGradient id="colorSchoolTop50" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.1}/>
                                  <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                                </linearGradient>
                                <linearGradient id="colorSchoolTop100" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#ec4899" stopOpacity={0.1}/>
                                  <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                                </linearGradient>
                              </defs>
                              <CartesianGrid strokeDasharray="3 3" vertical={false} />
                              <XAxis 
                                dataKey="name" 
                                interval={0} 
                                axisLine={{ stroke: '#e5e7eb' }} 
                                tickLine={false} 
                                tick={{ fill: '#666', fontSize: 12 }}
                              />
                              <YAxis label={{ value: '人数', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#666', fontSize: 12 } }} axisLine={false} tickLine={false} />
                              <Tooltip content={<SubjectCombinationTooltip />} cursor={{ stroke: '#e5e7eb', strokeWidth: 1 }} />
                              <Legend 
                                verticalAlign="bottom" 
                                height={36} 
                                iconType="circle" 
                                iconSize={10}
                                content={renderSchoolSubjectCombinationLegend}
                                wrapperStyle={{ paddingTop: '20px', cursor: 'pointer', fontSize: '12px' }}
                              />
                              <Area hide={!visibleSchoolSubjectLines['前10名']} type="monotone" dataKey="top10" name="前10名" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorSchoolTop10)" dot={{ r: 4, strokeWidth: 2, fill: '#fff', stroke: '#3b82f6' }} activeDot={{ r: 6 }} />
                              <Area hide={!visibleSchoolSubjectLines['前20名']} type="monotone" dataKey="top20" name="前20名" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorSchoolTop20)" dot={{ r: 4, strokeWidth: 2, fill: '#fff', stroke: '#10b981' }} activeDot={{ r: 6 }} />
                              <Area hide={!visibleSchoolSubjectLines['前50名']} type="monotone" dataKey="top50" name="前50名" stroke="#f97316" strokeWidth={3} fillOpacity={1} fill="url(#colorSchoolTop50)" dot={{ r: 4, strokeWidth: 2, fill: '#fff', stroke: '#f97316' }} activeDot={{ r: 6 }} />
                              <Area hide={!visibleSchoolSubjectLines['前100名']} type="monotone" dataKey="top100" name="前100名" stroke="#ec4899" strokeWidth={3} fillOpacity={1} fill="url(#colorSchoolTop100)" dot={{ r: 4, strokeWidth: 2, fill: '#fff', stroke: '#ec4899' }} activeDot={{ r: 6 }} />
                           </AreaChart>
                        </ResponsiveContainer>
                        <button 
                          className="absolute bottom-0 right-0 text-sm text-primary hover:text-blue-700 font-medium cursor-pointer"
                          onClick={() => setIsSchoolSubjectCombinationDetailModalOpen(true)}
                        >查看明细</button>
                     </div>
                  </div>
               </>
            ) : (
              <>
            {/* Analysis Filters */}
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
               <div className="flex flex-col space-y-4">
                 {/* Row 1: Comparison Scope */}
                 <div className="flex items-center space-x-4 text-sm">
                   <span className="font-medium text-gray-700">对比范围：</span>
                   <div className="flex items-center space-x-6">
                      <label className="flex items-center space-x-2 cursor-pointer">
                        <input 
                          type="radio" 
                          checked={comparisonScope === 'same'} 
                          onChange={() => setComparisonScope('same')}
                          className="text-primary focus:ring-primary"
                        />
                        <span>同届对比</span>
                      </label>
                      <label className="flex items-center space-x-2 cursor-pointer">
                        <input 
                          type="radio" 
                          checked={comparisonScope === 'previous'} 
                          onChange={() => setComparisonScope('previous')}
                          className="text-primary focus:ring-primary"
                        />
                        <span>往届对比</span>
                      </label>
                   </div>
                 </div>

                 {/* Row 2: Selectors */}
                 {/* Row 2: Selectors */}
                 {comparisonScope === 'same' ? (
                 <div className="flex flex-wrap items-center gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                       <span className="text-gray-600">学级：</span>
                       <div className="relative">
                          <select className="border border-gray-300 rounded px-3 py-1.5 w-32 appearance-none bg-white pr-8 focus:outline-none focus:border-primary">
                             <option>2023级</option>
                             <option>2024级</option>
                             <option>2025级</option>
                          </select>
                          <ChevronDown className="w-4 h-4 absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                       </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                       <span className="text-gray-600">学校：</span>
                       <div className="relative">
                          <select className="border border-gray-300 rounded px-3 py-1.5 w-40 appearance-none bg-gray-50 text-gray-500 pr-8 focus:outline-none focus:border-primary cursor-not-allowed" disabled>
                             <option>衢州二中</option>
                          </select>
                          <ChevronDown className="w-4 h-4 absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                       </div>
                    </div>

                    <div className="flex items-center space-x-2">
                       <span className="text-gray-600">联考项目：</span>
                       <div className="relative">
                          <button 
                            className="border border-gray-300 rounded px-3 py-1.5 w-80 bg-white pr-8 text-left focus:outline-none focus:border-primary truncate text-sm relative"
                            onClick={() => setIsExamDropdownOpen(!isExamDropdownOpen)}
                          >
                             {selectedExams.length === 0 
                               ? <span className="text-gray-400">请选择联考项目</span>
                               : selectedExams.length === examOptions.length
                                 ? '全部联考项目'
                                 : selectedExams.join('、')
                             }
                             <ChevronDown className="w-4 h-4 absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                          </button>
                          
                          {isExamDropdownOpen && (
                            <div className="absolute top-full left-0 w-80 bg-white border border-gray-200 rounded-md shadow-lg mt-1 z-10 max-h-64 overflow-y-auto">
                              <div className="px-3 py-2 border-b border-gray-100 hover:bg-gray-50">
                                <label className="flex items-center space-x-2 cursor-pointer w-full">
                                  <input 
                                    type="checkbox" 
                                    checked={selectedExams.length === examOptions.length}
                                    onChange={toggleAllExams}
                                    className="rounded border-gray-300 text-primary focus:ring-primary"
                                  />
                                  <span className="text-sm font-medium text-gray-700">全选</span>
                                </label>
                              </div>
                              {examOptions.map((option, index) => (
                                <div key={index} className="px-3 py-2 hover:bg-gray-50">
                                  <label className="flex items-center space-x-2 cursor-pointer w-full">
                                    <input 
                                      type="checkbox" 
                                      checked={selectedExams.includes(option)}
                                      onChange={() => toggleExam(option)}
                                      className="rounded border-gray-300 text-primary focus:ring-primary"
                                    />
                                    <span className="text-sm text-gray-700 truncate" title={option}>{option}</span>
                                  </label>
                                </div>
                              ))}
                            </div>
                          )}
                          
                          {isExamDropdownOpen && (
                            <div 
                              className="fixed inset-0 z-0" 
                              onClick={() => setIsExamDropdownOpen(false)} 
                            />
                          )}
                       </div>
                    </div>

                    <div className="flex items-center space-x-2 ml-auto">
                      <button className="bg-primary hover:bg-blue-600 text-white px-5 py-1.5 rounded flex items-center space-x-1 transition-colors text-sm">
                        <span>查询</span>
                      </button>
                      <button className="bg-gray-100 hover:bg-gray-200 text-gray-600 px-5 py-1.5 rounded flex items-center space-x-1 transition-colors border border-gray-200 text-sm">
                        <span>重置</span>
                      </button>
                    </div>
                 </div>
                 ) : (
                 <div className="flex flex-col space-y-4 w-full">
                    {comparisonRows.map((row) => (
                      <div key={row.id} className="flex flex-wrap items-center gap-4 text-sm">
                         <div className="flex items-center space-x-2">
                            <span className="text-gray-600">学级：</span>
                            <div className="relative">
                               <select 
                                 className="border border-gray-300 rounded px-3 py-1.5 w-32 appearance-none bg-white pr-8 focus:outline-none focus:border-primary"
                                 defaultValue={row.grade}
                               >
                                  <option>2023级</option>
                                  <option>2024级</option>
                                  <option>2025级</option>
                               </select>
                               <ChevronDown className="w-4 h-4 absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                            </div>
                         </div>
                         
                         <div className="flex items-center space-x-2">
                            <span className="text-gray-600">学校：</span>
                            <div className="relative">
                               <select 
                                 className="border border-gray-300 rounded px-3 py-1.5 w-40 appearance-none bg-gray-50 text-gray-500 pr-8 focus:outline-none focus:border-primary cursor-not-allowed" 
                                 disabled
                                 defaultValue={row.school}
                               >
                                  <option>衢州二中</option>
                               </select>
                               <ChevronDown className="w-4 h-4 absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                            </div>
                         </div>

                         <div className="flex items-center space-x-2">
                            <span className="text-gray-600">联考项目：</span>
                            <div className="relative">
                               <button 
                                 className="border border-gray-300 rounded px-3 py-1.5 w-96 bg-white pr-8 text-left focus:outline-none focus:border-primary truncate text-sm relative"
                                 onClick={() => toggleComparisonExamDropdown(row.id)}
                               >
                                  <span className="truncate block" title={row.exam}>
                                    {row.exam || <span className="text-gray-400">请选择联考项目</span>}
                                  </span>
                                  <ChevronDown className="w-4 h-4 absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                               </button>
                               
                               {isComparisonExamDropdownOpen[row.id] && (
                                 <div className="absolute top-full left-0 w-96 bg-white border border-gray-200 rounded-md shadow-lg mt-1 z-10 max-h-64 overflow-y-auto">
                                   {examOptions.map((option, index) => (
                                     <div 
                                       key={index} 
                                       className={`px-3 py-2 hover:bg-gray-50 cursor-pointer ${row.exam === option ? 'bg-blue-50 text-primary' : 'text-gray-700'}`}
                                       onClick={() => updateComparisonRowExam(row.id, option)}
                                     >
                                       <span className="text-sm truncate block" title={option}>{option}</span>
                                     </div>
                                   ))}
                                 </div>
                               )}
                               
                               {isComparisonExamDropdownOpen[row.id] && (
                                 <div 
                                   className="fixed inset-0 z-0" 
                                   onClick={() => toggleComparisonExamDropdown(row.id)} 
                                 />
                               )}
                            </div>
                         </div>
                         
                         {row.id > 2 && (
                           <button 
                             onClick={() => removeComparisonRow(row.id)}
                             className="text-gray-400 hover:text-red-500 transition-colors"
                             title="删除"
                           >
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                             </svg>
                           </button>
                         )}
                      </div>
                    ))}

                    {/* Action Row */}
                    <div className="flex items-center justify-between pt-2">
                       <button 
                         className="text-primary hover:text-blue-700 font-medium text-sm flex items-center transition-colors"
                         onClick={addComparisonRow}
                       >
                          <span className="mr-1">+</span> 添加对比学生
                       </button>
                       <div className="flex items-center space-x-2">
                          <button className="bg-primary hover:bg-blue-600 text-white px-5 py-1.5 rounded flex items-center space-x-1 transition-colors text-sm">
                            <span>查询</span>
                          </button>
                          <button className="bg-white hover:bg-gray-50 text-gray-600 px-5 py-1.5 rounded flex items-center space-x-1 transition-colors border border-gray-200 text-sm">
                            <span>重置</span>
                          </button>
                       </div>
                    </div>
                 </div>
                 )}

                 {/* Row 3: Subject Tabs */}
                 <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100">
                    {subjects.map((subject) => (
                      <button
                        key={subject}
                        onClick={() => setActiveSubject(subject)}
                        className={`px-4 py-1.5 rounded text-sm transition-colors ${
                          activeSubject === subject
                            ? 'bg-primary text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {subject}
                      </button>
                    ))}
                 </div>
               </div>
            </div>

            {comparisonScope === 'previous' ? (
              /* Charts Section for Previous Comparison */
              <div className="grid grid-cols-1 gap-6 mt-6">
                 {/* Grade Score Comparison Analysis Chart */}
                 <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                       <h3 className="text-lg font-bold text-gray-800">学级得分对比分析</h3>
                    </div>
                    <div className="h-80 w-full relative">
                       <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={gradeScoreComparisonData} margin={{ top: 5, right: 30, left: 0, bottom: 50 }}>
                             <CartesianGrid strokeDasharray="3 3" vertical={false} />
                             <XAxis 
                               dataKey="name" 
                               interval={0} 
                               axisLine={{ stroke: '#e5e7eb' }} 
                               tickLine={false} 
                               tick={{ fill: '#666', fontSize: 12 }}
                             />
                             <YAxis label={{ value: '分数', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#666', fontSize: 12 } }} axisLine={false} tickLine={false} />
                             <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#e5e7eb', strokeWidth: 1 }} />
                             <Legend 
                               verticalAlign="bottom" 
                               height={36} 
                               iconType="circle" 
                               wrapperStyle={{ paddingTop: '20px', cursor: 'pointer', fontSize: '12px' }}
                               onClick={(e) => toggleLine(e.value)}
                             />
                             <Line hide={!visibleLines['平均分']} type="monotone" dataKey="avg" name="平均分" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                             <Line hide={!visibleLines['最高分']} type="monotone" dataKey="max" name="最高分" stroke="#10b981" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                             <Line hide={!visibleLines['最低分']} type="monotone" dataKey="min" name="最低分" stroke="#ef4444" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                             <Line hide={!visibleLines['联考排名']} type="monotone" dataKey="rank" name="联考排名" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} yAxisId="right" />
                             <YAxis 
                               yAxisId="right" 
                               orientation="right" 
                               reversed 
                               domain={[1, 15]}
                               ticks={[1, 3, 6, 9, 12]}
                               label={{ value: '排名', angle: 90, position: 'insideRight', style: { textAnchor: 'middle', fill: '#666', fontSize: 12 } }} 
                               axisLine={false} 
                               tickLine={false} 
                             />
                          </LineChart>
                       </ResponsiveContainer>
                       <button 
                       onClick={() => setIsGradeScoreDetailModalOpen(true)}
                       className="absolute bottom-0 right-0 text-sm text-primary hover:text-blue-700 font-medium cursor-pointer"
                     >
                       查看明细
                     </button>
                  </div>
               </div>

               {/* Grade Admission Rate Comparison Analysis Chart */}
               <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-6">
                     <h3 className="text-lg font-bold text-gray-800">学级上线率对比分析</h3>
                  </div>
                  <div className="h-80 w-full relative">
                     <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={gradeAdmissionRateData} margin={{ top: 5, right: 30, left: 0, bottom: 50 }}>
                           <CartesianGrid strokeDasharray="3 3" vertical={false} />
                           <XAxis 
                             dataKey="name" 
                             interval={0} 
                             axisLine={{ stroke: '#e5e7eb' }} 
                             tickLine={false} 
                             tick={{ fill: '#666', fontSize: 12 }}
                           />
                           <YAxis label={{ value: '人数', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#666', fontSize: 12 } }} axisLine={false} tickLine={false} />
                           <Tooltip content={<AdmissionTooltip />} cursor={{ stroke: '#e5e7eb', strokeWidth: 1 }} />
                           <Legend 
                             verticalAlign="bottom" 
                             height={36} 
                             content={renderGradeAdmissionLegend}
                             wrapperStyle={{ paddingTop: '20px' }}
                           />
                           <Line hide={!visibleGradeAdmissionLines['清北+华东五校线']} type="monotone" dataKey="top2" name="清北+华东五校线" stroke="#ef4444" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                           <Line hide={!visibleGradeAdmissionLines['985院校线']} type="monotone" dataKey="985" name="985院校线" stroke="#eab308" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                           <Line hide={!visibleGradeAdmissionLines['211院校线']} type="monotone" dataKey="211" name="211院校线" stroke="#10b981" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                           <Line hide={!visibleGradeAdmissionLines['特控线']} type="monotone" dataKey="special" name="特控线" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                           <Line hide={!visibleGradeAdmissionLines['一段线']} type="monotone" dataKey="first" name="一段线" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                        </LineChart>
                     </ResponsiveContainer>
                     <button 
                       className="absolute bottom-0 right-0 text-sm text-primary hover:text-blue-700 font-medium cursor-pointer"
                       onClick={() => setIsGradeAdmissionDetailModalOpen(true)}
                     >查看明细</button>
                  </div>
               </div>

               {/* Grade Top Students Distribution Comparison Analysis Chart */}
               <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-6">
                     <h3 className="text-lg font-bold text-gray-800">学级尖子生分布对比分析</h3>
                  </div>
                  <div className="h-80 w-full relative">
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={gradeTopStudentsData} margin={{ top: 5, right: 30, left: 0, bottom: 50 }}>
                           <CartesianGrid strokeDasharray="3 3" vertical={false} />
                           <XAxis 
                             dataKey="name" 
                             interval={0} 
                             axisLine={{ stroke: '#e5e7eb' }} 
                             tickLine={false} 
                             tick={{ fill: '#666', fontSize: 12 }}
                           />
                           <YAxis label={{ value: '人数', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#666', fontSize: 12 } }} axisLine={false} tickLine={false} />
                           <Tooltip content={<TopStudentsTooltip />} cursor={{ fill: '#f9fafb' }} />
                           <Legend 
                             verticalAlign="bottom" 
                             height={36} 
                             iconType="circle" 
                             iconSize={10}
                             content={renderGradeTopStudentsLegend}
                             wrapperStyle={{ paddingTop: '20px', cursor: 'pointer', fontSize: '12px' }}
                           />
                           <Bar hide={!visibleGradeTopStudentsLines['前10名']} dataKey="top10" name="前10名" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                           <Bar hide={!visibleGradeTopStudentsLines['前20名']} dataKey="top20" name="前20名" fill="#10b981" radius={[4, 4, 0, 0]} />
                           <Bar hide={!visibleGradeTopStudentsLines['前50名']} dataKey="top50" name="前50名" fill="#f97316" radius={[4, 4, 0, 0]} />
                           <Bar hide={!visibleGradeTopStudentsLines['前100名']} dataKey="top100" name="前100名" fill="#ec4899" radius={[4, 4, 0, 0]} />
                        </BarChart>
                     </ResponsiveContainer>
                     <button 
                       className="absolute bottom-0 right-0 text-sm text-primary hover:text-blue-700 font-medium cursor-pointer"
                       onClick={() => setIsGradeTopStudentsDetailModalOpen(true)}
                     >查看明细</button>
                  </div>
               </div>

               {/* Grade Subject Combination Analysis Chart */}
               <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-6">
                     <h3 className="text-lg font-bold text-gray-800">学级尖子生选科组合分析</h3>
                     <div className="flex items-center space-x-2 text-sm">
                        <span className="text-gray-600">学级：</span>
                        <div className="relative">
                          <select className="border border-gray-300 rounded px-2 py-1 w-24 appearance-none bg-white pr-6 text-xs focus:outline-none focus:border-primary">
                             <option>全部</option>
                             <option>2025级</option>
                             <option>2024级</option>
                             <option>2023级</option>
                             <option>2022级</option>
                             <option>2021级</option>
                          </select>
                          <ChevronDown className="w-3 h-3 absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                       </div>
                     </div>
                  </div>
                  <div className="h-80 w-full relative">
                     <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={gradeSubjectCombinationData} margin={{ top: 5, right: 30, left: 0, bottom: 50 }}>
                           <defs>
                              <linearGradient id="colorGradeTop10" x1="0" y1="0" x2="0" y2="1">
                                 <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                                 <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                              </linearGradient>
                           </defs>
                           <CartesianGrid strokeDasharray="3 3" vertical={false} />
                           <XAxis 
                             dataKey="name" 
                             interval={0} 
                             axisLine={{ stroke: '#e5e7eb' }} 
                             tickLine={false} 
                             tick={{ fill: '#666', fontSize: 12 }}
                           />
                           <YAxis label={{ value: '人数', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#666', fontSize: 12 } }} axisLine={false} tickLine={false} />
                            <Tooltip content={<SubjectCombinationTooltip />} cursor={{ stroke: '#e5e7eb', strokeWidth: 1 }} />
                            <Legend 
                              verticalAlign="bottom" 
                             height={36} 
                             iconType="circle" 
                             iconSize={10}
                             content={renderGradeSubjectCombinationLegend}
                             wrapperStyle={{ paddingTop: '20px', cursor: 'pointer', fontSize: '12px' }}
                           />
                           <Area hide={!visibleGradeSubjectLines['前10名']} type="monotone" dataKey="top10" name="前10名" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorGradeTop10)" dot={{ r: 4, strokeWidth: 2, fill: '#fff', stroke: '#3b82f6' }} activeDot={{ r: 6 }} />
                           <Area hide={!visibleGradeSubjectLines['前20名']} type="monotone" dataKey="top20" name="前20名" stroke="#10b981" strokeWidth={3} fillOpacity={0} fill="url(#colorGradeTop20)" dot={{ r: 4, strokeWidth: 2, fill: '#fff', stroke: '#10b981' }} activeDot={{ r: 6 }} />
                           <Area hide={!visibleGradeSubjectLines['前50名']} type="monotone" dataKey="top50" name="前50名" stroke="#f97316" strokeWidth={3} fillOpacity={0} fill="url(#colorGradeTop50)" dot={{ r: 4, strokeWidth: 2, fill: '#fff', stroke: '#f97316' }} activeDot={{ r: 6 }} />
                           <Area hide={!visibleGradeSubjectLines['前100名']} type="monotone" dataKey="top100" name="前100名" stroke="#ec4899" strokeWidth={3} fillOpacity={0} fill="url(#colorGradeTop100)" dot={{ r: 4, strokeWidth: 2, fill: '#fff', stroke: '#ec4899' }} activeDot={{ r: 6 }} />
                        </AreaChart>
                     </ResponsiveContainer>
                     <button 
                       className="absolute bottom-0 right-0 text-sm text-primary hover:text-blue-700 font-medium cursor-pointer"
                       onClick={() => setIsGradeSubjectCombinationDetailModalOpen(true)}
                     >查看明细</button>
                  </div>
               </div>
            </div>
            ) : (
            /* Charts Section */
            <div className="grid grid-cols-1 gap-6">
               {/* Grade Analysis Chart */}
               <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-6">
                     <h3 className="text-lg font-bold text-gray-800">年级得分对比分析</h3>
                     <div className="flex items-center space-x-2 text-sm">
                        <span className="text-gray-600">班级：</span>
                        <div className="relative">
                          <select className="border border-gray-300 rounded px-2 py-1 w-24 appearance-none bg-white pr-6 text-xs focus:outline-none focus:border-primary">
                             <option>全部</option>
                             {Array.from({ length: 10 }, (_, i) => (
                               <option key={i + 1}>{i + 1}班</option>
                             ))}
                          </select>
                          <ChevronDown className="w-3 h-3 absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                       </div>
                     </div>
                  </div>
                  <div className="h-80 w-full relative">
                     <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={lineChartData} margin={{ top: 5, right: 30, left: 0, bottom: 50 }}>
                           <CartesianGrid strokeDasharray="3 3" vertical={false} />
                           <XAxis 
                             dataKey="name" 
                             tick={<CustomXAxisTick />} 
                             interval={0} 
                             axisLine={{ stroke: '#e5e7eb' }} 
                             tickLine={false} 
                           />
                           <YAxis label={{ value: '分数', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#666', fontSize: 12 } }} axisLine={false} tickLine={false} />
                           <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#e5e7eb', strokeWidth: 1 }} />
                           <Legend 
                             verticalAlign="bottom" 
                             height={36} 
                             iconType="circle" 
                             wrapperStyle={{ paddingTop: '20px', cursor: 'pointer', fontSize: '12px' }}
                             onClick={(e) => toggleLine(e.value)}
                           />
                           <Line hide={!visibleLines['平均分']} type="monotone" dataKey="avg" name="平均分" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                           <Line hide={!visibleLines['最高分']} type="monotone" dataKey="max" name="最高分" stroke="#10b981" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                           <Line hide={!visibleLines['最低分']} type="monotone" dataKey="min" name="最低分" stroke="#ef4444" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                           <Line hide={!visibleLines['联考排名']} type="monotone" dataKey="rank" name="联考排名" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} yAxisId="right" />
                           <YAxis 
                             yAxisId="right" 
                             orientation="right" 
                             reversed 
                             domain={[1, 15]}
                             ticks={[1, 3, 6, 9, 12]}
                             label={{ value: '排名', angle: 90, position: 'insideRight', style: { textAnchor: 'middle', fill: '#666', fontSize: 12 } }} 
                             axisLine={false} 
                             tickLine={false} 
                           />
                        </LineChart>
                     </ResponsiveContainer>
                     <button 
                       onClick={() => setIsDetailModalOpen(true)}
                       className="absolute bottom-0 right-0 text-sm text-primary hover:text-blue-700 font-medium cursor-pointer"
                     >
                       查看明细
                     </button>
                  </div>
               </div>

               {/* Grade Admission Rate Analysis Chart */}
               <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-6">
                     <h3 className="text-lg font-bold text-gray-800">年级上线率对比分析</h3>
                     <div className="flex items-center space-x-2 text-sm">
                        <span className="text-gray-600">班级：</span>
                        <div className="relative">
                          <select className="border border-gray-300 rounded px-2 py-1 w-24 appearance-none bg-white pr-6 text-xs focus:outline-none focus:border-primary">
                             <option>全部</option>
                             {Array.from({ length: 10 }, (_, i) => (
                               <option key={i + 1}>{i + 1}班</option>
                             ))}
                          </select>
                          <ChevronDown className="w-3 h-3 absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                       </div>
                     </div>
                  </div>
                  <div className="h-80 w-full relative">
                     <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={admissionRateData} margin={{ top: 5, right: 30, left: 0, bottom: 50 }}>
                           <CartesianGrid strokeDasharray="3 3" vertical={false} />
                           <XAxis 
                             dataKey="name" 
                             tick={<CustomXAxisTick />} 
                             interval={0} 
                             axisLine={{ stroke: '#e5e7eb' }} 
                             tickLine={false} 
                           />
                           <YAxis label={{ value: '人数', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#666', fontSize: 12 } }} axisLine={false} tickLine={false} />
                           <Tooltip content={<AdmissionTooltip />} cursor={{ stroke: '#e5e7eb', strokeWidth: 1 }} />
                           <Legend 
                             verticalAlign="bottom" 
                             height={36} 
                             content={renderAdmissionLegend}
                             wrapperStyle={{ paddingTop: '20px' }}
                           />
                           <Line hide={!visibleAdmissionLines['清北+华东五校线']} type="monotone" dataKey="top2" name="清北+华东五校线" stroke="#ef4444" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                           <Line hide={!visibleAdmissionLines['浙大线']} type="monotone" dataKey="zju" name="浙大线" stroke="#f97316" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                           <Line hide={!visibleAdmissionLines['985院校线']} type="monotone" dataKey="985" name="985院校线" stroke="#eab308" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                           <Line hide={!visibleAdmissionLines['211院校线']} type="monotone" dataKey="211" name="211院校线" stroke="#10b981" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                           <Line hide={!visibleAdmissionLines['特控线']} type="monotone" dataKey="special" name="特控线" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                           <Line hide={!visibleAdmissionLines['一段线']} type="monotone" dataKey="first" name="一段线" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                        </LineChart>
                     </ResponsiveContainer>
                     <button 
                       className="absolute bottom-0 right-0 text-sm text-primary hover:text-blue-700 font-medium cursor-pointer"
                       onClick={() => setIsAdmissionDetailModalOpen(true)}
                     >查看明细</button>
                  </div>
               </div>

               {/* Top Students Distribution Comparison Analysis Chart */}
               <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-6">
                     <h3 className="text-lg font-bold text-gray-800">尖子生分布对比分析</h3>
                     <div className="flex items-center space-x-2 text-sm">
                        <span className="text-gray-600">班级：</span>
                        <div className="relative">
                          <select className="border border-gray-300 rounded px-2 py-1 w-24 appearance-none bg-white pr-6 text-xs focus:outline-none focus:border-primary">
                             <option>全部</option>
                             {Array.from({ length: 10 }, (_, i) => (
                               <option key={i + 1}>{i + 1}班</option>
                             ))}
                          </select>
                          <ChevronDown className="w-3 h-3 absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                       </div>
                     </div>
                  </div>
                  <div className="h-80 w-full relative">
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={topStudentsData} margin={{ top: 5, right: 30, left: 0, bottom: 50 }}>
                           <CartesianGrid strokeDasharray="3 3" vertical={false} />
                           <XAxis 
                             dataKey="name" 
                             tick={<CustomXAxisTick />} 
                             interval={0} 
                             axisLine={{ stroke: '#e5e7eb' }} 
                             tickLine={false} 
                           />
                           <YAxis label={{ value: '人数', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#666', fontSize: 12 } }} axisLine={false} tickLine={false} />
                           <Tooltip content={<TopStudentsTooltip />} cursor={{ fill: '#f9fafb' }} />
                           <Legend 
                             verticalAlign="bottom" 
                             height={36} 
                             iconType="circle" 
                             iconSize={10}
                             content={renderTopStudentsLegend}
                             wrapperStyle={{ paddingTop: '20px', cursor: 'pointer', fontSize: '12px' }}
                           />
                           <Bar hide={!visibleTopStudentsLines['前10名']} dataKey="top10" name="前10名" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                           <Bar hide={!visibleTopStudentsLines['前20名']} dataKey="top20" name="前20名" fill="#10b981" radius={[4, 4, 0, 0]} />
                           <Bar hide={!visibleTopStudentsLines['前50名']} dataKey="top50" name="前50名" fill="#f97316" radius={[4, 4, 0, 0]} />
                           <Bar hide={!visibleTopStudentsLines['前100名']} dataKey="top100" name="前100名" fill="#ec4899" radius={[4, 4, 0, 0]} />
                        </BarChart>
                     </ResponsiveContainer>
                     <button 
                       className="absolute bottom-0 right-0 text-sm text-primary hover:text-blue-700 font-medium cursor-pointer"
                       onClick={() => setIsTopStudentsDetailModalOpen(true)}
                     >查看明细</button>
                  </div>
               </div>

               {/* Top Student Subject Combination Analysis Chart */}
               <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-6">
                     <h3 className="text-lg font-bold text-gray-800">尖子生选科组合分析</h3>
                     <div className="flex items-center space-x-2 text-sm">
                        <span className="text-gray-600">班级：</span>
                        <div className="relative">
                          <select className="border border-gray-300 rounded px-2 py-1 w-24 appearance-none bg-white pr-6 text-xs focus:outline-none focus:border-primary">
                             <option>全部</option>
                             {Array.from({ length: 10 }, (_, i) => (
                               <option key={i + 1}>{i + 1}班</option>
                             ))}
                          </select>
                          <ChevronDown className="w-3 h-3 absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                       </div>
                     </div>
                  </div>
                  <div className="h-80 w-full relative">
                     <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={subjectCombinationData} margin={{ top: 5, right: 30, left: 0, bottom: 50 }}>
                           <defs>
                             <linearGradient id="colorTop10" x1="0" y1="0" x2="0" y2="1">
                               <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                               <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                             </linearGradient>
                             <linearGradient id="colorTop20" x1="0" y1="0" x2="0" y2="1">
                               <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                               <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                             </linearGradient>
                             <linearGradient id="colorTop50" x1="0" y1="0" x2="0" y2="1">
                               <stop offset="5%" stopColor="#f97316" stopOpacity={0.1}/>
                               <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                             </linearGradient>
                             <linearGradient id="colorTop100" x1="0" y1="0" x2="0" y2="1">
                               <stop offset="5%" stopColor="#ec4899" stopOpacity={0.1}/>
                               <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                             </linearGradient>
                           </defs>
                           <CartesianGrid strokeDasharray="3 3" vertical={false} />
                           <XAxis 
                             dataKey="name" 
                             interval={0} 
                             axisLine={{ stroke: '#e5e7eb' }} 
                             tickLine={false} 
                             tick={{ fill: '#666', fontSize: 12 }}
                           />
                           <YAxis label={{ value: '人数', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#666', fontSize: 12 } }} axisLine={false} tickLine={false} />
                           <Tooltip content={<SubjectCombinationTooltip />} cursor={{ stroke: '#e5e7eb', strokeWidth: 1 }} />
                           <Legend 
                             verticalAlign="bottom" 
                             height={36} 
                             iconType="circle" 
                             iconSize={10}
                             content={renderSubjectCombinationLegend}
                             wrapperStyle={{ paddingTop: '20px', cursor: 'pointer', fontSize: '12px' }}
                           />
                           <Area hide={!visibleSubjectLines['前10名']} type="monotone" dataKey="top10" name="前10名" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorTop10)" dot={{ r: 4, strokeWidth: 2, fill: '#fff', stroke: '#3b82f6' }} activeDot={{ r: 6 }} />
                           <Area hide={!visibleSubjectLines['前20名']} type="monotone" dataKey="top20" name="前20名" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorTop20)" dot={{ r: 4, strokeWidth: 2, fill: '#fff', stroke: '#10b981' }} activeDot={{ r: 6 }} />
                           <Area hide={!visibleSubjectLines['前50名']} type="monotone" dataKey="top50" name="前50名" stroke="#f97316" strokeWidth={3} fillOpacity={1} fill="url(#colorTop50)" dot={{ r: 4, strokeWidth: 2, fill: '#fff', stroke: '#f97316' }} activeDot={{ r: 6 }} />
                           <Area hide={!visibleSubjectLines['前100名']} type="monotone" dataKey="top100" name="前100名" stroke="#ec4899" strokeWidth={3} fillOpacity={1} fill="url(#colorTop100)" dot={{ r: 4, strokeWidth: 2, fill: '#fff', stroke: '#ec4899' }} activeDot={{ r: 6 }} />
                        </AreaChart>
                     </ResponsiveContainer>
                     <button 
                       className="absolute bottom-0 right-0 text-sm text-primary hover:text-blue-700 font-medium cursor-pointer"
                       onClick={() => setIsSubjectCombinationDetailModalOpen(true)}
                     >查看明细</button>
                  </div>
               </div>
            </div>
            )}
            </>
          )}

            {/* Footer */}
            <div className="flex justify-end mt-8 text-xs text-gray-400">
               版本号：V1.14
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default JointExamReport;
