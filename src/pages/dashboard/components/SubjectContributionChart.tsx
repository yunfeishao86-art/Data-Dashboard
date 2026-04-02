import { useECharts } from '../useECharts';
import { subjectContributionData } from '../mockData';

const colors = ['#60a5fa', '#a78bfa', '#34d399', '#fbbf24', '#f87171', '#94a3b8'];

export function SubjectContributionChart() {
  const option = {
    tooltip: { trigger: 'axis' as const, backgroundColor: 'rgba(10,20,50,0.9)', borderColor: 'rgba(100,160,255,0.2)', textStyle: { color: '#c0d0f0', fontSize: 12 } },
    legend: { data: subjectContributionData.series.map(s => s.name), textStyle: { color: 'rgba(160,180,220,0.6)', fontSize: 10 }, top: 0, itemWidth: 12, itemHeight: 3 },
    grid: { top: 28, right: 15, bottom: 25, left: 40 },
    xAxis: { type: 'category' as const, data: subjectContributionData.exams, boundaryGap: false, axisLine: { lineStyle: { color: 'rgba(100,160,255,0.1)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
    yAxis: { type: 'value' as const, axisLine: { show: false }, splitLine: { lineStyle: { color: 'rgba(100,160,255,0.06)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
    series: subjectContributionData.series.map((s, i) => ({
      name: s.name, type: 'line' as const, stack: 'total', data: s.data, smooth: true,
      lineStyle: { width: 0 }, showSymbol: false,
      areaStyle: { color: colors[i] + '60' },
      emphasis: { focus: 'series' as const },
    })),
  };
  const chartRef = useECharts(option, []);
  return <div ref={chartRef} className="chart-container" />;
}
