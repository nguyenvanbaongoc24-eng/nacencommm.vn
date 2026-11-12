import { test, expect } from '@playwright/test';

test.describe('Mobile Navigation at 390px Viewport', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('mở menu drawer, đóng bằng phím Escape và điều hướng liên kết trên mobile', async ({ page }) => {
    await page.goto('/');

    // Kiểm tra menu desktop đã bị ẩn trên màn hình 390px
    const desktopNav = page.locator('nav.lg\\:flex');
    await expect(desktopNav).toBeHidden();

    // Nút Hamburger phải hiển thị
    const hamburgerBtn = page.locator('button[aria-controls="mobile-nav-drawer"]');
    await expect(hamburgerBtn).toBeVisible();
    await expect(hamburgerBtn).toHaveAttribute('aria-expanded', 'false');

    // Bấm mở menu di động
    await hamburgerBtn.click();
    await expect(hamburgerBtn).toHaveAttribute('aria-expanded', 'true');

    // Drawer nội dung menu phải hiển thị
    const drawer = page.locator('#mobile-nav-drawer');
    await expect(drawer).toBeVisible();
    await expect(drawer.getByText('Giải pháp số')).toBeVisible();

    // Kiểm tra bấm phím Escape để đóng drawer
    await page.keyboard.press('Escape');
    await expect(drawer).toBeHidden();
    await expect(hamburgerBtn).toHaveAttribute('aria-expanded', 'false');

    // Mở lại menu và click vào liên kết Chữ ký số từ xa
    await hamburgerBtn.click();
    await expect(drawer).toBeVisible();
    const productLink = drawer.getByRole('link', { name: /Chữ ký số từ xa/i });
    await productLink.click();

    // Xác nhận đã điều hướng sang trang /product/chu-ky-so-tu-xa
    await expect(page).toHaveURL(/\/product\/chu-ky-so-tu-xa/);
    await expect(page.locator('h1').first()).toContainText('Chữ ký số từ xa');
  });
});
