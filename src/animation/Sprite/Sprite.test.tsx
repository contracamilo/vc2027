import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TimelineContext } from '@/animation/TimelineContext';
import { Sprite } from './Sprite';

function withTime(time: number, children: React.ReactNode) {
  return (
    <TimelineContext.Provider
      value={{ time, duration: 10, playing: false, setTime: () => {}, setPlaying: () => {} }}
    >
      {children}
    </TimelineContext.Provider>
  );
}

describe('Sprite', () => {
  it('renders nothing when time is before start', () => {
    render(
      withTime(
        0,
        <Sprite start={1} end={2}>
          <span data-testid="child">child</span>
        </Sprite>,
      ),
    );
    expect(screen.queryByTestId('child')).toBeNull();
  });

  it('renders nothing when time is after end', () => {
    render(
      withTime(
        5,
        <Sprite start={1} end={2}>
          <span data-testid="child">child</span>
        </Sprite>,
      ),
    );
    expect(screen.queryByTestId('child')).toBeNull();
  });

  it('renders children when time is within window', () => {
    render(
      withTime(
        1.5,
        <Sprite start={1} end={2}>
          <span data-testid="child">child</span>
        </Sprite>,
      ),
    );
    expect(screen.getByTestId('child')).toBeInTheDocument();
  });

  it('renders when keepMounted even outside window', () => {
    render(
      withTime(
        0,
        <Sprite start={1} end={2} keepMounted>
          <span data-testid="child">child</span>
        </Sprite>,
      ),
    );
    expect(screen.getByTestId('child')).toBeInTheDocument();
  });

  it('provides progress via children-as-function', () => {
    render(
      withTime(
        1.5,
        <Sprite start={1} end={3}>
          {({ progress }) => <span data-testid="p">{progress.toFixed(2)}</span>}
        </Sprite>,
      ),
    );
    expect(screen.getByTestId('p').textContent).toBe('0.25');
  });
});
