import { render, screen } from '@testing-library/react';
import { describe, expect, it, beforeEach, vi } from 'vitest';
import { Stage } from './Stage';

beforeEach(() => {
  localStorage.clear();
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
  vi.stubGlobal(
    'matchMedia',
    () => ({
      matches: false,
      media: '',
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
      onchange: null,
    }),
  );
});

describe('Stage', () => {
  it('renders children inside the canvas', () => {
    render(
      <Stage duration={5} autoplay={false}>
        <span data-testid="scene">scene</span>
      </Stage>,
    );
    expect(screen.getByTestId('scene')).toBeInTheDocument();
  });

  it('renders playback bar by default', () => {
    render(
      <Stage duration={5} autoplay={false}>
        <span>x</span>
      </Stage>,
    );
    expect(screen.getByTitle(/Play\/pause/)).toBeInTheDocument();
  });

  it('omits playback bar when showPlaybackBar is false', () => {
    render(
      <Stage duration={5} autoplay={false} showPlaybackBar={false}>
        <span>x</span>
      </Stage>,
    );
    expect(screen.queryByTitle(/Play\/pause/)).toBeNull();
  });
});
