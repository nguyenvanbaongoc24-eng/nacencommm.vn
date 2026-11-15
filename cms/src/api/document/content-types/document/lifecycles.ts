import { createPublicContentLifecycle } from '../../../../lib/public-content-lifecycle';

const uid = 'api::document.document';
const fields = ['checksumSha256', 'approver', 'effectiveDate', 'file'] as const;

function assertPublishable(data: Record<string, unknown>) {
  const missing = fields.filter((field) => !data[field]);
  if (missing.length) throw new Error(`Document cannot be published without: ${missing.join(', ')}.`);
  if (data.documentStatus !== 'Approved') throw new Error('Document cannot be published until documentStatus is Approved.');
}

export default {
  async beforeUpdate(event: { params: { where: { id?: number }; data: Record<string, unknown> } }) {
    if (!event.params.data.publishedAt) return;
    const current = await strapi.db.query(uid).findOne({ where: event.params.where });
    assertPublishable({ ...current, ...event.params.data });
  },
  async beforeCreate(event: { params: { data: Record<string, unknown> } }) {
    if (event.params.data.publishedAt) assertPublishable(event.params.data);
  },
  ...createPublicContentLifecycle('document'),
};
