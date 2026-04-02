import { useECharts } from '../useECharts';
import { resourceHeatmapData } from '../mockData';

export function ResourceHeatmap() {
  const option = {
    tooltip: {
      position: 'top' as const,
      backgroundColor: 'rgba(10,20,50,0.9)', borderColor: 'rgba(100,160,255,0.2)', textStyle: { color: '#c0d0f0', fontSize: 12 },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      formatter: (p: any) => `${resourceHeatmapData.grades[p.data[1]]} · ${resourceHeatmapData.subjects[p.data[0]]}<br/>资源数: <b>${p.data[2]}</b>`,
    },
    grid: { top: 5, right: 5, bottom: 40, left: 50 },
    xAxis: { type: 'category' as const, data: resourceHeatmapData.subjects, splitArea: { show: true }, axisLine: { lineStyle: { color: 'rgba(100,160,255,0.1)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 10 } },
    yAxis: { type: 'category' as const, data: resourceHeatmapData.grades, splitArea: { show: true }, axisLine: { lineStyle: { color: 'rgba(100,160,255,0.1)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 10 } },
    visualMap: {
      min: 20, max: 200, calculable: false, orient: 'horizontal' as const,
      left: 'center', bottom: 2, itemWidth: 10, itemHeight: 60,
      textStyle: { color: 'rgba(160,180,220,0.5)', fontSize: 10 },
      inRange: { color: ['#1e293b', '#1e3a5f', '#2563eb', '#3b82f6', '#60a5fa'] },
    },
    series: [{
      type: 'heatmap' as const,
      data: resourceHeatmapData.data,
      label: { show: true, color: '#fff', fontSize: 9 },
      itemStyle: { borderColor: 'rgba(10,20,50,0.3)', borderWidth: 2, borderRadius: 3 },
    }],
  };
  const chartRef = useECharts(option, []);
  return <div ref={chartRef} className="chart-container" />;
}
