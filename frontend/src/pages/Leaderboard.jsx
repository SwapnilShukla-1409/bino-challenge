import React, { useEffect, useState } from 'react';
import { getLeaderboard } from '../utils/api';

const Leaderboard = () => {
  const [subs, setSubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    getLeaderboard()
      .then(res => setSubs(res.data))
      .catch(err => {
        console.error('Failed to load leaderboard', err);
        setError('Failed to load leaderboard. Please try again.');
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading leaderboard</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="container">
      <div className="leaderboard">
        <div className="leaderboard-header">
          <h2>Challenge Champions</h2>
          <p>The fastest service bookings through Bino</p>
        </div>
        
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>Badge</th>
              <th>Challenge</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {subs.map(s => (
              <tr key={s._id}>
                <td><strong>{s.badge}</strong></td>
                <td>{s.prompt.text}</td>
                <td>{s.timeTaken} min</td>
                
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Leaderboard;
