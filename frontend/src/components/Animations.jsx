import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export const FadeInView = ({ children, delay = 0, className = '', y = 24 }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-48px' }}
    transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

const useCountUp = (end, duration = 1800, startOnView = true) => {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!startOnView) {
      setStarted(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) setStarted(true);
      },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started, startOnView]);

  useEffect(() => {
    if (!started) return;
    let startTime;
    let frameId;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor((1 - Math.pow(1 - progress, 3)) * end));
      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };
    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [started, end, duration]);

  return { count, ref };
};

export const AnimatedCounter = ({ value, suffix = '', label }) => {
  const numericValue = parseInt(value, 10) || 0;
  const { count, ref } = useCountUp(numericValue, 1600);
  return (
    <div ref={ref} className="text-center px-2">
      <p
        className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight"
        style={{ color: '#1E3A5F' }}
      >
        {count}
        <span style={{ color: '#8A5A18' }}>{suffix}</span>
      </p>
      <p className="font-body text-xs sm:text-sm mt-1.5" style={{ color: '#64748B' }}>
        {label}
      </p>
    </div>
  );
};

export const TypewriterText = ({
  texts,
  speed = 65,
  deleteSpeed = 35,
  pauseDuration = 2400
}) => {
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
    <span className="inline-flex items-baseline">
      <span>{displayText}</span>
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.65, repeat: Infinity, repeatType: 'reverse' }}
        className="inline-block ml-0.5 font-normal"
        style={{ color: '#D9B060' }}
      >
        |
      </motion.span>
    </span>
  );
};

export const ScrollingMarquee = ({ items, direction = 'left' }) => {
  return (
    <div
      className="overflow-hidden py-4 relative border-y"
      style={{
        backgroundColor: '#11261B',
        borderColor: 'rgba(217, 176, 96, 0.2)'
      }}
      aria-label="Key areas of focus"
    >
      <motion.div
        className="flex gap-10 whitespace-nowrap w-max"
        animate={{ x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'] }}
        transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
      >
        {[...items, ...items].map((item, index) => (
          <div key={`${item}-${index}`} className="flex items-center gap-10 flex-shrink-0">
            <span
              className="font-mono text-xs tracking-[0.16em] uppercase"
              style={{ color: 'rgba(245, 240, 228, 0.78)' }}
            >
              {item}
            </span>
            <span
              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ backgroundColor: '#D9B060' }}
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
};
