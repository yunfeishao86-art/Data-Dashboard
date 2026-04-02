import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { kpiData } from './mockData';
import { KPICard } from './components/KPICard';
import { GradeTrendChart } from './components/GradeTrendChart';
import { ClassCompareChart } from './components/ClassCompareChart';
import { ProgressChart } from './components/ProgressChart';
import { LongitudinalChart } from './components/LongitudinalChart';
import { ClosedLoopChart } from './components/ClosedLoopChart';
import { HomeworkHeatmap } from './components/HomeworkHeatmap';
import { CorrectionRateChart } from './components/CorrectionRateChart';
import { WorkloadChart } from './components/WorkloadChart';
import { WarningList } from './components/WarningList';
import { TeacherTrainingChart } from './components/TeacherTrainingChart';
import { PrepGroupRanking } from './components/PrepGroupRanking';
import { ContributionRank } from './components/ContributionRank';
import { ResourceHeatmap } from './components/ResourceHeatmap';
import { EliteRadarChart } from './components/EliteRadarChart';
import { TopStudentsList } from './components/TopStudentsList';
import { EliteWeaknessChart } from './components/EliteWeaknessChart';
import { TeacherEfficiencyChart } from './components/TeacherEfficiencyChart';
import { TeacherWorkloadChart } from './components/TeacherWorkloadChart';
import { QuestionBankChart } from './components/QuestionBankChart';
import { CoursewareChart } from './components/CoursewareChart';
import { AlertCenter } from './components/AlertCenter';
import { SubjectRadarChart } from './components/SubjectRadarChart';
import { SubjectContributionChart } from './components/SubjectContributionChart';
import { ClassRankingTable } from './components/ClassRankingTable';
import { SemesterTrendChart } from './components/SemesterTrendChart';
import { KPITrendChart } from './components/KPITrendChart';
import './dashboard.css';

