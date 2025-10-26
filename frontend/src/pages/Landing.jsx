import React from 'react';
import { Link } from 'react-router-dom';

const Landing = () => (
  <div className="hero">
    <h1>Challenge the Bino Bot</h1>
    <p>Experience lightning-fast service bookings with Bino. Ready to put our AI assistant to the test?</p>
    <Link to="/challenge" className="btn btn-primary">Start the Challenge</Link>
  </div>
);

export default Landing;
