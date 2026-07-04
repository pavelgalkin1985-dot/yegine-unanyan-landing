import { describe, expect, it } from 'vitest';
import { contacts } from './contacts';

describe('Telegram contact flow', () => {
  it('uses the activated Telegram bot start link while Business link is not active', () => {
    expect(contacts.telegramBusinessLink).toBe('TODO_TELEGRAM_BUSINESS_LINK');
    expect(contacts.telegramBotUsername).toBe('EgineunanyanBot');
    expect(contacts.telegramBotStartLink).toBe('https://t.me/EgineunanyanBot?start=site');
    expect(contacts.telegram.mode).toBe('bot');
    expect(contacts.telegram.href).toBe('https://t.me/EgineunanyanBot?start=site');
    expect(contacts.telegram.ctaLabel).toBe('Записаться через Telegram-бота');
    expect(contacts.telegram.showHint).toBe(true);
  });

  it('uses real secondary contact links', () => {
    expect(contacts.vk.href).toBe('https://vk.ru/id698842200');
    expect(contacts.max.href).toBe('tel:+79040844777');
    expect(contacts.max.phoneLabel).toBe('+7 904 084 4777');
  });
});