export default function Dashboard() {
  const navigate = useNavigate();
  const [semester, setSemester] = useState('当前学期');
  const [grade, setGrade] = useState('全校');
  const [timeRange, setTimeRange] = useState('本学期');
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  return (
    <div className="dashboard">
      {/* 背景装饰 */}
      <div className="dashboard-bg">
        <div className="bg-circle bg-circle-1" />
        <div className="bg-circle bg-circle-2" />
        <div className="bg-circle bg-circle-3" />
        <div className="bg-grid" />
      </div>

      {/* 顶部标题栏 */}
      <header className="dashboard-header">
        <div className="header-left">
          <button className="back-btn" onClick={() => navigate('/')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          </button>
          <div className="logo-area">
            <div className="logo-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </div>
            <div className="logo-text">
              <h1>数据驾驶舱</h1>
              <span className="logo-sub">启望教育 · 智慧校园管理平台</span>
            </div>
          </div>
        </div>
        <div className="header-filters">
          <select value={semester} onChange={e => setSemester(e.target.value)} className="filter-select">
            <option>当前学期</option><option>上一学期</option><option>本学年</option>
          </select>
          <select value={grade} onChange={e => setGrade(e.target.value)} className="filter-select">
            <option>全校</option><option>初一</option><option>初二</option><option>初三</option><option>高一</option><option>高二</option><option>高三</option>
          </select>
          <select value={timeRange} onChange={e => setTimeRange(e.target.value)} className="filter-select">
            <option>本学期</option><option>本周</option><option>本月</option><option>本学年</option>
          </select>
          <button className={`refresh-btn ${refreshing ? 'spinning' : ''}`} onClick={handleRefresh}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 4v6h6M23 20v-6h-6"/><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"/></svg>
            刷新数据
          </button>
        </div>
        <div className="header-time">
          {new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })}
        </div>
      </header>

      {/* KPI卡片区 */}
      <section className="kpi-section">
        {kpiData.map((item, i) => (
          <KPICard key={i} data={item} index={i} />
        ))}
      </section>

      {/* 主内容区 */}
      <main className="dashboard-main">
        {/* 第一行：学情精准诊断 + 教学过程质量 */}
        <div className="dashboard-row row-2col">
          <div className="panel panel-large">
            <div className="panel-header">
              <div className="panel-title">
                <span className="panel-icon">&#x1F4CA;</span>
                学情精准诊断
              </div>
              <div className="panel-tabs">
                <span className="tab active">成绩趋势</span>
                <span className="tab">班级对比</span>
                <span className="tab">进退步</span>
              </div>
            </div>
            <div className="panel-body panel-grid-2x2">
              <div className="sub-panel">
                <div className="sub-title">年级成绩趋势</div>
                <GradeTrendChart />
              </div>
              <div className="sub-panel">
                <div className="sub-title">班级平均分对比</div>
                <ClassCompareChart />
              </div>
              <div className="sub-panel">
                <div className="sub-title">进退步统计</div>
                <ProgressChart />
              </div>
              <div className="sub-panel">
                <div className="sub-title">本届vs往届对比</div>
                <LongitudinalChart />
              </div>
            </div>
            <div className="panel-footer">
              <div className="sub-title" style={{ marginBottom: 8 }}>测-诊-练闭环数据</div>
              <ClosedLoopChart />
            </div>
          </div>

          <div className="panel panel-large">
            <div className="panel-header">
              <div className="panel-title">
                <span className="panel-icon">&#x1F4DD;</span>
                教学过程质量分析
              </div>
            </div>
            <div className="panel-body panel-grid-2x2">
              <div className="sub-panel">
                <div className="sub-title">作业上交率热力图</div>
                <HomeworkHeatmap />
              </div>
              <div className="sub-panel">
                <div className="sub-title">作业订正率对比</div>
                <CorrectionRateChart />
              </div>
              <div className="sub-panel">
                <div className="sub-title">作业负担监测</div>
                <WorkloadChart />
              </div>
              <div className="sub-panel">
                <div className="sub-title">学习习惯预警</div>
                <WarningList />
              </div>
            </div>
          </div>
        </div>

        {/* 第二行：校本教研 + 拔尖创新人才 */}
        <div className="dashboard-row row-2col">
          <div className="panel panel-large">
            <div className="panel-header">
              <div className="panel-title">
                <span className="panel-icon">&#x1F4DA;</span>
                校本教研分析
              </div>
            </div>
            <div className="panel-body panel-grid-2x2">
              <div className="sub-panel">
                <div className="sub-title">教师研修参与度</div>
                <TeacherTrainingChart />
              </div>
              <div className="sub-panel">
                <div className="sub-title">备课组活跃度</div>
                <PrepGroupRanking />
              </div>
              <div className="sub-panel">
                <div className="sub-title">研修贡献度TOP10</div>
                <ContributionRank />
              </div>
              <div className="sub-panel">
                <div className="sub-title">资源分布均衡度</div>
                <ResourceHeatmap />
              </div>
            </div>
          </div>

          <div className="panel panel-large">
            <div className="panel-header">
              <div className="panel-title">
                <span className="panel-icon">&#x1F31F;</span>
                拔尖创新人才培养
              </div>
            </div>
            <div className="panel-body panel-grid-2x2">
              <div className="sub-panel">
                <div className="sub-title">拔尖班vs普通班</div>
                <EliteRadarChart />
              </div>
              <div className="sub-panel">
                <div className="sub-title">尖子生综合排名TOP10</div>
                <TopStudentsList />
              </div>
              <div className="sub-panel span-2">
                <div className="sub-title">尖子生薄弱学科分析</div>
                <EliteWeaknessChart />
              </div>
            </div>
          </div>
        </div>

        {/* 第三行：教师效能 + 资源统计 + 预警中心 */}
        <div className="dashboard-row row-3col">
          <div className="panel">
            <div className="panel-header">
              <div className="panel-title">
                <span className="panel-icon">&#x1F468;&#x200D;&#x1F3EB;</span>
                教师效能分析
              </div>
            </div>
            <div className="panel-body panel-stack">
              <div className="sub-panel">
                <div className="sub-title">教学质量排行</div>
                <TeacherEfficiencyChart />
              </div>
              <div className="sub-panel">
                <div className="sub-title">工作负荷分析</div>
                <TeacherWorkloadChart />
              </div>
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <div className="panel-title">
                <span className="panel-icon">&#x1F4C1;</span>
                资源使用统计
              </div>
            </div>
            <div className="panel-body panel-stack">
              <div className="sub-panel">
                <div className="sub-title">题库使用情况</div>
                <QuestionBankChart />
              </div>
              <div className="sub-panel">
                <div className="sub-title">课件资源使用</div>
                <CoursewareChart />
              </div>
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <div className="panel-title">
                <span className="panel-icon">&#x26A0;&#xFE0F;</span>
                预警中心
              </div>
            </div>
            <div className="panel-body">
              <AlertCenter />
            </div>
          </div>
        </div>

        {/* 第四行：学科对比 + 班级对比 + 历史趋势 */}
        <div className="dashboard-row row-3col">
          <div className="panel">
            <div className="panel-header">
              <div className="panel-title">
                <span className="panel-icon">&#x1F4D0;</span>
                学科对比分析
              </div>
            </div>
            <div className="panel-body panel-stack">
              <div className="sub-panel">
                <div className="sub-title">各学科成绩雷达图</div>
                <SubjectRadarChart />
              </div>
              <div className="sub-panel">
                <div className="sub-title">学科贡献度分析</div>
                <SubjectContributionChart />
              </div>
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <div className="panel-title">
                <span className="panel-icon">&#x1F3C6;</span>
                班级横向对比
              </div>
            </div>
            <div className="panel-body">
              <ClassRankingTable />
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <div className="panel-title">
                <span className="panel-icon">&#x1F4C8;</span>
                历史趋势分析
              </div>
            </div>
            <div className="panel-body panel-stack">
              <div className="sub-panel">
                <div className="sub-title">学期成绩趋势</div>
                <SemesterTrendChart />
              </div>
              <div className="sub-panel">
                <div className="sub-title">关键指标趋势</div>
                <KPITrendChart />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
