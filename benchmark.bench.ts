import { bench, describe } from 'vitest';

const BASE_URL = import.meta.env.BASE_URL || '/';

const assetUrlUncached = (path: string) => `${import.meta.env.BASE_URL || '/'}${path}`;
const assetUrlCached = (path: string) => `${BASE_URL}${path}`;

describe('assetUrl performance', () => {
  bench('uncached access', () => {
    assetUrlUncached('/image.png');
  });

  bench('cached access', () => {
    assetUrlCached('/image.png');
  });
});
