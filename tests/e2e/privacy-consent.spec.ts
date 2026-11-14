import { test, expect } from '@playwright/test';

test.describe('Privacy Consent Verification in Forms', () => {
  test('ClosingCta form không gửi được khi chưa tick đồng ý xử lý dữ liệu cá nhân', async ({ page }) => {
    await page.goto('/');

    const closingSection = page.locator('#consult-form');
    await closingSection.scrollIntoViewIfNeeded();

    await page.fill('#fullName', 'Nguyễn Văn Kiểm Tra');
    await page.fill('#phone', '0912345678');

    // Chưa tick checkbox
    const consentCheckbox = page.locator('#closing-consent-privacy');
    await expect(consentCheckbox).not.toBeChecked();

    const submitBtn = closingSection.getByRole('button', { name: /Gửi yêu cầu tư vấn/i });
    await submitBtn.click();

    // Hiển thị thông báo lỗi bắt buộc
    await expect(page.getByText('Quý khách vui lòng đồng ý với chính sách bảo vệ dữ liệu cá nhân')).toBeVisible();

    // Sau khi tick thì gửi thành công
    await consentCheckbox.check();
    await submitBtn.click();
    await expect(page.getByText('Yêu cầu đã được tiếp nhận')).toBeVisible();
  });

  test('PartnerForm không gửi được khi chưa tick đồng ý xử lý dữ liệu cá nhân', async ({ page }) => {
    await page.goto('/partner');

    await page.fill('input[placeholder="VD: Lê Hoàng Nam"]', 'Lê Hoàng Nam');
    await page.fill('input[placeholder="VD: Công ty TNHH Giải pháp Số Thành Đạt"]', 'Đại lý ABC');
    await page.fill('input[placeholder="VD: 0987654321"]', '0987654321');
    await page.fill('input[placeholder="VD: contact@thanhdat.vn"]', 'daily@abc.vn');

    // Chưa tick checkbox
    const consentCheckbox = page.locator('#partner-consent-privacy');
    await expect(consentCheckbox).not.toBeChecked();

    const submitBtn = page.getByRole('button', { name: /Gửi thông tin đăng ký đại lý/i });
    await submitBtn.click();

    // Hiển thị thông báo lỗi bắt buộc
    await expect(page.getByText('Quý khách vui lòng đồng ý với chính sách bảo vệ dữ liệu cá nhân')).toBeVisible();

    // Sau khi tick thì gửi thành công
    await consentCheckbox.check();
    await submitBtn.click();
    await expect(page.getByText('Tiếp nhận Thông tin Đại lý')).toBeVisible();
  });
});
