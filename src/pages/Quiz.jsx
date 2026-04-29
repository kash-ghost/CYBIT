import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { modulesData } from '../data/modules';
function Quiz() {
  const { moduleId }=useParams();
  const navigate=useNavigate();
  const module=modulesData.find(m =>m.id===moduleId);
  
  const [currentQuestionIndex, setCurrentQuestionIndex]=useState(0);
  const [selectedOption, setSelectedOption]=useState(null);
  const [submitted, setSubmitted]=useState(false);
  const [score, setScore]=useState(0);
  const [quizCompleted, setQuizCompleted]=useState(false);

  if (!module) {
    return <div>Module not found!</div>;
  }

  const questions = module.questions;
  const question = questions[currentQuestionIndex];

  const handleSubmit = () => {
    if (selectedOption === null) return;
    const correct = selectedOption === question.correctAnswer;
    if (correct) {
      setScore(prev => prev + 1);
    }
    setSubmitted(true);
  };

  const handleNext = () => {
    const isCorrect = selectedOption === question.correctAnswer;
    const newScore = isCorrect ? score + 1 : score;
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setSubmitted(false);
    } else {
      const finalScorePercentage = Math.round((newScore / questions.length) * 100);
      const savedScores = JSON.parse(localStorage.getItem('cybit_scores')) || {};
      savedScores[moduleId] = {
        title: module.title,
        score: finalScorePercentage
      };
      localStorage.setItem('cybit_scores', JSON.stringify(savedScores));
      setQuizCompleted(true);
      setScore(newScore);
    }
  };

  const handleGoBack = () => {
    navigate('/modules');
  };

  if (quizCompleted) {
    return (
      <div className="quiz-page">
        <h2>Quiz Completed: {module.title}</h2>
        <div className="quiz-result">
          <h3>Your Score: {Math.round((score / questions.length) * 100)}%</h3>
          <p>You answered {score} out of {questions.length} correctly.</p>
          <button className="btn btn-primary" onClick={handleGoBack}>Back to Modules</button>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-page">
      <h2>Quiz: {module.title} ({currentQuestionIndex + 1}/{questions.length})</h2>
      
      {!submitted ? (
        <div className="quiz-container">
          <p className="question-text">{question.text}</p>
          <div className="options-list">
            {question.options.map((option, index) => (
              <label key={index} className="option-label">
                <input
                  type="radio"
                  name="quiz-option"
                  value={index}
                  checked={selectedOption === index}
                  onChange={() => setSelectedOption(index)}
                />
                {option}
              </label>
            ))}
          </div>
          <button 
            className="btn btn-primary" 
            onClick={handleSubmit}
            disabled={selectedOption === null}
          >
            Submit Answer
          </button>
        </div>
      ) : (
        <div className="quiz-result">
          <h3>{selectedOption===question.correctAnswer ? 'Correct!' : 'Incorrect.'}</h3>
          <p>
            {selectedOption===question.correctAnswer
              ? 'Great job! You answered correctly.' 
              : `The correct answer was: ${question.options[question.correctAnswer]}`
            }
          </p>
          <button className="btn btn-primary" onClick={handleNext}>
            {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
          </button>
        </div>
      )}
    </div>
  );
}
export default Quiz;
