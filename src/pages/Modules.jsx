import React from 'react';
import { Link } from 'react-router-dom';
import { modulesData } from '../data/modules';
function Modules() {
  return (
    <div className="modules-page">
      <h2>Learning Modules</h2>
      <div className="modules-grid">
        {modulesData.map((module) => (
          <div key={module.id} className="module-card">
            <h3>{module.title}</h3>
            <p>{module.description}</p>
            <Link to={`/quiz/${module.id}`} className="btn btn-primary">Take Quiz</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Modules;
