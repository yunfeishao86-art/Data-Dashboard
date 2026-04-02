import { prepGroupData } from '../mockData';

export function PrepGroupRanking() {
  return (
    <ul className="rank-list">
      {prepGroupData.map((item, i) => (
        <li key={i} className="rank-item">
          <span className={`rank-num ${i === 0 ? 'top1' : i === 1 ? 'top2' : i === 2 ? 'top3' : 'normal'}`}>
            {i + 1}
          </span>
          <span className="rank-name">{item.name}</span>
          <span className="rank-extra">研讨{item.discussions}次</span>
          <span className="rank-score">{item.score}</span>
        </li>
      ))}
    </ul>
  );
}
