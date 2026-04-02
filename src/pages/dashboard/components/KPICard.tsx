interface KPICardProps {
  data: { label: string; value: number; unit: string; trend: number; icon: string };
  index: number;
}

const iconMap: Record<string, string> = {
  student: '👨‍🎓',
  teacher: '👩‍🏫',
  exam: '📝',
  homework: '📋',
  resource: '📚',
  activity: '🔥',
  star: '⭐',
  warning: '🔔',
};

export function KPICard({ data }: KPICardProps) {
  const trendClass = data.trend > 0 ? 'up' : data.trend < 0 ? 'down' : 'stable';
  const trendIcon = data.trend > 0 ? '↑' : data.trend < 0 ? '↓' : '—';

  return (
    <div className="kpi-card">
      <div className="kpi-icon">{iconMap[data.icon] || '📊'}</div>
      <div className="kpi-label">{data.label}</div>
      <div className="kpi-value">
        {data.value.toLocaleString()}
        <span className="kpi-unit">{data.unit}</span>
      </div>
      {data.trend !== 0 && (
        <div className={`kpi-trend ${trendClass}`}>
          {trendIcon} {Math.abs(data.trend)}%
        </div>
      )}
    </div>
  );
}
