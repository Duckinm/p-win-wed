/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_MAX_DRAW_NUMBER: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
