import { useECharts } from '../useECharts';
import { teacherWorkloadData } from '../mockData';

export function TeacherWorkloadChart() {
  const option = {
    tooltip: { trigger: 'axis' as const, backgroundColor: 'rgba(10,20,50,0.9)', borderColor: 'rgba(100,160,255,0.2)', textStyle: { color: '#c0d0f0', fontSize: 12 } },
    legend: { data: ['批改', '备课', '研修'], textStyle: { color: 'rgba(160,180,220,0.6)', fontSize: 11 }, top: 0, itemWidth: 16, itemHeight: 3 },
    grid: { top: 28, right: 15, bottom: 25, left: 55 },
    xAxis: { type: 'value' as const, name: '小时/周', nameTextStyle: { color: 'rgba(160,180,220,0.4)', fontSize: 10 }, axisLine: { show: false }, splitLine: { lineStyle: { color: 'rgba(100,160,255,0.06)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
    yAxis: { type: 'category' as const, data: teacherWorkloadData.names, axisLine: { lineStyle: { color: 'rgba(100,160,255,0.1)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
    series: [
      { name: '批改', type: 'bar' as const, stack: 'total', data: teacherWorkloadData.grading, itemStyle: { color: '#60a5fa' }, barWidth: 14 },
      { name: '备课', type: 'bar' as const, stack: 'total', data: teacherWorkloadData.prep, itemStyle: { color: '#a78bfa' } },
      { name: '研修', type: 'bar' as const, stack: 'total', data: teacherWorkloadData.training, itemStyle: { color: '#34d399', borderRadius: [0, 4, 4, 0] } },
    ],
  };
  const chartRef = useECharts(option, []);
  return <div ref={chartRef} className="chart-container" />;
}
