import { requestRevalidation } from '../../../../lib/revalidate';
import { validateSiteSettingsInput } from '../../../../lib/site-settings-validation';

type SiteSettingsData = {
  zaloUrl?: unknown;
  messengerUrl?: unknown;
  supportEmail?: unknown;
  socialLinks?: unknown;
};

export default {
  async beforeCreate(event: { params: { data: SiteSettingsData } }) {
    validateSiteSettingsInput(event.params.data);
  },
  async beforeUpdate(event: { params: { data: SiteSettingsData } }) {
    validateSiteSettingsInput(event.params.data);
  },
  async afterCreate() {
    await requestRevalidation({ contentType: 'site-settings' });
  },
  async afterUpdate() {
    await requestRevalidation({ contentType: 'site-settings' });
  },
};
