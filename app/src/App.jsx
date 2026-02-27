import { useState } from 'react';
import './App.css';
import Riddle from './Riddle';

// You can customize or extend the list of riddles below. Each entry should
// be an object with `question`, `answer`, and optional `hint` fields.
// Feel free to change the text, add more riddles, or fetch them from an API!
const riddles = [
  {
    question: "What has to be broken before you can use it?",
    answer: 'egg',
    hint: 'Something you eat for breakfast and I eat a lot of it in a day! 🍳',
  },
  {
    question: "What has keys but can't open locks?",
    answer: 'piano',
    hint: 'Musical instrument with black and white keys 🎹',
  },
  {
    question: "I have branches, but no fruit, trunk or leaves. What am I?",
    answer: 'bank',
    hint: 'Money and finance place 🏦',
  },
  {
    question: "What gets wetter the more it dries?",
    answer: 'towel',
    hint: 'Used after a shower or at the beach 🏖️',
  },
];

function App() {
  const [index, setIndex] = useState(0);
  const [solved, setSolved] = useState(false);
  const [solvedCount, setSolvedCount] = useState(0);

  const handleSolve = () => {
    setSolved(true);
    setSolvedCount((c) => c + 1);
  };

  const nextRiddle = () => {
    setIndex((i) => (i + 1) % riddles.length);
    setSolved(false);
  };

  const restart = () => {
    setIndex(0);
    setSolved(false);
    setSolvedCount(0);
  };

  // if we've solved every riddle at least once, show the surprise screen
  if (solvedCount >= riddles.length) {
    return (
      <div className="app-container">
        <header>
          <h1>🎉 Surprise! 🎉</h1>
        </header>
        <div className="surprise">
          <p>You've solved all the riddles!</p>
          <p>Here's your secret message:</p>
          <blockquote className="secret">
            <em>"I love you to the moon and back, Golu!!!! 💖"</em>
          </blockquote>
          <button onClick={restart}>Play Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <header>
        <h1>Cute Riddle Game 💖</h1>
        <p>Solve a few riddles to see a surprise!</p>
      </header>

      <Riddle riddle={riddles[index]} onSolve={handleSolve} />

      {solved && (
        <div className="congrats">
          <p>Awesome job! 🎉</p>
          <button onClick={nextRiddle}>Next Riddle</button>
        </div>
      )}
    </div>
  );
}

export default App;
