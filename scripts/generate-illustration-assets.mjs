import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const OUT_DIR = path.resolve("public/images");

[
  "public/images/hero",
  "public/images/solutions",
  "public/images/products",
  "public/images/security",
  "public/images/campaign",
].forEach((d) => fs.mkdirSync(path.resolve(d), { recursive: true }));

async function main() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1200, height: 900 },
    deviceScaleFactor: 2, // 2x Retina sharpness
  });
  const page = await context.newPage();

  console.log("Rendering authentic CA2 product 3D illustrations based on real user photos...");

  // =========================================================================
  // 1. PRODUCT 2: AUTHENTIC CA2 USB TOKEN & RETAIL BOX PACKAGING (Image 1, 2, 3)
  // =========================================================================
  console.log("Generating: Authentic CA2 USB Token 3D product render...");
  await page.setViewportSize({ width: 900, height: 650 });
  await page.setContent(`
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 900px;
    height: 650px;
    background: radial-gradient(circle at 50% 45%, #EAF4FF 0%, #F5F9FF 55%, #FFFFFF 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  }
  .stage {
    position: relative;
    width: 820px;
    height: 580px;
    perspective: 1400px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  /* Ambient Studio Glow & Soft Shadow */
  .studio-glow {
    position: absolute;
    width: 600px;
    height: 450px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0, 85, 230, 0.12) 0%, rgba(0, 194, 255, 0.05) 50%, transparent 70%);
    filter: blur(40px);
    top: 60px;
  }
  .ground-shadow {
    position: absolute;
    bottom: 50px;
    width: 650px;
    height: 60px;
    background: radial-gradient(ellipse, rgba(15, 23, 42, 0.25) 0%, rgba(15, 23, 42, 0.08) 50%, transparent 75%);
    filter: blur(15px);
  }

  /* 3D Scene Group */
  .scene {
    position: relative;
    width: 700px;
    height: 500px;
    transform-style: preserve-3d;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  /* Real CA2 Product Retail Packaging Box (From Image 2 & 3) */
  .ca2-box {
    position: absolute;
    left: 70px;
    top: 70px;
    width: 250px;
    height: 330px;
    background: linear-gradient(145deg, #0055E6 0%, #003699 100%);
    border-radius: 18px;
    border: 2px solid rgba(255, 255, 255, 0.4);
    box-shadow: 0 30px 60px rgba(0, 55, 160, 0.35), -15px 20px 40px rgba(10, 25, 60, 0.2);
    transform: rotateX(15deg) rotateY(25deg) rotateZ(-6deg);
    padding: 16px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
  }
  /* Technical line-art pattern on the box */
  .box-pattern {
    position: absolute;
    inset: 0;
    opacity: 0.18;
    background-image: radial-gradient(#FFFFFF 1.5px, transparent 1.5px), linear-gradient(0deg, rgba(255,255,255,0.1) 1px, transparent 1px);
    background-size: 20px 20px, 40px 40px;
  }
  /* Large White Badge on Box: CA2 DIGITAL SIGNATURE */
  .box-badge {
    position: relative;
    z-index: 2;
    background: #FFFFFF;
    border-radius: 12px;
    padding: 16px 14px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 40px;
  }
  .badge-logo-ca {
    font-size: 32px;
    font-weight: 900;
    color: #0055E6;
    letter-spacing: -1px;
    line-height: 1;
  }
  .badge-logo-2 {
    font-size: 32px;
    font-weight: 900;
    color: #FF8A24;
    line-height: 1;
  }
  .badge-label {
    border-left: 2px solid #E2E8F0;
    padding-left: 10px;
    font-size: 11px;
    font-weight: 800;
    color: #FF8A24;
    letter-spacing: 1px;
    line-height: 1.3;
    text-transform: uppercase;
  }
  .badge-label-sub {
    color: #1E293B;
  }

  /* Real CA2 USB Token Hardware Dongle (From Image 1, 2, 3) */
  .token-container {
    position: absolute;
    right: 110px;
    top: 40px;
    transform-style: preserve-3d;
    transform: rotateX(16deg) rotateY(-18deg) rotateZ(8deg);
    display: flex;
    flex-direction: column;
    align-items: center;
    filter: drop-shadow(0 35px 50px rgba(0, 15, 45, 0.45));
  }

  /* Detached USB Cap (From Image 1) */
  .token-cap {
    width: 96px;
    height: 72px;
    background: linear-gradient(145deg, #1E293B 0%, #0A0F1D 60%, #020617 100%);
    border-radius: 18px 18px 8px 8px;
    border: 2px solid rgba(255, 255, 255, 0.18);
    box-shadow: inset 0 2px 4px rgba(255, 255, 255, 0.25), 0 10px 20px rgba(0,0,0,0.3);
    margin-bottom: 22px;
    position: relative;
    transform: translateZ(40px) translateY(-10px);
  }

  /* Silver USB-A Connector */
  .usb-plug {
    width: 66px;
    height: 52px;
    background: linear-gradient(180deg, #F8FAFC 0%, #CBD5E1 50%, #94A3B8 100%);
    border-radius: 6px 6px 0 0;
    border: 2px solid #94A3B8;
    box-shadow: inset 0 2px 4px rgba(255, 255, 255, 0.8), 0 4px 10px rgba(0,0,0,0.2);
    display: flex;
    justify-content: center;
    gap: 12px;
    padding-top: 14px;
    position: relative;
    z-index: 1;
  }
  .usb-hole {
    width: 10px;
    height: 12px;
    background: #475569;
    border-radius: 2px;
    border: 1px solid #1E293B;
    position: relative;
  }
  .usb-hole::after {
    content: '';
    position: absolute;
    top: 2px;
    left: 2px;
    right: 2px;
    bottom: 2px;
    background: #F59E0B; /* Gold pin inside */
    border-radius: 1px;
  }

  /* Main Obsidian Black Body */
  .token-body {
    width: 96px;
    height: 250px;
    background: linear-gradient(145deg, #1E293B 0%, #0F172A 40%, #020617 100%);
    border-radius: 8px 8px 24px 24px;
    border: 2px solid rgba(255, 255, 255, 0.2);
    box-shadow: inset 0 2px 6px rgba(255, 255, 255, 0.3), inset -3px 0 6px rgba(0, 0, 0, 0.6);
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: 24px;
    overflow: hidden;
  }

  /* Glossy specular highlight line */
  .specular-line {
    position: absolute;
    top: 0;
    left: 12px;
    width: 6px;
    height: 100%;
    background: linear-gradient(180deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.05) 80%, transparent 100%);
    border-radius: 3px;
    filter: blur(1px);
    pointer-events: none;
  }

  /* Authentic White Teardrop Shield Inlay Badge (From Image 1 & 2) */
  .token-badge {
    position: relative;
    width: 68px;
    height: 110px;
    background: #FFFFFF;
    border-radius: 6px 6px 34px 34px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3), inset 0 1px 2px rgba(255, 255, 255, 0.9);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 10px 4px;
    gap: 4px;
  }
  .token-logo-row {
    display: flex;
    align-items: center;
    line-height: 1;
  }
  .token-ca {
    font-size: 24px;
    font-weight: 900;
    color: #0055E6;
    letter-spacing: -0.5px;
  }
  .token-2 {
    font-size: 24px;
    font-weight: 900;
    color: #FF8A24;
  }
  .token-swoosh {
    width: 44px;
    height: 6px;
    border-bottom: 2.5px solid #FF8A24;
    border-radius: 0 0 50% 50%;
    margin-top: -2px;
  }
  .token-suburl {
    font-size: 7px;
    font-weight: 700;
    color: #64748B;
    margin-top: 4px;
    letter-spacing: 0.5px;
    font-family: monospace;
  }

  /* Lanyard hole loop at the bottom (From Image 2) */
  .lanyard-hole {
    position: absolute;
    bottom: 14px;
    width: 22px;
    height: 10px;
    border-radius: 5px;
    background: #020617;
    border: 2px solid #FFFFFF;
    box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.8);
  }

  /* Status Cryptographic LED */
  .led-indicator {
    position: absolute;
    bottom: 40px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #00C2FF;
    box-shadow: 0 0 10px #00C2FF, 0 0 20px #0055E6;
  }
</style>
</head>
<body>
  <div class="stage">
    <div class="studio-glow"></div>
    <div class="ground-shadow"></div>

    <div class="scene">
      <!-- Authentic Box Packaging -->
      <div class="ca2-box">
        <div class="box-pattern"></div>
        <div class="box-badge">
          <div style="display:flex; align-items:center;">
            <span class="badge-logo-ca">CA</span>
            <span class="badge-logo-2">2</span>
          </div>
          <div class="badge-label">
            <div>DIGITAL</div>
            <div class="badge-label-sub">SIGNATURE</div>
          </div>
        </div>
        <div style="z-index:2; display:flex; justify-content:space-between; align-items:flex-end;">
          <div style="width:36px; height:36px; border-radius:10px; background:rgba(255,255,255,0.2); display:flex; align-items:center; justify-content:center;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <div style="height:6px; width:60px; background:rgba(255,255,255,0.4); border-radius:3px;"></div>
        </div>
      </div>

      <!-- Authentic USB Token Hardware -->
      <div class="token-container">
        <!-- Detached Cap -->
        <div class="token-cap">
          <div class="specular-line"></div>
        </div>

        <!-- Silver USB Male Plug -->
        <div class="usb-plug">
          <div class="usb-hole"></div>
          <div class="usb-hole"></div>
        </div>

        <!-- Black Ergonomic Body with White Inlay Logo -->
        <div class="token-body">
          <div class="specular-line"></div>
          <div class="token-badge">
            <div class="token-logo-row">
              <span class="token-ca">CA</span>
              <span class="token-2">2</span>
            </div>
            <div class="token-swoosh"></div>
            <div class="token-suburl">cavn.vn</div>
          </div>
          <div class="led-indicator"></div>
          <div class="lanyard-hole"></div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>
  `);
  await page.screenshot({ path: path.join(OUT_DIR, "products/product-usb-token-3d.png") });
  console.log("✓ Authentic CA2 USB Token product visual updated!");

  // =========================================================================
  // 2. PRODUCT 1: AUTHENTIC CA2 REMOTE SIGNING MOBILE APP (From Image 4)
  // =========================================================================
  console.log("Generating: Authentic CA2 Remote Signing 3D mobile app render...");
  await page.setViewportSize({ width: 900, height: 650 });
  await page.setContent(`
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 900px;
    height: 650px;
    background: radial-gradient(circle at 50% 50%, #EAF4FF 0%, #F5F9FF 55%, #FFFFFF 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  }
  .stage {
    position: relative;
    width: 800px;
    height: 560px;
    perspective: 1400px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .ambient-glow {
    position: absolute;
    width: 500px;
    height: 450px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0, 85, 230, 0.15) 0%, rgba(0, 194, 255, 0.05) 60%, transparent 80%);
    filter: blur(40px);
  }

  /* 3D Modern Titanium Smartphone (Upgrading from the purple phone in Image 4) */
  .phone-frame {
    position: relative;
    width: 280px;
    height: 520px;
    background: linear-gradient(145deg, #102A56 0%, #071329 100%);
    border-radius: 46px;
    border: 5px solid #FFFFFF;
    box-shadow: 0 35px 80px rgba(0, 50, 140, 0.3), 0 0 0 1px rgba(0, 85, 230, 0.3);
    transform: rotateX(12deg) rotateY(-14deg) rotateZ(2deg);
    padding: 12px;
    display: flex;
    flex-direction: column;
  }
  .phone-notch {
    position: absolute;
    top: 18px;
    left: 50%;
    transform: translateX(-50%);
    width: 90px;
    height: 20px;
    background: #000000;
    border-radius: 12px;
    z-index: 20;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }
  .camera-dot { width: 8px; height: 8px; border-radius: 50%; background: #1E293B; }

  /* Screen matching real CA2 App Workflow (From Image 4) */
  .screen {
    flex: 1;
    background: #F8FAFC;
    border-radius: 36px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    position: relative;
  }

  /* Top Status Header */
  .app-header {
    background: #FFFFFF;
    padding: 34px 16px 12px 16px;
    border-bottom: 1px solid #E2E8F0;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .header-left {
    display: flex;
    flex-direction: column;
  }
  .cert-code {
    font-size: 13px;
    font-weight: 800;
    color: #102A56;
  }
  .cert-valid {
    font-size: 9px;
    color: #64748B;
    font-weight: 600;
  }

  /* CA2 Promo / Notification Banner (From Image 4) */
  .app-banner {
    margin: 12px 14px 6px 14px;
    background: linear-gradient(135deg, #0055E6 0%, #003CA3 100%);
    border-radius: 14px;
    padding: 12px;
    color: #FFFFFF;
    display: flex;
    align-items: center;
    gap: 10px;
    box-shadow: 0 4px 12px rgba(0, 85, 230, 0.25);
  }
  .banner-icon {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .banner-text {
    font-size: 10px;
    font-weight: 800;
    line-height: 1.3;
  }

  /* Tab Bar: "Đang chờ" | "Hoàn tất" (From Image 4) */
  .tab-bar {
    display: flex;
    border-bottom: 1px solid #E2E8F0;
    background: #FFFFFF;
    margin-top: 6px;
  }
  .tab-item {
    flex: 1;
    text-align: center;
    padding: 10px 0;
    font-size: 11px;
    font-weight: 700;
    color: #64748B;
    position: relative;
  }
  .tab-active {
    color: #0055E6;
  }
  .tab-active::after {
    content: '';
    position: absolute;
    bottom: -1px;
    left: 20%;
    right: 20%;
    height: 2.5px;
    background: #0055E6;
    border-radius: 2px;
  }

  /* Document Signing Cards (From Image 4) */
  .doc-list {
    flex: 1;
    padding: 10px 14px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow: hidden;
  }
  .doc-card {
    background: #FFFFFF;
    border-radius: 12px;
    padding: 10px 12px;
    border: 1px solid #E2E8F0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.02);
  }
  .doc-info {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .pdf-icon {
    width: 28px;
    height: 28px;
    border-radius: 6px;
    background: #FEE2E2;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .doc-title {
    font-size: 10px;
    font-weight: 700;
    color: #1E293B;
  }
  .doc-time {
    font-size: 8px;
    color: #94A3B8;
  }

  /* Floating Biometric FaceID / 1-Tap Signing Verification */
  .floating-faceid {
    position: absolute;
    right: 30px;
    bottom: 80px;
    width: 170px;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(20px);
    border-radius: 22px;
    border: 2px solid #FFFFFF;
    box-shadow: 0 25px 50px rgba(0, 85, 230, 0.25);
    padding: 16px;
    transform: translateZ(90px) rotateY(15deg);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    text-align: center;
  }
  .faceid-scanner {
    width: 54px;
    height: 54px;
    border-radius: 16px;
    background: radial-gradient(circle, rgba(0, 85, 230, 0.15) 0%, transparent 70%);
    border: 2px solid #0055E6;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 0 20px rgba(0, 85, 230, 0.3);
  }
</style>
</head>
<body>
  <div class="stage">
    <div class="ambient-glow"></div>

    <div class="phone-frame">
      <div class="phone-notch">
        <div class="camera-dot"></div>
      </div>

      <div class="screen">
        <!-- App Header Bar -->
        <div class="app-header">
          <div class="header-left">
            <span class="cert-code">Bút ký CA2 — 332456</span>
            <span class="cert-valid">Hiệu lực: 2026 • Chuẩn eIDAS</span>
          </div>
          <div style="width:24px; height:24px; border-radius:6px; background:#EAF4FF; display:flex; align-items:center; justify-content:center;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0055E6" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
        </div>

        <!-- Banner -->
        <div class="app-banner">
          <div class="banner-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <div class="banner-text">
            KÝ SỐ CLOUD KHÔNG CẦN TOKEN
          </div>
        </div>

        <!-- Tabs -->
        <div class="tab-bar">
          <div class="tab-item tab-active">Đang chờ (3)</div>
          <div class="tab-item">Đã hoàn tất</div>
        </div>

        <!-- Real Document List from User Image 4 -->
        <div class="doc-list">
          <div class="doc-card">
            <div class="doc-info">
              <div class="pdf-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#EF4444" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg>
              </div>
              <div>
                <div class="doc-title">HopDongKinhTe_2026.pdf</div>
                <div class="doc-time">14:41 • 2.4 MB</div>
              </div>
            </div>
            <div style="width:20px; height:20px; border-radius:50%; background:#10B981; display:flex; align-items:center; justify-content:center;">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
          </div>

          <div class="doc-card">
            <div class="doc-info">
              <div class="pdf-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#EF4444" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg>
              </div>
              <div>
                <div class="doc-title">BaoCaoThue_Q1.pdf</div>
                <div class="doc-time">11:47 • 1.8 MB</div>
              </div>
            </div>
            <div style="width:20px; height:20px; border-radius:50%; background:#0055E6; display:flex; align-items:center; justify-content:center;">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
          </div>

          <div class="doc-card">
            <div class="doc-info">
              <div class="pdf-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#EF4444" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg>
              </div>
              <div>
                <div class="doc-title">HoaDonDienTu_No52.pdf</div>
                <div class="doc-time">09:35 • 850 KB</div>
              </div>
            </div>
            <div style="width:20px; height:20px; border-radius:50%; background:#10B981; display:flex; align-items:center; justify-content:center;">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Floating Biometric Approval Overlay -->
    <div class="floating-faceid">
      <div class="faceid-scanner">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0055E6" stroke-width="2.5" stroke-linecap="round">
          <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>
        </svg>
      </div>
      <div style="font-size:11px; font-weight:800; color:#102A56;">Xác thực FaceID</div>
      <div style="font-size:9px; color:#64748B;">Phê duyệt ký số an toàn tức thì</div>
    </div>
  </div>
</body>
</html>
  `);
  await page.screenshot({ path: path.join(OUT_DIR, "products/product-remote-signing-3d.png") });
  console.log("✓ Authentic CA2 Remote Signing mobile app visual updated!");

  // =========================================================================
  // 3. HERO 3D ILLUSTRATION: INTEGRATING AUTHENTIC CA2 TOKEN & PHONE (Images 1-4)
  // =========================================================================
  console.log("Generating: Upgraded Hero 3D illustration integrating real CA2 hardware & app...");
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.setContent(`
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px;
    height: 900px;
    background: radial-gradient(circle at 75% 45%, #EAF4FF 0%, #F5F9FF 50%, #FFFFFF 100%);
    display: flex;
    align-items: center;
    justify-content: flex-end;
    overflow: hidden;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  }
  .stage {
    position: relative;
    width: 780px;
    height: 720px;
    perspective: 1400px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 40px;
  }
  .ambient-glow {
    position: absolute;
    width: 600px;
    height: 600px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0, 85, 230, 0.16) 0%, rgba(0, 194, 255, 0.08) 50%, transparent 70%);
    filter: blur(50px);
    right: 80px;
    top: 70px;
  }
  .scene {
    position: relative;
    width: 720px;
    height: 620px;
    transform-style: preserve-3d;
    transform: rotateX(15deg) rotateY(-20deg) rotateZ(2deg);
  }

  /* 3D Laptop */
  .laptop {
    position: absolute;
    bottom: 50px;
    left: 20px;
    width: 480px;
    height: 310px;
    background: linear-gradient(135deg, #102A56 0%, #071329 100%);
    border-radius: 20px;
    border: 3px solid rgba(255, 255, 255, 0.25);
    box-shadow: 0 45px 90px rgba(10, 27, 61, 0.35), 0 0 0 1px rgba(0, 85, 230, 0.3);
    padding: 14px;
  }
  .screen {
    width: 100%;
    height: 100%;
    background: linear-gradient(180deg, #071329 0%, #0D2040 100%);
    border-radius: 12px;
    border: 1px solid rgba(0, 194, 255, 0.3);
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  /* Authentic CA2 USB Token in Hero Scene (From Image 1 & 2) */
  .hero-token {
    position: absolute;
    bottom: 20px;
    left: 420px;
    width: 58px;
    height: 160px;
    background: linear-gradient(145deg, #1E293B 0%, #0F172A 50%, #020617 100%);
    border-radius: 6px 6px 16px 16px;
    border: 2px solid rgba(255, 255, 255, 0.25);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
    transform: translateZ(90px) rotateX(10deg) rotateY(15deg) rotateZ(18deg);
    padding: 10px 4px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
  }
  .hero-token-badge {
    width: 42px;
    height: 68px;
    background: #FFFFFF;
    border-radius: 4px 4px 20px 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  }
  .hero-token-ca { font-size: 15px; font-weight: 900; color: #0055E6; }
  .hero-token-2 { font-size: 15px; font-weight: 900; color: #FF8A24; }

  /* Floating Glass Doc with Real Stamp */
  .floating-doc {
    position: absolute;
    top: 20px;
    right: 70px;
    width: 270px;
    height: 360px;
    background: rgba(255, 255, 255, 0.82);
    backdrop-filter: blur(28px);
    border-radius: 22px;
    border: 2px solid rgba(255, 255, 255, 0.95);
    box-shadow: 0 35px 70px rgba(0, 85, 230, 0.2), 0 0 45px rgba(0, 194, 255, 0.15);
    transform: translateZ(110px) rotateX(-4deg) rotateY(14deg);
    padding: 24px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .stamp-badge {
    position: absolute;
    bottom: -22px;
    right: -22px;
    width: 86px;
    height: 86px;
    border-radius: 50%;
    background: linear-gradient(135deg, #0055E6 0%, #003699 100%);
    border: 4px solid #FFFFFF;
    box-shadow: 0 16px 36px rgba(0, 85, 230, 0.4);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  /* Authentic CA2 Smartphone with Remote Signing UI (From Image 4) */
  .phone {
    position: absolute;
    bottom: 0px;
    right: 0px;
    width: 175px;
    height: 340px;
    background: linear-gradient(145deg, #102A56 0%, #071329 100%);
    border-radius: 36px;
    border: 4px solid #FFFFFF;
    box-shadow: 0 35px 75px rgba(0, 30, 80, 0.4);
    transform: translateZ(160px) rotateY(-18deg) rotateX(12deg);
    padding: 8px;
    display: flex;
    flex-direction: column;
  }
  .phone-screen {
    width: 100%;
    height: 100%;
    background: #F8FAFC;
    border-radius: 28px;
    padding: 14px 10px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .phone-doc-item {
    background: #FFFFFF;
    border-radius: 8px;
    padding: 8px;
    border: 1px solid #E2E8F0;
    display: flex;
    align-items: center;
    gap: 6px;
  }
</style>
</head>
<body>
  <div class="stage">
    <div class="ambient-glow"></div>
    <div class="scene">
      <!-- Laptop -->
      <div class="laptop">
        <div class="screen">
          <div style="height:18px; display:flex; align-items:center; gap:8px; border-bottom:1px solid rgba(255,255,255,0.08); padding-bottom:12px;">
            <div style="width:9px; height:9px; border-radius:50%; background:#FF5F56;"></div>
            <div style="width:9px; height:9px; border-radius:50%; background:#FFBD2E;"></div>
            <div style="width:9px; height:9px; border-radius:50%; background:#27C93F;"></div>
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px; flex:1;">
            <div style="background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08); border-radius:10px; padding:14px;">
              <div style="height:4px; width:75%; background:linear-gradient(90deg, #0055E6, #00C2FF); border-radius:2px; margin-bottom:8px;"></div>
              <div style="height:4px; width:45%; background:rgba(255,255,255,0.2); border-radius:2px; margin-bottom:8px;"></div>
              <div style="height:4px; width:60%; background:rgba(0,194,255,0.4); border-radius:2px;"></div>
            </div>
            <div style="background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08); border-radius:10px; padding:14px;">
              <div style="height:4px; width:85%; background:linear-gradient(90deg, #FF8A24, #FFA858); border-radius:2px; margin-bottom:8px;"></div>
              <div style="height:4px; width:50%; background:rgba(255,255,255,0.2); border-radius:2px; margin-bottom:8px;"></div>
              <div style="height:4px; width:65%; background:rgba(0,85,230,0.4); border-radius:2px;"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Real CA2 USB Token placed next to laptop -->
      <div class="hero-token">
        <div style="width:34px; height:20px; background:linear-gradient(180deg, #F8FAFC, #94A3B8); border-radius:4px 4px 0 0; margin-top:-16px;"></div>
        <div class="hero-token-badge">
          <div style="display:flex; align-items:center;">
            <span class="hero-token-ca">CA</span>
            <span class="hero-token-2">2</span>
          </div>
          <div style="width:26px; height:3px; border-bottom:1.5px solid #FF8A24; border-radius:0 0 50% 50%;"></div>
        </div>
        <div style="width:6px; height:6px; border-radius:50%; background:#00C2FF; box-shadow:0 0 8px #00C2FF; margin-top:10px;"></div>
      </div>

      <!-- Floating Glass Doc with Stamp -->
      <div class="floating-doc">
        <div style="display:flex; align-items:center; gap:12px;">
          <div style="width:34px; height:34px; border-radius:10px; background:#0055E6; display:flex; align-items:center; justify-content:center;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <div style="flex:1;">
            <div style="height:8px; width:70%; background:#102A56; border-radius:4px; margin-bottom:6px;"></div>
            <div style="height:6px; width:45%; background:#94A3B8; border-radius:3px;"></div>
          </div>
        </div>
        <div style="display:flex; flex-direction:column; gap:10px; margin-top:12px;">
          <div style="height:6px; width:100%; background:#E2E8F0; border-radius:3px;"></div>
          <div style="height:6px; width:90%; background:#E2E8F0; border-radius:3px;"></div>
          <div style="height:6px; width:82%; background:#E2E8F0; border-radius:3px;"></div>
          <div style="height:6px; width:65%; background:#E2E8F0; border-radius:3px;"></div>
        </div>
        <div class="stamp-badge">
          <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
      </div>

      <!-- Real CA2 Mobile App Phone -->
      <div class="phone">
        <div class="phone-screen">
          <div style="font-size:9px; font-weight:800; color:#102A56;">Bút ký CA2</div>
          <div style="background:#0055E6; color:#FFF; font-size:7px; font-weight:700; padding:4px 6px; border-radius:6px;">
            KÝ SỐ CLOUD SCAL2
          </div>
          <div class="phone-doc-item">
            <div style="width:16px; height:16px; border-radius:4px; background:#FEE2E2; display:flex; align-items:center; justify-content:center;">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#EF4444" stroke-width="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg>
            </div>
            <div style="flex:1;">
              <div style="height:4px; width:70%; background:#1E293B; border-radius:2px;"></div>
            </div>
            <div style="width:10px; height:10px; border-radius:50%; background:#10B981;"></div>
          </div>
          <div class="phone-doc-item">
            <div style="width:16px; height:16px; border-radius:4px; background:#FEE2E2; display:flex; align-items:center; justify-content:center;">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#EF4444" stroke-width="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg>
            </div>
            <div style="flex:1;">
              <div style="height:4px; width:55%; background:#1E293B; border-radius:2px;"></div>
            </div>
            <div style="width:10px; height:10px; border-radius:50%; background:#0055E6;"></div>
          </div>
          <div style="margin-top:auto; height:18px; border-radius:6px; background:#0055E6; display:flex; align-items:center; justify-content:center; color:#FFF; font-size:7px; font-weight:700;">
            FaceID Verified
          </div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>
  `);
  await page.screenshot({ path: path.join(OUT_DIR, "hero/hero-digital-trust-3d.png") });
  console.log("✓ Upgraded Hero 3D illustration integrating real CA2 hardware & app generated!");

  await browser.close();
}

main().catch(console.error);
