/** Absolute canonical URL for a site path. */
export function canonicalUrl(path: string, siteUrl: string): string {
  return new URL(path, siteUrl).href;
}
