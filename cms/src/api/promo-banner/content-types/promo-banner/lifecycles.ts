import { requestRevalidation } from '../../../../lib/revalidate';

export default {
  async afterUpdate() { await requestRevalidation('homepage'); },
  async afterDelete() { await requestRevalidation('homepage'); },
};
