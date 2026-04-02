import { classRankingData } from '../mockData';

export function ClassRankingTable() {
  return (
    <div style={{ overflow: 'auto', flex: 1 }}>
      <table className="data-table">
        <thead>
          <tr>
            <th>排名</th>
            <th>班级</th>
            <th>均分</th>
            <th>上交率</th>
            <th>进步幅度</th>
            <th>活跃度</th>
          </tr>
        </thead>
        <tbody>
          {classRankingData.map((c) => (
            <tr key={c.rank}>
              <td>
                <span className={`rank-num ${c.rank === 1 ? 'top1' : c.rank === 2 ? 'top2' : c.rank === 3 ? 'top3' : 'normal'}`} style={{ display: 'inline-flex' }}>
                  {c.rank}
                </span>
              </td>
              <td>{c.name}</td>
              <td style={{ color: '#60a5fa', fontWeight: 600 }}>{c.avgScore}</td>
              <td>{c.homeworkRate}%</td>
              <td style={{ color: '#34d399' }}>+{c.progress}</td>
              <td>{c.activity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
