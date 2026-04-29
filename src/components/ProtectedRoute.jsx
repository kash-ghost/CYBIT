import React from 'react';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
  const currentUser = localStorage.getItem('cybit_currentUser');
  
  if (!currentUser) {
    return <Navigate to="/login" />;
  }
  
  return children;
}

export default ProtectedRoute;
