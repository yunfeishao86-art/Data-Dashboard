import { useECharts } from '../useECharts';
import { progressData } from '../mockData';

export function ProgressChart() {
  const option = {
    tooltip: { trigger: 'axis' as const, backgroundColor: 'rgba(10,20,50,0.9)', borderColor: 'rgba(100,160,255,0.2)', textStyle: { color: '#c0d0f0', fontSize: 12 } },
    legend: { data: ['进步', '稳定', '退步'], textStyle: { color: 'rgba(160,180,220,0.6)', fontSize: 11 }, top: 0, itemWidth: 16, itemHeight: 3 },
    grid: { top: 28, right: 15, bottom: 25, left: 40 },
    xAxis: { type: 'category' as const, data: progressData.categories, axisLine: { lineStyle: { color: 'rgba(100,160,255,0.1)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
    yAxis: { type: 'value' as const, axisLine: { show: false }, splitLine: { lineStyle: { color: 'rgba(100,160,255,0.06)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
    series: [
      { name: '进步', type: 'bar' as const, stack: 'total', data: progressData.advance, itemStyle: { color: '#34d399' }, barWidth: 20, borderRadius: [0, 0, 0, 0] },
      { name: '稳定', type: 'bar' as const, stack: 'total', data: progressData.stable, itemStyle: { color: '#60a5fa' } },
      { name: '退步', type: 'bar' as const, stack: 'total', data: progressData.decline, itemStyle: { color: '#f87171' }, borderRadius: [4, 4, 0, 0] },
    ],
  };
  const chartRef = useECharts(option, []);
  return <div ref={chartRef} className="chart-container" />;
}
