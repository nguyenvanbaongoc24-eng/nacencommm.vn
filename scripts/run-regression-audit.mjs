import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const viewports = [
  { name: "desktop-1440", width: 1440, height: 900 },
  { name: "tablet-1024", width: 1024, height: 768 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "mobile-390", width: 390, height: 844 },
];

const routes = [
  { name: "Home", path: "/" },
  { name: "Introduce", path: "/introduce" },
  { name: "NewsList", path: "/news-list" },
  { name: "NewsDetail1", path: "/news/chu-dong-bao-ve-thiet-bi-an-ninh-so" },
  { name: "NewsDetail2", path: "/news/huong-dan-tich-hop-remote-signing-noi-bo" },
  { name: "NewsDetail3", path: "/news/diem-moi-quy-dinh-truyen-nhan-hoa-don-2026" },
  { name: "Partner", path: "/partner" },
  { name: "Policy", path: "/policy" },
  { name: "ProductRemote", path: "/product/chu-ky-so-tu-xa" },
  { name: "ProductUsb", path: "/product/chu-ky-so-usb-token" },
  { name: "Quote", path: "/quote" },
  { name: "SolutionSme", path: "/solution/doanh-nghiep-sme" },
  { name: "SolutionCorp", path: "/solution/tap-doan-tai-chinh" },
  { name: "Support", path: "/support" },
  { name: "Studio", path: "/studio" },
  { name: "NotFoundPage", path: "/this-is-a-404-test" },
];

const baseUrl = "http://localhost:3000";
const screenshotDir = path.resolve("research/regression-screenshots");
if (!fs.existsSync(screenshotDir)) {
  fs.mkdirSync(screenshotDir, { recursive: true });
}

