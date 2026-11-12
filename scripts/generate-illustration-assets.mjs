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

  console.log("Starting full generation of 9 premium text-free 3D illustration assets...");

  // ==========================================
  // 1. HERO ILLUSTRATION
  // ==========================================
  console.log("Generating 1/9: Hero illustration...");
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
  }
  .stage {
    position: relative;
    width: 760px;
    height: 700px;
    perspective: 1400px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 40px;
  }
  .ambient-glow {
    position: absolute;
    width: 550px;
    height: 550px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0, 85, 230, 0.16) 0%, rgba(0, 194, 255, 0.08) 50%, transparent 70%);
    filter: blur(50px);
    right: 80px;
    top: 70px;
  }
  .scene {
    position: relative;
    width: 680px;
    height: 580px;
    transform-style: preserve-3d;
    transform: rotateX(15deg) rotateY(-22deg) rotateZ(2deg);
  }
  /* 3D Laptop */
  .laptop {
    position: absolute;
    bottom: 50px;
    left: 20px;
    width: 460px;
    height: 300px;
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
  .screen-bar {
    height: 18px;
    display: flex;
    align-items: center;
    gap: 8px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    padding-bottom: 12px;
  }
  .dot { width: 9px; height: 9px; border-radius: 50%; }
  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
    flex: 1;
  }
  .card-block {
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 10px;
    padding: 14px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .line { height: 4px; border-radius: 2px; }
  /* Floating Glass Doc */
  .floating-doc {
    position: absolute;
    top: 30px;
    right: 60px;
    width: 270px;
    height: 360px;
    background: rgba(255, 255, 255, 0.78);
    backdrop-filter: blur(28px);
    border-radius: 22px;
    border: 2px solid rgba(255, 255, 255, 0.95);
    box-shadow: 0 35px 70px rgba(0, 85, 230, 0.2), 0 0 45px rgba(0, 194, 255, 0.15);
    transform: translateZ(100px) rotateX(-4deg) rotateY(14deg);
    padding: 24px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .stamp-badge {
    position: absolute;
    bottom: -24px;
    right: -24px;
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
  /* Floating Phone */
  .phone {
    position: absolute;
    bottom: 10px;
    right: 10px;
    width: 165px;
    height: 320px;
    background: linear-gradient(145deg, #102A56 0%, #071329 100%);
    border-radius: 32px;
    border: 4px solid #FFFFFF;
    box-shadow: 0 35px 75px rgba(0, 30, 80, 0.35);
    transform: translateZ(150px) rotateY(-18deg) rotateX(12deg);
    padding: 10px;
  }
  .phone-screen {
    width: 100%;
    height: 100%;
    background: linear-gradient(180deg, #0A1B3D 0%, #020917 100%);
    border-radius: 22px;
    border: 1px solid rgba(0, 194, 255, 0.35);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16px;
  }
  .bio-ring {
    width: 66px;
    height: 66px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0, 85, 230, 0.35) 0%, rgba(0, 194, 255, 0.05) 70%);
    border: 2px solid #00C2FF;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 0 25px rgba(0, 194, 255, 0.5);
  }
  /* Floating Shield */
  .shield {
    position: absolute;
    top: 10px;
    left: 20px;
    width: 64px;
    height: 72px;
    background: linear-gradient(135deg, #FFFFFF 0%, #EAF4FF 100%);
    border: 2px solid #FFFFFF;
    border-radius: 16px;
    box-shadow: 0 18px 36px rgba(0, 85, 230, 0.22);
    display: flex;
    align-items: center;
    justify-content: center;
    transform: translateZ(120px) rotateZ(-12deg);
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
          <div class="screen-bar">
            <div class="dot" style="background:#FF5F56;"></div>
            <div class="dot" style="background:#FFBD2E;"></div>
            <div class="dot" style="background:#27C93F;"></div>
          </div>
          <div class="grid">
            <div class="card-block">
              <div class="line" style="width:75%; background:linear-gradient(90deg, #0055E6, #00C2FF);"></div>
              <div class="line" style="width:45%; background:rgba(255,255,255,0.2);"></div>
              <div class="line" style="width:60%; background:rgba(0,194,255,0.4);"></div>
            </div>
            <div class="card-block">
              <div class="line" style="width:85%; background:linear-gradient(90deg, #FF8A24, #FFA858);"></div>
              <div class="line" style="width:50%; background:rgba(255,255,255,0.2);"></div>
              <div class="line" style="width:65%; background:rgba(0,85,230,0.4);"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Floating Doc -->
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

      <!-- Shield -->
      <div class="shield">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#0055E6" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
          <polyline points="9 12 11 14 15 10"></polyline>
        </svg>
      </div>

      <!-- Phone -->
      <div class="phone">
        <div class="phone-screen">
          <div class="bio-ring">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#00C2FF" stroke-width="2.5" stroke-linecap="round">
              <path d="M12 11c0-1.66-1.34-3-3-3s-3 1.34-3 3c0 2.5 1.5 5 3 7 1.5-2 3-4.5 3-7z"/>
              <path d="M12 7c-2.76 0-5 2.24-5 5 0 3 1.8 6.5 4 8.8"/>
              <path d="M16 11c0-3.87-3.13-7-7-7-2.3 0-4.3 1.1-5.6 2.8"/>
            </svg>
          </div>
          <div style="height:6px; width:45px; background:#00C2FF; border-radius:3px; box-shadow:0 0 10px #00C2FF;"></div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>
  `);
  await page.screenshot({ path: path.join(OUT_DIR, "hero/hero-digital-trust-3d.png") });

  // ==========================================
  // 2. DIGITAL ECOSYSTEM ILLUSTRATION
  // ==========================================
  console.log("Generating 2/9: Digital ecosystem illustration...");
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
    background: radial-gradient(circle at 50% 50%, #F0F6FF 0%, #F8FBFF 50%, #FFFFFF 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  .stage {
    position: relative;
    width: 900px;
    height: 700px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .concentric-ring {
    position: absolute;
    border-radius: 50%;
    border: 1.5px dashed rgba(0, 85, 230, 0.2);
  }
  .ring-1 { width: 360px; height: 360px; }
  .ring-2 { width: 580px; height: 580px; }
  .ring-3 { width: 780px; height: 780px; }

  /* Central Core Hub */
  .center-hub {
    position: relative;
    z-index: 10;
    width: 170px;
    height: 170px;
    border-radius: 40px;
    background: linear-gradient(135deg, #0055E6 0%, #102A56 100%);
    border: 4px solid #FFFFFF;
    box-shadow: 0 30px 70px rgba(0, 85, 230, 0.4), 0 0 50px rgba(0, 194, 255, 0.4);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }
  .center-shield {
    width: 60px;
    height: 60px;
    stroke: #FFFFFF;
    stroke-width: 2.2;
    fill: none;
  }
  .pulse-dot {
    width: 12px;
    height: 12px;
    background: #00C2FF;
    border-radius: 50%;
    box-shadow: 0 0 15px #00C2FF;
  }

  /* 4 Surrounding Satellite Nodes */
  .satellite {
    position: absolute;
    z-index: 8;
    width: 130px;
    height: 130px;
    border-radius: 28px;
    background: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(20px);
    border: 2px solid rgba(255, 255, 255, 0.95);
    box-shadow: 0 20px 40px rgba(0, 85, 230, 0.15), 0 0 30px rgba(0, 194, 255, 0.1);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
  }
  .sat-1 { top: 90px; left: 130px; }
  .sat-2 { top: 90px; right: 130px; }
  .sat-3 { bottom: 90px; left: 130px; }
  .sat-4 { bottom: 90px; right: 130px; }
</style>
</head>
<body>
  <div class="stage">
    <div class="concentric-ring ring-1"></div>
    <div class="concentric-ring ring-2"></div>
    <div class="concentric-ring ring-3"></div>

    <!-- Center Hub -->
    <div class="center-hub">
      <svg class="center-shield" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <polyline points="9 12 11 14 15 10"/>
      </svg>
      <div class="pulse-dot"></div>
    </div>

    <!-- Node 1: Digital Signature -->
    <div class="satellite sat-1">
      <div style="width:48px; height:48px; border-radius:14px; background:linear-gradient(135deg, #0055E6, #003699); display:flex; align-items:center; justify-content:center;">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
      </div>
      <div style="height:6px; width:45px; background:#0055E6; border-radius:3px;"></div>
    </div>

    <!-- Node 2: e-Invoice -->
    <div class="satellite sat-2">
      <div style="width:48px; height:48px; border-radius:14px; background:linear-gradient(135deg, #FF8A24, #D96E14); display:flex; align-items:center; justify-content:center;">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><line x1="6" y1="8" x2="10" y2="8"/><line x1="6" y1="12" x2="14" y2="12"/><line x1="6" y1="16" x2="12" y2="16"/></svg>
      </div>
      <div style="height:6px; width:45px; background:#FF8A24; border-radius:3px;"></div>
    </div>

    <!-- Node 3: HSM Server -->
    <div class="satellite sat-3">
      <div style="width:48px; height:48px; border-radius:14px; background:linear-gradient(135deg, #102A56, #0A1B3D); display:flex; align-items:center; justify-content:center;">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#00C2FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>
      </div>
      <div style="height:6px; width:45px; background:#00C2FF; border-radius:3px;"></div>
    </div>

    <!-- Node 4: e-Contract -->
    <div class="satellite sat-4">
      <div style="width:48px; height:48px; border-radius:14px; background:linear-gradient(135deg, #0284C7, #0369A1); display:flex; align-items:center; justify-content:center;">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
      </div>
      <div style="height:6px; width:45px; background:#0284C7; border-radius:3px;"></div>
    </div>
  </div>
</body>
</html>
  `);
  await page.screenshot({ path: path.join(OUT_DIR, "solutions/ecosystem-hub-3d.png") });

  // ==========================================
  // 3. PRODUCT 1: REMOTE SIGNING
  // ==========================================
  console.log("Generating 3/9: Product 1 - Remote Signing...");
  await page.setContent(`
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 800px;
    height: 600px;
    background: radial-gradient(circle at 50% 50%, #EAF4FF 0%, #F5F9FF 60%, #FFFFFF 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  .stage {
    position: relative;
    width: 500px;
    height: 500px;
    perspective: 1200px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .phone-frame {
    position: relative;
    width: 220px;
    height: 420px;
    background: linear-gradient(145deg, #102A56 0%, #071329 100%);
    border-radius: 40px;
    border: 5px solid #FFFFFF;
    box-shadow: 0 35px 80px rgba(0, 85, 230, 0.3), 0 0 0 1px rgba(0, 85, 230, 0.2);
    transform: rotateX(12deg) rotateY(-14deg) rotateZ(3deg);
    padding: 14px;
    display: flex;
    flex-direction: column;
  }
  .inner-screen {
    flex: 1;
    background: linear-gradient(180deg, #0A1B3D 0%, #030A16 100%);
    border-radius: 28px;
    border: 1px solid rgba(0, 194, 255, 0.35);
    padding: 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
  }
  .cloud-beacon {
    width: 50px;
    height: 50px;
    border-radius: 16px;
    background: rgba(0, 85, 230, 0.25);
    border: 1.5px solid #00C2FF;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 0 20px rgba(0, 194, 255, 0.4);
  }
  .bio-scanner {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0, 85, 230, 0.4) 0%, rgba(0, 194, 255, 0.05) 70%);
    border: 2.5px solid #00C2FF;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 0 30px rgba(0, 194, 255, 0.6);
  }
  .floating-pass {
    position: absolute;
    right: 20px;
    top: 90px;
    width: 140px;
    height: 180px;
    background: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(20px);
    border-radius: 18px;
    border: 2px solid #FFFFFF;
    box-shadow: 0 20px 40px rgba(0, 85, 230, 0.2);
    transform: translateZ(80px) rotateY(15deg);
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
</style>
</head>
<body>
  <div class="stage">
    <div class="phone-frame">
      <div class="inner-screen">
        <div class="cloud-beacon">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#00C2FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>
        </div>
        <div class="bio-scanner">
          <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#00C2FF" stroke-width="2.2" stroke-linecap="round">
            <path d="M12 11c0-1.66-1.34-3-3-3s-3 1.34-3 3c0 2.5 1.5 5 3 7 1.5-2 3-4.5 3-7z"/>
            <path d="M12 7c-2.76 0-5 2.24-5 5 0 3 1.8 6.5 4 8.8"/>
            <path d="M16 11c0-3.87-3.13-7-7-7-2.3 0-4.3 1.1-5.6 2.8"/>
          </svg>
        </div>
        <div style="height:8px; width:60px; background:#00C2FF; border-radius:4px; box-shadow:0 0 12px #00C2FF;"></div>
      </div>
    </div>
    <div class="floating-pass">
      <div style="width:30px; height:30px; border-radius:8px; background:#0055E6; display:flex; align-items:center; justify-content:center;">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
      </div>
      <div style="height:6px; width:80%; background:#102A56; border-radius:3px; margin-top:8px;"></div>
      <div style="height:5px; width:55%; background:#94A3B8; border-radius:3px;"></div>
      <div style="height:5px; width:70%; background:#E2E8F0; border-radius:3px; margin-top:14px;"></div>
    </div>
  </div>
</body>
</html>
  `);
  await page.screenshot({ path: path.join(OUT_DIR, "products/product-remote-signing-3d.png") });

  // ==========================================
  // 4. PRODUCT 2: USB TOKEN
  // ==========================================
  console.log("Generating 4/9: Product 2 - USB Token...");
  await page.setContent(`
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 800px;
    height: 600px;
    background: radial-gradient(circle at 50% 50%, #EAF4FF 0%, #F5F9FF 60%, #FFFFFF 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  .stage {
    position: relative;
    width: 600px;
    height: 480px;
    perspective: 1200px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .laptop-base {
    position: absolute;
    left: 40px;
    width: 220px;
    height: 280px;
    background: linear-gradient(135deg, #102A56 0%, #0A1B3D 100%);
    border-radius: 16px;
    border: 3px solid rgba(255, 255, 255, 0.3);
    box-shadow: 0 30px 60px rgba(10, 27, 61, 0.3);
    transform: rotateX(25deg) rotateY(30deg);
  }
  .usb-token {
    position: relative;
    z-index: 10;
    width: 130px;
    height: 320px;
    background: linear-gradient(135deg, #1E293B 0%, #0F172A 100%);
    border-radius: 28px;
    border: 4px solid #FFFFFF;
    box-shadow: 0 35px 70px rgba(0, 85, 230, 0.35), 0 0 0 1px rgba(0, 194, 255, 0.3);
    transform: rotateX(15deg) rotateY(-20deg) rotateZ(12deg);
    padding: 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
  }
  .usb-connector {
    width: 58px;
    height: 48px;
    background: linear-gradient(180deg, #FDE68A 0%, #D97706 100%);
    border-radius: 8px 8px 0 0;
    border: 2px solid #F59E0B;
    display: flex;
    justify-content: center;
    gap: 8px;
    padding-top: 10px;
    margin-top: -30px;
    box-shadow: 0 4px 12px rgba(245, 158, 11, 0.4);
  }
  .pin { width: 5px; height: 16px; background: #78350F; border-radius: 2px; }
  .pki-status-ring {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0, 85, 230, 0.4) 0%, rgba(0, 194, 255, 0.05) 70%);
    border: 2px solid #0055E6;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 0 25px rgba(0, 85, 230, 0.5);
  }
  .led-glow {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #00C2FF;
    box-shadow: 0 0 20px #00C2FF, 0 0 35px #0055E6;
  }
</style>
</head>
<body>
  <div class="stage">
    <div class="laptop-base"></div>
    <div class="usb-token">
      <div class="usb-connector">
        <div class="pin"></div>
        <div class="pin"></div>
      </div>
      <div class="pki-status-ring">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00C2FF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
        </svg>
      </div>
      <div class="led-glow"></div>
      <div style="height:8px; width:40px; background:rgba(255,255,255,0.2); border-radius:4px;"></div>
    </div>
  </div>
</body>
</html>
  `);
  await page.screenshot({ path: path.join(OUT_DIR, "products/product-usb-token-3d.png") });

  // ==========================================
  // 5. PRODUCT 3: HSM SERVER
  // ==========================================
  console.log("Generating 5/9: Product 3 - HSM Server Appliance...");
  await page.setContent(`
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 800px;
    height: 600px;
    background: radial-gradient(circle at 50% 50%, #0A1B3D 0%, #071329 70%, #020712 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  .stage {
    position: relative;
    width: 660px;
    height: 440px;
    perspective: 1200px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 20px;
    transform: rotateX(15deg) rotateY(-8deg);
  }
  .rack-unit {
    width: 580px;
    height: 110px;
    background: linear-gradient(180deg, #1E293B 0%, #0F172A 100%);
    border-radius: 14px;
    border: 2px solid #334155;
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.6), 0 0 30px rgba(0, 194, 255, 0.15);
    padding: 16px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .status-leds {
    display: flex;
    gap: 8px;
  }
  .led {
    width: 10px;
    height: 10px;
    border-radius: 50%;
  }
  .led-blue { background: #00C2FF; box-shadow: 0 0 12px #00C2FF; }
  .led-green { background: #10B981; box-shadow: 0 0 12px #10B981; }
  .led-orange { background: #FF8A24; box-shadow: 0 0 12px #FF8A24; }
  .vent-grid {
    display: flex;
    gap: 4px;
  }
  .vent-slot { width: 3px; height: 35px; background: #020617; border-radius: 1px; }
  .optic-ports {
    display: flex;
    gap: 12px;
  }
  .port {
    width: 24px;
    height: 18px;
    background: #020617;
    border: 1px solid #00C2FF;
    border-radius: 4px;
    box-shadow: 0 0 10px rgba(0, 194, 255, 0.3);
  }
</style>
</head>
<body>
  <div class="stage">
    <!-- 2U Rack Unit 1 -->
    <div class="rack-unit">
      <div style="display:flex; align-items:center; gap:16px;">
        <div style="width:40px; height:40px; border-radius:10px; background:#0055E6; display:flex; align-items:center; justify-content:center; box-shadow:0 0 20px rgba(0,85,230,0.6);">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
        </div>
        <div class="status-leds">
          <div class="led led-blue"></div>
          <div class="led led-green"></div>
          <div class="led led-blue"></div>
        </div>
      </div>
      <div class="vent-grid">
        ${Array(25).fill('<div class="vent-slot"></div>').join("")}
      </div>
      <div class="optic-ports">
        <div class="port"></div>
        <div class="port"></div>
        <div class="port"></div>
        <div class="port"></div>
      </div>
    </div>

    <!-- 2U Rack Unit 2 -->
    <div class="rack-unit" style="border-color: #0055E6; box-shadow: 0 30px 60px rgba(0,0,0,0.7), 0 0 40px rgba(0,85,230,0.3);">
      <div style="display:flex; align-items:center; gap:16px;">
        <div style="width:40px; height:40px; border-radius:10px; background:#102A56; border:1px solid #00C2FF; display:flex; align-items:center; justify-content:center;">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00C2FF" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        </div>
        <div class="status-leds">
          <div class="led led-green"></div>
          <div class="led led-green"></div>
          <div class="led led-orange"></div>
        </div>
      </div>
      <div class="vent-grid">
        ${Array(25).fill('<div class="vent-slot"></div>').join("")}
      </div>
      <div class="optic-ports">
        <div class="port" style="border-color:#10B981; box-shadow: 0 0 10px rgba(16,185,129,0.3);"></div>
        <div class="port" style="border-color:#10B981; box-shadow: 0 0 10px rgba(16,185,129,0.3);"></div>
        <div class="port"></div>
        <div class="port"></div>
      </div>
    </div>
  </div>
</body>
</html>
  `);
  await page.screenshot({ path: path.join(OUT_DIR, "products/product-hsm-3d.png") });

  // ==========================================
  // 6. PRODUCT 4: eINVOICE
  // ==========================================
  console.log("Generating 6/9: Product 4 - eInvoice...");
  await page.setContent(`
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 800px;
    height: 600px;
    background: radial-gradient(circle at 50% 50%, #EAF4FF 0%, #F5F9FF 60%, #FFFFFF 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  .stage {
    position: relative;
    width: 520px;
    height: 440px;
    perspective: 1200px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .invoice-card {
    position: relative;
    width: 320px;
    height: 380px;
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(20px);
    border-radius: 22px;
    border: 2px solid #FFFFFF;
    box-shadow: 0 35px 70px rgba(0, 85, 230, 0.22);
    transform: rotateX(15deg) rotateY(-12deg);
    padding: 24px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .stamp-tax {
    position: absolute;
    bottom: -15px;
    right: -15px;
    width: 76px;
    height: 76px;
    border-radius: 50%;
    background: linear-gradient(135deg, #FF8A24 0%, #D96E14 100%);
    border: 3px solid #FFFFFF;
    box-shadow: 0 12px 28px rgba(255, 138, 36, 0.4);
    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>
</head>
<body>
  <div class="stage">
    <div class="invoice-card">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div style="width:36px; height:36px; border-radius:10px; background:#0055E6; display:flex; align-items:center; justify-content:center;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><rect x="2" y="4" width="20" height="16" rx="2"/><line x1="6" y1="8" x2="10" y2="8"/><line x1="6" y1="12" x2="14" y2="12"/></svg>
        </div>
        <div style="height:8px; width:70px; background:#102A56; border-radius:4px;"></div>
      </div>
      <div style="display:flex; flex-direction:column; gap:12px; margin-top:16px;">
        <div style="height:6px; width:100%; background:#E2E8F0; border-radius:3px;"></div>
        <div style="height:6px; width:88%; background:#E2E8F0; border-radius:3px;"></div>
        <div style="height:6px; width:75%; background:#E2E8F0; border-radius:3px;"></div>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid #E2E8F0; padding-top:16px;">
        <div style="height:10px; width:60px; background:#94A3B8; border-radius:5px;"></div>
        <div style="height:14px; width:80px; background:linear-gradient(90deg, #0055E6, #00C2FF); border-radius:6px;"></div>
      </div>
      <div class="stamp-tax">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
      </div>
    </div>
  </div>
</body>
</html>
  `);
  await page.screenshot({ path: path.join(OUT_DIR, "products/product-einvoice-3d.png") });

  // ==========================================
  // 7. PRODUCT 5: eCONTRACT
  // ==========================================
  console.log("Generating 7/9: Product 5 - eContract...");
  await page.setContent(`
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 800px;
    height: 600px;
    background: radial-gradient(circle at 50% 50%, #EAF4FF 0%, #F5F9FF 60%, #FFFFFF 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  .stage {
    position: relative;
    width: 540px;
    height: 440px;
    perspective: 1200px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .doc-layer-1 {
    position: absolute;
    width: 280px;
    height: 360px;
    background: rgba(255, 255, 255, 0.7);
    backdrop-filter: blur(15px);
    border-radius: 20px;
    border: 2px solid #FFFFFF;
    box-shadow: 0 20px 40px rgba(0, 85, 230, 0.15);
    transform: rotateX(15deg) rotateY(-18deg) translateZ(-40px);
    padding: 20px;
  }
  .doc-layer-2 {
    position: relative;
    z-index: 5;
    width: 300px;
    height: 370px;
    background: rgba(255, 255, 255, 0.92);
    backdrop-filter: blur(25px);
    border-radius: 22px;
    border: 2px solid #FFFFFF;
    box-shadow: 0 35px 70px rgba(0, 85, 230, 0.25);
    transform: rotateX(15deg) rotateY(-10deg) translateZ(40px);
    padding: 24px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .digital-pen {
    position: absolute;
    top: -20px;
    right: -20px;
    width: 64px;
    height: 64px;
    border-radius: 18px;
    background: linear-gradient(135deg, #0055E6 0%, #003699 100%);
    border: 3px solid #FFFFFF;
    box-shadow: 0 14px 30px rgba(0, 85, 230, 0.35);
    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>
</head>
<body>
  <div class="stage">
    <div class="doc-layer-1"></div>
    <div class="doc-layer-2">
      <div style="display:flex; align-items:center; gap:12px;">
        <div style="width:34px; height:34px; border-radius:10px; background:#0284C7; display:flex; align-items:center; justify-content:center;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
        </div>
        <div style="height:8px; width:50%; background:#102A56; border-radius:4px;"></div>
      </div>
      <div style="display:flex; flex-direction:column; gap:10px; margin-top:14px;">
        <div style="height:6px; width:100%; background:#E2E8F0; border-radius:3px;"></div>
        <div style="height:6px; width:92%; background:#E2E8F0; border-radius:3px;"></div>
        <div style="height:6px; width:80%; background:#E2E8F0; border-radius:3px;"></div>
        <div style="height:6px; width:65%; background:#E2E8F0; border-radius:3px;"></div>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid #E2E8F0; padding-top:16px;">
        <div style="height:8px; width:50px; background:#94A3B8; border-radius:4px;"></div>
        <div style="width:30px; height:30px; border-radius:50%; background:#10B981; display:flex; align-items:center; justify-content:center;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
      </div>
      <div class="digital-pen">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>
        </svg>
      </div>
    </div>
  </div>
</body>
</html>
  `);
  await page.screenshot({ path: path.join(OUT_DIR, "products/product-econtract-3d.png") });

  // ==========================================
  // 8. TRUST / SECURITY ILLUSTRATION
  // ==========================================
  console.log("Generating 8/9: Trust / Security Section Illustration...");
  await page.setContent(`
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1000px;
    height: 750px;
    background: radial-gradient(circle at 50% 50%, #0A1B3D 0%, #071329 60%, #020712 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  .stage {
    position: relative;
    width: 600px;
    height: 600px;
    perspective: 1200px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .cyber-shield {
    position: relative;
    width: 240px;
    height: 300px;
    background: linear-gradient(135deg, rgba(0, 85, 230, 0.4) 0%, rgba(16, 42, 86, 0.8) 100%);
    backdrop-filter: blur(20px);
    border-radius: 40px;
    border: 3px solid #00C2FF;
    box-shadow: 0 40px 90px rgba(0, 85, 230, 0.5), 0 0 60px rgba(0, 194, 255, 0.35);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16px;
  }
  .orbit-ring {
    position: absolute;
    width: 480px;
    height: 480px;
    border-radius: 50%;
    border: 1.5px dashed rgba(0, 194, 255, 0.3);
    transform: rotateX(65deg);
  }
  .key-core {
    width: 90px;
    height: 90px;
    border-radius: 50%;
    background: radial-gradient(circle, #0055E6 0%, #003699 100%);
    border: 3px solid #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 0 35px #00C2FF;
  }
</style>
</head>
<body>
  <div class="stage">
    <div class="orbit-ring"></div>
    <div class="cyber-shield">
      <div class="key-core">
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
        </svg>
      </div>
      <div style="height:8px; width:70px; background:#00C2FF; border-radius:4px; box-shadow:0 0 15px #00C2FF;"></div>
    </div>
  </div>
</body>
</html>
  `);
  await page.screenshot({ path: path.join(OUT_DIR, "security/security-trust-shield-3d.png") });

  // ==========================================
  // 9. FINAL CTA ILLUSTRATION
  // ==========================================
  console.log("Generating 9/9: Final CTA Consultation Illustration...");
  await page.setContent(`
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1000px;
    height: 750px;
    background: radial-gradient(circle at 60% 50%, #EAF4FF 0%, #F5F9FF 55%, #FFFFFF 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  .stage {
    position: relative;
    width: 600px;
    height: 500px;
    perspective: 1200px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .support-hub {
    position: relative;
    width: 320px;
    height: 380px;
    background: rgba(255, 255, 255, 0.88);
    backdrop-filter: blur(25px);
    border-radius: 28px;
    border: 3px solid #FFFFFF;
    box-shadow: 0 40px 80px rgba(0, 85, 230, 0.25);
    transform: rotateX(12deg) rotateY(-14deg);
    padding: 28px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .badge-call {
    position: absolute;
    top: -20px;
    right: -20px;
    width: 74px;
    height: 74px;
    border-radius: 22px;
    background: linear-gradient(135deg, #0055E6 0%, #003699 100%);
    border: 3px solid #FFFFFF;
    box-shadow: 0 16px 36px rgba(0, 85, 230, 0.35);
    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>
</head>
<body>
  <div class="stage">
    <div class="support-hub">
      <div style="display:flex; align-items:center; gap:14px;">
        <div style="width:44px; height:44px; border-radius:14px; background:#0055E6; display:flex; align-items:center; justify-content:center;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        </div>
        <div style="height:10px; width:100px; background:#102A56; border-radius:5px;"></div>
      </div>
      <div style="display:flex; flex-direction:column; gap:12px; margin-top:20px;">
        <div style="height:6px; width:100%; background:#E2E8F0; border-radius:3px;"></div>
        <div style="height:6px; width:90%; background:#E2E8F0; border-radius:3px;"></div>
        <div style="height:6px; width:75%; background:#E2E8F0; border-radius:3px;"></div>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid #E2E8F0; padding-top:20px;">
        <div style="height:8px; width:70px; background:#94A3B8; border-radius:4px;"></div>
        <div style="height:24px; width:100px; background:linear-gradient(90deg, #FF8A24, #FFA858); border-radius:8px;"></div>
      </div>
      <div class="badge-call">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
        </svg>
      </div>
    </div>
  </div>
</body>
</html>
  `);
  await page.screenshot({ path: path.join(OUT_DIR, "campaign/cta-consultation-3d.png") });

  await browser.close();
  console.log("All 9 premium text-free 3D illustration assets successfully generated!");
}

main().catch(console.error);
