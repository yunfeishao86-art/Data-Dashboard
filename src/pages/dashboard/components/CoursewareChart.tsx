import { useECharts } from '../useECharts';
import { coursewareData } from '../mockData';

export function CoursewareChart() {
  const option = {
    tooltip: { trigger: 'axis' as const, backgroundColor: 'rgba(10,20,50,0.9)', borderColor: 'rgba(100,160,255,0.2)', textStyle: { color: '#c0d0f0', fontSize: 12 } },
    legend: { data: ['上传', '下载'], textStyle: { color: 'rgba(160,180,220,0.6)', fontSize: 11 }, top: 0, itemWidth: 16, itemHeight: 3 },
    grid: { top: 28, right: 15, bottom: 25, left: 40 },
    xAxis: { type: 'category' as const, data: coursewareData.subjects, axisLine: { lineStyle: { color: 'rgba(100,160,255,0.1)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 10, rotate: 30 } },
    yAxis: { type: 'value' as const, axisLine: { show: false }, splitLine: { lineStyle: { color: 'rgba(100,160,255,0.06)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
    series: [
      { name: '上传', type: 'bar' as const, data: coursewareData.uploads, barWidth: 10, itemStyle: { color: '#60a5fa', borderRadius: [3, 3, 0, 0] } },
      { name: '下载', type: 'bar' as const, data: coursewareData.downloads, barWidth: 10, itemStyle: { color: '#a78bfa', borderRadius: [3, 3, 0, 0] } },
    ],
  };
  const chartRef = useECharts(option, []);
  return <div ref={chartRef} className="chart-container" />;
}
