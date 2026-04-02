import { useECharts } from '../useECharts';
import { workloadData } from '../mockData';

export function WorkloadChart() {
  const option = {
    tooltip: { trigger: 'axis' as const, backgroundColor: 'rgba(10,20,50,0.9)', borderColor: 'rgba(100,160,255,0.2)', textStyle: { color: '#c0d0f0', fontSize: 12 } },
    grid: { top: 10, right: 15, bottom: 25, left: 40 },
    xAxis: { type: 'category' as const, data: workloadData.subjects, axisLine: { lineStyle: { color: 'rgba(100,160,255,0.1)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
    yAxis: { type: 'value' as const, name: '分钟', nameTextStyle: { color: 'rgba(160,180,220,0.4)', fontSize: 10 }, axisLine: { show: false }, splitLine: { lineStyle: { color: 'rgba(100,160,255,0.06)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
    series: [
      {
        type: 'bar' as const,
        data: workloadData.durations.map(v => ({
          value: v,
          itemStyle: {
            color: v > workloadData.standard
              ? { type: 'linear' as const, x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#f59e0b' }, { offset: 1, color: '#f59e0b40' }] }
              : { type: 'linear' as const, x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#60a5fa' }, { offset: 1, color: '#60a5fa40' }] },
          },
        })),
        barWidth: 24,
        borderRadius: [4, 4, 0, 0],
        markLine: {
          silent: true,
          symbol: 'none',
          lineStyle: { color: '#f87171', type: 'dashed' as const, width: 1 },
          label: { formatter: '标准线', color: '#f87171', fontSize: 10 },
          data: [{ yAxis: workloadData.standard }],
        },
      },
    ],
  };
  const chartRef = useECharts(option, []);
  return <div ref={chartRef} className="chart-container" />;
}
