import { useECharts } from '../useECharts';
import { teacherTrainingData } from '../mockData';

export function TeacherTrainingChart() {
  const option = {
    tooltip: { trigger: 'axis' as const, backgroundColor: 'rgba(10,20,50,0.9)', borderColor: 'rgba(100,160,255,0.2)', textStyle: { color: '#c0d0f0', fontSize: 12 } },
    legend: { data: ['参与人数', '研修时长(h)'], textStyle: { color: 'rgba(160,180,220,0.6)', fontSize: 11 }, top: 0, itemWidth: 16, itemHeight: 3 },
    grid: { top: 28, right: 50, bottom: 25, left: 40 },
    xAxis: { type: 'category' as const, data: teacherTrainingData.months, axisLine: { lineStyle: { color: 'rgba(100,160,255,0.1)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
    yAxis: [
      { type: 'value' as const, name: '人数', nameTextStyle: { color: 'rgba(160,180,220,0.4)', fontSize: 10 }, axisLine: { show: false }, splitLine: { lineStyle: { color: 'rgba(100,160,255,0.06)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
      { type: 'value' as const, name: '时长', nameTextStyle: { color: 'rgba(160,180,220,0.4)', fontSize: 10 }, axisLine: { show: false }, splitLine: { show: false }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
    ],
    series: [
      { name: '参与人数', type: 'bar' as const, data: teacherTrainingData.participants, barWidth: 16, borderRadius: [4, 4, 0, 0], itemStyle: { color: { type: 'linear' as const, x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#60a5fa' }, { offset: 1, color: '#60a5fa40' }] } } },
      { name: '研修时长(h)', type: 'line' as const, yAxisIndex: 1, data: teacherTrainingData.hours, smooth: true, lineStyle: { width: 2, color: '#a78bfa' }, itemStyle: { color: '#a78bfa' }, symbol: 'circle', symbolSize: 5 },
    ],
  };
  const chartRef = useECharts(option, []);
  return <div ref={chartRef} className="chart-container" />;
}
