import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import AICopilot from '../AICopilot';

import '../../i18n';

vi.mock('motion/react', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

// Mock scrollIntoView
beforeEach(() => {
  Element.prototype.scrollIntoView = vi.fn();
});

describe('AICopilot', () => {
  it('renders the AI assistant button when closed', () => {
    render(<AICopilot isOpen={false} onClose={vi.fn()} onOpen={vi.fn()} />);

    const button = screen.getByRole('button', { name: /open ai/i });
    expect(button).toBeInTheDocument();
  });

  it('renders the chat panel when open', () => {
    render(<AICopilot isOpen={true} onClose={vi.fn()} onOpen={vi.fn()} />);

    expect(screen.getByText(/AI CV ASSISTANT/)).toBeInTheDocument();
  });

  it('renders welcome message when open', () => {
    render(<AICopilot isOpen={true} onClose={vi.fn()} onOpen={vi.fn()} />);

    expect(screen.getByText(/AI assistant/)).toBeInTheDocument();
  });

  it('renders input field when open', () => {
    render(<AICopilot isOpen={true} onClose={vi.fn()} onOpen={vi.fn()} />);

    expect(screen.getByPlaceholderText(/Type your question/)).toBeInTheDocument();
  });
});
