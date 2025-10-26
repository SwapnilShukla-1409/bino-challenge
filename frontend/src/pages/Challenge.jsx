import React, { useEffect, useState } from 'react';
import { getActivePrompts } from '../utils/api';
import { Link } from 'react-router-dom';

const Challenge = () => {
  const [prompt, setPrompt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    getActivePrompts()
      .then(res => {
        const prompts = res.data || [];
        if (!prompts.length) {
          setError('No active prompts available.');
          setPrompt(null);
          return;
        }
        const random = prompts[Math.floor(Math.random() * prompts.length)];
        setPrompt(random);
      })
      .catch(err => {
        console.error('Failed to load prompts', err);
        setError('Failed to load prompts. Check the API server.');
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading prompt</div>;
  if (error) return <div className="error">{error}</div>;
  if (!prompt) return <div className="error">No prompt selected.</div>;

  const binoPhone = process.env.REACT_APP_BINO_PHONE || '';
  const waLink = `https://wa.me/${binoPhone.replace(/\s+/g, '')}?text=${encodeURIComponent(
    prompt.text
  )}`;

  return (
    <div className="container">
      <div className="challenge-card">
        <h2>Your Challenge</h2>
        <p>{prompt.text}</p>
        <div>
          <a 
            href={waLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="whatsapp-btn"
          >
            Use Bino via WhatsApp
          </a>
          <Link 
            to={`/upload/${prompt._id}`}
            className="upload-btn"
          >
            I've Completed the Challenge
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Challenge;
