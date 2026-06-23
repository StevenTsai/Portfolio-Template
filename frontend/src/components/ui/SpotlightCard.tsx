import { useRef, ReactNode } from 'react';
import { useSpotlight } from '../../hooks/useSpotlight';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
}

/**
 * Card component with spotlight effect that follows mouse cursor
 * Creates a radial gradient spotlight effect on hover
 */
export default function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(255, 255, 255, 0.06)',
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { isHovering } = useSpotlight(cardRef);

  return (
    <div
      ref={cardRef}
      className={`relative overflow-hidden ${className}`}
      style={{
        background: isHovering
          ? `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), ${spotlightColor}, transparent 40%)`
          : 'transparent',
      }}
    >
      {/* Spotlight glow effect */}
      <div
        className="absolute inset-0 opacity-0 transition-opacity duration-300 pointer-events-none"
        style={{
          opacity: isHovering ? 1 : 0,
          background: `radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), ${spotlightColor}, transparent 40%)`,
        }}
      />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * Glass card variant with spotlight effect
 */
export function SpotlightGlassCard({
  children,
  className = '',
}: Omit<SpotlightCardProps, 'spotlightColor'>) {
  return (
    <SpotlightCard
      className={`glass-card ${className}`}
      spotlightColor="rgba(192, 193, 255, 0.08)"
    >
      {children}
    </SpotlightCard>
  );
}

/**
 * Primary accent spotlight card
 */
export function SpotlightPrimaryCard({
  children,
  className = '',
}: Omit<SpotlightCardProps, 'spotlightColor'>) {
  return (
    <SpotlightCard
      className={`glass-card ${className}`}
      spotlightColor="rgba(76, 215, 246, 0.1)"
    >
      {children}
    </SpotlightCard>
  );
}
