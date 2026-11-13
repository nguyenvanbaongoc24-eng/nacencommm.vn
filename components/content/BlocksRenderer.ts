import React from "react";
import type {
  BlocksContent,
  BlocksHeadingBlock,
  BlocksInlineNode,
  BlocksListBlock,
  BlocksListItemNode,
  BlocksNode,
  BlocksParagraphBlock,
  BlocksQuoteBlock,
  BlocksCodeBlock,
  BlocksImageBlock,
} from "@/types/content";
import {
  buildHeadingIndex,
  clampHeadingLevel,
  isExternalHref,
  safeHref,
  sanitizeBlocks,
} from "./blocks-utils";
import { CmsImage } from "./CmsImage";
import { cn } from "@/lib/utils";

export interface BlocksRendererProps {
  content?: BlocksContent | null;
  className?: string;
}

/** Render các node định dạng text bên trong (đậm, nghiêng, gạch chân, code, link) */
function renderInlineNode(node: BlocksInlineNode, key: number | string): React.ReactNode {
  if (!node) return null;

  if (node.type === "link") {
    const safeUrl = safeHref(node.url);
    const children = Array.isArray(node.children)
      ? node.children.map((child, idx) => renderInlineNode(child, `${key}-link-${idx}`))
      : null;

    if (!safeUrl) {
      return React.createElement("span", { key }, children);
    }

    const isExternal = isExternalHref(safeUrl);
    return React.createElement(
      "a",
      {
        key,
        href: safeUrl,
        target: isExternal ? "_blank" : undefined,
        rel: isExternal ? "noopener noreferrer" : undefined,
        className:
          "font-medium text-primary underline underline-offset-4 hover:text-primary/80 transition-colors",
      },
      children,
    );
  }

  if (node.type === "text") {
    let element: React.ReactNode = node.text;

    if (node.code) {
      element = React.createElement(
        "code",
        {
          className:
            "px-1.5 py-0.5 rounded-md bg-muted text-foreground font-mono text-[0.875em] border border-border/50",
        },
        element,
      );
    }
    if (node.bold) {
      element = React.createElement(
        "strong",
        { className: "font-semibold text-foreground" },
        element,
      );
    }
    if (node.italic) {
      element = React.createElement("em", { className: "italic" }, element);
    }
    if (node.underline) {
      element = React.createElement(
        "u",
        { className: "underline underline-offset-2" },
        element,
      );
    }
    if (node.strikethrough) {
      element = React.createElement("s", { className: "line-through opacity-80" }, element);
    }

    return React.createElement(React.Fragment, { key }, element);
  }

  return null;
}

function renderInlines(nodes: BlocksInlineNode[] | undefined, blockKey: number | string) {
  if (!Array.isArray(nodes)) return null;
  return nodes.map((node, i) => renderInlineNode(node, `${blockKey}-in-${i}`));
}

/** Component chính hiển thị nội dung Strapi 5 Blocks an toàn */
export function BlocksRenderer({ content, className }: BlocksRendererProps): React.ReactElement | null {
  const blocks = sanitizeBlocks(content);

  if (!blocks.length) {
    return null;
  }

  const { ids: headingIdMap } = buildHeadingIndex(blocks);

  return React.createElement(
    "div",
    {
      className: cn(
        "prose prose-slate dark:prose-invert max-w-none text-foreground/90 leading-relaxed space-y-4",
        className,
      ),
    },
    blocks.map((block, index) => renderBlock(block, index, headingIdMap)),
  );
}

function renderBlock(
  block: BlocksNode,
  index: number,
  headingIdMap: Map<number, string>,
): React.ReactNode {
  switch (block.type) {
    case "paragraph": {
      const pBlock = block as BlocksParagraphBlock;
      if (!pBlock.children || pBlock.children.length === 0) {
        return React.createElement("div", {
          key: `p-${index}`,
          className: "h-2",
          "aria-hidden": "true",
        });
      }
      return React.createElement(
        "p",
        {
          key: `p-${index}`,
          className: "text-base text-foreground/90 leading-relaxed my-3",
        },
        renderInlines(pBlock.children, index),
      );
    }

    case "heading": {
      const hBlock = block as BlocksHeadingBlock;
      const level = clampHeadingLevel(hBlock.level);
      const headingId = headingIdMap.get(index);

      const headingClasses = {
        2: "text-2xl font-bold tracking-tight text-foreground mt-8 mb-4 scroll-mt-24",
        3: "text-xl font-semibold tracking-tight text-foreground mt-6 mb-3 scroll-mt-24",
        4: "text-lg font-medium tracking-tight text-foreground mt-4 mb-2 scroll-mt-24",
      }[level];

      const children = renderInlines(hBlock.children, index);
      const tag = `h${level}`;

      return React.createElement(
        tag,
        {
          key: `h-${index}`,
          id: headingId,
          className: headingClasses,
        },
        React.createElement(
          "a",
          {
            href: `#${headingId}`,
            className: "no-underline hover:text-primary transition-colors",
          },
          children,
        ),
      );
    }

    case "list": {
      const listBlock = block as BlocksListBlock;
      const isOrdered = listBlock.format === "ordered";
      const tag = isOrdered ? "ol" : "ul";

      return React.createElement(
        tag,
        {
          key: `list-${index}`,
          className: cn(
            "my-3 pl-6 space-y-1.5 text-foreground/90",
            isOrdered ? "list-decimal" : "list-disc",
          ),
        },
        listBlock.children.map((item, itemIdx) => {
          if (item.type === "list-item") {
            const li = item as BlocksListItemNode;
            return React.createElement(
              "li",
              {
                key: `li-${index}-${itemIdx}`,
                className: "leading-relaxed",
              },
              renderInlines(li.children, `${index}-${itemIdx}`),
            );
          }
          if (item.type === "list") {
            return renderBlock(item, index * 100 + itemIdx, headingIdMap);
          }
          return null;
        }),
      );
    }

    case "quote": {
      const qBlock = block as BlocksQuoteBlock;
      return React.createElement(
        "blockquote",
        {
          key: `quote-${index}`,
          className:
            "border-l-4 border-primary bg-muted/30 px-4 py-3 my-4 italic text-foreground/90 rounded-r-lg",
        },
        renderInlines(qBlock.children, index),
      );
    }

    case "code": {
      const codeBlock = block as BlocksCodeBlock;
      const codeText = Array.isArray(codeBlock.children)
        ? codeBlock.children.map((c) => c.text).join("")
        : "";

      return React.createElement(
        "pre",
        {
          key: `code-${index}`,
          className:
            "bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto my-4 text-xs font-mono border border-slate-800",
        },
        React.createElement("code", null, codeText),
      );
    }

    case "image": {
      const imgBlock = block as BlocksImageBlock;
      return React.createElement(CmsImage, {
        key: `img-${index}`,
        media: imgBlock.image,
        aspectRatio: "16/9",
        className: "my-6",
      });
    }

    default:
      return null;
  }
}

export default BlocksRenderer;
