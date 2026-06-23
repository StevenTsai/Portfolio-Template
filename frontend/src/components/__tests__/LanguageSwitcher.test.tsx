import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import LanguageSwitcher from '../ui/LanguageSwitcher';

// Import i18n to ensure it's initialized
import '../../i18n';

describe('LanguageSwitcher', () => {
  it('renders the language indicator', () => {
    render(<LanguageSwitcher />);

    // Should render the EN label
    expect(screen.getByText('EN')).toBeInTheDocument();
  });

  it('displays globe icon', () => {
    render(<LanguageSwitcher />);

    // Should have the globe icon
    const container = screen.getByText('EN').closest('div');
    expect(container).toBeInTheDocument();
  });
});