async function runAudit() {
  const browser = await chromium.launch();
  const findings = [];
  const linkCheckCache = new Map();

  console.log("=== BẮT ĐẦU REGRESSION AUDIT (16 ROUTES x 4 VIEWPORTS) ===");

  // 1. Kiểm tra từng route ở 4 viewports
  for (const route of routes) {
    for (const vp of viewports) {
      const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
      const url = `${baseUrl}${route.path}`;
      
      const res = await page.goto(url, { waitUntil: "networkidle" });
      const status = res.status();

      // Kiểm tra HTTP status (route bình thường phải 200, 404 test phải 404)
      if (route.name !== "NotFoundPage" && status !== 200) {
        findings.push({
          severity: "Critical",
          route: route.path,
          viewport: vp.name,
          issue: `Route trả về HTTP status ${status}`,
          resolution: "Cần khắc phục định tuyến hoặc dữ liệu mock."
        });
      }

      // Kiểm tra Horizontal Overflow
      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth;
      });

      if (overflow) {
        const screenshotPath = path.join(screenshotDir, `overflow-${route.name}-${vp.name}.png`);
        await page.screenshot({ path: screenshotPath, fullPage: false });
        findings.push({
          severity: "Important",
          route: route.path,
          viewport: vp.name,
          issue: `Phát hiện horizontal overflow (scrollWidth > innerWidth)`,
          screenshot: `research/regression-screenshots/overflow-${route.name}-${vp.name}.png`,
          resolution: "Thêm overflow-x-hidden hoặc kiểm tra độ rộng thành phần con."
        });
      }

      // Kiểm tra Tiếng Việt vỡ dấu / Mojibake
      const textContent = await page.evaluate(() => document.body.innerText);
      const mojibakeMatch = textContent.match(/[\uFFFD]|\?\?|[ÃÂÊÔƯƠ][\x80-\xBF]/g);
      if (mojibakeMatch) {
        findings.push({
          severity: "Important",
          route: route.path,
          viewport: vp.name,
          issue: `Phát hiện ký tự lạ/mojibake tiếng Việt: ${mojibakeMatch.slice(0, 3).join(", ")}`,
          resolution: "Kiểm tra encoding UTF-8 trong mock JSON hoặc template."
        });
      }

      // Kiểm tra nhãn [MẪU] / Claims register
      if (route.name === "Home") {
        const hasMauBadge = await page.locator("text=MẪU MINH HỌA GIAO DIỆN KÝ SỐ").count();
        if (hasMauBadge === 0) {
          findings.push({
            severity: "Important",
            route: route.path,
            viewport: vp.name,
            issue: "Thiếu nhãn 'MẪU MINH HỌA GIAO DIỆN KÝ SỐ' trên thẻ văn bản",
            resolution: "Đảm bảo tuân thủ claims-register.md"
          });
        }
      }

      // Chỉ chụp ảnh màn hình đại diện cho 1440 và 390
      if (vp.name === "desktop-1440" || vp.name === "mobile-390") {
        const screenshotFile = `page-${route.name}-${vp.name}.png`;
        await page.screenshot({ path: path.join(screenshotDir, screenshotFile), fullPage: false });
      }

      // Quét tất cả internal links trên trang ở desktop 1440
      if (vp.name === "desktop-1440") {
        const links = await page.evaluate(() => {
          return Array.from(document.querySelectorAll("a[href]"))
            .map(a => a.getAttribute("href"))
            .filter(href => href && href.startsWith("/") && !href.startsWith("/#") && !href.startsWith("//"));
        });

        for (const l of links) {
          const cleanLink = l.split("#")[0];
          if (!cleanLink || cleanLink === "/") continue;
          if (!linkCheckCache.has(cleanLink)) {
            try {
              const testPage = await browser.newPage();
              const testRes = await testPage.goto(`${baseUrl}${cleanLink}`, { waitUntil: "commit" });
              linkCheckCache.set(cleanLink, testRes.status());
              await testPage.close();
            } catch (err) {
              linkCheckCache.set(cleanLink, 500);
            }
          }

          const linkStatus = linkCheckCache.get(cleanLink);
          if (linkStatus === 404 || linkStatus >= 500) {
            findings.push({
              severity: "Critical",
              route: route.path,
              viewport: vp.name,
              issue: `Liên kết gãy (Broken link): ${l} trả về HTTP ${linkStatus}`,
              resolution: `Cập nhật href hợp lệ trong component hoặc mock data.`
            });
          }
        }
      }

      await page.close();
    }
  }

  // 2. Kiểm tra tương tác bàn phím (Keyboard Accessibility)
  console.log("=== KIỂM TRA BÀN PHÍM: DRAWER, FORM, QUOTE WIZARD ===");

  // A. Mobile Drawer Navigation
  {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
    
    // Mở drawer
    const menuBtn = page.locator("button[aria-label='Mở menu điều hướng']");
    await menuBtn.click();
    await page.waitForTimeout(300);

    const drawerVisible = await page.locator("#mobile-nav-drawer").isVisible();
    if (!drawerVisible) {
      findings.push({
        severity: "Important",
        route: "/",
        viewport: "mobile-390",
        issue: "Menu Drawer di động không hiển thị khi click nút mở menu",
        resolution: "Sửa Header.tsx toggle drawer state."
      });
    }

    // Đóng drawer bằng phím Escape
    await page.keyboard.press("Escape");
    await page.waitForTimeout(300);
    const drawerStillVisible = await page.locator("#mobile-nav-drawer").isVisible();
    if (drawerStillVisible) {
      findings.push({
        severity: "Important",
        route: "/",
        viewport: "mobile-390",
        issue: "Menu Drawer không đóng lại khi nhấn phím Escape",
        resolution: "Bổ sung keydown listener lắng nghe Escape trong Header.tsx"
      });
    }
    await page.close();
  }

  // B. Consultation Form trên Home
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(`${baseUrl}/#consult-form`, { waitUntil: "networkidle" });
    
    const fullName = page.locator("#fullName");
    await fullName.focus();
    await page.keyboard.type("Trần Văn Test");
    await page.keyboard.press("Tab"); // sang số điện thoại
    await page.keyboard.type("0988776655");
    await page.keyboard.press("Tab"); // sang công ty
    await page.keyboard.type("Doanh Nghiệp Thử Nghiệm");
    await page.keyboard.press("Tab"); // sang select
    await page.keyboard.press("Tab"); // sang nút submit
    await page.keyboard.press("Enter");

    await page.waitForTimeout(700);
    const successMsg = await page.locator("text=Yêu cầu đã được tiếp nhận").isVisible();
    if (!successMsg) {
      findings.push({
        severity: "Important",
        route: "/",
        viewport: "desktop-1440",
        issue: "Form tư vấn không thể gửi bằng bàn phím (Tab + Enter) hoặc không hiển thị thông báo thành công",
        resolution: "Kiểm tra onSubmit và form accessibility."
      });
    }
    await page.close();
  }

  // C. QuoteWizard trên /quote
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(`${baseUrl}/quote`, { waitUntil: "networkidle" });

    // Kiểm tra các bước của QuoteWizard
    const nextBtn = page.locator("button:has-text('Tiếp tục'), button:has-text('Xem báo giá')").first();
    if (await nextBtn.isVisible()) {
      await nextBtn.focus();
      await page.keyboard.press("Enter");
      await page.waitForTimeout(400);
    }
    await page.close();
  }

  await browser.close();

  console.log(`=== AUDIT HOÀN TẤT. PHÁT HIỆN: ${findings.length} VẤN ĐỀ ===`);
  return findings;
}

runAudit().then(findings => {
  fs.writeFileSync("research/regression-findings.json", JSON.stringify(findings, null, 2), "utf8");
  console.log("Saved findings to research/regression-findings.json");
});
