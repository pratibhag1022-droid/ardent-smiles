'use client';

import { motion, useReducedMotion } from 'framer-motion';

/**
 * WordReveal - High-end typography animation using Framer Motion.
 * Splits text or lines into individual words and animates them with
 * staggered translateY (25px to 0), opacity (0 to 1), and blur-to-focus
 * using cubic-bezier(0.22, 1, 0.36, 1) ease-out transitions.
 */
export default function WordReveal({
  text,
  lines,
  children,
  as: Component = 'h2',
  className = '',
  delay = 0,
  staggerDelay = 0.09,
  duration = 0.65,
  yOffset = 25,
  blur = true,
  highlightWords = {},
  once = true,
  trigger = 'scroll', // 'scroll' (whileInView) | 'immediate' (animate on mount)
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

  const wordVariants = {
    hidden: shouldReduceMotion
      ? { opacity: 0 }
      : {
          opacity: 0,
          y: yOffset,
          filter: blur ? 'blur(4px)' : 'blur(0px)',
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

  // Animate either immediately or on scroll into view
  const motionProps =
    trigger === 'immediate'
      ? {
          initial: 'hidden',
          animate: 'visible',
        }
      : {
          initial: 'hidden',
          whileInView: 'visible',
          viewport: { once, amount: 0.15, margin: '-30px' },
        };

  // Convert custom component or standard tag into motion component
  const MotionComponent = motion[Component] || motion.div;

  // Case A: Multi-line array provided
  if (lines && Array.isArray(lines)) {
    return (
      <MotionComponent
        variants={containerVariants}
        {...motionProps}
        className={className}
      >
        {lines.map((line, lineIdx) => {
          const words = Array.isArray(line) ? line : line.split(' ');
          return (
            <span key={lineIdx} className="block overflow-hidden">
              {words.map((word, wordIdx) => {
                const customStyle = highlightWords[word] || '';
                return (
                  <span
                    key={`${lineIdx}-${wordIdx}`}
                    className="inline-block overflow-hidden align-top mr-[0.26em] last:mr-0"
                  >
                    <motion.span
                      variants={wordVariants}
                      className={`inline-block transform-gpu will-change-[transform,opacity,filter] ${customStyle}`}
                    >
                      {word}
                    </motion.span>
                  </span>
                );
              })}
            </span>
          );
        })}
      </MotionComponent>
    );
  }

  // Case B: Single text string or string children
  const rawText = text || (typeof children === 'string' ? children : '');
  const words = rawText.split(' ').filter(Boolean);

  return (
    <MotionComponent
      variants={containerVariants}
      {...motionProps}
      className={className}
    >
      {words.map((word, idx) => {
        const customStyle = highlightWords[word] || '';
        return (
          <span
            key={idx}
            className="inline-block overflow-hidden align-top mr-[0.26em] last:mr-0"
          >
            <motion.span
              variants={wordVariants}
              className={`inline-block transform-gpu will-change-[transform,opacity,filter] ${customStyle}`}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </MotionComponent>
  );
}
