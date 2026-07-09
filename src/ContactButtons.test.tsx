import { render, screen } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
import { ContactButtons } from './App';
import { contacts } from './data/contacts';

describe('ContactButtons', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders default behavior (not compact) correctly', () => {
    const { container } = render(<ContactButtons />);

    // Check container class
    expect(container.firstChild).toHaveClass('contact-actions');
    expect(container.firstChild).not.toHaveClass('contact-actions--compact');

    // Telegram button checks
    const telegramLink = screen.getByRole('link', { name: contacts.telegram.ctaLabel });
    expect(telegramLink).toBeInTheDocument();
    expect(telegramLink).toHaveAttribute('href', contacts.telegram.href);

    // Hint check
    if (contacts.telegram.showHint) {
      const hint = screen.getByText(contacts.telegram.hint);
      expect(hint).toBeInTheDocument();
      expect(hint).toHaveClass('telegram-flow-note');
    } else {
      const hint = screen.queryByText(contacts.telegram.hint);
      expect(hint).not.toBeInTheDocument();
    }
  });

  it('renders compact behavior correctly', () => {
    const { container } = render(<ContactButtons compact />);

    // Check container class
    expect(container.firstChild).toHaveClass('contact-actions');
    expect(container.firstChild).toHaveClass('contact-actions--compact');

    // Telegram button checks
    const telegramLink = screen.getByRole('link', { name: contacts.telegram.compactLabel });
    expect(telegramLink).toBeInTheDocument();
    expect(telegramLink).toHaveAttribute('href', contacts.telegram.href);

    // Hint check should NOT be present when compact
    if (contacts.telegram.hint) {
      const hint = screen.queryByText(contacts.telegram.hint);
      expect(hint).not.toBeInTheDocument();
    }
  });

  it('renders MAX, VK links and phone correctly', () => {
    render(<ContactButtons />);

    // MAX link
    const maxLink = screen.getByRole('link', { name: 'Написать в MAX' });
    expect(maxLink).toBeInTheDocument();
    expect(maxLink).toHaveAttribute('href', contacts.max.href);

    // VK link
    const vkLink = screen.getByRole('link', { name: 'VK' });
    expect(vkLink).toBeInTheDocument();
    expect(vkLink).toHaveAttribute('href', contacts.vk.href);

    // Phone link
    const phoneLink = screen.getByRole('link', { name: contacts.max.phoneLabel });
    expect(phoneLink).toBeInTheDocument();
    expect(phoneLink).toHaveAttribute('href', contacts.max.href);
  });
});
