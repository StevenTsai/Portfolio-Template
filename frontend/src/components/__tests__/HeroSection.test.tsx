import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import HeroSection from '../HeroSection';

// Import i18n to ensure it's initialized
import '../../i18n';

// Mock the child components to simplify testing
vi.mock('../ui/SpotlightCard', () => ({
  SpotlightGlassCard: ({ children, ...props }: any) => <div {...props}>{children}</div>,
}));

vi.mock('../ui/MagneticButton', () => ({
  default: ({ children, ...props }: any) => <button {...props}>{children}</button>,
}));

vi.mock('../ui/CertificateCarousel', () => ({
  default: () => <div data-testid="certificate-carousel" />,
}));

vi.mock('../ui/MiniTerminal', () => ({
  default: () => <div data-testid="mini-terminal" />,
}));

describe('HeroSection', () => {
  const mockOnNavigate = vi.fn();
  const mockOnOpenAICopilot = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the main heading', () => {
    render(
      <HeroSection onNavigate={mockOnNavigate} onOpenAICopilot={mockOnOpenAICopilot} />
    );

    // Should render h1 with translated text
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toBeInTheDocument();
  });

  it('renders hero stats', () => {
    render(
      <HeroSection onNavigate={mockOnNavigate} onOpenAICopilot={mockOnOpenAICopilot} />
    );

    // Should render stats from heroStats data
    // Look for stat values like "17", "8", "500", "1500"
    expect(screen.getByText('17')).toBeInTheDocument();
    expect(screen.getByText('8')).toBeInTheDocument();
    expect(screen.getByText('500')).toBeInTheDocument();
    expect(screen.getByText('1500')).toBeInTheDocument();
  });

  it('renders the role badge', () => {
    render(
      <HeroSection onNavigate={mockOnNavigate} onOpenAICopilot={mockOnOpenAICopilot} />
    );

    // Should have a badge with role text (use getAllByText to handle multiple matches)
    const badges = screen.getAllByText(/Senior Architect/i);
    expect(badges.length).toBeGreaterThan(0);
    expect(badges[0]).toBeInTheDocument();
  });

  it('renders action buttons', () => {
    render(
      <HeroSection onNavigate={mockOnNavigate} onOpenAICopilot={mockOnOpenAICopilot} />
    );

    // Should have project and AI copilot buttons
    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBeGreaterThanOrEqual(2);
  });

  it('renders certificate carousel and mini terminal', () => {
    render(
      <HeroSection onNavigate={mockOnNavigate} onOpenAICopilot={mockOnOpenAICopilot} />
    );

    expect(screen.getByTestId('certificate-carousel')).toBeInTheDocument();
    expect(screen.getByTestId('mini-terminal')).toBeInTheDocument();
  });
});
