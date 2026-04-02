import { useState } from 'react';
import { alertsData } from '../mockData';

type TabKey = 'academic' | 'teaching' | 'resource';

const tabs: { key: TabKey; label: string }[] = [
  { key: 'academic', label: '学业预警' },
  { key: 'teaching', label: '教学预警' },
  { key: 'resource', label: '资源预警' },
];

export function AlertCenter() {
  const [activeTab, setActiveTab] = useState<TabKey>('academic');
  const alerts = alertsData[activeTab];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="alert-tabs">
        {tabs.map(t => (
          <button
            key={t.key}
            className={`alert-tab ${activeTab === t.key ? 'active' : ''}`}
            onClick={() => setActiveTab(t.key)}
          >
            {t.label}
            <span style={{ marginLeft: 4, fontSize: 11, opacity: 0.5 }}>
              ({alertsData[t.key].length})
            </span>
          </button>
        ))}
      </div>
      <div className="alert-list">
        {alerts.map((a, i) => (
          <div key={i} className="alert-item">
            <div className={`alert-dot ${a.level}`} />
            <div className="alert-info">
              <div className="alert-title-text">{a.title}</div>
              <div className="alert-desc">{a.desc}</div>
            </div>
            <div className="alert-time">{a.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
