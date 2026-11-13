import { requestRevalidation } from '../../../../lib/revalidate';

export default {
  async afterUpdate() { await requestRevalidation('certificates'); },
  async afterDelete() { await requestRevalidation('certificates'); },
};
