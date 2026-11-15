import type { Core } from '@strapi/strapi';
import { requestRevalidation } from './lib/revalidate';

const leadAssignedSalesCondition = {
  displayName: 'Lead is assigned to the current Sales user',
  name: 'lead-assigned-sales-user',
  plugin: 'nacencomm-lead',
  handler(user: { id: string | number }) {
    return { assignedSalesUserId: String(user.id) };
  },
};

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register({ strapi }: { strapi: Core.Strapi }) {
    strapi.admin.services.permission.conditionProvider.register(leadAssignedSalesCondition);
  },

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    strapi.db.lifecycles.subscribe({
      models: ['plugin::upload.file'],
      async afterUpdate() {
        await requestRevalidation({ contentType: 'media' });
      },
      async afterDelete() {
        await requestRevalidation({ contentType: 'media' });
      },
    });
  },
};
