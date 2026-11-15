export async function GET() {
  return Response.json(
    { status: "ok", service: "next" },
    { headers: { "Cache-Control": "no-store" } },
  );
}
