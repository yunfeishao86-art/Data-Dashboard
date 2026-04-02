import { warningStudents } from '../mockData';

export function WarningList() {
  return (
    <div className="warning-mini-list">
      {warningStudents.map((s, i) => (
        <div key={i} className="warning-mini-item">
          <span className={`warning-badge ${s.level}`}>
            {s.level === 'high' ? '高' : s.level === 'medium' ? '中' : '低'}
          </span>
          <span style={{ color: '#c0d0f0', flex: 1 }}>{s.name}</span>
          <span style={{ color: 'rgba(160,180,220,0.5)', fontSize: 11 }}>{s.class}</span>
          <span style={{ color: 'rgba(160,180,220,0.5)', fontSize: 11 }}>{s.type}</span>
        </div>
      ))}
    </div>
  );
}
