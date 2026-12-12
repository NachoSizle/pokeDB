/// <reference types="astro/client" />
interface ImportMetaEnv {
  readonly PUBLIC_MODEL_BASE_URL?: string;
  readonly PUBLIC_MODEL_VERSION?: string;
}
interface ImportMeta { readonly env: ImportMetaEnv }
