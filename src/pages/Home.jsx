import React from 'react';
import { Link } from 'react-router-dom';
function Home() {
  return (
    <div className="home-page">
      <h1>Welcome to Cybit</h1>
      <p>Your journey to cybersecurity awareness starts here.</p>
      <div className="home-actions">
        <Link to="/modules" className="btn btn-primary">Start Learning</Link>
        <Link to="/dashboard" className="btn btn-secondary">View Dashboard</Link>
      </div>
    </div>
  );
}
export default Home;
