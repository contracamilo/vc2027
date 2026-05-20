import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { PlaybackBar } from './PlaybackBar';

const baseProps = {
  time: 0,
  duration: 10,
  playing: false,
  onPlayPause: () => {},
  onReset: () => {},
  onSeek: () => {},
  onHover: () => {},
};

describe('PlaybackBar', () => {
  it('renders formatted current time and duration', () => {
    render(<PlaybackBar {...baseProps} time={3.5} duration={10} />);
    expect(screen.getByText('0:03.50')).toBeInTheDocument();
    expect(screen.getByText('0:10.00')).toBeInTheDocument();
  });

  it('calls onPlayPause when play button is clicked', async () => {
    const user = userEvent.setup();
    const onPlayPause = vi.fn();
    render(<PlaybackBar {...baseProps} onPlayPause={onPlayPause} />);
    await user.click(screen.getByTitle(/Play\/pause/));
    expect(onPlayPause).toHaveBeenCalledOnce();
  });

  it('calls onReset when reset button is clicked', async () => {
    const user = userEvent.setup();
    const onReset = vi.fn();
    render(<PlaybackBar {...baseProps} onReset={onReset} />);
    await user.click(screen.getByTitle(/Return to start/));
    expect(onReset).toHaveBeenCalledOnce();
  });
});
