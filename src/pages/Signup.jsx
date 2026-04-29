import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Signup() {
  const [name, setName]=useState('');
  const [email, setEmail]=useState('');
  const [password, setPassword]=useState('');
  const [error, setError]=useState('');
  const navigate=useNavigate();

  const handleSignup=(e)=>{
    e.preventDefault();
    const users=JSON.parse(localStorage.getItem('cybit_users')) || [];
    if (users.find(u=>u.email===email)) {
      setError('Email already exists');
      return;
    }
    const newUser={ name, email, password };
    users.push(newUser);
    localStorage.setItem('cybit_users', JSON.stringify(users));
    localStorage.setItem('cybit_currentUser', JSON.stringify(newUser));
    window.dispatchEvent(new Event("authChange"));
    navigate('/dashboard');
  };
  return (
    <div className="auth-page">
      <h2>Sign Up</h2>
      {error && <p className="error-message">{error}</p>}
      <form onSubmit={handleSignup} className="auth-form">
        <div className="form-group">
          <label>Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button type="submit" className="btn btn-primary">Sign Up</button>
      </form>
      <p>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  );
}
export default Signup;
