import React, { useState } from 'react';
function AiLearn() {
  const [topic, setTopic]=useState('');
  const [response, setResponse]=useState('');
  const [loading, setLoading]=useState(false);
  const [error, setError]=useState('');
  const handleAskAi=async()=>{
    if (!topic.trim()) {
      setError('Please enter a topic first.');
      return;
    }
    setError('');
    setResponse('');
    setLoading(true);
    const apiKey=import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      setError('Something went wrong (API key missing). Did you add VITE_GEMINI_API_KEY to your .env file?');
      setLoading(false);
      return;
    }
    const prompt="Explain this cybersecurity topic in simple beginner-friendly terms: " + topic;
    try {
      const res=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
        method:'POST',
        headers:{
          'Content-Type':'application/json'
        },
        body:JSON.stringify({
          contents:[{
            parts:[{
              text:prompt
            }]
          }]
        })
      });
      if (!res.ok) {
        throw new Error('API failed');
      }
      const data = await res.json();
      const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response from AI.';
      setResponse(aiText);
    } catch(err) {
      setError('Something went wrong. Make sure your API key is valid.');
      console.error(err);
    } finally{
      setLoading(false);
    }
  };
  return (
    <div className="ai-learn-page" style={{padding:'2rem',backgroundColor:'var(--card-bg)',borderRadius:'8px',boxShadow:'0 2px 4px rgba(0,0,0,0.1)' }}>
      <h2 style={{marginBottom:'1rem',color:'var(--primary-color)'}}>AI Learn</h2>
      <p style={{marginBottom:'1.5rem',fontSize:'1.1rem'}}>Ask our AI to explain any cybersecurity topic simply!</p>  
      <div className="ai-input-group" style={{display:'flex',gap:'1rem',marginBottom:'1rem'}}>
        <input 
          type="text" 
          value={topic}
          onChange={(e)=>setTopic(e.target.value)}
          placeholder="e.g. What is a firewall?"
          style={{flexGrow:1,padding:'0.8rem',borderRadius:'4px',border:'1px solid var(--border-color)',fontSize:'1rem'}}
        />
        <button 
          className="btn btn-primary" 
          onClick={handleAskAi}
          disabled={loading}
          style={{padding:'0.8rem 1.5rem'}}
        >
          {loading ? 'Thinking...' : 'Ask AI'}
        </button>
      </div>
      {error && <p style={{ color:'var(--danger-color)',marginBottom:'1rem'}}>{error}</p>}
      {response && (
        <div className="ai-response-box" style={{marginTop:'2rem',padding:'1.5rem',backgroundColor:'var(--bg-color)',borderRadius:'8px',border:'1px solid var(--border-color)'}}>
          <h3 style={{marginBottom:'1rem' }}>Explanation:</h3>
          <p style={{whiteSpace:'pre-wrap', lineHeight:'1.6'}}>{response}</p>
        </div>
      )}
    </div>
  );
}
export default AiLearn;
