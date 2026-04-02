import { topStudentsData } from '../mockData';

export function TopStudentsList() {
  return (
    <ul className="rank-list">
      {topStudentsData.map((s) => (
        <li key={s.rank} className="rank-item">
          <span className={`rank-num ${s.rank === 1 ? 'top1' : s.rank === 2 ? 'top2' : s.rank === 3 ? 'top3' : 'normal'}`}>
            {s.rank}
          </span>
          <span className="rank-name">{s.name}</span>
          <span className="rank-extra">{s.class}</span>
          <span className="rank-score">{s.total}</span>
          <span className={`trend-arrow ${s.trend}`}>
            {s.trend === 'up' ? '↑' : s.trend === 'down' ? '↓' : '—'}
          </span>
        </li>
      ))}
    </ul>
  );
}
