import { render, screen, cleanup } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import App from './App';

describe('App', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders the main shell and header without crashing', () => {
    const { container } = render(<App />);

    // Check for the site shell wrapper
    const siteShell = container.querySelector('.site-shell');
    expect(siteShell).toBeInTheDocument();

    // Check for the header
    const siteHeader = container.querySelector('.site-header');
    expect(siteHeader).toBeInTheDocument();

    // Check for the main navigation to ensure data is mapped correctly
    const mainNav = screen.getByRole('navigation', { name: /Основная навигация/i });
    expect(mainNav).toBeInTheDocument();
  });
});
