import { createLeadHandler } from "@/lib/api/leads/handler.mjs";

const handler = createLeadHandler();

export async function POST(request: Request) {
  return handler.post(request);
}

export async function OPTIONS(request: Request) {
  return handler.options(request);
}
