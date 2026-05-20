import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Contact } from './Contact';

describe('Contact', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders all four contact channels', () => {
    render(<Contact />);
    expect(screen.getByText('k@volkov.dev')).toBeInTheDocument();
    expect(screen.getByText('github.com/kvolkov')).toBeInTheDocument();
    expect(screen.getByText('signal · @kvolkov.42')).toBeInTheDocument();
    expect(screen.getByText('volkov.dev/log')).toBeInTheDocument();
  });

  it('flips submit label after submit, then resets after 4 seconds', () => {
    render(<Contact />);

    fireEvent.change(screen.getByPlaceholderText('Your callsign'), {
      target: { value: 'K' },
    });
    fireEvent.change(screen.getByPlaceholderText('you@channel.dev'), {
      target: { value: 'k@v.dev' },
    });
    fireEvent.change(screen.getByPlaceholderText('What needs building?'), {
      target: { value: 'hi' },
    });

    const form = screen.getByPlaceholderText('Your callsign').closest('form')!;
    expect(screen.getByRole('button').textContent).toContain('TRANSMIT');

    act(() => {
      fireEvent.submit(form);
    });
    expect(screen.getByRole('button').textContent).toContain('TRANSMISSION ACK');

    act(() => {
      vi.advanceTimersByTime(4001);
    });
    expect(screen.getByRole('button').textContent).toContain('TRANSMIT');
  });
});
