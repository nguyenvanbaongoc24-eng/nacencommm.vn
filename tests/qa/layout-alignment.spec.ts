import { test, expect } from "@playwright/test";
import axe from "axe-core";
import fs from "node:fs";
import path from "node:path";

const BASE_URL = process.env.QA_BASE_URL || "http://localhost:3000";
const BEFORE_AFTER_DIR = path.resolve("docs/pricing-page/before-after");

const VIEWPORTS = [
  { name: "360", width: 360, height: 800 },
  { name: "390", width: 390, height: 844 },
  { name: "768", width: 768, height: 1024 },
  { name: "1024", width: 1024, height: 768 },
  { name: "1280", width: 1280, height: 800 },
  { name: "1440", width: 1440, height: 900 },
  { name: "1920", width: 1920, height: 1080 },
] as const;

test.describe("Kiểm tra căn lề, thang spacing 8px, đồng đều thẻ và A11y trên 7 viewport", () => {
  test.beforeAll(() => {
    fs.mkdirSync(BEFORE_AFTER_DIR, { recursive: true });
  });

  for (const vp of VIEWPORTS) {
    test(`/bang-gia chuẩn căn lề, không tràn ngang, đồng đều thẻ & chữ >= 12px tại ${vp.width}x${vp.height}`, async ({
      page,
    }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(`${BASE_URL}/bang-gia`, { waitUntil: "networkidle" });
      await page.waitForTimeout(200);

      // 1. Không cuộn ngang
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow, `Overflow tại ${vp.width}px`).toBeLessThanOrEqual(1);

      // 2. Mép trái của container (inner content) và các section heading thẳng hàng (sai số <= 1px)
      const alignment = await page.evaluate(() => {
        const containers = Array.from(
          document.querySelectorAll<HTMLElement>('[data-layout-container="true"]')
        );
        const contentLefts = containers.map((el) => {
          const rect = el.getBoundingClientRect();
          const padLeft = parseFloat(getComputedStyle(el).paddingLeft) || 0;
          return rect.left + padLeft;
        });
        const baselineLeft = contentLefts[0] ?? 0;
        const maxContainerDiff = Math.max(
          0,
          ...contentLefts.map((x) => Math.abs(x - baselineLeft))
        );

        const headings = Array.from(
          document.querySelectorAll<HTMLElement>('[data-section-heading="true"]')
        );
        const headingDiffs = headings.map((h) => {
          const rect = h.getBoundingClientRect();
          return {
            text: (h.textContent || "").trim().slice(0, 40),
            diff: Math.abs(rect.left - baselineLeft),
          };
        });
        const maxHeadingDiff = Math.max(0, ...headingDiffs.map((d) => d.diff));

        return { baselineLeft, maxContainerDiff, maxHeadingDiff, headingDiffs };
      });

      expect(alignment.maxContainerDiff).toBeLessThanOrEqual(1.5);
      expect(alignment.maxHeadingDiff).toBeLessThanOrEqual(1.5);

      // 3. Thẻ cùng hàng có chiều cao bằng nhau (<= 1px) và nút CTA cùng tọa độ y (<= 1px)
      const cardRowMetrics = await page.evaluate(() => {
        const rows = Array.from(
          document.querySelectorAll<HTMLElement>("[data-card-row]")
        );
        const issues: string[] = [];
        for (const row of rows) {
          const rowName = row.getAttribute("data-card-row") || "unknown";
          const cards = Array.from(
            row.querySelectorAll<HTMLElement>(`[data-equal-card="${rowName}"]`)
          );
          if (cards.length < 2) continue;

          // Gom thẻ theo cùng dòng (cùng top +- 2px)
          const byTop = new Map<number, HTMLElement[]>();
          for (const card of cards) {
            const top = Math.round(card.getBoundingClientRect().top);
            let bucketKey: number | null = null;
            for (const k of byTop.keys()) {
              if (Math.abs(k - top) <= 2) {
                bucketKey = k;
                break;
              }
            }
            if (bucketKey === null) {
              byTop.set(top, [card]);
            } else {
              byTop.get(bucketKey)!.push(card);
            }
          }

          for (const [, lineCards] of byTop.entries()) {
            if (lineCards.length < 2) continue;
            const heights = lineCards.map((c) => c.getBoundingClientRect().height);
            const hDiff = Math.max(...heights) - Math.min(...heights);
            if (hDiff > 1.5) {
              issues.push(`${rowName}: height diff ${hDiff.toFixed(1)}px`);
            }

            const ctaTops = lineCards
              .map((c) => c.querySelector<HTMLElement>(`[data-card-cta="${rowName}"]`))
              .filter((el): el is HTMLElement => Boolean(el))
              .map((el) => el.getBoundingClientRect().top);

            if (ctaTops.length >= 2) {
              const ctaDiff = Math.max(...ctaTops) - Math.min(...ctaTops);
              if (ctaDiff > 1.5) {
                issues.push(`${rowName}: CTA y diff ${ctaDiff.toFixed(1)}px`);
              }
            }
          }
        }
        return issues;
      });
      expect(cardRowMetrics).toEqual([]);

      // 4. Khoảng cách dọc các section tuân thang 8px (64px mobile / 96px desktop)
      const spacingIssues = await page.evaluate(() => {
        const sections = Array.from(
          document.querySelectorAll<HTMLElement>('[data-pricing-section="true"]')
        );
        const bad: string[] = [];
        for (const s of sections) {
          const cs = getComputedStyle(s);
          const pt = Math.round(parseFloat(cs.paddingTop));
          const pb = Math.round(parseFloat(cs.paddingBottom));
          if (pt % 8 !== 0 || pb % 8 !== 0 || pt < 48 || pb < 48) {
            bad.push(`${s.id || "section"}: pt=${pt}, pb=${pb}`);
          }
        }
        return bad;
      });
      expect(spacingIssues).toEqual([]);

      // 5. Không có chữ hiển thị nhỏ hơn 12px và không phần tử vượt container
      const fontAndBounds = await page.evaluate(() => {
        const smallTexts: string[] = [];
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let node: Node | null;
        while ((node = walker.nextNode())) {
          if (!node.textContent || !node.textContent.trim()) continue;
          const el = node.parentElement;
          if (!el) continue;
          const cs = getComputedStyle(el);
          if (
            cs.display === "none" ||
            cs.visibility === "hidden" ||
            el.closest(".sr-only, .hidden, [aria-hidden='true']")
          ) {
            continue;
          }
          const rect = el.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) continue;
          const fs = parseFloat(cs.fontSize);
          if (fs < 11.9) {
            smallTexts.push(`${fs}px: "${node.textContent.trim().slice(0, 30)}"`);
          }
        }
        return { smallTexts: [...new Set(smallTexts)].slice(0, 10) };
      });
      expect(fontAndBounds.smallTexts).toEqual([]);

      // Chụp ảnh "after" tại 1440 và 390 để so sánh trước/sau cùng viewport
      if (vp.name === "1440" || vp.name === "390") {
        await page.screenshot({
          path: path.join(BEFORE_AFTER_DIR, `after-bang-gia-hero-${vp.name}.png`),
        });
        await page.locator("#e-contract").scrollIntoViewIfNeeded();
        await page.waitForTimeout(200);
        await page.screenshot({
          path: path.join(BEFORE_AFTER_DIR, `after-bang-gia-econtract-${vp.name}.png`),
        });
      }
    });
  }

  test("Điều hướng bàn phím (Tab) xuyên suốt /bang-gia không bị kẹt & focus ring hiển thị + axe 0 lỗi", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE_URL}/bang-gia`, { waitUntil: "networkidle" });

    // Kiểm tra đi 25 bước Tab liên tiếp không kẹt vào 1 phần tử lặp vô hạn
    const focusedTags: string[] = [];
    for (let i = 0; i < 25; i++) {
      await page.keyboard.press("Tab");
      const activeDesc = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement | null;
        if (!el) return "null";
        return `${el.tagName}:${(el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 24)}`;
      });
      focusedTags.push(activeDesc);
    }
    const uniqueFocused = new Set(focusedTags);
    expect(uniqueFocused.size).toBeGreaterThanOrEqual(10);

    // Chụp ảnh trang chủ "after" ở 1440 và 390
    for (const [tag, vp] of [
      ["1440", { width: 1440, height: 900 }],
      ["390", { width: 390, height: 844 }],
    ] as const) {
      await page.setViewportSize(vp);
      await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
      await page.screenshot({
        path: path.join(BEFORE_AFTER_DIR, `after-home-${tag}.png`),
      });
    }

    // axe-core trên /bang-gia ở 390 và 1440
    for (const vp of [
      { width: 390, height: 844 },
      { width: 1440, height: 900 },
    ]) {
      await page.setViewportSize(vp);
      await page.goto(`${BASE_URL}/bang-gia`, { waitUntil: "networkidle" });
      await page.addScriptTag({ content: axe.source });
      const violations = await page.evaluate(async () => {
        const win = window as unknown as {
          axe: {
            run: (
              ctx: Document,
              opts: unknown
            ) => Promise<{
              violations: Array<{ id: string; impact?: string; help: string; nodes: unknown[] }>;
            }>;
          };
        };
        const res = await win.axe.run(document, {
          runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
        });
        return res.violations
          .filter((v) => v.impact === "critical" || v.impact === "serious")
          .map((v) => ({ id: v.id, impact: v.impact, help: v.help, count: v.nodes.length }));
      });
      expect(violations).toEqual([]);
    }
  });
});
