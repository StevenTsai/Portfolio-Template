import { useRef, useState, ButtonHTMLAttributes, ReactNode } from 'react';
import { motion } from 'motion/react';

interface MagneticButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  strength?: number;
  variant?: 'default' | 'primary' | 'ghost';
}

/**
 * Button with magnetic effect that follows cursor on hover
 * Creates a physical, interactive feel
 */
export default function MagneticButton({
  children,
  strength = 0.3,
  variant = 'default',
  className = '',
  ...props
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [transform, setTransform] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = buttonRef.current;
    if (!button) return;

    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    // Limit movement distance
    const maxMove = 10;
    const moveX = Math.max(-maxMove, Math.min(maxMove, x * strength));
    const moveY = Math.max(-maxMove, Math.min(maxMove, y * strength));

    setTransform({ x: moveX, y: moveY });
  };

  const handleMouseLeave = () => {
    setTransform({ x: 0, y: 0 });
  };

  const variantStyles = {
    default: 'bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-on-surface',
    primary: 'bg-gradient-to-r from-primary-container to-secondary-container text-white shadow-[0_4px_20px_rgba(128,131,255,0.25)]',
    ghost: 'bg-transparent hover:bg-white/5 text-on-surface-variant hover:text-on-surface',
  };

  return (
    <motion.button
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        x: transform.x,
        y: transform.y,
      }}
      transition={{
        type: 'spring',
        stiffness: 150,
        damping: 15,
        mass: 0.1,
      }}
      className={`relative inline-flex items-center justify-center px-6 py-3 rounded-xl font-medium text-sm transition-colors duration-200 cursor-pointer focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-[#13131b] ${variantStyles[variant]} ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      {...(props as any)}
    >
      {children}
    </motion.button>
  );
}

/**
 * Icon-only magnetic button
 */
export function MagneticIconButton({
  children,
  strength = 0.4,
  className = '',
  ...props
}: Omit<MagneticButtonProps, 'variant'>) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [transform, setTransform] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = buttonRef.current;
    if (!button) return;

    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const maxMove = 8;
    const moveX = Math.max(-maxMove, Math.min(maxMove, x * strength));
    const moveY = Math.max(-maxMove, Math.min(maxMove, y * strength));

    setTransform({ x: moveX, y: moveY });
  };

  const handleMouseLeave = () => {
    setTransform({ x: 0, y: 0 });
  };

  return (
    <motion.button
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        x: transform.x,
        y: transform.y,
      }}
      transition={{
        type: 'spring',
        stiffness: 200,
        damping: 15,
        mass: 0.1,
      }}
      className={`p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-on-surface transition-colors duration-200 cursor-pointer focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-[#13131b] ${className}`}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      {...(props as any)}
    >
      {children}
    </motion.button>
  );
}
