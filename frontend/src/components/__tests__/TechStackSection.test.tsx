import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import TechStackSection from '../TechStackSection';

import '../../i18n';

vi.mock('motion/react', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

describe('TechStackSection', () => {
  it('renders section heading', () => {
    render(<TechStackSection />);

    expect(screen.getByText(/Tech Stack/)).toBeInTheDocument();
  });

  it('renders technology categories', () => {
    render(<TechStackSection />);

    expect(screen.getByText(/Backend/)).toBeInTheDocument();
    expect(screen.getByText(/Frontend/)).toBeInTheDocument();
    expect(screen.getByText(/AI Engineering/)).toBeInTheDocument();
  });

  it('renders specific technologies', () => {
    render(<TechStackSection />);

    // Use getAllByText for technologies that appear multiple times
    expect(screen.getAllByText(/FastAPI/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/React/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Docker/).length).toBeGreaterThan(0);
  });
});
