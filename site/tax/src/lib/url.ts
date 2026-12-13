import { HUB } from './taxonomy';

/** Adds the /blog/tax base to a root-relative path. Absolute URLs pass through. */
export function withBase(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${HUB.basePath}${path.startsWith('/') ? path : `/${path}`}`;
}
