import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Nav } from './Nav';

describe('Nav', () => {
  it('renders the logo, links, and status pill', () => {
    render(<Nav />);
    expect(screen.getByText('K·VOLKOV')).toBeInTheDocument();
    expect(screen.getByText('Work')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Contact')).toBeInTheDocument();
    expect(screen.getByText('OPEN · 2026.Q3')).toBeInTheDocument();
  });

  it('toggles the mobile menu via the hamburger button', async () => {
    const user = userEvent.setup();
    render(<Nav />);
    const toggle = screen.getByLabelText('Menu');
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  it('marks itself scrolled after scrollY passes 40', () => {
    render(<Nav />);
    const nav = screen.getByText('K·VOLKOV').closest('nav');
    expect(nav?.className).not.toMatch(/scrolled/);

    act(() => {
      Object.defineProperty(window, 'scrollY', { value: 80, configurable: true });
      fireEvent.scroll(window);
    });

    expect(nav?.className).toMatch(/scrolled/);
  });
});
