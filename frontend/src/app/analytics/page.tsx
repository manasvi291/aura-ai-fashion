'use client';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid, Legend } from 'recharts';
import { Activity, TrendingUp } from 'lucide-react';

const barData = [
  { name: 'Gen-Z Street', count: 18 },
  { name: 'Y2K Vintage', count: 15 },
  { name: 'Athleisure', count: 12 },
  { name: 'Traditional', count: 8 },
  { name: 'Formal', count: 4 },
];

const lineData = [
  { week: 'Week 1', 'Gen-Z Street': 4, 'Traditional': 2 },
  { week: 'Week 2', 'Gen-Z Street': 5, 'Traditional': 3 },
  { week: 'Week 3', 'Gen-Z Street': 7, 'Traditional': 1 },
  { week: 'Week 4', 'Gen-Z Street': 9, 'Traditional': 4 },
];

export default function Analytics() {
  return (
    <div className="fade-in">
      <h1 className="heading-xl text-center" style={{ marginBottom: '1rem', fontSize: '3rem' }}>
        Style <span className="text-gradient">Analytics</span>
      </h1>
      <p className="text-center text-lead" style={{ margin: '0 auto 3rem auto' }}>
        Track your wardrobe evolution and AI style suggestions over time.
      </p>

      <div className="grid-2">
        {/* Bar Chart Panel */}
        <div className="glass-panel text-left">
          <h2 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity className="text-gradient" /> Top Vibes Suggested (Last 30 Days)
          </h2>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <YAxis stroke="var(--text-secondary)" fontSize={12} />
                <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={12} tick={{ fill: 'var(--text-secondary)' }} />
                <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: '8px' }} />
                <Bar dataKey="count" fill="var(--accent-color)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Line Chart Panel */}
        <div className="glass-panel text-left">
          <h2 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <TrendingUp className="text-gradient" /> Weekly Shift in Key Aesthetics
          </h2>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <LineChart data={lineData} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                <XAxis dataKey="week" stroke="var(--text-secondary)" fontSize={12} />
                <YAxis stroke="var(--text-secondary)" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: '8px' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: '10px' }} />
                <Line type="monotone" dataKey="Gen-Z Street" stroke="#6366f1" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="Traditional" stroke="#34d399" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      {/* Suggestions Next Week */}
      <div className="glass-panel" style={{ marginTop: '2rem', textAlign: 'left' }}>
          <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Algorithm Prediction for Next Week:</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
             Based on the steady upward trend of <strong>Gen-Z Streetwear</strong> in your recent scans (+22% vs last month), the AI will bias your upcoming <strong>Weekly Picks</strong> toward oversized silhouettes and drop-shoulder tops. Traditional wear is seeing specialized spikes during weekends, so the algorithm will reserve ethnic curation for Friday/Saturday drops.
          </p>
      </div>
    </div>
  );
}
