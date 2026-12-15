import { test, expect } from '@playwright/test';
import { proxy as middleware } from '../../proxy';
import { NextRequest } from 'next/server';

test.describe('Nacencomm Studio Guard & Access Control', () => {
  test('khi STUDIO_DEMO=1, trang /studio hiển thị banner cảnh báo demo rõ ràng', async ({ page }) => {
    await page.goto('/studio');

    // Phải hiển thị banner cảnh báo demo bắt buộc
    await expect(page.getByText('Bản demo giao diện, chưa có đăng nhập và phân quyền thật')).toBeVisible();
    await expect(page.getByText('Yêu cầu cấu hình STUDIO_DEMO=1')).toBeVisible();
  });

  test('khi không có STUDIO_DEMO=1, middleware bắt buộc chặn truy cập và chuyển hướng về /', async () => {
    // Lưu lại biến môi trường hiện tại
    const originalDemo = process.env.STUDIO_DEMO;
    try {
      // Giả lập môi trường Production (không có STUDIO_DEMO)
      delete process.env.STUDIO_DEMO;

      const dummyReq = new NextRequest(new URL('http://localhost:3000/studio'));
      const res = middleware(dummyReq);

      expect(res.status).toBe(307);
      expect(res.headers.get('location')).toBe('http://localhost:3000/');
    } finally {
      process.env.STUDIO_DEMO = originalDemo;
    }
  });
});
