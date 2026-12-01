import { render, screen } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
import { SectionHeading } from './App';

describe('SectionHeading', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders correctly with eyebrow and title only', () => {
    render(<SectionHeading eyebrow="My Eyebrow" title="My Title" />);

    const eyebrow = screen.getByText('My Eyebrow');
    expect(eyebrow).toBeInTheDocument();
    expect(eyebrow).toHaveClass('eyebrow');

    const title = screen.getByText('My Title');
    expect(title).toBeInTheDocument();
    expect(title.tagName).toBe('H2');

    // Make sure text paragraph is not rendered
    const paragraphs = screen.getAllByRole('paragraph').filter(p => !p.classList.contains('eyebrow'));
    expect(paragraphs.length).toBe(0);
  });

  it('renders correctly with all props including text', () => {
    render(<SectionHeading eyebrow="My Eyebrow" title="My Title" text="My Text" />);

    const eyebrow = screen.getByText('My Eyebrow');
    expect(eyebrow).toBeInTheDocument();

    const title = screen.getByText('My Title');
    expect(title).toBeInTheDocument();

    const text = screen.getByText('My Text');
    expect(text).toBeInTheDocument();
    expect(text.tagName).toBe('P');
  });
});
