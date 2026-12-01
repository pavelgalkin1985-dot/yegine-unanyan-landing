/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_TELEGRAM_BUSINESS_LINK?: string;
  readonly VITE_TELEGRAM_BOT_USERNAME?: string;
  readonly VITE_TELEGRAM_FALLBACK_LINK?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
