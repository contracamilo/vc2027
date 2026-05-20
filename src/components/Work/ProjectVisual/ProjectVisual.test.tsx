import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { VisualKind } from '@/types';
import { ProjectVisual } from './ProjectVisual';

const kinds: VisualKind[] = ['orbit', 'eclipse', 'planet', 'rings', 'lens', 'binary'];

describe('ProjectVisual', () => {
  it.each(kinds)('renders kind=%s with multiple child elements', (kind) => {
    const { container } = render(<ProjectVisual kind={kind} accent="red" />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.getAttribute('data-kind')).toBe(kind);
    expect(root.children.length).toBeGreaterThanOrEqual(3);
  });

  it.each(['red', 'white'] as const)('renders accent=%s', (accent) => {
    const { container } = render(<ProjectVisual kind="orbit" accent={accent} />);
    expect((container.firstElementChild as HTMLElement).getAttribute('data-accent')).toBe(
      accent,
    );
  });
});
