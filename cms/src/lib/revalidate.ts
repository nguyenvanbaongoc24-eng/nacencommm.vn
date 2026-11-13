type RevalidateScope = 'products' | 'posts' | 'certificates' | 'homepage';

const validScopes = new Set<RevalidateScope>(['products', 'posts', 'certificates', 'homepage']);

export async function requestRevalidation(scope: RevalidateScope): Promise<void> {
  if (!validScopes.has(scope)) return;
  const endpoint = process.env.NEXT_REVALIDATE_URL;
  const secret = process.env.NEXT_REVALIDATE_SECRET;
  if (!endpoint || !secret) return;
  const url = new URL(endpoint);
  url.searchParams.set('scope', scope);
  const response = await fetch(url, { method: 'POST', headers: { Authorization: `Bearer ${secret}` } });
  if (!response.ok) throw new Error(`Revalidation endpoint returned ${response.status}.`);
}
