import { test, expect } from '@playwright/test';
import path from 'path';

test.describe('PHẦN G: Landing Chiến Dịch & Hình Ảnh (/uu-dai/mau & Trang chủ)', () => {
  const screenshotsDir = path.join(process.cwd(), 'research', 'visual-v2-screenshots');

  test('1. Kiểm tra HeroPhotoStage & AudienceQuickSelect ảnh mới tại trang chủ', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    // Hero Photo Stage
    const heroStage = page.locator('[data-visual="hero-photo-stage"]');
    await expect(heroStage).toBeVisible();
    const heroImg = heroStage.locator('img');
    await expect(heroImg).toBeVisible();

    // Audience Quick Select Images
    const audienceSection = page.locator('#audience-select');
    await expect(audienceSection).toBeVisible();
    const audienceImages = audienceSection.locator('img');
    expect(await audienceImages.count()).toBe(4);

    // Registration steps background & hardware photo
    const regSection = page.locator('#register-steps');
    await expect(regSection).toBeVisible();
  });

  test('2. Tải trang chiến dịch /uu-dai/mau: BannerTemplate, 3 Lợi ích, Sản phẩm & FAQ', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/uu-dai/mau');

    // Single H1 with campaign title
    const h1 = page.locator('h1');
    await expect(h1).toHaveCount(1);
    await expect(h1).toContainText('Chương trình Trợ lực Số hóa Doanh nghiệp 2026');

    // Sample Badge
    await expect(page.getByText('[CHIẾN DỊCH MẪU]')).toBeVisible();

    // 3 Key Benefits
    await expect(page.getByText('Lợi ích khi tham gia giải pháp cùng Nacencomm')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Pháp lý chuẩn mực' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Kích hoạt tinh gọn' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Hỗ trợ đồng hành 24/7' })).toBeVisible();

    // Related Products
    await expect(page.getByText('Hệ sinh thái chữ ký số CA2 ứng dụng trong chương trình')).toBeVisible();
    await expect(page.getByText('Ký số từ xa (Remote Signing)').first()).toBeVisible();
    await expect(page.getByText('Chữ ký số USB Token').first()).toBeVisible();

    // FAQ block
    await expect(page.getByText('HỎI ĐÁP CHƯƠNG TRÌNH')).toBeVisible();
    await expect(page.getByText('Chương trình áp dụng cho những đối tượng khách hàng nào?')).toBeVisible();
  });

  test('3. Form tư vấn chiến dịch: Bắt buộc đồng ý xử lý dữ liệu cá nhân', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/uu-dai/mau');

    const formSection = page.locator('#dang-ky-tu-van');
    await expect(formSection).toBeVisible();

    // Điền thông tin nhưng CHƯA tick checkbox dữ liệu cá nhân
    await page.fill('#camp-fullname', 'Nguyễn Doanh Nghiệp');
    await page.fill('#camp-phone', '0988776655');

    // Submit
    await page.click('button[type="submit"]:has-text("Gửi yêu cầu nhận tư vấn")');

    // Phải hiển thị lỗi yêu cầu đồng ý bảo vệ dữ liệu cá nhân
    await expect(page.getByText('Quý khách vui lòng đồng ý với chính sách xử lý dữ liệu cá nhân')).toBeVisible();

    // Giờ tick checkbox
    await page.check('#camp-privacy-consent');

    // Submit lại
    await page.click('button[type="submit"]:has-text("Gửi yêu cầu nhận tư vấn")');

    // Phải hiển thị thông báo thành công
    await expect(page.getByText('Đăng ký tư vấn thành công!')).toBeVisible();
    await expect(page.getByText('Mã yêu cầu (Demo):')).toBeVisible();
  });

  test('4. Chụp ảnh khối trang chiến dịch & trang chủ ở 1440px và 390px (dsf 2)', async ({ page }) => {
    // 1440px Campaign Page
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/uu-dai/mau');
    await page.screenshot({
      path: path.join(screenshotsDir, 'campaign-mau-desktop-1440.png'),
      fullPage: true,
    });

    // 390px Campaign Page (dsf 2)
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/uu-dai/mau');
    await page.screenshot({
      path: path.join(screenshotsDir, 'campaign-mau-mobile-390.png'),
      fullPage: true,
    });

    // 1440px Home Hero & Audience
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const heroStage = page.locator('[data-visual="hero-photo-stage"]');
    await heroStage.screenshot({
      path: path.join(screenshotsDir, 'section-hero-photo-stage-1440.png'),
    });

    const audienceSec = page.locator('#audience-select');
    await audienceSec.screenshot({
      path: path.join(screenshotsDir, 'section-audience-select-photos-1440.png'),
    });

    // 390px Home Hero & Audience
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.locator('[data-visual="hero-photo-stage"]').screenshot({
      path: path.join(screenshotsDir, 'section-hero-photo-stage-390.png'),
    });

    await page.locator('#audience-select').screenshot({
      path: path.join(screenshotsDir, 'section-audience-select-photos-390.png'),
    });
  });
});
