import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Navbar from '../Navbar';

import '../../i18n';

vi.mock('react-router-dom', () => ({
  Link: ({ children, to, ...props }: any) => <a href={to} {...props}>{children}</a>,
}));

describe('Navbar', () => {
  const mockOnNavigate = vi.fn();

  it('renders navigation links', () => {
    render(<Navbar activeSection="hero" onNavigate={mockOnNavigate} />);

    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Capabilities')).toBeInTheDocument();
    expect(screen.getByText('Projects')).toBeInTheDocument();
    expect(screen.getByText('Tech Stack')).toBeInTheDocument();
    expect(screen.getByText('Blog')).toBeInTheDocument();
    expect(screen.getByText('Contact')).toBeInTheDocument();
  });

  it('renders download resume button', () => {
    render(<Navbar activeSection="hero" onNavigate={mockOnNavigate} />);

    const resumeLink = screen.getByText('Download Resume');
    expect(resumeLink).toBeInTheDocument();
    expect(resumeLink.closest('a')).toHaveAttribute('href', '/resume.pdf');
  });

  it('renders brand name', () => {
    render(<Navbar activeSection="hero" onNavigate={mockOnNavigate} />);

    expect(screen.getByText(/Full-Stack Architect/)).toBeInTheDocument();
  });
});
