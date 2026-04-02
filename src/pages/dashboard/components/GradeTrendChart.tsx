import { useECharts } from '../useECharts';
import { gradeTrendData } from '../mockData';

const colors = ['#60a5fa', '#a78bfa', '#34d399', '#fbbf24', '#f87171', '#38bdf8'];

export function GradeTrendChart() {
  const option = {
    tooltip: { trigger: 'axis' as const, backgroundColor: 'rgba(10,20,50,0.9)', borderColor: 'rgba(100,160,255,0.2)', textStyle: { color: '#c0d0f0', fontSize: 12 } },
    legend: { data: gradeTrendData.series.map(s => s.name), textStyle: { color: 'rgba(160,180,220,0.6)', fontSize: 11 }, top: 0, itemWidth: 16, itemHeight: 3 },
    grid: { top: 30, right: 15, bottom: 25, left: 40 },
    xAxis: { type: 'category' as const, data: gradeTrendData.exams, axisLine: { lineStyle: { color: 'rgba(100,160,255,0.1)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
    yAxis: { type: 'value' as const, min: 65, axisLine: { show: false }, splitLine: { lineStyle: { color: 'rgba(100,160,255,0.06)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
    series: gradeTrendData.series.map((s, i) => ({
      name: s.name, type: 'line' as const, data: s.data, smooth: true,
      lineStyle: { width: 2, color: colors[i] },
      itemStyle: { color: colors[i] },
      symbol: 'circle', symbolSize: 4,
      areaStyle: { color: { type: 'linear' as const, x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: colors[i] + '20' }, { offset: 1, color: colors[i] + '00' }] } },
    })),
  };
  const chartRef = useECharts(option, []);
  return <div ref={chartRef} className="chart-container" />;
}
