import { useECharts } from '../useECharts';
import { eliteWeaknessData } from '../mockData';

const colors = ['#60a5fa', '#a78bfa', '#34d399'];

export function EliteWeaknessChart() {
  const option = {
    tooltip: { trigger: 'axis' as const, backgroundColor: 'rgba(10,20,50,0.9)', borderColor: 'rgba(100,160,255,0.2)', textStyle: { color: '#c0d0f0', fontSize: 12 } },
    legend: { data: ['陈明辉', '林雨薇', '王子轩'], textStyle: { color: 'rgba(160,180,220,0.6)', fontSize: 11 }, top: 0, itemWidth: 16, itemHeight: 3 },
    grid: { top: 28, right: 15, bottom: 25, left: 40 },
    xAxis: { type: 'category' as const, data: eliteWeaknessData.dimensions, axisLine: { lineStyle: { color: 'rgba(100,160,255,0.1)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
    yAxis: { type: 'value' as const, min: 80, max: 100, axisLine: { show: false }, splitLine: { lineStyle: { color: 'rgba(100,160,255,0.06)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
    series: [
      { name: '陈明辉', type: 'bar' as const, data: eliteWeaknessData.student1, barWidth: 14, itemStyle: { color: colors[0], borderRadius: [3, 3, 0, 0] } },
      { name: '林雨薇', type: 'bar' as const, data: eliteWeaknessData.student2, barWidth: 14, itemStyle: { color: colors[1], borderRadius: [3, 3, 0, 0] } },
      { name: '王子轩', type: 'bar' as const, data: eliteWeaknessData.student3, barWidth: 14, itemStyle: { color: colors[2], borderRadius: [3, 3, 0, 0] } },
    ],
  };
  const chartRef = useECharts(option, []);
  return <div ref={chartRef} className="chart-container" />;
}
