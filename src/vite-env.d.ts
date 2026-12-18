/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly RSVP_SHEET_WEBHOOK_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
