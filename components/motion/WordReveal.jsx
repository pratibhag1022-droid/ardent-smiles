'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * WordReveal - High-performance word-by-word reveal with overflow-hidden masks.
 * Staggers each word using GPU-composited translateY and opacity with cubic-bezier easing.
 * Triggered once on viewport entry (or immediately on load).
 */
export default function WordReveal({
  text,
  lines,
  as: Component = 'h2',
  className = '',
  delay = 0,
  staggerDelay = 50,
  trigger = 'scroll',
  highlightWords = {},
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(trigger === 'immediate');

  useEffect(() => {
    if (trigger === 'immediate') {
      setIsVisible(true);
      return;
    }

    const element = ref.current;
    if (!element) return;

    // Check prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [trigger]);

  // If multi-line structure is provided
  if (lines && Array.isArray(lines)) {
    let globalIndex = 0;
    return (
      <Component ref={ref} className={className}>
        {lines.map((line, lineIdx) => {
          const words = Array.isArray(line) ? line : line.split(' ');
          return (
            <span key={lineIdx} className="block">
              {words.map((word, wordIdx) => {
                const currentIndex = globalIndex++;
                const customColor = highlightWords[word] || '';
                return (
                  <span
                    key={`${lineIdx}-${wordIdx}`}
                    className="inline-block overflow-hidden align-top mr-[0.26em] last:mr-0"
                  >
                    <span
                      className={`inline-block transform-gpu transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[transform,opacity] ${customColor} ${
                        isVisible
                          ? 'translate-y-0 opacity-100'
                          : 'translate-y-[115%] opacity-0'
                      }`}
                      style={{
                        transitionDelay: `${delay + currentIndex * staggerDelay}ms`,
                      }}
                    >
                      {word}
                    </span>
                  </span>
                );
              })}
            </span>
          );
        })}
      </Component>
    );
  }

  // Single string text
  const words = (text || '').split(' ');

  return (
    <Component ref={ref} className={className}>
      {words.map((word, i) => {
        const customColor = highlightWords[word] || '';
        return (
          <span
            key={i}
            className="inline-block overflow-hidden align-top mr-[0.26em] last:mr-0"
          >
            <span
              className={`inline-block transform-gpu transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[transform,opacity] ${customColor} ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-[115%] opacity-0'
              }`}
              style={{
                transitionDelay: `${delay + i * staggerDelay}ms`,
              }}
            >
              {word}
            </span>
          </span>
        );
      })}
    </Component>
  );
}
