// Prefixes site-relative paths with the configured `base`, so links work both on
// https://<user>.github.io/<repo>/ and later on a custom domain served at `/`.
const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export const withBase = (path: string) => base + path.replace(/^\//, '');

export const absUrl = (path: string, site: URL | undefined) => new URL(withBase(path), site).href;
