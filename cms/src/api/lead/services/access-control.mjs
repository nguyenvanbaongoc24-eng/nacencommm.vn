/**
 * The rule used by the Lead-specific Strapi admin condition. It is intentionally
 * independent of role names in the UI so it can be tested before a development
 * administrator configures the condition in Settings → Roles.
 */
export function canReadLead({ role, salesUserId }, lead) {
  if (role === "Admin") return true;
  return role === "Sales" && Boolean(salesUserId) && lead.assignedSalesUserId === salesUserId;
}

export function canModifyLead({ role, salesUserId }, lead) {
  return canReadLead({ role, salesUserId }, lead);
}
