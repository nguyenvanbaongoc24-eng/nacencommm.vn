import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0A1B3D" />
      <stop offset="60%" stop-color="#0D2554" />
      <stop offset="100%" stop-color="#060E1F" />
    </linearGradient>
    <linearGradient id="primaryGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#0055E6" />
      <stop offset="100%" stop-color="#2E7CF6" />
    </linearGradient>
    <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#5CE1E6" />
      <stop offset="100%" stop-color="#0055E6" />
    </linearGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="30" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>

  <!-- Background Base -->
  <rect width="1200" height="630" fill="url(#bg)" />

  <!-- Subtle Ambient Glow Orbs -->
  <circle cx="1100" cy="100" r="280" fill="#0055E6" opacity="0.25" filter="url(#glow)" />
  <circle cx="150" cy="550" r="220" fill="#5CE1E6" opacity="0.12" filter="url(#glow)" />

  <!-- Grid accent lines -->
  <line x1="0" y1="80" x2="1200" y2="80" stroke="#ffffff" stroke-opacity="0.05" stroke-width="1" />
  <line x1="0" y1="550" x2="1200" y2="550" stroke="#ffffff" stroke-opacity="0.05" stroke-width="1" />
  <line x1="120" y1="0" x2="120" y2="630" stroke="#ffffff" stroke-opacity="0.05" stroke-width="1" />
  <line x1="1080" y1="0" x2="1080" y2="630" stroke="#ffffff" stroke-opacity="0.05" stroke-width="1" />

  <!-- Container Box -->
  <g transform="translate(140, 90)">
    <!-- Brand Overline Badge -->
    <rect x="0" y="0" width="380" height="36" rx="18" fill="#0055E6" fill-opacity="0.25" stroke="#2E7CF6" stroke-width="1.5" />
    <text x="20" y="23" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#5CE1E6" letter-spacing="1.5">
      NACENCOMM CA2 • CYBERSECURITY &amp; PKI
    </text>

    <!-- Main Title -->
    <text x="0" y="115" font-family="Arial, sans-serif" font-size="52" font-weight="900" fill="#FFFFFF" letter-spacing="-0.5">
      Chữ ký số Hợp pháp &amp;
    </text>
    <text x="0" y="180" font-family="Arial, sans-serif" font-size="52" font-weight="900" fill="#5CE1E6" letter-spacing="-0.5">
      An ninh Mật mã Doanh nghiệp
    </text>

    <!-- Subtitle -->
    <text x="0" y="240" font-family="Arial, sans-serif" font-size="20" font-weight="400" fill="#94A3B8">
      Dịch vụ chứng thực chữ ký số công cộng được Bộ TT&amp;TT cấp phép số 414/GP-BTTTT.
    </text>
    <text x="0" y="270" font-family="Arial, sans-serif" font-size="20" font-weight="400" fill="#94A3B8">
      Giải pháp ký số từ xa, ký hóa đơn điện tử và xác thực bảo mật chuẩn eIDAS Châu Âu.
    </text>

    <!-- Feature Pillars -->
    <g transform="translate(0, 320)">
      <!-- Pill 1 -->
      <rect x="0" y="0" width="210" height="48" rx="12" fill="#ffffff" fill-opacity="0.07" stroke="#ffffff" stroke-opacity="0.15" />
      <text x="18" y="30" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#FFFFFF">
        ✓ Ký số từ xa (Remote)
      </text>

      <!-- Pill 2 -->
      <rect x="225" y="0" width="190" height="48" rx="12" fill="#ffffff" fill-opacity="0.07" stroke="#ffffff" stroke-opacity="0.15" />
      <text x="18" y="30" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#FFFFFF">
        ✓ USB Token CA2
      </text>

      <!-- Pill 3 -->
      <rect x="430" y="0" width="180" height="48" rx="12" fill="#ffffff" fill-opacity="0.07" stroke="#ffffff" stroke-opacity="0.15" />
      <text x="18" y="30" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#FFFFFF">
        ✓ Server HSM
      </text>

      <!-- Pill 4 -->
      <rect x="625" y="0" width="200" height="48" rx="12" fill="#ffffff" fill-opacity="0.07" stroke="#ffffff" stroke-opacity="0.15" />
      <text x="18" y="30" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#FFFFFF">
        ✓ Hóa đơn điện tử
      </text>
    </g>

    <!-- Footer info in image -->
    <g transform="translate(0, 420)">
      <text x="0" y="20" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#38BDF8">
        WEBSITE CHÍNH THỨC: nacencomm.vn • TỔNG ĐÀI HỖ TRỢ: 1900 54 54 07
      </text>
    </g>
  </g>

  <!-- Top Right Placeholder Watermark Label (Mandated by project prompt) -->
  <g transform="translate(930, 30)">
    <rect x="0" y="0" width="230" height="28" rx="6" fill="#F59E0B" fill-opacity="0.2" stroke="#F59E0B" stroke-width="1" />
    <text x="15" y="19" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#FBBF24">
      OG IMAGE MẪU (1200x630)
    </text>
  </g>
</svg>
`;

async function main() {
  const brandDir = path.resolve('public/brand');
  if (!fs.existsSync(brandDir)) {
    fs.mkdirSync(brandDir, { recursive: true });
  }

  const pngPath = path.join(brandDir, 'og-default.png');
  const jpgPath = path.join(brandDir, 'og-image.jpg');

  await sharp(Buffer.from(svg))
    .png({ quality: 90 })
    .toFile(pngPath);

  await sharp(Buffer.from(svg))
    .jpeg({ quality: 90 })
    .toFile(jpgPath);

  console.log('Successfully generated default OpenGraph images:');
  console.log('-', pngPath);
  console.log('-', jpgPath);
}

main().catch(console.error);
