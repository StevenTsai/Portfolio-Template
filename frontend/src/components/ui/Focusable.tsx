import { forwardRef, ButtonHTMLAttributes, ReactNode } from 'react';

interface FocusableProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'default' | 'primary' | 'ghost';
}

/**
 * Accessible button component with proper focus states
 * Ensures keyboard navigation and screen reader support
 */
const Focusable = forwardRef<HTMLButtonElement, FocusableProps>(
  ({ children, variant = 'default', className = '', ...props }, ref) => {
    const baseStyles = 'transition-all duration-200 outline-none';

    const variantStyles = {
      default: `
        focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-[#13131b]
        hover:bg-white/10 active:scale-[0.98]
      `,
      primary: `
        focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#13131b]
        hover:opacity-90 active:scale-[0.98]
      `,
      ghost: `
        focus-visible:bg-white/10 focus-visible:ring-0
        hover:bg-white/5
      `,
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variantStyles[variant]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Focusable.displayName = 'Focusable';

export default Focusable;
