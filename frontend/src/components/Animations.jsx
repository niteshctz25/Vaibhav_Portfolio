import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const useCountUp = (end, duration = 2000, startOnView = true) => {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!startOnView) { setStarted(true); return; }
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started, startOnView]);

  useEffect(() => {
    if (!started) return;
    let startTime;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor((1 - Math.pow(1 - progress, 3)) * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [started, end, duration]);

  return { count, ref };
};

export const AnimatedCounter = ({ value, suffix = '', label }) => {
  const numericValue = parseInt(value) || 0;
  const { count, ref } = useCountUp(numericValue, 2000);
  return (
    <div ref={ref} className="text-center">
      <p className="font-heading text-3xl lg:text-4xl font-bold gradient-text">{count}{suffix}</p>
      <p className="font-body text-xs lg:text-sm mt-1" style={{ color: '#8B7FA0' }}>{label}</p>
    </div>
  );
};

export const TypewriterText = ({ texts, speed = 80, deleteSpeed = 40, pauseDuration = 2000 }) => {
  const [displayText, setDisplayText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[textIndex];
    let timeout;
    if (!isDeleting && charIndex < currentText.length) {
      timeout = setTimeout(() => setCharIndex(charIndex + 1), speed);
    } else if (!isDeleting && charIndex === currentText.length) {
      timeout = setTimeout(() => setIsDeleting(true), pauseDuration);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex(charIndex - 1), deleteSpeed);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setTextIndex((textIndex + 1) % texts.length);
    }
    setDisplayText(currentText.substring(0, charIndex));
    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex, texts, speed, deleteSpeed, pauseDuration]);

  return (
    <span>
      {displayText}
      <motion.span animate={{ opacity: [1, 0] }} transition={{ duration: 0.6, repeat: Infinity, repeatType: 'reverse' }} style={{ color: '#8B5CF6' }}>|</motion.span>
    </span>
  );
};

export const ScrollingMarquee = ({ items, direction = 'left' }) => {
  return (
    <div className="overflow-hidden py-5 relative" style={{ background: 'linear-gradient(90deg, #1E1033, #2D1B4E, #1E1033)' }}>
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{ x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
      >
        {[...items, ...items].map((item, index) => (
          <div key={index} className="flex items-center gap-3 flex-shrink-0">
            <span className="font-body text-sm font-medium tracking-wider uppercase" style={{ color: 'rgba(196,181,253,0.5)' }}>{item}</span>
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)', opacity: 0.5 }} />
          </div>
        ))}
      </motion.div>
    </div>
  );
};
