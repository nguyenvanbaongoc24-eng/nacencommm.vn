import { requestRevalidation } from '../../../../lib/revalidate';

export default {
  async afterUpdate() { await requestRevalidation('products'); },
  async afterDelete() { await requestRevalidation('products'); },
};
