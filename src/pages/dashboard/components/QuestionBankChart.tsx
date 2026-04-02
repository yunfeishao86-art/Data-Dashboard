import { useECharts } from '../useECharts';
import { questionBankData } from '../mockData';

export function QuestionBankChart() {
  const option = {
    tooltip: { trigger: 'axis' as const, backgroundColor: 'rgba(10,20,50,0.9)', borderColor: 'rgba(100,160,255,0.2)', textStyle: { color: '#c0d0f0', fontSize: 12 } },
    grid: { top: 10, right: 15, bottom: 55, left: 40 },
    xAxis: { type: 'category' as const, data: questionBankData.months, axisLine: { lineStyle: { color: 'rgba(100,160,255,0.1)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
    yAxis: { type: 'value' as const, axisLine: { show: false }, splitLine: { lineStyle: { color: 'rgba(100,160,255,0.06)' } }, axisLabel: { color: 'rgba(160,180,220,0.5)', fontSize: 11 } },
    series: [
      {
        type: 'line' as const, data: questionBankData.paperCount, smooth: true,
        lineStyle: { width: 2, color: '#60a5fa' }, itemStyle: { color: '#60a5fa' }, symbol: 'circle', symbolSize: 5,
        areaStyle: { color: { type: 'linear' as const, x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#60a5fa20' }, { offset: 1, color: '#60a5fa00' }] } },
      },
    ],
    graphic: [{
      type: 'group' as const,
      left: 'center',
      bottom: 10,
      children: [
        { type: 'text' as const, style: { text: `自建题 ${questionBankData.selfBuilt}%  |  平台题 ${questionBankData.platform}%`, fill: 'rgba(160,180,220,0.5)', fontSize: 11 } },
      ],
    }],
  };
  const chartRef = useECharts(option, []);
  return <div ref={chartRef} className="chart-container" />;
}
