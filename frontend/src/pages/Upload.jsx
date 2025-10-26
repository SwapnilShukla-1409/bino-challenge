import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { postSubmission } from '../utils/api';

const Upload = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [timeTaken, setTimeTaken] = useState('');
  const [badge, setBadge] = useState('Bronze');
  const [rating, setRating] = useState(5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!timeTaken) return setError('Please enter time taken (in minutes).');
    const r = Number(rating);
    if (!r || r < 1 || r > 5) return setError('Please provide a rating between 1 and 5.');

    const formData = new FormData();
    formData.append('promptId', id);
    formData.append('timeTaken', timeTaken);
    formData.append('badge', badge);
    formData.append('rating', String(r));

    setLoading(true);
    try {
      await postSubmission(formData);
      setSuccess('Submission uploaded successfully!');
      setTimeout(() => navigate('/leaderboard'), 1200);
    } catch (err) {
      console.error(err);
      setError('Failed to upload submission. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="challenge-card">
        <h2>Complete the Challenge</h2>
        <p>Prompt ID: <strong>{id}</strong></p>

        {error && <div className="error">{error}</div>}
        {success && <div className="loading">{success}</div>}

        <form onSubmit={handleSubmit} encType="multipart/form-data">
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Rating (1-5)</label>
            <select value={rating} onChange={e => setRating(e.target.value)} style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #e5e7eb' }}>
              <option value={5}>5 - Excellent</option>
              <option value={4}>4 - Very Good</option>
              <option value={3}>3 - Good</option>
              <option value={2}>2 - Fair</option>
              <option value={1}>1 - Poor</option>
            </select>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Time taken (minutes)</label>
            <input
              type="number"
              value={timeTaken}
              onChange={e => setTimeTaken(e.target.value)}
              min="0"
              style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #e5e7eb' }}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Badge</label>
            <select value={badge} onChange={e => setBadge(e.target.value)} style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #e5e7eb' }}>
              <option>Gold</option>
              <option>Silver</option>
              <option>Bronze</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <button type="submit" className="upload-btn" disabled={loading}>{loading ? 'Submitting…' : "Submit Result"}</button>
            <button type="button" className="btn" onClick={() => navigate(-1)} style={{ background: 'transparent', border: '1px solid #e5e7eb' }}>Go Back</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Upload;
