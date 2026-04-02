import { useECharts } from '../useECharts';
import { correctionRateData } from '../mockData';

export function CorrectionRateChart() {
  const option = {
    tooltip: { trigger: 'axis' as const, backgroundColor: 'rgba(10,20,50,0.9)', borderColor: 'rgba(100,160,255,0.2)', textStyle: { color: '#c0d0f0', fontSize: 12 } },
    grid: { top: 10, right: 15, bottom: 25, left: 40 },
    xAxis: { type: 'category' as const, data: correctionRateData.classes, axisLine: { lineStyle: { color: 'rgba(100,160,255,0.1)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
    yAxis: { type: 'value' as const, min: 65, max: 100, axisLine: { show: false }, splitLine: { lineStyle: { color: 'rgba(100,160,255,0.06)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
    series: [{
      type: 'bar' as const,
      data: correctionRateData.rates.map(v => ({
        value: v,
        itemStyle: {
          color: v < 75
            ? { type: 'linear' as const, x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#f87171' }, { offset: 1, color: '#f8717140' }] }
            : { type: 'linear' as const, x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#34d399' }, { offset: 1, color: '#34d39940' }] },
        },
      })),
      barWidth: 16,
      borderRadius: [4, 4, 0, 0],
    }],
  };
  const chartRef = useECharts(option, []);
  return <div ref={chartRef} className="chart-container" />;
}
