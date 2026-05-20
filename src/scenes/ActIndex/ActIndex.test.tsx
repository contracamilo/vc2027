import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TimelineContext } from '@/animation';
import { ActIndex } from './ActIndex';

function withTime(time: number) {
  return (
    <TimelineContext.Provider
      value={{ time, duration: 18, playing: false, setTime: () => {}, setPlaying: () => {} }}
    >
      <ActIndex />
    </TimelineContext.Provider>
  );
}

describe('ActIndex', () => {
  it('shows act 1 label at t=1', () => {
    render(withTime(1));
    expect(screen.getByText(/01 · TRANSMISSION/)).toBeInTheDocument();
  });

  it('shows act 3 label at t=9', () => {
    render(withTime(9));
    expect(screen.getByText(/03 · ECLIPSE/)).toBeInTheDocument();
  });

  it('falls back to last act when time is past all windows', () => {
    render(withTime(99));
    expect(screen.getByText(/05 · OPEN · CHANNEL/)).toBeInTheDocument();
  });
});
