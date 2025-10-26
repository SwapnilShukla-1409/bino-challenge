import React, { useEffect, useState } from 'react';
import { getStats } from '../utils/api';

const StatCard = ({ title, value, subtitle }) => (
  <div style={{ background: '#fff', padding: '1.25rem', borderRadius: 8, boxShadow: '0 4px 12px rgba(0,0,0,0.06)', flex: 1 }}>
    <div style={{ fontSize: '0.9rem', color: '#6b7280' }}>{title}</div>
    <div style={{ fontSize: '1.75rem', fontWeight: 700, marginTop: '0.5rem' }}>{value}</div>
    {subtitle && <div style={{ marginTop: '0.5rem', color: '#9ca3af' }}>{subtitle}</div>}
  </div>
);

const Analysis = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    getStats()
      .then(res => setStats(res.data))
      .catch(err => {
        console.error(err);
        setError('Failed to load stats');
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading stats</div>;
  if (error) return <div className="error">{error}</div>;

  const { total, avgRating, avgTime, badges, topPrompts } = stats || {};

  return (
    <div className="container">
      <h2 style={{ marginBottom: '1rem' }}>Submissions Analysis</h2>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <StatCard title="Total Submissions" value={total || 0} />
        <StatCard title="Average Rating" value={avgRating ? avgRating.toFixed(2) : '0.00'} />
        <StatCard title="Average Time (min)" value={avgTime ? avgTime.toFixed(1) : '0.0'} />
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, background: '#fff', padding: '1rem', borderRadius: 8, boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}>
          <h3 style={{ marginBottom: '0.5rem' }}>Badge distribution</h3>
          <ul>
            {badges && badges.length ? badges.map(b => (
              <li key={b._id}>{b._id || 'Unknown'} — {b.count}</li>
            )) : <li>No data</li>}
          </ul>
        </div>

        <div style={{ flex: 2, background: '#fff', padding: '1rem', borderRadius: 8, boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}>
          <h3 style={{ marginBottom: '0.5rem' }}>Top Prompts</h3>
          <ol>
            {topPrompts && topPrompts.length ? topPrompts.map(p => (
              <li key={p._id}>{p.prompt && p.prompt.text ? p.prompt.text : 'Unknown prompt'} — {p.count}</li>
            )) : <li>No data</li>}
          </ol>
        </div>
      </div>
    </div>
  );
};

export default Analysis;
