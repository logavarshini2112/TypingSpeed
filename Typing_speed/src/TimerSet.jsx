
import { useState, useEffect } from "react";

export default function TypingTest() {
  const [text] = useState("Practice Makes a  Man Perfect! ");
  const [input, setInput] = useState("");
  const [timeLeft, setTimeLeft] = useState(30);
  const [isRunning, setIsRunning] = useState(false);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(0);

  useEffect(() => {
    let timer;
    if (isRunning && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (timeLeft === 0) {
      calculateResults();
      setIsRunning(false);
    }
    return () => clearTimeout(timer);
  }, [isRunning, timeLeft]);

  const startTest = () => {
    setInput("");
    setTimeLeft(30);
    setIsRunning(true);
    setWpm(0);
    setAccuracy(0);
  };

  const handleChange = (e) => {
    setInput(e.target.value);
  };

  const calculateResults = () => {
    
    const wordsTyped = input.trim().split(" ").length;
    setWpm(wordsTyped * (60 / 30)); 

    
    const totalChars = text.length;
    let correct = 0;
    for (let i = 0; i < input.length && i < totalChars; i++) {
      if (input[i] === text[i]) correct++;
    }
    const acc = Math.round((correct / totalChars) * 100);
    setAccuracy(acc);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h3>Type this text:</h3>
      <p>{text}</p>
      <textarea
        disabled={!isRunning}
        value={input}
        onChange={handleChange}
        rows="3"
        cols="40"
      ></textarea>
      <div>
        <p>Time Left: {timeLeft}s</p>
        <button onClick={startTest}>
          {isRunning ? "Restart" : "Start"}
        </button>
      </div>

      {timeLeft === 0 && (
        <>
          <h3>Your Speed: {wpm} WPM</h3>
          <h3>Your Accuracy: {accuracy}%</h3>
        </>
      )}
    </div>
  );
}



      