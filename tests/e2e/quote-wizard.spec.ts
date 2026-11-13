import { test, expect } from '@playwright/test';

test.describe('QuoteWizard End-to-End Flow', () => {
  test('hoàn thành toàn bộ luồng báo giá 3 bước và hiển thị mã Lead thành công', async ({ page }) => {
    await page.goto('/quote');

    // 1. Bước 1: Chọn sản phẩm & Gói thời hạn
    await expect(page.locator('h1')).toContainText('Yêu cầu Báo giá Dịch vụ');
    await expect(page.getByText('Bước 1: Chọn giải pháp & Gói dịch vụ')).toBeVisible();

    // Chọn sản phẩm Ký số từ xa
    const remoteProduct = page.locator('button[role="radio"]').filter({ hasText: 'Ký số từ xa' }).first();
    await remoteProduct.click();

    // Chọn gói 2 năm (24 tháng)
    const plan2Years = page.locator('button[role="radio"]').filter({ hasText: '2 Năm' }).first();
    await plan2Years.click();

    // Bấm Tiếp tục sang Bước 2
    await page.getByRole('button', { name: /Tiếp tục/i }).click();

    // 2. Bước 2: Thông tin tổ chức / Doanh nghiệp
    await expect(page.getByText('Bước 2: Thông tin tổ chức / Doanh nghiệp')).toBeVisible();

    // Điền thông tin doanh nghiệp và người đại diện (bắt buộc trong bước 2)
    await page.fill('#quote-company-name', 'CÔNG TY TNHH CÔNG NGHỆ DEMO E2E');
    await page.fill('#quote-tax-id', '0101234567');
    await page.selectOption('#quote-city', 'Hà Nội');
    await page.fill('#quote-rep-name', 'Nguyễn Văn Kiểm Thử');
    await page.fill('#quote-job-title', 'Giám đốc Công nghệ');

    // Bấm Tiếp tục sang Bước 3
    await page.getByRole('button', { name: /Tiếp tục/i }).click();

    // 3. Bước 3: Kênh tiếp nhận báo giá & Tư vấn
    await expect(page.getByText('Bước 3: Kênh tiếp nhận báo giá & Tư vấn')).toBeVisible();

    await page.fill('#quote-phone', '0912345678');
    await page.fill('#quote-email', 'e2e-test@nacencomm.demo.vn');

    // Chọn kênh phản hồi qua Zalo (nút button role radio)
    const zaloBtn = page.getByRole('radio', { name: 'Nhắn qua Zalo' });
    await zaloBtn.click();

    // P0.3: Kiểm tra không gửi được khi chưa tick đồng ý xử lý dữ liệu cá nhân
    const submitBtn = page.getByRole('button', { name: /Gửi yêu cầu.*báo giá/i });
    await submitBtn.click();
    await expect(page.getByText('Quý khách vui lòng đồng ý với chính sách bảo vệ dữ liệu cá nhân')).toBeVisible();

    // Tick chọn checkbox bảo mật
    await page.locator('#quote-consent-privacy').check();

    // Gửi yêu cầu báo giá sau khi đã đồng ý
    await submitBtn.click();

    // 4. Bước 4: Màn hình Thành công (Bản ghi Mock Lead)
    await expect(page.getByText('Tiếp nhận Yêu cầu Thành công!')).toBeVisible({ timeout: 5000 });
    await expect(page.getByText('Mã yêu cầu tra cứu:')).toBeVisible();
    await expect(page.locator('text=/LEAD-[A-Z0-9]+/')).toBeVisible();
  });
});
