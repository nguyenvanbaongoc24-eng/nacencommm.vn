import { requestRevalidation } from '../../../../lib/revalidate';

export default {
  async afterUpdate() { await requestRevalidation('posts'); },
  async afterDelete() { await requestRevalidation('posts'); },
};
