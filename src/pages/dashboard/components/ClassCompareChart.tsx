import { useECharts } from '../useECharts';
import { classCompareData } from '../mockData';

export function ClassCompareChart() {
  const maxScore = Math.max(...classCompareData.scores);
  const option = {
    tooltip: { trigger: 'axis' as const, backgroundColor: 'rgba(10,20,50,0.9)', borderColor: 'rgba(100,160,255,0.2)', textStyle: { color: '#c0d0f0', fontSize: 12 } },
    grid: { top: 10, right: 30, bottom: 25, left: 40 },
    xAxis: { type: 'category' as const, data: classCompareData.classes, axisLine: { lineStyle: { color: 'rgba(100,160,255,0.1)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
    yAxis: { type: 'value' as const, min: 75, axisLine: { show: false }, splitLine: { lineStyle: { color: 'rgba(100,160,255,0.06)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
    series: [{
      type: 'bar' as const,
      data: classCompareData.scores.map(v => ({
        value: v,
        itemStyle: {
          color: v === maxScore
            ? { type: 'linear' as const, x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#fbbf24' }, { offset: 1, color: '#f59e0b80' }] }
            : { type: 'linear' as const, x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#60a5fa' }, { offset: 1, color: '#60a5fa40' }] },
        },
      })),
      barWidth: 16,
      borderRadius: [4, 4, 0, 0],
    }],
  };
  const chartRef = useECharts(option, []);
  return <div ref={chartRef} className="chart-container" />;
}
