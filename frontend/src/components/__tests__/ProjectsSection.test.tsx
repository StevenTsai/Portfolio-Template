import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ProjectsSection from '../ProjectsSection';

import '../../i18n';

vi.mock('motion/react', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

vi.mock('../ProjectDetailView', () => ({
  default: () => <div data-testid="project-detail" />,
}));

describe('ProjectsSection', () => {
  it('renders section heading', () => {
    render(<ProjectsSection />);

    expect(screen.getByText(/Selected Production-Grade/)).toBeInTheDocument();
  });

  it('renders filter buttons', () => {
    render(<ProjectsSection />);

    expect(screen.getByText('All Projects')).toBeInTheDocument();
    expect(screen.getByText('Healthcare')).toBeInTheDocument();
    expect(screen.getByText('Enterprise SaaS')).toBeInTheDocument();
  });

  it('renders project cards', () => {
    render(<ProjectsSection />);

    expect(screen.getByText('Data Platform')).toBeInTheDocument();
    expect(screen.getByText('Mobile AI App')).toBeInTheDocument();
    expect(screen.getByText('ERP System')).toBeInTheDocument();
  });

  it('renders view detail buttons', () => {
    render(<ProjectsSection />);

    const detailButtons = screen.getAllByText('View Details');
    expect(detailButtons.length).toBe(3);
  });
});
