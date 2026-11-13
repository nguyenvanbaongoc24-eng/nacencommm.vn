import { timingSafeEqual } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

const allowedScopes = new Set(["products", "posts", "certificates", "homepage"]);

function hasValidSecret(provided: string | null, expected: string): boolean {
  if (!provided) return false;
  const providedBuffer = Buffer.from(provided);
  const expectedBuffer = Buffer.from(expected);
  return providedBuffer.length === expectedBuffer.length && timingSafeEqual(providedBuffer, expectedBuffer);
}

export async function POST(request: NextRequest) {
  const expectedSecret = process.env.REVALIDATE_SECRET;
  if (!expectedSecret) {
    return NextResponse.json({ error: "Revalidation is not configured." }, { status: 503 });
  }

  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? request.nextUrl.searchParams.get("secret");
  if (!hasValidSecret(token, expectedSecret)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const scope = request.nextUrl.searchParams.get("scope");
  if (!scope || !allowedScopes.has(scope)) {
    return NextResponse.json({ error: "Invalid revalidation scope." }, { status: 400 });
  }

  if (scope === "products") {
    revalidateTag("strapi:products", "max");
    revalidatePath("/product/[slug]", "page");
  } else if (scope === "posts") {
    revalidateTag("strapi:posts", "max");
    revalidatePath("/news/[slug]", "page");
    revalidatePath("/news-list");
  } else if (scope === "certificates") {
    revalidateTag("strapi:certificates", "max");
    revalidatePath("/introduce");
  } else {
    revalidatePath("/");
  }
  revalidatePath("/sitemap.xml");

  return NextResponse.json({ revalidated: true, scope });
}
