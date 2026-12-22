import React, { useState, useEffect } from "react";
import "../pages/Home.css";

const WORDS = [
  "Specialist In",
  "Phd Thesis",
  "Project Report",
  "Law Books",
  "Spiral Binding",
  "Service Books",
  "Theory File",
  "All Types Of Binding Works"
];

const Typewriter = ({ onWordChange }) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    if (onWordChange) {
      onWordChange(currentWordIndex);
    }
  }, [currentWordIndex, onWordChange]);

  useEffect(() => {
    let timer;
    const handleTyping = () => {
      const fullWord = WORDS[currentWordIndex];

      if (!isDeleting) {
        // Typing
        const nextText = fullWord.substring(0, currentText.length + 1);
        setCurrentText(nextText);
        setTypingSpeed(100);

        if (nextText === fullWord) {
          // Pause at the end
          setTypingSpeed(1500);
          setIsDeleting(true);
        }
      } else {
        // Deleting
        const nextText = fullWord.substring(0, currentText.length - 1);
        setCurrentText(nextText);
        setTypingSpeed(50);

        if (nextText === "") {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % WORDS.length);
          setTypingSpeed(300); // Pause before starting next word
        }
      }
    };

    timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, typingSpeed]);

  return (
    <div className="hero-text-container">
      <h1 className="hero-title serif-font">Quality Binders & Gold Embossers</h1>
      <h2 className="hero-typewriter">
        <span className="txt-type">
          <span className="txt">{currentText}</span>
        </span>
      </h2>
    </div>
  );
};

export default Typewriter;

