import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
function Dashboard() {
  const [scores,setScores]=useState({});
  const [chartData,setChartData]=useState([]);
  const user=JSON.parse(localStorage.getItem('cybit_currentUser'));
  useEffect(()=>{
    const savedScores=JSON.parse(localStorage.getItem('cybit_scores')) || {};
    setScores(savedScores);
    const data=Object.entries(savedScores).map(([id, data])=>({
      name:data.title,
      score:data.score
    }));
    setChartData(data);
  }, []);
  const scoreEntries=Object.entries(scores);
  return (
    <div className="dashboard-page">
      <h2>Welcome, {user?.name || 'User'}!</h2>
      {scoreEntries.length===0 ? (
        <div className="empty-dashboard">
          <p>You haven't completed any quizzes yet.</p>
          <Link to="/modules" className="btn btn-primary">Go to Modules</Link>
        </div>
      ) : (
        <>
          <div className="chart-container" style={{ width:'100%',height:300,marginBottom:'2rem' }}>
            <h3 style={{ textAlign:'center',marginBottom:'1rem'}}>Your Quiz Scores</h3>
            <ResponsiveContainer>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3"opacity={0.2} />
                <XAxis dataKey="name" stroke="var(--text-color)" />
                <YAxis stroke="var(--text-color)" domain={[0,100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor:'var(--card-bg)', borderColor:'var(--border-color)', color:'var(--text-color)' }}
                  itemStyle={{ color:'var(--text-color)' }}
                />
                <Bar dataKey="score" fill="var(--primary-color)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="scores-list">
            <h3>Completed Modules</h3>
            <table>
              <thead>
                <tr>
                  <th>Module</th>
                  <th>Score</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {scoreEntries.map(([id,data])=>(
                  <tr key={id}>
                    <td>{data.title}</td>
                    <td>{data.score}%</td>
                    <td>
                      <span className={`status-badge ${data.score >= 80 ? 'pass' : 'fail'}`}>
                        {data.score>=80 ? 'Passed' : 'Failed'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
export default Dashboard;
