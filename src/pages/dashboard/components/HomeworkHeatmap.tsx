import { useECharts } from '../useECharts';
import { homeworkHeatmapData } from '../mockData';

export function HomeworkHeatmap() {
  const option = {
    tooltip: {
      position: 'top' as const,
      backgroundColor: 'rgba(10,20,50,0.9)', borderColor: 'rgba(100,160,255,0.2)', textStyle: { color: '#c0d0f0', fontSize: 12 },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      formatter: (p: any) => `${homeworkHeatmapData.classes[p.data[1]]} ${homeworkHeatmapData.days[p.data[0]]}<br/>上交率: <b>${p.data[2]}%</b>`,
    },
    grid: { top: 5, right: 5, bottom: 30, left: 60 },
    xAxis: { type: 'category' as const, data: homeworkHeatmapData.days, splitArea: { show: true }, axisLine: { lineStyle: { color: 'rgba(100,160,255,0.1)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
    yAxis: { type: 'category' as const, data: homeworkHeatmapData.classes, splitArea: { show: true }, axisLine: { lineStyle: { color: 'rgba(100,160,255,0.1)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
    visualMap: {
      min: 80, max: 100, calculable: false, orient: 'horizontal' as const,
      left: 'center', bottom: 2, itemWidth: 10, itemHeight: 60,
      textStyle: { color: 'rgba(160,180,220,0.5)', fontSize: 10 },
      inRange: { color: ['#1e3a5f', '#1e5a8f', '#2563eb', '#3b82f6', '#60a5fa', '#34d399'] },
    },
    series: [{
      type: 'heatmap' as const,
      data: homeworkHeatmapData.data,
      label: { show: true, color: '#fff', fontSize: 10, formatter: (p: { data: number[] }) => p.data[2] + '%' },
      itemStyle: { borderColor: 'rgba(10,20,50,0.3)', borderWidth: 2, borderRadius: 3 },
    }],
  };
  const chartRef = useECharts(option, []);
  return <div ref={chartRef} className="chart-container" />;
}
