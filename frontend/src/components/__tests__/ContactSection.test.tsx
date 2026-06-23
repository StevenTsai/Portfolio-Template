import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ContactSection from '../ContactSection';

import '../../i18n';

vi.mock('motion/react', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

describe('ContactSection', () => {
  const mockOnOpenAICopilot = vi.fn();

  it('renders section badge', () => {
    render(<ContactSection onOpenAICopilot={mockOnOpenAICopilot} />);

    expect(screen.getByText(/OPERATIONAL FOOTPRINT/)).toBeInTheDocument();
  });

  it('renders section title', () => {
    render(<ContactSection onOpenAICopilot={mockOnOpenAICopilot} />);

    expect(screen.getByText(/Launch High-Energy Collaboration/)).toBeInTheDocument();
  });

  it('renders contact information', () => {
    render(<ContactSection onOpenAICopilot={mockOnOpenAICopilot} />);

    expect(screen.getByText(/your-email@example.com/)).toBeInTheDocument();
  });

  it('renders WeChat section', () => {
    render(<ContactSection onOpenAICopilot={mockOnOpenAICopilot} />);

    // Use getAllByText since WeChat appears multiple times
    const wechatElements = screen.getAllByText(/WeChat/);
    expect(wechatElements.length).toBeGreaterThan(0);
  });
});
