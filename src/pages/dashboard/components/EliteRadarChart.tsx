import { useECharts } from '../useECharts';
import { eliteClassData } from '../mockData';

export function EliteRadarChart() {
  const option = {
    tooltip: { backgroundColor: 'rgba(10,20,50,0.9)', borderColor: 'rgba(100,160,255,0.2)', textStyle: { color: '#c0d0f0', fontSize: 12 } },
    legend: { data: ['拔尖班', '普通班'], textStyle: { color: 'rgba(160,180,220,0.6)', fontSize: 11 }, top: 0, itemWidth: 16, itemHeight: 3 },
    radar: {
      indicator: eliteClassData.dimensions.map(d => ({ name: d, max: 100 })),
      shape: 'polygon' as const,
      axisName: { color: 'rgba(160,180,220,0.6)', fontSize: 11 },
      splitLine: { lineStyle: { color: 'rgba(100,160,255,0.08)' } },
      splitArea: { areaStyle: { color: ['rgba(100,160,255,0.02)', 'rgba(100,160,255,0.04)'] } },
      axisLine: { lineStyle: { color: 'rgba(100,160,255,0.1)' } },
    },
    series: [{
      type: 'radar' as const,
      data: [
        { value: eliteClassData.eliteClass, name: '拔尖班', lineStyle: { color: '#fbbf24', width: 2 }, itemStyle: { color: '#fbbf24' }, areaStyle: { color: 'rgba(251,191,36,0.15)' } },
        { value: eliteClassData.normalClass, name: '普通班', lineStyle: { color: '#60a5fa', width: 2 }, itemStyle: { color: '#60a5fa' }, areaStyle: { color: 'rgba(96,165,250,0.1)' } },
      ],
    }],
  };
  const chartRef = useECharts(option, []);
  return <div ref={chartRef} className="chart-container" />;
}
