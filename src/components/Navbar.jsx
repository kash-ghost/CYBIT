import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar({ darkMode, toggleDarkMode }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('cybit_currentUser')));

  useEffect(() => {
    const handleAuthChange = () => {
      setUser(JSON.parse(localStorage.getItem('cybit_currentUser')));
    };
    window.addEventListener("authChange", handleAuthChange);
    return () => window.removeEventListener("authChange", handleAuthChange);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('cybit_currentUser');
    window.dispatchEvent(new Event("authChange"));
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">Cybit</Link>
      </div>
      <ul className="navbar-nav">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/modules">Modules</Link></li>
        {user && <li><Link to="/ai-learn">AI Learn</Link></li>}
        {user && <li><Link to="/dashboard">Dashboard</Link></li>}
        
        <li>
          <button className="theme-toggle-btn" onClick={toggleDarkMode}>
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </li>

        {user ? (
          <li>
            <button className="btn btn-secondary logout-btn" onClick={handleLogout}>Logout ({user.name})</button>
          </li>
        ) : (
          <li><Link to="/login" className="btn btn-primary login-btn">Login</Link></li>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
