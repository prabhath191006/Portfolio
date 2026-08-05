import React, { useState, useEffect } from 'react';

const TypingEffect = ({ words = [], typingSpeed = 100, deletingSpeed = 50, pauseDuration = 2000 }) => {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!words.length) return;

    const currentFullWord = words[wordIndex];
    let timer;

    if (isDeleting) {
      timer = setTimeout(() => {
        setText(currentFullWord.substring(0, text.length - 1));
      }, deletingSpeed);
    } else {
      timer = setTimeout(() => {
        setText(currentFullWord.substring(0, text.length + 1));
      }, typingSpeed);
    }

    if (!isDeleting && text === currentFullWord) {
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, pauseDuration);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseDuration]);

  return (
    <span className="inline-flex items-center">
      <span className="text-gradient font-semibold">{text}</span>
      <span className="w-0.5 h-6 bg-primary ml-1 animate-pulse inline-block" />
    </span>
  );
};

export default TypingEffect;
