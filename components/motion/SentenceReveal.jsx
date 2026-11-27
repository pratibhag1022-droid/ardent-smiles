'use client';

import { motion, useReducedMotion } from 'framer-motion';

/**
 * SentenceReveal - Sequential sentence-by-sentence and line-by-line reveal.
 * Animates text blocks with gentle vertical sliding and staggered opacity,
 * ensuring natural reading flow and cinematic ease-out transitions.
 */
export default function SentenceReveal({
  sentences,
  text,
  children,
  as: Component = 'div',
  className = '',
  delay = 0,
  staggerDelay = 0.16,
  duration = 0.65,
  yOffset = 22,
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

  const itemVariants = {
    hidden: shouldReduceMotion
      ? { opacity: 0 }
      : {
          opacity: 0,
          y: yOffset,
        },
    visible: {
      opacity: 1,
      y: 0,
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
          viewport: { once, amount: 0.15, margin: '-20px' },
        };

  const MotionComponent = motion[Component] || motion.div;

  // Case A: React children provided (e.g. <p> paragraphs or <div> blocks)
  if (children) {
    const items = Array.isArray(children) ? children : [children];
    return (
      <MotionComponent
        variants={containerVariants}
        {...motionProps}
        className={className}
      >
        {items.map((child, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            className="transform-gpu will-change-[transform,opacity]"
          >
            {child}
          </motion.div>
        ))}
      </MotionComponent>
    );
  }

  // Case B: Sentences array provided
  const list = sentences || (text ? text.split(/(?<=[.?!])\s+/).filter(Boolean) : []);

  return (
    <MotionComponent
      variants={containerVariants}
      {...motionProps}
      className={className}
    >
      {list.map((sentence, idx) => (
        <motion.p
          key={idx}
          variants={itemVariants}
          className="transform-gpu will-change-[transform,opacity]"
        >
          {sentence}
        </motion.p>
      ))}
    </MotionComponent>
  );
}
