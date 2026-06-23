import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import CapabilitiesSection from '../CapabilitiesSection';

import '../../i18n';

vi.mock('motion/react', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

describe('CapabilitiesSection', () => {
  const mockOnNavigate = vi.fn();

  it('renders section badge', () => {
    render(<CapabilitiesSection onNavigate={mockOnNavigate} />);

    expect(screen.getByText(/CAPABILITY MATRIX/)).toBeInTheDocument();
  });

  it('renders section title', () => {
    render(<CapabilitiesSection onNavigate={mockOnNavigate} />);

    expect(screen.getByText(/Deep Engineering Practice/)).toBeInTheDocument();
  });

  it('renders skill categories', () => {
    render(<CapabilitiesSection onNavigate={mockOnNavigate} />);

    // Use getAllByText for categories that appear multiple times
    expect(screen.getAllByText(/Full-Stack Architecture/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/AI\/LLM Engineering/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Performance Optimization/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Security Engineering/).length).toBeGreaterThan(0);
  });
});
