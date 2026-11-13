import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

test.describe('Dynamic Content & Blocks Resilience', () => {
  const screenshotsDir = path.join(process.cwd(), 'research', 'dynamic-content-screenshots');

  test.beforeAll(async () => {
    if (!fs.existsSync(screenshotsDir)) {
      fs.mkdirSync(screenshotsDir, { recursive: true });
    }
  });

  test('Trang kiểm thử /test-blocks hiển thị đầy đủ Blocks, TOC, CmsImage và Banner tại 1440px', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/test-blocks');

    // 1. Kiểm tra PreviewBanner
    const previewBanner = page.getByRole('status');
    await expect(previewBanner).toBeVisible();
    await expect(previewBanner).toContainText('Đang xem bản nháp, chưa xuất bản');

    // 2. Kiểm tra H1 với 80 ký tự tiếng Việt
    const stressH1 = page.locator('h1').filter({ hasText: 'Giải pháp Chứng thực Chữ ký số' });
    await expect(stressH1).toBeVisible();

    // 3. Kiểm tra Table of Contents
    const toc = page.locator('nav[aria-label="Mục lục bài viết"]');
    await expect(toc).toBeVisible();
    await expect(toc.getByText('1. Tổng quan Kiến trúc Mật mã & Chuẩn An toàn SCAL2')).toBeVisible();

    // 4. Kiểm tra BlocksRenderer các khối nội dung
    const h2Target = page.locator('#sec-1-tong-quan-kien-truc-mat-ma-chuan-an-toan-scal2');
    await expect(h2Target).toBeVisible();

    // 5. Kiểm tra CmsImage fallback cho ảnh thiếu
    await expect(page.getByText('Chưa có ảnh đại diện bài viết')).toBeVisible();

    // 6. Kiểm tra Empty state của PricingTable
    await expect(page.getByRole('link', { name: 'Liên hệ để nhận báo giá' })).toBeVisible();

    // Chụp ảnh màn hình 1440px
    await page.screenshot({
      path: path.join(screenshotsDir, 'test-blocks-desktop-1440.png'),
      fullPage: true,
    });
  });

  test('Trang kiểm thử /test-blocks không tràn ngang tại mobile 390px', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/test-blocks');

    // Đảm bảo không bị tràn chiều ngang (horizontal scroll)
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 2); // Dung sai nhỏ trình duyệt

    // Kiểm tra các thành phần thích ứng tốt
    await expect(page.getByRole('status')).toBeVisible();
    await expect(page.locator('h1').filter({ hasText: 'Giải pháp Chứng thực Chữ ký số' })).toBeVisible();

    // Chụp ảnh màn hình 390px
    await page.screenshot({
      path: path.join(screenshotsDir, 'test-blocks-mobile-390.png'),
      fullPage: true,
    });
  });

  test('Kiểm tra nút thoát PreviewBanner hoạt động đúng', async ({ page }) => {
    await page.goto('/test-blocks');
    const previewBanner = page.getByRole('status');
    await expect(previewBanner).toBeVisible();

    const exitBtn = page.getByRole('button', { name: 'Thoát xem trước' });
    await exitBtn.click();

    await expect(previewBanner).not.toBeVisible();
  });
});
