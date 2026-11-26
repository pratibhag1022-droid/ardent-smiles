'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * ImageReveal - Smooth scale-in image reveal inside an overflow-hidden frame.
 * Enforces strict aspect ratios to prevent layout shifts (CLS = 0) and
 * provides subtle hover zoom micro-interactions.
 */
export default function ImageReveal({
  src,
  alt = '',
  className = '',
  imageClassName = '',
  aspectRatio = 'aspect-[4/3]',
  delay = 0,
  hoverZoom = true,
  children,
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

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
  }, []);

  return (
    <div
      ref={ref}
      className={`group relative overflow-hidden rounded-2xl bg-slate-100 ${aspectRatio} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`w-full h-full object-cover transform-gpu will-change-transform ${imageClassName} ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
        } ${hoverZoom ? 'group-hover:scale-105' : ''}`}
        style={{
          transitionProperty: 'opacity, transform',
          transitionDuration: '900ms',
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          transitionDelay: `${delay}ms`,
        }}
      />
      {children}
    </div>
  );
}
