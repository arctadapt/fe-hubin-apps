/** Translate backend-generated public upload URLs into a same-origin asset path.
 * Do not use this for private documents, which require bearer authentication. */
export function publicImagePath(value: unknown): string | undefined {
  if (typeof value !== 'string') return;
  const match = value.match(/\/uploads\/([a-zA-Z0-9_-]+\.(?:jpe?g|png|webp))$/i);
  return match ? `/hubin-public/${match[1]}` : undefined;
}
