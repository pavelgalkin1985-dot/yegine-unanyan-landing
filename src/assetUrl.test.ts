import { describe, it, expect, vi, afterEach } from 'vitest';
import { assetUrl } from './App';

describe('assetUrl', () => {

  afterEach(() => {
    // Reset import.meta.env after each test
    vi.unstubAllEnvs();
  });

  it('prepends BASE_URL to the provided path', () => {
    vi.stubEnv('BASE_URL', '/custom-base/');
    const path = 'images/photo.jpg';
    expect(assetUrl(path)).toBe('/custom-base/images/photo.jpg');
  });

  it('works correctly when BASE_URL is empty', () => {
    vi.stubEnv('BASE_URL', '');
    const path = '/assets/script.js';
    expect(assetUrl(path)).toBe('/assets/script.js');
  });

  it('works correctly when BASE_URL is just a slash', () => {
    vi.stubEnv('BASE_URL', '/');
    const path = 'favicon.ico';
    expect(assetUrl(path)).toBe('/favicon.ico');
  });

  it('handles empty path correctly', () => {
    vi.stubEnv('BASE_URL', '/base/');
    const path = '';
    expect(assetUrl(path)).toBe('/base/');
  });
});
