// scripts/test-redirects.mjs
// Automated verification script for legacy 301/308 redirects in Next.js

const baseUrl = process.env.BASE_URL || 'http://localhost:3000';
const expectedRedirectStatus = Number.parseInt(process.env.EXPECTED_REDIRECT_STATUS || '301', 10);

const testCases = [
  { source: '/news', expected: '/news-list' },
  { source: '/product', expected: '/product/chu-ky-so-tu-xa' },
  { source: '/tin-tuc', expected: '/news-list' },
  { source: '/san-pham/chu-ky-so-tu-xa', expected: '/product/chu-ky-so-tu-xa' },
  { source: '/san-pham/chu-ky-so-hsm-1', expected: '/product/chu-ky-so-tu-xa' },
  { source: '/san-pham/ca2-co-van', expected: '/product/chu-ky-so-tu-xa' },
  { source: '/san-pham/phan-mem-ke-toan', expected: '/product/hoa-don-dien-tu' },
  { source: '/san-pham/dich-vu-dau-thoi-gian', expected: '/product/chu-ky-so-tu-xa' },
  { source: '/san-pham/chu-ky-so-cho-website', expected: '/product/chu-ky-so-tu-xa' },
  { source: '/giai-phap/doanh-nghiep-sme', expected: '/solution/doanh-nghiep-sme' },
  { source: '/gioi-thieu', expected: '/introduce' },
  { source: '/ho-tro', expected: '/support' },
  { source: '/bao-gia', expected: '/quote' },
  { source: '/lien-he', expected: '/quote' },
  { source: '/dai-ly', expected: '/partner' },
  { source: '/chinh-sach', expected: '/policy' },
  { source: '/product/chu-ky-so-hsm-1', expected: '/product/chu-ky-so-tu-xa' },
  { source: '/risk-of-information', expected: '/' },
  { source: '/product/ca2-co-van', expected: '/product/chu-ky-so-tu-xa' },
  { source: '/product/phan-mem-ke-toan', expected: '/product/hoa-don-dien-tu' },
  { source: '/product/dich-vu-dau-thoi-gian', expected: '/product/chu-ky-so-tu-xa' },
  { source: '/product/chu-ky-so-cho-website', expected: '/product/chu-ky-so-tu-xa' },
  { source: '/product/chu-ky-so-ca2', expected: '/product/chu-ky-so-tu-xa' },
];

async function runTests() {
  console.log(`\n==============================================`);
console.log(`Kiểm tra Chuyển hướng ${expectedRedirectStatus} trên ${baseUrl}`);
  console.log(`==============================================\n`);

  let passCount = 0;
  let failCount = 0;

  for (const tc of testCases) {
    const targetUrl = `${baseUrl}${tc.source}`;
    try {
      const res = await fetch(targetUrl, {
        method: 'GET',
        redirect: 'manual', // Do not automatically follow redirects
      });

      const location = res.headers.get('location');
      const isRedirect = res.status === expectedRedirectStatus;
      const matchesDestination = location === tc.expected || location === `${baseUrl}${tc.expected}`;

      if (isRedirect && matchesDestination) {
        const destinationUrl = new URL(location, baseUrl);
        const destination = await fetch(destinationUrl, { method: 'GET', redirect: 'manual' });
        const isChain = destination.status >= 300 && destination.status < 400;
        const exists = destination.status >= 200 && destination.status < 400;
        if (!isChain && exists) {
          console.log(`[PASS] ${tc.source.padEnd(35)} -> ${location} (HTTP ${res.status})`);
          passCount++;
        } else {
          console.error(`[FAIL] ${tc.source.padEnd(35)} destination is ${isChain ? 'another redirect' : `HTTP ${destination.status}`}`);
          failCount++;
        }
      } else {
        console.error(`[FAIL] ${tc.source.padEnd(35)} Expected: ${tc.expected}, Got: ${location} (HTTP ${res.status})`);
        failCount++;
      }
    } catch (err) {
      console.error(`[ERROR] ${tc.source}:`, err.message);
      failCount++;
    }
  }

  console.log(`\n----------------------------------------------`);
  console.log(`Kết quả: ${passCount} PASS, ${failCount} FAIL (Tổng số: ${testCases.length})`);
  console.log(`----------------------------------------------\n`);

  if (failCount > 0) {
    process.exit(1);
  }
}

runTests();
