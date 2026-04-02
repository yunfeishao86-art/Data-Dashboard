import { useECharts } from '../useECharts';
import { teacherEfficiencyData } from '../mockData';

export function TeacherEfficiencyChart() {
  const option = {
    tooltip: { backgroundColor: 'rgba(10,20,50,0.9)', borderColor: 'rgba(100,160,255,0.2)', textStyle: { color: '#c0d0f0', fontSize: 12 } },
    grid: { top: 10, right: 15, bottom: 25, left: 60 },
    xAxis: { type: 'value' as const, min: 80, max: 100, axisLine: { show: false }, splitLine: { lineStyle: { color: 'rgba(100,160,255,0.06)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
    yAxis: {
      type: 'category' as const,
      data: teacherEfficiencyData.map(t => t.name),
      axisLine: { lineStyle: { color: 'rgba(100,160,255,0.1)' } },
      axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 },
      inverse: true,
    },
    series: [{
      type: 'bar' as const,
      data: teacherEfficiencyData.map((t, i) => ({
        value: t.avgScore,
        itemStyle: {
          color: { type: 'linear' as const, x: 0, y: 0, x2: 1, y2: 0, colorStops: [{ offset: 0, color: i < 3 ? '#fbbf24' : '#60a5fa' }, { offset: 1, color: i < 3 ? '#fbbf2440' : '#60a5fa40' }] },
          borderRadius: [0, 4, 4, 0],
        },
      })),
      barWidth: 16,
      label: { show: true, position: 'right' as const, color: 'rgba(160,180,220,0.6)', fontSize: 11 },
    }],
  };
  const chartRef = useECharts(option, []);
  return <div ref={chartRef} className="chart-container" />;
}
