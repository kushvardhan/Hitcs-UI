import React, { useState, useEffect } from 'react';
import './VisualShare.css';

// 1. WEB DEVELOPMENT VISUAL
export const WebDevVisual = () => {
const [code, setCode] = useState(`
import React, { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div style={{
      textAlign: 'center',
      marginTop: '2rem'
    }}>
      <h1>Counter: {count}</h1>
      <button 
        onClick={() => setCount(count + 1)} 
        style={{
          padding: '0.5rem 1rem',
          fontSize: '1rem'
        }}
      >
        Increment
      </button>
    </div>
  );
};

export default Counter;
`);    return (
        <div className="visual-container">
            <div className="visual-header">
                <div className="dot-group">
                    <div className="dot red"></div>
                    <div className="dot yellow"></div>
                    <div className="dot green"></div>
                </div>
                <span style={{fontSize: '12px', color: '#9ca3af'}}>src/App.js</span>
            </div>
            <div className="code-area">
<div className="line-numbers">
  1<br />
  2<br />
  3<br />
  4<br />
  5<br />
  6<br />
  7<br />
  8<br />
  9<br />
  10<br />
  11<br />
  12<br />
</div>
                <textarea 
                    className="code-input" 
                    value={code} 
                    onChange={(e) => setCode(e.target.value)}
                />
            </div>
            <div style={{padding: '10px', background: '#1f2937', color: '#10b981', fontSize: '12px'}}>
                ✔ Build Success: Deployed to Production
            </div>
        </div>
    );
};

// 2. CYBERSECURITY VISUAL
export const CybersecurityVisual = () => (
    <div className="visual-container" style={{borderColor: '#ef4444'}}>
        <div className="visual-header" style={{background: '#7f1d1d'}}>
            <span>Shield Protocol Active</span>
        </div>
        <div className="metrics-grid">
            <div className="metric-card">
                <div className="metric-title">Threat Level</div>
                <div className="metric-value" style={{color: '#10b981'}}>LOW</div>
            </div>
            <div className="metric-card">
                <div className="metric-title">Firewall</div>
                <div className="metric-value">Encrypted</div>
            </div>
        </div>
        <div style={{padding: '15px', fontFamily: 'monospace', fontSize: '11px', color: '#9ca3af'}}>
            [ID 882] Port 80: Connection Blocked <br/>
            [ID 883] SSL Handshake: Verified <br/>
            [ID 884] Scanning for vulnerabilities...
        </div>
    </div>
);

// 3. CLOUD SOLUTIONS VISUAL
export const CloudVisual = () => (
    <div className="visual-container" style={{background: 'linear-gradient(135deg, #1e3a8a, #111827)'}}>
        <div className="metrics-grid" style={{marginTop: '20px'}}>
            <div className="metric-card" style={{gridColumn: 'span 2', textAlign: 'center'}}>
                <div className="metric-title">Server Load</div>
                <div style={{width: '100%', background: '#374151', height: '8px', borderRadius: '4px', margin: '10px 0'}}>
                    <div style={{width: '35%', background: '#3b82f6', height: '100%', borderRadius: '4px'}}></div>
                </div>
                <div className="metric-value">35.2%</div>
            </div>
            <div className="metric-card">
                <div className="metric-title">Uptime</div>
                <div className="metric-value">99.9%</div>
            </div>
            <div className="metric-card">
                <div className="metric-title">Regions</div>
                <div className="metric-value">Global</div>
            </div>
        </div>
    </div>
);

// 4. MOBILE APPS VISUAL
export const MobileAppsVisual = () => (
    <div className="visual-container" style={{display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
        <div style={{width: '140px', height: '280px', border: '6px solid #374151', borderRadius: '24px', position: 'relative', background: '#000'}}>
            <div style={{width: '40px', height: '4px', background: '#374151', margin: '10px auto', borderRadius: '2px'}}></div>
            <div style={{padding: '10px'}}>
                <div style={{height: '20px', background: '#1f2937', marginBottom: '10px'}}></div>
                <div style={{height: '80px', background: '#3b82f6', borderRadius: '8px', marginBottom: '10px'}}></div>
                <div style={{height: '10px', background: '#1f2937', width: '60%'}}></div>
            </div>
        </div>
    </div>
);

// 5. DATA ANALYTICS VISUAL
export const DataAnalyticsVisual = () => {
    const [data] = useState([40, 70, 45, 90, 65]);
    return (
        <div className="visual-container">
            <div className="chart-container">
                {data.map((h, i) => (
                    <div key={i} className="bar" style={{height: `${h}%`, backgroundColor: i === 3 ? '#10b981' : '#3b82f6'}}></div>
                ))}
            </div>
            <div className="metrics-grid">
                <div className="metric-card">
                    <div className="metric-title">Growth</div>
                    <div className="metric-value">+24%</div>
                </div>
                <div className="metric-card">
                    <div className="metric-title">Accuracy</div>
                    <div className="metric-value">98%</div>
                </div>
            </div>
        </div>
    );
};

// 6. IT CONSULTING VISUAL
export const ConsultingVisual = () => (
    <div className="visual-container" style={{padding: '20px'}}>
        <h4 style={{marginBottom: '15px'}}>Strategic Roadmap</h4>
        <div style={{display: 'flex', flexDirection: 'column', gap: '15px'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                <div style={{width: '24px', height: '24px', borderRadius: '50%', background: '#10b981', display: 'flex', justifyContent: 'center', fontSize: '12px'}}>1</div>
                <div style={{flex: 1, height: '2px', background: '#374151'}}></div>
                <span style={{fontSize: '12px'}}>Audit</span>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: '10px', opacity: 0.5}}>
                <div style={{width: '24px', height: '24px', borderRadius: '50%', background: '#3b82f6', display: 'flex', justifyContent: 'center', fontSize: '12px'}}>2</div>
                <div style={{flex: 1, height: '2px', background: '#374151'}}></div>
                <span style={{fontSize: '12px'}}>Strategy</span>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: '10px', opacity: 0.5}}>
                <div style={{width: '24px', height: '24px', borderRadius: '50%', background: '#8b5cf6', display: 'flex', justifyContent: 'center', fontSize: '12px'}}>3</div>
                <div style={{flex: 1, height: '2px', background: '#374151'}}></div>
                <span style={{fontSize: '12px'}}>Scale</span>
            </div>
        </div>
    </div>
);