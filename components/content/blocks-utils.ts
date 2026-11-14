/**
 * Tiện ích thuần (không JSX) cho nội dung Blocks của Strapi 5.
 * Dùng chung giữa BlocksRenderer và TableOfContents để id tiêu đề luôn khớp.
 */
import type { BlocksContent, BlocksInlineNode, BlocksNode } from "@/types/content";

export interface HeadingEntry {
  id: string;
  text: string;
  level: 2 | 3 | 4;
}

/** Chuyển chuỗi tiếng Việt thành slug an toàn cho thuộc tính id. */
export function slugifyVi(input: string): string {
  let slug = input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s-]+/g, "-")
    .slice(0, 80);

  if (!slug) return "muc";
  // CSS ID selectors không thể bắt đầu bằng số (gây lỗi querySelector)
  if (/^[0-9]/.test(slug)) {
    slug = `sec-${slug}`;
  }
  return slug;
}

export function inlineToPlainText(nodes: BlocksInlineNode[] | undefined): string {
  if (!Array.isArray(nodes)) return "";
  return nodes
    .map((n) => {
      if (!n) return "";
      if (n.type === "link") return inlineToPlainText(n.children);
      return typeof n.text === "string" ? n.text : "";
    })
    .join("");
}

/** Strapi cho phép h1-h6; trang đã có một h1 nên ép về h2-h4. */
export function clampHeadingLevel(level: number | undefined): 2 | 3 | 4 {
  if (!level || level <= 2) return 2;
  if (level === 3) return 3;
  return 4;
}

/** Lọc các khối hợp lệ; dữ liệu CMS lỗi/thiếu sẽ bị bỏ qua thay vì làm vỡ trang. */
export function sanitizeBlocks(content: unknown): BlocksNode[] {
  if (!Array.isArray(content)) return [];
  return content.filter(
    (b): b is BlocksNode => !!b && typeof b === "object" && typeof (b as { type?: unknown }).type === "string",
  );
}

/** Trả về map chỉ số khối → id tiêu đề (đã khử trùng lặp) và danh sách mục lục. */
export function buildHeadingIndex(content: BlocksContent | null | undefined): {
  ids: Map<number, string>;
  headings: HeadingEntry[];
} {
  const ids = new Map<number, string>();
  const headings: HeadingEntry[] = [];
  const used = new Map<string, number>();

  sanitizeBlocks(content).forEach((block, index) => {
    if (block.type !== "heading") return;
    const text = inlineToPlainText(block.children).trim();
    if (!text) return;
    const base = slugifyVi(text);
    const count = used.get(base) ?? 0;
    used.set(base, count + 1);
    const id = count === 0 ? base : `${base}-${count + 1}`;
    ids.set(index, id);
    headings.push({ id, text, level: clampHeadingLevel(block.level) });
  });

  return { ids, headings };
}

export function extractHeadings(content: BlocksContent | null | undefined): HeadingEntry[] {
  return buildHeadingIndex(content).headings;
}

/** Chỉ cho phép giao thức an toàn; còn lại trả về null (hiển thị như chữ thường). */
export function safeHref(url: unknown): string | null {
  if (typeof url !== "string") return null;
  // Loại bỏ khoảng trắng và ký tự điều khiển nhúng để tránh bypass (vd: java\0script:)
  const cleaned = url.replace(/[\u0000-\u001F\u007F-\u009F]/g, "").trim();
  if (!cleaned) return null;
  if (cleaned.startsWith("/") && !cleaned.startsWith("//")) return cleaned;
  if (cleaned.startsWith("#")) return cleaned;
  try {
    const parsed = new URL(cleaned);
    if (["http:", "https:", "mailto:", "tel:"].includes(parsed.protocol)) {
      return parsed.toString();
    }
  } catch {
    return null;
  }
  return null;
}

export function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href);
}
