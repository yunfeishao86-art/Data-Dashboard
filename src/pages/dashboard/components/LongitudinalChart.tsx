import { useECharts } from '../useECharts';
import { longitudinalData } from '../mockData';

export function LongitudinalChart() {
  const option = {
    tooltip: { trigger: 'axis' as const, backgroundColor: 'rgba(10,20,50,0.9)', borderColor: 'rgba(100,160,255,0.2)', textStyle: { color: '#c0d0f0', fontSize: 12 } },
    legend: { data: ['本届', '往届'], textStyle: { color: 'rgba(160,180,220,0.6)', fontSize: 11 }, top: 0, itemWidth: 16, itemHeight: 3 },
    grid: { top: 28, right: 15, bottom: 25, left: 40 },
    xAxis: { type: 'category' as const, data: longitudinalData.exams, axisLine: { lineStyle: { color: 'rgba(100,160,255,0.1)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
    yAxis: { type: 'value' as const, min: 72, axisLine: { show: false }, splitLine: { lineStyle: { color: 'rgba(100,160,255,0.06)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
    series: [
      { name: '本届', type: 'line' as const, data: longitudinalData.current, smooth: true, lineStyle: { width: 2, color: '#60a5fa' }, itemStyle: { color: '#60a5fa' }, symbol: 'circle', symbolSize: 6, areaStyle: { color: { type: 'linear' as const, x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#60a5fa20' }, { offset: 1, color: '#60a5fa00' }] } } },
      { name: '往届', type: 'line' as const, data: longitudinalData.previous, smooth: true, lineStyle: { width: 2, color: '#a78bfa', type: 'dashed' as const }, itemStyle: { color: '#a78bfa' }, symbol: 'diamond', symbolSize: 6 },
    ],
  };
  const chartRef = useECharts(option, []);
  return <div ref={chartRef} className="chart-container" />;
}
