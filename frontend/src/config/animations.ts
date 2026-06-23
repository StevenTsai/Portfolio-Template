// Global Animation Configuration
// Unified animation parameters for consistent UX

export const animationConfig = {
  // Duration presets (in seconds)
  duration: {
    instant: 0.1,
    fast: 0.2,
    normal: 0.4,
    slow: 0.6,
    slower: 0.8,
  },

  // Easing curves
  easing: {
    // Smooth deceleration
    easeOut: [0.16, 1, 0.3, 1],
    // Smooth acceleration
    easeIn: [0.7, 0, 0.84, 0],
    // Smooth both ends
    easeInOut: [0.45, 0, 0.55, 1],
    // Spring physics
    spring: {
      type: "spring" as const,
      stiffness: 100,
      damping: 15,
      mass: 1,
    },
    // Bouncy spring
    bounce: {
      type: "spring" as const,
      stiffness: 200,
      damping: 10,
      mass: 0.8,
    },
  },

  // Stagger configuration for lists
  stagger: {
    fast: 0.05,
    normal: 0.1,
    slow: 0.15,
    delayChildren: 0.1,
  },

  // Common variants
  variants: {
    // Fade in from bottom
    fadeInUp: {
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0 },
    },
    // Fade in from left
    fadeInLeft: {
      hidden: { opacity: 0, x: -20 },
      visible: { opacity: 1, x: 0 },
    },
    // Fade in from right
    fadeInRight: {
      hidden: { opacity: 0, x: 20 },
      visible: { opacity: 1, x: 0 },
    },
    // Scale up
    scaleUp: {
      hidden: { opacity: 0, scale: 0.95 },
      visible: { opacity: 1, scale: 1 },
    },
    // Container with stagger
    staggerContainer: {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.1,
          delayChildren: 0.1,
        },
      },
    },
  },

  // Viewport configuration for whileInView
  viewport: {
    once: true,
    margin: "-100px",
    amount: 0.3,
  },
} as const;

// Helper function to get transition with duration
export const getTransition = (
  duration: keyof typeof animationConfig.duration = "normal",
  easing: keyof typeof animationConfig.easing = "easeOut"
) => ({
  duration: animationConfig.duration[duration],
  ease: animationConfig.easing[easing],
});

// Helper for spring transitions
export const getSpringTransition = (
  type: "default" | "bounce" = "default"
) => animationConfig.easing[type];

export default animationConfig;
