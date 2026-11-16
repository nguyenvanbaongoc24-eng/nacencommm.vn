export type PublicContentType =
  | 'product'
  | 'pricing-plan'
  | 'solution'
  | 'document'
  | 'audience'
  | 'certificate'
  | 'banner'
  | 'promo-banner'
  | 'homepage-section'
  | 'post'
  | 'partner'
  | 'award'
  | 'site-settings'
  | 'media';

type RevalidationEvent = { contentType: PublicContentType; slug?: string };

const responseExcerpt = async (response: Response) => (await response.text()).slice(0, 240);

export async function requestRevalidation(event: RevalidationEvent, env = process.env): Promise<void> {
  const endpoint = env.WEB_REVALIDATE_URL;
  const secret = env.REVALIDATE_SECRET;
  if (!endpoint || !secret) {
    console.warn('[revalidate] skipped: WEB_REVALIDATE_URL or REVALIDATE_SECRET is not configured.', { contentType: event.contentType });
    return;
  }

  const headers: Record<string, string> = {
    Authorization: `Bearer ${secret}`,
    'Content-Type': 'application/json',
  };
  if (env.VERCEL_AUTOMATION_BYPASS_SECRET) {
    headers['x-vercel-protection-bypass'] = env.VERCEL_AUTOMATION_BYPASS_SECRET;
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(event),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error('[revalidate] delivery failed.', {
        contentType: event.contentType,
        slug: event.slug,
        status: response.status,
        response: await responseExcerpt(response),
      });
    }
  } catch (error) {
    console.error('[revalidate] delivery failed.', {
      contentType: event.contentType,
      slug: event.slug,
      error: error instanceof Error ? error.message : 'unknown error',
    });
  }
}
