import { motion, useScroll, useSpring } from 'motion/react';

interface ScrollProgressProps {
  className?: string;
  color?: string;
  height?: number;
}

/**
 * Scroll progress indicator that shows how far the user has scrolled
 * Fixed at the top of the page with smooth spring animation
 */
export default function ScrollProgress({
  className = '',
  height = 3,
}: ScrollProgressProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className={`fixed top-0 left-0 right-0 z-[60] origin-left ${className}`}
      style={{
        scaleX,
        height,
        background: 'linear-gradient(90deg, #c0c1ff 0%, #4cd7f6 50%, #ffb783 100%)',
      }}
      aria-hidden="true"
    />
  );
}

/**
 * Minimal scroll progress indicator
 */
export function MinimalScrollProgress({ className = '' }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className={`fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left ${className}`}
      style={{
        scaleX,
        background: 'rgba(76, 215, 246, 0.8)',
      }}
      aria-hidden="true"
    />
  );
}

/**
 * Circular scroll progress indicator
 */
export function CircularScrollProgress({ className = '' }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const rotate = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className={`fixed bottom-6 right-6 z-50 w-10 h-10 ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
        {/* Background circle */}
        <circle
          cx="18"
          cy="18"
          r="16"
          fill="none"
          stroke="rgba(255, 255, 255, 0.1)"
          strokeWidth="2"
        />
        {/* Progress circle */}
        <motion.circle
          cx="18"
          cy="18"
          r="16"
          fill="none"
          stroke="url(#progressGradient)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="100"
          style={{
            strokeDashoffset: 100,
            rotate,
          }}
        />
        <defs>
          <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#c0c1ff" />
            <stop offset="50%" stopColor="#4cd7f6" />
            <stop offset="100%" stopColor="#ffb783" />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  );
}
