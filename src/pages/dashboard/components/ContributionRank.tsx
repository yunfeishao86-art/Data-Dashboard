import { contributionRankData } from '../mockData';

export function ContributionRank() {
  const maxScore = contributionRankData[0].score;
  return (
    <ul className="rank-list">
      {contributionRankData.map((item, i) => (
        <li key={i} className="rank-item">
          <span className={`rank-num ${i === 0 ? 'top1' : i === 1 ? 'top2' : i === 2 ? 'top3' : 'normal'}`}>
            {i + 1}
          </span>
          <span className="rank-name">{item.name}</span>
          <span className="rank-extra">{item.subject}</span>
          <div className="progress-bar-wrap" style={{ maxWidth: 80 }}>
            <div
              className="progress-bar-fill"
              style={{
                width: `${(item.score / maxScore) * 100}%`,
                background: i < 3 ? 'linear-gradient(90deg, #f59e0b, #fbbf24)' : 'linear-gradient(90deg, #60a5fa, #38bdf8)',
              }}
            />
          </div>
          <span className="rank-score">{item.score}</span>
        </li>
      ))}
    </ul>
  );
}
