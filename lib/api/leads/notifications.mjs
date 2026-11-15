import { mkdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { randomUUID } from "node:crypto";

function eventFor(lead, result) {
  return {
    kind: "lead.created",
    mode: "simulation-only",
    createdAt: new Date().toISOString(),
    leadDocumentId: result.documentId,
    branch: lead.branch,
    assigneeKey: lead.assigneeKey,
    // Intentionally no contact details, company name, tax ID, or message.
  };
}

export function createNotificationAdapter({ mode = process.env.LEAD_NOTIFICATION_ADAPTER ?? "console", outboxDir = process.env.LEAD_NOTIFICATION_OUTBOX_DIR } = {}) {
  if (mode === "file") {
    if (!outboxDir) throw new Error("LEAD_NOTIFICATION_OUTBOX_DIR is required for file simulation.");
    const safeDir = resolve(/* turbopackIgnore: true */ outboxDir);
    return {
      async notify(lead, result) {
        await mkdir(safeDir, { recursive: true });
        const name = `lead-${Date.now()}-${randomUUID()}.json`;
        await writeFile(join(safeDir, name), `${JSON.stringify(eventFor(lead, result))}\n`, { encoding: "utf8", mode: 0o600 });
      },
    };
  }

  if (mode === "console") {
    return {
      async notify(lead, result) {
        // Safe operational event only; never include personal data in logs.
        console.info("[lead-notification:simulation]", eventFor(lead, result));
      },
    };
  }

  throw new Error("Unsupported lead notification adapter.");
}
