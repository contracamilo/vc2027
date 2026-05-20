import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TimelineContext, useTime, useTimeline } from './TimelineContext';

function Reader() {
  const t = useTime();
  const { duration } = useTimeline();
  return (
    <span data-testid="reader">
      {t}|{duration}
    </span>
  );
}

describe('TimelineContext', () => {
  it('exposes default values without a provider', () => {
    render(<Reader />);
    expect(screen.getByTestId('reader').textContent).toBe('0|0');
  });

  it('exposes provider values through useTime / useTimeline', () => {
    render(
      <TimelineContext.Provider
        value={{
          time: 1.5,
          duration: 10,
          playing: true,
          setTime: () => {},
          setPlaying: () => {},
        }}
      >
        <Reader />
      </TimelineContext.Provider>,
    );
    expect(screen.getByTestId('reader').textContent).toBe('1.5|10');
  });
});
