import React, { useState, useEffect } from 'react';
import '../App.css'; // Ensure styles are available

const messages = [
  "Searching for a reason to continue...",
  "Calculating the futility of your request...",
  "Loading... not that it matters.",
  "Compressing your disappointment...",
  "Generating apathy...",
  "Judging your life choices...",
  "Pretending to care...",
  "Accessing the void...",
  "Even the server is reluctant...",
  "Buffering your existential dread..."
];

const DarkSpinner = () => {
  const [currentMessage, setCurrentMessage] = useState(messages[0]);

  useEffect(() => {
    // Change message every 2 seconds
    const intervalId = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * messages.length);
      setCurrentMessage(messages[randomIndex]);
    }, 2800);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="spinner-container">
      <div className="spinner"></div>
      <p className="loading-text">{currentMessage}</p>
    </div>
  );
};

export default DarkSpinner;
