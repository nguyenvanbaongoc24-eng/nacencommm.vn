import { requestRevalidation, type PublicContentType } from './revalidate';

type ContentResult = { publishedAt?: string | null; slug?: string };
type LifecycleEvent = { result?: ContentResult; params?: { data?: Record<string, unknown> } };

const isPublished = (event: LifecycleEvent) => Boolean(event.result?.publishedAt);
const changesPublication = (event: LifecycleEvent) => Object.hasOwn(event.params?.data ?? {}, 'publishedAt');

async function notify(contentType: PublicContentType, event: LifecycleEvent) {
  await requestRevalidation({ contentType, slug: event.result?.slug });
}

export function createPublicContentLifecycle(contentType: PublicContentType) {
  return {
    async afterCreate(event: LifecycleEvent) {
      if (isPublished(event)) await notify(contentType, event);
    },
    async afterUpdate(event: LifecycleEvent) {
      if (isPublished(event) || changesPublication(event)) await notify(contentType, event);
    },
    async afterDelete(event: LifecycleEvent) {
      if (isPublished(event)) await notify(contentType, event);
    },
  };
}
