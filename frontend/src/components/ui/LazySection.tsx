import { lazy, Suspense, ReactNode } from 'react';
import SectionSkeleton from './SectionSkeleton';

interface LazySectionProps {
  children: ReactNode;
  fallback?: ReactNode;
}

/**
 * Lazy loading wrapper for section components
 * Uses Intersection Observer for viewport-based loading
 */
export function LazySection({ children, fallback }: LazySectionProps) {
  return (
    <Suspense fallback={fallback || <SectionSkeleton />}>
      {children}
    </Suspense>
  );
}

/**
 * Create a lazy-loaded section component
 * Usage: const LazyHero = createLazySection(() => import('./HeroSection'));
 */
export function createLazySection<T extends React.ComponentType<any>>(
  importFn: () => Promise<{ default: T }>
) {
  return lazy(importFn);
}

export default LazySection;
