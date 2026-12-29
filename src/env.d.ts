/// <reference path="../.astro/types.d.ts" />

// Needed for the environment variables!
interface ImportMetaEnv {
    readonly PORT: number
    readonly ALL_HOSTS: string
    readonly SITE_DOMAIN: string
}
interface ImportMeta {
    readonly env: ImportMetaEnv
}
declare module 'vite' {
    export function loadEnv(
        mode: string,
        envDir: string,
        prefixes?: string | string[]
    ): ImportMetaEnv
}