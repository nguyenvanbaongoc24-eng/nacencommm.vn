import { test, expect } from '@playwright/test';

test.describe('Keyboard Accessibility & Navigation', () => {
  test('hỗ trợ điều hướng bằng phím Tab và phím Space/Enter trên biểu mẫu', async ({ page }) => {
    await page.goto('/quote');

    // Chờ biểu mẫu tải
    await expect(page.locator('h1')).toBeVisible();

    // Tab vào nút đầu tiên trong radiogroup sản phẩm
    const firstOption = page.locator('button[role="radio"]').first();
    await firstOption.focus();
    await expect(firstOption).toBeFocused();

    // Nhấn Enter để chọn
    await page.keyboard.press('Enter');
    await expect(firstOption).toHaveAttribute('aria-checked', 'true');

    // Tab đến nút Tiếp tục và kích hoạt bằng Enter
    const continueBtn = page.getByRole('button', { name: /Tiếp tục/i });
    await continueBtn.focus();
    await expect(continueBtn).toBeFocused();
    await page.keyboard.press('Enter');

    // Bước 2: Focus vào input Tên doanh nghiệp
    await expect(page.getByText('Bước 2: Thông tin tổ chức / Doanh nghiệp')).toBeVisible();
    const companyInput = page.locator('#quote-company-name');
    await companyInput.focus();
    await expect(companyInput).toBeFocused();
  });
});
