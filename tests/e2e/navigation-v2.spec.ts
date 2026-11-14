import { test, expect } from "@playwright/test";

test.describe("PHẦN D: Navigation, Announcement Banner & Footer Enhancements", () => {
  test("1. AnnouncementBanner behavior (sample content gate & dismiss)", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    const banner = page.locator('aside[aria-label="Thông báo và chương trình ưu đãi"]');
    const isSampleMode = process.env.NEXT_PUBLIC_SHOW_SAMPLE_CONTENT === "1";
    if (isSampleMode) {
      await expect(banner).toBeVisible();
      await expect(banner.getByText("[MẪU]")).toBeVisible();

      const closeBtn = banner.locator('button[aria-label="Đóng thông báo"]');
      await expect(closeBtn).toBeVisible();
      await closeBtn.click();

      await expect(banner).toBeHidden();
    } else {
      // Ở production mặc định tắt để không hiển thị ưu đãi/khuyến mãi chưa duyệt
      await expect(banner).toBeHidden();
    }
  });

  test("2. Desktop Mega Menu opens on interaction and closes with Escape", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    // Solutions Mega Menu
    const solutionsBtn = page.getByRole("button", { name: "Giải pháp" });
    await expect(solutionsBtn).toBeVisible();
    await solutionsBtn.click();

    const solutionsMenu = page.locator('div[aria-label="Danh mục giải pháp theo đối tượng"]');
    await expect(solutionsMenu).toBeVisible();
    await expect(solutionsMenu.getByText("Kế toán & Tài chính")).toBeVisible();
    await expect(solutionsMenu.getByText("Lãnh đạo & Điều hành")).toBeVisible();

    // Close with Escape
    await page.keyboard.press("Escape");
    await expect(solutionsMenu).toBeHidden();

    // Products Mega Menu
    const productsBtn = page.getByRole("button", { name: "Sản phẩm" });
    await productsBtn.click();

    const productsMenu = page.locator('div[aria-label="Danh mục sản phẩm chứng thực số"]');
    await expect(productsMenu).toBeVisible();
    await expect(productsMenu.getByText("Ký số từ xa (Remote Signing)")).toBeVisible();
    await expect(productsMenu.getByText("Chữ ký số USB Token Doanh nghiệp")).toBeVisible();
    await expect(productsMenu.getByText("414/GP‑BTTTT")).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(productsMenu).toBeHidden();

    // Support Mega Menu
    const supportBtn = page.getByRole("button", { name: "Hỗ trợ tra cứu" });
    await supportBtn.click();

    const supportMenu = page.locator('div[aria-label="Cổng hỗ trợ khách hàng và tra cứu"]');
    await expect(supportMenu).toBeVisible();
    await expect(supportMenu.getByText("Tra cứu chứng thư số")).toBeVisible();
    await expect(supportMenu.getByText("Cài đặt & Hướng dẫn")).toBeVisible();
  });

  test("3. Mobile Drawer contains 4 grouped sections and accessible controls", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const hamburger = page.locator('button[aria-controls="mobile-nav-drawer"]');
    await expect(hamburger).toBeVisible();
    await hamburger.click();

    const drawer = page.locator("#mobile-nav-drawer");
    await expect(drawer).toBeVisible();

    // 4 Grouped Sections
    await expect(drawer.getByText("Giải pháp số")).toBeVisible();
    await expect(drawer.getByText("Sản phẩm & Công nghệ")).toBeVisible();
    await expect(drawer.getByText("Hỗ trợ tra cứu & Tài liệu")).toBeVisible();
    await expect(drawer.getByText("So sánh & Kiến thức")).toBeVisible();

    // Contact CTAs inside drawer
    await expect(drawer.getByText("1900 54 54 07")).toBeVisible();

    // Escape closes drawer
    await page.keyboard.press("Escape");
    await expect(drawer).toBeHidden();
  });

  test("4. Footer contains full verified legal information and contact details", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    const footer = page.locator('footer[aria-label="Chân trang"]');
    await expect(footer).toBeVisible();

    // Legal license & decree
    await expect(footer.getByText("414/GP‑BTTTT").first()).toBeVisible();
    await expect(footer.getByText("Nghị định 130/2018/NĐ‑CP").first()).toBeVisible();

    // Addresses & Contacts
    await expect(footer.getByText("Phạm Văn Bạch")).toBeVisible();
    await expect(footer.getByText("Phan Đăng Lưu")).toBeVisible();
    await expect(footer.getByText("1900 54 54 07")).toBeVisible();
    await expect(footer.getByText("Gửi yêu cầu hỗ trợ")).toBeVisible();

    // Policy link
    const policyLink = footer.locator('a[href="/policy"]').first();
    await expect(policyLink).toBeVisible();
  });
});
