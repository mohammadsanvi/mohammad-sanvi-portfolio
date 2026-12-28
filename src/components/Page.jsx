import { motion, useReducedMotion } from 'motion/react';

const EASE = [0.22, 1, 0.36, 1];

export default function Page({ children, className = '' }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`page ${className}`.trim()}
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={
        reduceMotion
          ? { opacity: 0, transition: { duration: 0 } }
          : { opacity: 0, y: -8, transition: { duration: 0.2, ease: [0.4, 0, 1, 1] } }
      }
      transition={{ duration: 0.45, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
