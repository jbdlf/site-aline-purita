/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Token público do Cloudflare Web Analytics. Sem ele, o snippet não é injetado. */
  readonly PUBLIC_CF_ANALYTICS_TOKEN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
