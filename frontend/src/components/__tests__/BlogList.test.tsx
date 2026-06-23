import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import BlogList from '../BlogList';

import '../../i18n';

vi.mock('motion/react', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    a: ({ children, ...props }: any) => <a {...props}>{children}</a>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

vi.mock('react-router-dom', () => ({
  Link: ({ children, to, ...props }: any) => <a href={to} {...props}>{children}</a>,
  useNavigate: () => vi.fn(),
  useLocation: () => ({ pathname: '/blog' }),
}));

describe('BlogList', () => {
  it('renders blog section heading', () => {
    render(<BlogList />);

    expect(screen.getByText(/Tech Blog/)).toBeInTheDocument();
  });

  it('renders the blog container', () => {
    render(<BlogList />);

    // The heading should exist in the DOM
    const heading = screen.getByText(/Tech Blog/);
    expect(heading).toBeDefined();
  });
});
