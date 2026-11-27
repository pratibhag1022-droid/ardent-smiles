'use client';

import { motion, useReducedMotion } from 'framer-motion';

/**
 * CharacterReveal - High-precision character-by-character typography animation.
 * Splits text into individual words and characters while preserving natural
 * letter-spacing, punctuation, and responsive line-wrapping.
 * Uses 0.03–0.05s stagger, subtle blur-to-focus, and cubic-bezier(0.22, 1, 0.36, 1).
 */
export default function CharacterReveal({
  text,
  children,
  as: Component = 'span',
  className = '',
  delay = 0,
  staggerDelay = 0.035,
  duration = 0.55,
  yOffset = 18,
  blur = true,
  once = true,
  trigger = 'scroll', // 'scroll' | 'immediate'
}) {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : staggerDelay,
        delayChildren: delay,
      },
    },
  };

  const charVariants = {
    hidden: shouldReduceMotion
      ? { opacity: 0 }
      : {
          opacity: 0,
          y: yOffset,
          filter: blur ? 'blur(3px)' : 'none',
        },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: shouldReduceMotion ? 0.2 : duration,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const motionProps =
    trigger === 'immediate'
      ? {
          initial: 'hidden',
          animate: 'visible',
        }
      : {
          initial: 'hidden',
          whileInView: 'visible',
          viewport: { once, amount: 0.2, margin: '-20px' },
        };

  const rawText = text || (typeof children === 'string' ? children : '');
  const words = rawText.split(' ');

  const MotionComponent = motion[Component] || motion.span;

  return (
    <MotionComponent
      variants={containerVariants}
      {...motionProps}
      className={`inline-block ${className}`}
    >
      {words.map((word, wordIdx) => (
        <span
          key={wordIdx}
          className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0"
        >
          {Array.from(word).map((char, charIdx) => (
            <motion.span
              key={charIdx}
              variants={charVariants}
              className="inline-block transform-gpu will-change-[transform,opacity,filter]"
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </MotionComponent>
  );
}
