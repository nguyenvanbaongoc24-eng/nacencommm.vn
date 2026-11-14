import { test, expect } from "@playwright/test";

test.describe("Task AG-10: Experience Upgrade & Interaction Audits", () => {
  test("1. PrimaryCtaPair consistent two-action intent on product and solution routes", async ({ page }) => {
    // Product route: /product/chu-ky-so-tu-xa
    await page.goto("/product/chu-ky-so-tu-xa");
    const productQuoteBtn = page.getByRole("link", { name: "Xem báo giá" }).first();
    const productConsultBtn = page.getByRole("link", { name: "Nhận tư vấn" }).first();

    await expect(productQuoteBtn).toBeVisible();
    await expect(productConsultBtn).toBeVisible();

    await expect(productQuoteBtn).toHaveAttribute("href", "/quote?product=chu-ky-so-tu-xa");
    await expect(productConsultBtn).toHaveAttribute("href", "/quote?product=chu-ky-so-tu-xa&mode=tu-van");

    // Solution route: /solution/ke-toan-tai-chinh
    await page.goto("/solution/ke-toan-tai-chinh");
    const solutionQuoteBtn = page.getByRole("link", { name: "Xem báo giá giải pháp" });
    const solutionConsultBtn = page.getByRole("link", { name: "Nhận tư vấn" }).first();

    await expect(solutionQuoteBtn).toBeVisible();
    await expect(solutionConsultBtn).toBeVisible();

    await expect(solutionQuoteBtn).toHaveAttribute("href", "/quote?solution=ke-toan-tai-chinh");
    await expect(solutionConsultBtn).toHaveAttribute("href", "/quote?solution=ke-toan-tai-chinh&mode=tu-van");
  });

  test("2. ContactDock presence on main pages and auto-hidden on /quote and /studio", async ({ page }) => {
    // Visible on Home (default desktop viewport)
    await page.goto("/");
    const dock = page.locator('aside[aria-label="Kênh liên hệ nhanh"]');
    await expect(dock).toBeVisible();

    const hotlineLink = dock.locator('a[href="tel:1900545407"]');
    await expect(hotlineLink).toBeVisible();

    const consultLink = dock.locator('a[href="/quote?mode=tu-van"]');
    await expect(consultLink).toBeVisible();

    // Visible on Support
    await page.goto("/support");
    await expect(page.locator('aside[aria-label="Kênh liên hệ nhanh"]')).toBeVisible();

    // Hidden on Quote Wizard to prevent overlapping forms
    await page.goto("/quote");
    await expect(page.locator('aside[aria-label="Kênh liên hệ nhanh"]')).toHaveCount(0);

    // Hidden on Studio Admin
    await page.goto("/studio");
    await expect(page.locator('aside[aria-label="Kênh liên hệ nhanh"]')).toHaveCount(0);
  });

  test("3. ContactDock safe layout at 390px mobile viewport without obstruction", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    // Verify ContactDock on mobile viewport
    const dock = page.locator('aside[aria-label="Kênh liên hệ nhanh di động"]');
    await expect(dock).toBeVisible();

    // Ensure dock is positioned within viewport bounds
    const box = await dock.boundingBox();
    expect(box).not.toBeNull();
    if (box) {
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(390 + 1); // 1px margin of error
      expect(box.y + box.height).toBeLessThanOrEqual(844 + 1);
    }
  });

  test("4. ProductFaqAccordion accessible details/summary interaction", async ({ page }) => {
    await page.goto("/product/chu-ky-so-tu-xa");

    const faqAccordion = page.locator('section[aria-label="Câu hỏi thường gặp"]');
    await expect(faqAccordion).toBeVisible();

    const firstDetail = faqAccordion.locator("details").first();
    await expect(firstDetail).toBeVisible();

    // Initially closed
    const initialOpen = await firstDetail.getAttribute("open");
    expect(initialOpen).toBeNull();

    // Click summary to toggle open
    const summary = firstDetail.locator("summary");
    await summary.click();

    await expect(firstDetail).toHaveAttribute("open", "");
  });

  test("5. Support page 4 task groups and no simulated fake lookup", async ({ page }) => {
    await page.goto("/support");

    // Group 1: Tra cứu chứng thư
    const lookupSection = page.locator("#tra-cuu");
    await expect(lookupSection).toBeVisible();
    const officialLookupLink = lookupSection.locator('a[href="https://www.ca2.vn/tra-cuu-chung-thu/"]');
    await expect(officialLookupLink).toBeVisible();

    // Verify NO mock simulated results or mock form input exists
    await expect(page.locator('input[placeholder*="Nhập mã số thuế để thử demo"]')).toHaveCount(0);
    await expect(page.locator("text=Bản Demo Giao diện — Không trả kết quả thật")).toHaveCount(0);

    // Group 2: Cài đặt và Hướng dẫn
    await expect(page.locator("#cai-dat")).toBeVisible();
    await expect(page.getByText("Driver USB Token CA2")).toBeVisible();
    await expect(page.getByText("Ký số Từ xa CA2 Mobile")).toBeVisible();

    // Group 3: Tài liệu & Biểu mẫu
    const docsSection = page.locator("#tai-lieu");
    await expect(docsSection).toBeVisible();
    const openDocsBtn = docsSection.getByRole("link", { name: "Mở Thư viện Tài liệu" });
    await expect(openDocsBtn).toBeVisible();
    await expect(openDocsBtn).toHaveAttribute("href", "/support/documents");

    // Group 4: Liên hệ kỹ thuật
    const contactSection = page.locator("#lien-he");
    await expect(contactSection).toBeVisible();
    await expect(contactSection.getByText("1900 54 54 07")).toBeVisible();
  });

  test("6. Document library (/support/documents) category filter, search, checksum & modal", async ({ page }) => {
    await page.goto("/support/documents");

    await expect(page.getByRole("heading", { level: 1, name: "Thư viện Tài liệu & Biểu mẫu Chữ ký số" })).toBeVisible();

    // Filter by Biểu mẫu tab
    const bieuMauTab = page.getByRole("tab", { name: /Biểu mẫu/i });
    await expect(bieuMauTab).toBeVisible();
    await bieuMauTab.click();

    // Should show BM-01 sample doc in table
    await expect(page.getByRole("table").getByText("Giấy Đề nghị Cấp Chứng thư số Công cộng CA2 (Mẫu BM-01)")).toBeVisible();

    // Search bar functionality
    const searchInput = page.getByRole("searchbox", { name: "Tìm kiếm tài liệu" });
    await searchInput.fill("414");

    // Clear category or switch to all to find 414
    const allTab = page.getByRole("tab", { name: /Tất cả tài liệu/i });
    await allTab.click();
    await expect(page.getByRole("cell", { name: /414/i }).first()).toBeVisible();

    // Click download button on a sample document to verify modal notice
    await searchInput.fill("BM-01");
    const downloadBtn = page.getByRole("button", { name: /Tải tệp|Tải văn bản/i }).first();
    await downloadBtn.click();

    // Dialog appears with sample notice and checksum
    const modal = page.getByRole("dialog");
    await expect(modal).toBeVisible();
    await expect(modal.getByText("Thông báo tải tài liệu")).toBeVisible();
    await expect(modal.getByText("[MẪU DEMO GIAO DIỆN]")).toBeVisible();

    // Close modal
    await modal.getByRole("button", { name: "Đóng" }).click();
    await expect(modal).toHaveCount(0);
  });

  test("7. Solution page (/solution) audience filter taxonomy and navigation", async ({ page }) => {
    await page.goto("/solution");

    await expect(page.getByRole("heading", { level: 1, name: "Giải pháp Chữ ký số & Bảo mật theo Nghiệp vụ" })).toBeVisible();

    // Check Audience Filter Tabs
    const keToanTab = page.getByRole("tab", { name: "Kế toán & Tài chính" });
    const lanhDaoTab = page.getByRole("tab", { name: "Ban Lãnh đạo" });
    const heThongLonTab = page.getByRole("tab", { name: "Hệ thống Lớn" });
    const smeTab = page.getByRole("tab", { name: "Doanh nghiệp SME" });

    await expect(keToanTab).toBeVisible();
    await expect(lanhDaoTab).toBeVisible();
    await expect(heThongLonTab).toBeVisible();
    await expect(smeTab).toBeVisible();

    // Filter by Kế toán & Tài chính
    await keToanTab.click();
    await expect(page.getByText("Giải pháp Ký số cho Bộ phận Kế toán & Tài chính")).toBeVisible();

    // Filter by Ban Lãnh đạo
    await lanhDaoTab.click();
    await expect(page.getByText("Giải pháp Ký số Cơ động cho Ban Lãnh đạo & Điều hành")).toBeVisible();
  });
});
