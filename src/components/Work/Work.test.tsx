import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Work } from './Work';
import { projects } from '@/data';

describe('Work', () => {
  it('renders the section header', () => {
    render(<Work />);
    expect(screen.getByText('SELECTED WORK')).toBeInTheDocument();
  });

  it('renders one card per project', () => {
    render(<Work />);
    for (const p of projects) {
      expect(screen.getByText(p.name)).toBeInTheDocument();
    }
  });
});
