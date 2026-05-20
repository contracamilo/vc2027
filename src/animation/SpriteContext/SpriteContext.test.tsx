import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SpriteContext, useSprite } from './SpriteContext';

function Reader() {
  const { progress } = useSprite();
  return <span data-testid="p">{progress}</span>;
}

describe('SpriteContext', () => {
  it('defaults to zero progress', () => {
    render(<Reader />);
    expect(screen.getByTestId('p').textContent).toBe('0');
  });

  it('reads provider value', () => {
    render(
      <SpriteContext.Provider
        value={{ localTime: 1, progress: 0.5, duration: 2, visible: true }}
      >
        <Reader />
      </SpriteContext.Provider>,
    );
    expect(screen.getByTestId('p').textContent).toBe('0.5');
  });
});
