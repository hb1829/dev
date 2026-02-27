import { useState } from 'react';
import './Riddle.css';

export default function Riddle({ riddle, onSolve }) {
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (answer.trim().toLowerCase() === riddle.answer.toLowerCase()) {
      setFeedback('Correct! 🎉');
      onSolve();
    } else {
      setFeedback("That's not it, try again! 💭");
    }
  };

  return (
    <div className="riddle-container">
      <h2>{riddle.question}</h2>
      <form onSubmit={handleSubmit} className="riddle-form">
        <input
          type="text"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Your answer..."
        />
        <button type="submit">Guess</button>
      </form>
      {feedback && <p className="feedback">{feedback}</p>}
      {riddle.hint && <p className="hint">Hint: {riddle.hint}</p>}
    </div>
  );
}
