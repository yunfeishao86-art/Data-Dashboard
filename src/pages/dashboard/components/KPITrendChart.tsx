import { useECharts } from '../useECharts';
import { kpiTrendData } from '../mockData';

export function KPITrendChart() {
  const option = {
    tooltip: { trigger: 'axis' as const, backgroundColor: 'rgba(10,20,50,0.9)', borderColor: 'rgba(100,160,255,0.2)', textStyle: { color: '#c0d0f0', fontSize: 12 } },
    legend: { data: ['作业上交率', '订正率', '研修参与率'], textStyle: { color: 'rgba(160,180,220,0.6)', fontSize: 10 }, top: 0, itemWidth: 12, itemHeight: 3 },
    grid: { top: 28, right: 15, bottom: 25, left: 40 },
    xAxis: { type: 'category' as const, data: kpiTrendData.months, axisLine: { lineStyle: { color: 'rgba(100,160,255,0.1)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
    yAxis: { type: 'value' as const, min: 65, max: 100, axisLine: { show: false }, splitLine: { lineStyle: { color: 'rgba(100,160,255,0.06)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
    series: [
      { name: '作业上交率', type: 'line' as const, data: kpiTrendData.homeworkRate, smooth: true, lineStyle: { width: 2, color: '#60a5fa' }, itemStyle: { color: '#60a5fa' }, symbol: 'circle', symbolSize: 4 },
      { name: '订正率', type: 'line' as const, data: kpiTrendData.correctionRate, smooth: true, lineStyle: { width: 2, color: '#34d399' }, itemStyle: { color: '#34d399' }, symbol: 'circle', symbolSize: 4 },
      { name: '研修参与率', type: 'line' as const, data: kpiTrendData.trainingRate, smooth: true, lineStyle: { width: 2, color: '#a78bfa' }, itemStyle: { color: '#a78bfa' }, symbol: 'circle', symbolSize: 4 },
    ],
  };
  const chartRef = useECharts(option, []);
  return <div ref={chartRef} className="chart-container" />;
}
