import { closedLoopData } from '../mockData';

export function ClosedLoopChart() {
  return (
    <div className="closed-loop-row">
      {closedLoopData.map((item, i) => {
        const colors = ['#60a5fa', '#a78bfa', '#34d399'];
        const color = colors[i];
        const r = 20;
        const circ = 2 * Math.PI * r;
        const offset = circ - (circ * item.value) / 100;
        return (
          <div key={i} className="closed-loop-item">
            <svg className="closed-loop-ring" viewBox="0 0 48 48">
              <circle cx="24" cy="24" r={r} fill="none" stroke="rgba(100,160,255,0.08)" strokeWidth="4" />
              <circle cx="24" cy="24" r={r} fill="none" stroke={color} strokeWidth="4"
                strokeDasharray={circ} strokeDashoffset={offset}
                strokeLinecap="round" transform="rotate(-90 24 24)"
                style={{ transition: 'stroke-dashoffset 1s ease' }} />
              <text x="24" y="26" textAnchor="middle" fill={color} fontSize="10" fontWeight="700">
                {item.value}%
              </text>
            </svg>
            <div className="closed-loop-info">
              <div className="closed-loop-label">{item.name}</div>
              <div className="closed-loop-value" style={{ color, fontSize: 18 }}>{item.value}%</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
