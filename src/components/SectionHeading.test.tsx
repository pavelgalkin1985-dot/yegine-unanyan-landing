import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { SectionHeading } from './SectionHeading';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

describe('SectionHeading', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders correctly with required props', () => {
    render(<SectionHeading eyebrow="Test Eyebrow" title="Test Title" />);

    expect(screen.getByText('Test Eyebrow')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Test Title' })).toBeInTheDocument();
  });

  it('renders text when provided', () => {
    render(<SectionHeading eyebrow="Test Eyebrow" title="Test Title" text="Test Text" />);

    expect(screen.getByText('Test Text')).toBeInTheDocument();
  });
});
