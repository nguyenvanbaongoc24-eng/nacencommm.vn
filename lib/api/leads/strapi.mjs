export class StrapiLeadError extends Error {}
export class DuplicateLeadError extends StrapiLeadError {}

function hasIdempotencyConflict(body) {
  const errors = body?.error?.details?.errors;
  return Array.isArray(errors) && errors.some((error) => Array.isArray(error.path) && error.path.includes("idempotencyKey"));
}

export async function createStrapiLead({ baseUrl, token, data, fetchFn = fetch, timeoutMs = 10_000 }) {
  if (!baseUrl || !token) throw new StrapiLeadError("Lead service is not configured.");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetchFn(`${baseUrl.replace(/\/$/u, "")}/api/leads`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ data }),
      signal: controller.signal,
      cache: "no-store",
    });
    if (!response.ok) {
      const body = await response.json().catch(() => undefined);
      if (response.status === 409 || hasIdempotencyConflict(body)) throw new DuplicateLeadError("Lead was already accepted.");
      throw new StrapiLeadError("Lead service rejected the request.");
    }
    const body = await response.json();
    return { documentId: body?.data?.documentId ?? body?.data?.id ?? null };
  } catch (error) {
    if (error instanceof StrapiLeadError) throw error;
    throw new StrapiLeadError("Lead service is unavailable.");
  } finally {
    clearTimeout(timer);
  }
}
