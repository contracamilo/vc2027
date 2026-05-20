import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Circle } from './Circle';

describe('Circle', () => {
  it('positions itself with left/top offset by radius', () => {
    const { container } = render(<Circle x={100} y={50} r={10} fill="red" />);
    const el = container.firstElementChild as HTMLElement;
    expect(el.style.left).toBe('90px');
    expect(el.style.top).toBe('40px');
    expect(el.style.width).toBe('20px');
    expect(el.style.height).toBe('20px');
  });

  it('applies stroke when given', () => {
    const { container } = render(
      <Circle x={0} y={0} r={5} stroke="#fff" strokeWidth={2} />,
    );
    const el = container.firstElementChild as HTMLElement;
    expect(el.style.border).toContain('2px solid');
  });
});
