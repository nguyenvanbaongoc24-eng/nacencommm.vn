import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

test.describe('Dynamic Content, CMS Resilience & State Screenshots', () => {
  const screenshotsDir = path.join(process.cwd(), 'research', 'dynamic-content-screenshots');

  test.beforeAll(async () => {
    if (!fs.existsSync(screenshotsDir)) {
      fs.mkdirSync(screenshotsDir, { recursive: true });
    }
  });

  test('Trang /test-blocks hiển thị đầy đủ Blocks, TOC, CmsImage và Banner tại 1440px', async ({ page }) => {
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

    // 4. Kiểm tra BlocksRenderer các khối nội dung (sử dụng ID hợp lệ với tiền tố sec-)
    const h2Target = page.locator('#sec-1-tong-quan-kien-truc-mat-ma-chuan-an-toan-scal2');
    await expect(h2Target).toBeVisible();

    // 5. Kiểm tra CmsImage fallback cho ảnh thiếu
    await expect(page.getByText('Chưa có ảnh đại diện bài viết')).toBeVisible();

    // 6. Kiểm tra CTA button link tồn tại và trỏ đúng đến luồng quote
    const ctaQuoteLink = page.getByRole('link', { name: 'Liên hệ để nhận báo giá' });
    await expect(ctaQuoteLink).toBeVisible();
    await expect(ctaQuoteLink).toHaveAttribute('href', '/quote?product=chu-ky-so-chuyen-dung');

    // Chụp ảnh desktop 1440px
    await page.screenshot({
      path: path.join(screenshotsDir, 'test-blocks-desktop-1440.png'),
      fullPage: true,
    });
  });

  test('Trang /test-blocks không tràn ngang tại mobile 390px', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/test-blocks');

    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 2);

    await expect(page.getByRole('status')).toBeVisible();
    await expect(page.locator('h1').filter({ hasText: 'Giải pháp Chứng thực Chữ ký số' })).toBeVisible();

    // Chụp ảnh mobile 390px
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

  test('Kiểm tra sitemap không chứa route test-blocks hay test-error', async ({ request }) => {
    const res = await request.get('/sitemap.xml');
    expect(res.ok()).toBeTruthy();
    const text = await res.text();
    expect(text).not.toContain('/test-blocks');
    expect(text).not.toContain('/test-error');
  });

  test('Chụp ảnh trạng thái Danh sách tin tức rỗng (empty news list) tại 1440px và 390px', async ({ page }) => {
    // 1440px
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/news-list?empty=1');
    await expect(page.getByRole('heading', { name: 'Chưa có bài viết' })).toBeVisible();
    await page.screenshot({
      path: path.join(screenshotsDir, 'empty-news-list-desktop-1440.png'),
      fullPage: true,
    });

    // 390px
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/news-list?empty=1');
    await expect(page.getByRole('heading', { name: 'Chưa có bài viết' })).toBeVisible();
    await page.screenshot({
      path: path.join(screenshotsDir, 'empty-news-list-mobile-390.png'),
      fullPage: true,
    });
  });

  test('Chụp ảnh trạng thái Sản phẩm chưa có gói giá tại 1440px và 390px', async ({ page }) => {
    // 1440px
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/product/chu-ky-so-tu-xa?emptyPlans=1#pricing');
    const ctaBtn = page.getByRole('link', { name: 'Liên hệ để nhận báo giá' });
    await expect(ctaBtn).toBeVisible();
    await page.screenshot({
      path: path.join(screenshotsDir, 'empty-pricing-desktop-1440.png'),
      fullPage: true,
    });

    // 390px
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/product/chu-ky-so-tu-xa?emptyPlans=1#pricing');
    await expect(ctaBtn).toBeVisible();
    await page.screenshot({
      path: path.join(screenshotsDir, 'empty-pricing-mobile-390.png'),
      fullPage: true,
    });
  });

  test('Chụp ảnh trạng thái Trang lỗi (Error Boundary) hiển thị hotline đúng tại 1440px và 390px', async ({ page }) => {
    // 1440px
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/test-error');
    await expect(page.getByText('Không thể tải nội dung')).toBeVisible();
    await expect(page.getByText('1900 54 54 07')).toBeVisible();
    await page.screenshot({
      path: path.join(screenshotsDir, 'error-page-desktop-1440.png'),
      fullPage: true,
    });

    // 390px
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/test-error');
    await expect(page.getByText('Không thể tải nội dung')).toBeVisible();
    await expect(page.getByText('1900 54 54 07')).toBeVisible();
    await page.screenshot({
      path: path.join(screenshotsDir, 'error-page-mobile-390.png'),
      fullPage: true,
    });
  });
});
