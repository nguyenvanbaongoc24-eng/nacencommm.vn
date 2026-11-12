import { chromium } from "playwright";
import sharp from "sharp";
import fs from "fs";
import path from "path";

const BASE_DIR = path.resolve("public/images");

// Ensure directories exist
[
  "public/images/hero",
  "public/images/solutions",
  "public/images/products",
  "public/images/security",
  "public/images/campaign",
].forEach((d) => fs.mkdirSync(path.resolve(d), { recursive: true }));

const scenes = [
  // 1. HERO
  {
    id: "hero",
    out1440: "hero/hero-illustration-1440.webp",
    out390: "hero/hero-illustration-390.webp",
    html: `
      <div class="stage">
        <div class="ambient-glow" style="right: 80px; top: 70px;"></div>
        <div class="scene" style="transform: rotateX(15deg) rotateY(-20deg) rotateZ(2deg);">
          <!-- Abstract Laptop Base -->
          <div style="position: absolute; bottom: 50px; left: 20px; width: 480px; height: 310px; background: linear-gradient(135deg, #102A56 0%, #071329 100%); border-radius: 20px; border: 3px solid rgba(255,255,255,0.25); box-shadow: 0 45px 90px rgba(10,27,61,0.35); padding: 14px;">
            <div style="width: 100%; height: 100%; background: linear-gradient(180deg, #071329 0%, #0D2040 100%); border-radius: 12px; border: 1px solid rgba(0,194,255,0.3); padding: 20px; display: flex; flex-direction: column; gap: 14px;">
              <div style="height: 16px; display: flex; align-items: center; gap: 8px; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 10px;">
                <div style="width: 8px; height: 8px; border-radius: 50%; background: #FF5F56;"></div>
                <div style="width: 8px; height: 8px; border-radius: 50%; background: #FFBD2E;"></div>
                <div style="width: 8px; height: 8px; border-radius: 50%; background: #27C93F;"></div>
              </div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px; flex: 1;">
                <div style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; padding: 14px;">
                  <div style="height: 4px; width: 75%; background: linear-gradient(90deg, #0055E6, #00C2FF); border-radius: 2px; margin-bottom: 8px;"></div>
                  <div style="height: 4px; width: 45%; background: rgba(255,255,255,0.2); border-radius: 2px; margin-bottom: 8px;"></div>
                  <div style="height: 4px; width: 60%; background: rgba(0,194,255,0.4); border-radius: 2px;"></div>
                </div>
                <div style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; padding: 14px;">
                  <div style="height: 4px; width: 85%; background: linear-gradient(90deg, #FF8A24, #FFA858); border-radius: 2px; margin-bottom: 8px;"></div>
                  <div style="height: 4px; width: 50%; background: rgba(255,255,255,0.2); border-radius: 2px; margin-bottom: 8px;"></div>
                  <div style="height: 4px; width: 65%; background: rgba(0,85,230,0.4); border-radius: 2px;"></div>
                </div>
              </div>
            </div>
          </div>
          <!-- Floating Glass Document Sheet -->
          <div style="position: absolute; top: 20px; right: 70px; width: 270px; height: 360px; background: rgba(255,255,255,0.85); backdrop-filter: blur(28px); border-radius: 22px; border: 2px solid #FFFFFF; box-shadow: 0 35px 70px rgba(0,85,230,0.2); transform: translateZ(110px) rotateX(-4deg) rotateY(14deg); padding: 24px; display: flex; flex-direction: column; justify-content: space-between;">
            <div style="display: flex; align-items: center; gap: 12px;">
              <div style="width: 36px; height: 36px; border-radius: 10px; background: #0055E6; display: flex; align-items: center; justify-content: center;">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </div>
              <div style="flex: 1;">
                <div style="height: 8px; width: 70%; background: #102A56; border-radius: 4px; margin-bottom: 6px;"></div>
                <div style="height: 6px; width: 45%; background: #94A3B8; border-radius: 3px;"></div>
              </div>
            </div>
            <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 14px;">
              <div style="height: 6px; width: 100%; background: #E2E8F0; border-radius: 3px;"></div>
              <div style="height: 6px; width: 90%; background: #E2E8F0; border-radius: 3px;"></div>
              <div style="height: 6px; width: 82%; background: #E2E8F0; border-radius: 3px;"></div>
              <div style="height: 6px; width: 65%; background: #E2E8F0; border-radius: 3px;"></div>
            </div>
            <div style="display: flex; justify-content: flex-end;">
              <div style="width: 44px; height: 44px; border-radius: 50%; background: linear-gradient(135deg, #0055E6, #003CA3); border: 3px solid #FFFFFF; box-shadow: 0 10px 20px rgba(0,85,230,0.3); display: flex; align-items: center; justify-content: center;">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
            </div>
          </div>
          <!-- Stylized Modern Smartphone -->
          <div style="position: absolute; bottom: 10px; right: 20px; width: 175px; height: 330px; background: linear-gradient(145deg, #102A56 0%, #071329 100%); border-radius: 36px; border: 4px solid #FFFFFF; box-shadow: 0 35px 75px rgba(0,30,80,0.4); transform: translateZ(160px) rotateY(-18deg) rotateX(12deg); padding: 10px; display: flex; flex-direction: column;">
            <div style="flex: 1; background: #0A1B3D; border-radius: 26px; border: 1px solid rgba(0,194,255,0.35); padding: 16px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px;">
              <div style="width: 60px; height: 60px; border-radius: 50%; background: radial-gradient(circle, rgba(0,85,230,0.4) 0%, rgba(0,194,255,0.05) 70%); border: 2px solid #00C2FF; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 25px rgba(0,194,255,0.5);">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#00C2FF" stroke-width="2.2" stroke-linecap="round"><path d="M12 11c0-1.66-1.34-3-3-3s-3 1.34-3 3c0 2.5 1.5 5 3 7 1.5-2 3-4.5 3-7z"/><path d="M12 7c-2.76 0-5 2.24-5 5 0 3 1.8 6.5 4 8.8"/></svg>
              </div>
              <div style="height: 6px; width: 45px; background: #00C2FF; border-radius: 3px; box-shadow: 0 0 10px #00C2FF;"></div>
            </div>
          </div>
        </div>
      </div>
    `,
  },

  // 2. ECOSYSTEM
  {
    id: "ecosystem",
    out1440: "solutions/ecosystem-hub-1440.webp",
    out390: "solutions/ecosystem-hub-390.webp",
    html: `
      <div class="stage" style="justify-content: center;">
        <div style="position: absolute; width: 380px; height: 380px; border-radius: 50%; border: 1.5px dashed rgba(0,85,230,0.25);"></div>
        <div style="position: absolute; width: 580px; height: 580px; border-radius: 50%; border: 1.5px dashed rgba(0,85,230,0.18);"></div>
        <!-- Center Hub Node -->
        <div style="position: relative; z-index: 10; width: 170px; height: 170px; border-radius: 40px; background: linear-gradient(135deg, #0055E6 0%, #102A56 100%); border: 4px solid #FFFFFF; box-shadow: 0 30px 70px rgba(0,85,230,0.4), 0 0 50px rgba(0,194,255,0.4); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px;">
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>
          <div style="width: 12px; height: 12px; background: #00C2FF; border-radius: 50%; box-shadow: 0 0 15px #00C2FF;"></div>
        </div>
        <!-- 4 Satellite Modules -->
        <div style="position: absolute; top: 120px; left: 160px; width: 130px; height: 130px; border-radius: 28px; background: rgba(255,255,255,0.9); backdrop-filter: blur(20px); border: 2px solid #FFFFFF; box-shadow: 0 20px 40px rgba(0,85,230,0.15); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px;">
          <div style="width: 48px; height: 48px; border-radius: 14px; background: linear-gradient(135deg, #0055E6, #003699); display: flex; align-items: center; justify-content: center;">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
          </div>
          <div style="height: 6px; width: 45px; background: #0055E6; border-radius: 3px;"></div>
        </div>
        <div style="position: absolute; top: 120px; right: 160px; width: 130px; height: 130px; border-radius: 28px; background: rgba(255,255,255,0.9); backdrop-filter: blur(20px); border: 2px solid #FFFFFF; box-shadow: 0 20px 40px rgba(0,85,230,0.15); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px;">
          <div style="width: 48px; height: 48px; border-radius: 14px; background: linear-gradient(135deg, #FF8A24, #D96E14); display: flex; align-items: center; justify-content: center;">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"><rect x="2" y="4" width="20" height="16" rx="2"/><line x1="6" y1="8" x2="10" y2="8"/><line x1="6" y1="12" x2="14" y2="12"/><line x1="6" y1="16" x2="12" y2="16"/></svg>
          </div>
          <div style="height: 6px; width: 45px; background: #FF8A24; border-radius: 3px;"></div>
        </div>
        <div style="position: absolute; bottom: 120px; left: 160px; width: 130px; height: 130px; border-radius: 28px; background: rgba(255,255,255,0.9); backdrop-filter: blur(20px); border: 2px solid #FFFFFF; box-shadow: 0 20px 40px rgba(0,85,230,0.15); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px;">
          <div style="width: 48px; height: 48px; border-radius: 14px; background: linear-gradient(135deg, #102A56, #0A1B3D); display: flex; align-items: center; justify-content: center;">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#00C2FF" stroke-width="2" stroke-linecap="round"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>
          </div>
          <div style="height: 6px; width: 45px; background: #00C2FF; border-radius: 3px;"></div>
        </div>
        <div style="position: absolute; bottom: 120px; right: 160px; width: 130px; height: 130px; border-radius: 28px; background: rgba(255,255,255,0.9); backdrop-filter: blur(20px); border: 2px solid #FFFFFF; box-shadow: 0 20px 40px rgba(0,85,230,0.15); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px;">
          <div style="width: 48px; height: 48px; border-radius: 14px; background: linear-gradient(135deg, #0284C7, #0369A1); display: flex; align-items: center; justify-content: center;">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
          </div>
          <div style="height: 6px; width: 45px; background: #0284C7; border-radius: 3px;"></div>
        </div>
      </div>
    `,
  },

  // 3. REMOTE SIGNING
  {
    id: "remote-signing",
    out1440: "products/remote-signing-1440.webp",
    out390: "products/remote-signing-390.webp",
    html: `
      <div class="stage" style="justify-content: center;">
        <div style="position: relative; width: 230px; height: 440px; background: linear-gradient(145deg, #102A56 0%, #071329 100%); border-radius: 42px; border: 5px solid #FFFFFF; box-shadow: 0 35px 80px rgba(0,85,230,0.3); transform: rotateX(12deg) rotateY(-14deg) rotateZ(3deg); padding: 14px; display: flex; flex-direction: column;">
          <div style="flex: 1; background: linear-gradient(180deg, #0A1B3D 0%, #030A16 100%); border-radius: 30px; border: 1px solid rgba(0,194,255,0.35); padding: 24px; display: flex; flex-direction: column; align-items: center; justify-content: space-between;">
            <div style="width: 54px; height: 54px; border-radius: 18px; background: rgba(0,85,230,0.3); border: 2px solid #00C2FF; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 25px rgba(0,194,255,0.4);">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00C2FF" stroke-width="2" stroke-linecap="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>
            </div>
            <div style="width: 86px; height: 86px; border-radius: 50%; background: radial-gradient(circle, rgba(0,85,230,0.4) 0%, rgba(0,194,255,0.05) 70%); border: 2.5px solid #00C2FF; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 35px rgba(0,194,255,0.6);">
              <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#00C2FF" stroke-width="2.2" stroke-linecap="round"><path d="M12 11c0-1.66-1.34-3-3-3s-3 1.34-3 3c0 2.5 1.5 5 3 7 1.5-2 3-4.5 3-7z"/><path d="M12 7c-2.76 0-5 2.24-5 5 0 3 1.8 6.5 4 8.8"/></svg>
            </div>
            <div style="height: 8px; width: 64px; background: #00C2FF; border-radius: 4px; box-shadow: 0 0 14px #00C2FF;"></div>
          </div>
        </div>
      </div>
    `,
  },

  // 4. USB TOKEN (Clean stylized 3D cryptographic dongle, NO logo, NO brand text, NO real photo)
  {
    id: "usb-token",
    out1440: "products/usb-token-1440.webp",
    out390: "products/usb-token-390.webp",
    html: `
      <div class="stage" style="justify-content: center;">
        <!-- Laptop Base Corner -->
        <div style="position: absolute; left: 160px; width: 240px; height: 300px; background: linear-gradient(135deg, #102A56 0%, #0A1B3D 100%); border-radius: 18px; border: 3px solid rgba(255,255,255,0.3); box-shadow: 0 30px 60px rgba(10,27,61,0.3); transform: rotateX(25deg) rotateY(30deg);"></div>
        <!-- Stylized 3D Hardware Token Dongle -->
        <div style="position: relative; z-index: 10; width: 140px; height: 340px; background: linear-gradient(135deg, #1E293B 0%, #0F172A 100%); border-radius: 30px; border: 4px solid #FFFFFF; box-shadow: 0 35px 70px rgba(0,85,230,0.35); transform: rotateX(15deg) rotateY(-20deg) rotateZ(12deg); padding: 18px; display: flex; flex-direction: column; align-items: center; justify-content: space-between;">
          <!-- Gold USB Plug Connector -->
          <div style="width: 64px; height: 50px; background: linear-gradient(180deg, #FDE68A 0%, #D97706 100%); border-radius: 8px 8px 0 0; border: 2px solid #F59E0B; display: flex; justify-content: center; gap: 10px; padding-top: 12px; margin-top: -34px; box-shadow: 0 4px 12px rgba(245,158,11,0.4);">
            <div style="width: 6px; height: 16px; background: #78350F; border-radius: 2px;"></div>
            <div style="width: 6px; height: 16px; background: #78350F; border-radius: 2px;"></div>
          </div>
          <!-- Stylized Cryptographic Key Shield Symbol -->
          <div style="width: 70px; height: 70px; border-radius: 50%; background: radial-gradient(circle, rgba(0,85,230,0.4) 0%, rgba(0,194,255,0.05) 70%); border: 2.5px solid #0055E6; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 25px rgba(0,85,230,0.5);">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#00C2FF" stroke-width="2.2" stroke-linecap="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          </div>
          <!-- Blue PKI Status LED -->
          <div style="width: 14px; height: 14px; border-radius: 50%; background: #00C2FF; box-shadow: 0 0 20px #00C2FF, 0 0 35px #0055E6;"></div>
          <div style="height: 8px; width: 44px; background: rgba(255,255,255,0.2); border-radius: 4px;"></div>
        </div>
      </div>
    `,
  },

  // 5. HSM SERVER
  {
    id: "hsm",
    out1440: "products/hsm-server-1440.webp",
    out390: "products/hsm-server-390.webp",
    html: `
      <div class="stage" style="justify-content: center;">
        <div style="width: 640px; height: 420px; display: flex; flex-direction: column; justify-content: center; gap: 20px; transform: rotateX(15deg) rotateY(-8deg);">
          <!-- 2U Rack 1 -->
          <div style="width: 100%; height: 110px; background: linear-gradient(180deg, #1E293B 0%, #0F172A 100%); border-radius: 14px; border: 2px solid #334155; box-shadow: 0 25px 50px rgba(0,0,0,0.6); padding: 16px 24px; display: flex; align-items: center; justify-content: space-between;">
            <div style="display: flex; align-items: center; gap: 16px;">
              <div style="width: 40px; height: 40px; border-radius: 10px; background: #0055E6; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 20px rgba(0,85,230,0.6);">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              </div>
              <div style="display: flex; gap: 8px;">
                <div style="width: 10px; height: 10px; border-radius: 50%; background: #00C2FF; box-shadow: 0 0 12px #00C2FF;"></div>
                <div style="width: 10px; height: 10px; border-radius: 50%; background: #10B981; box-shadow: 0 0 12px #10B981;"></div>
              </div>
            </div>
            <div style="display: flex; gap: 4px;">
              ${Array(20).fill('<div style="width: 3px; height: 35px; background: #020617; border-radius: 1px;"></div>').join("")}
            </div>
            <div style="display: flex; gap: 12px;">
              <div style="width: 24px; height: 18px; background: #020617; border: 1px solid #00C2FF; border-radius: 4px;"></div>
              <div style="width: 24px; height: 18px; background: #020617; border: 1px solid #00C2FF; border-radius: 4px;"></div>
            </div>
          </div>
          <!-- 2U Rack 2 -->
          <div style="width: 100%; height: 110px; background: linear-gradient(180deg, #1E293B 0%, #0F172A 100%); border-radius: 14px; border: 2px solid #0055E6; box-shadow: 0 30px 60px rgba(0,0,0,0.7), 0 0 40px rgba(0,85,230,0.3); padding: 16px 24px; display: flex; align-items: center; justify-content: space-between;">
            <div style="display: flex; align-items: center; gap: 16px;">
              <div style="width: 40px; height: 40px; border-radius: 10px; background: #102A56; border: 1px solid #00C2FF; display: flex; align-items: center; justify-content: center;">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00C2FF" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </div>
              <div style="display: flex; gap: 8px;">
                <div style="width: 10px; height: 10px; border-radius: 50%; background: #10B981; box-shadow: 0 0 12px #10B981;"></div>
                <div style="width: 10px; height: 10px; border-radius: 50%; background: #FF8A24; box-shadow: 0 0 12px #FF8A24;"></div>
              </div>
            </div>
            <div style="display: flex; gap: 4px;">
              ${Array(20).fill('<div style="width: 3px; height: 35px; background: #020617; border-radius: 1px;"></div>').join("")}
            </div>
            <div style="display: flex; gap: 12px;">
              <div style="width: 24px; height: 18px; background: #020617; border: 1px solid #10B981; border-radius: 4px;"></div>
              <div style="width: 24px; height: 18px; background: #020617; border: 1px solid #10B981; border-radius: 4px;"></div>
            </div>
          </div>
        </div>
      </div>
    `,
  },

  // 6. eINVOICE
  {
    id: "einvoice",
    out1440: "products/einvoice-1440.webp",
    out390: "products/einvoice-390.webp",
    html: `
      <div class="stage" style="justify-content: center;">
        <div style="position: relative; width: 320px; height: 400px; background: rgba(255,255,255,0.92); backdrop-filter: blur(20px); border-radius: 24px; border: 2px solid #FFFFFF; box-shadow: 0 35px 70px rgba(0,85,230,0.22); transform: rotateX(15deg) rotateY(-12deg); padding: 28px; display: flex; flex-direction: column; justify-content: space-between;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div style="width: 40px; height: 40px; border-radius: 12px; background: #0055E6; display: flex; align-items: center; justify-content: center;">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><rect x="2" y="4" width="20" height="16" rx="2"/><line x1="6" y1="8" x2="10" y2="8"/><line x1="6" y1="12" x2="14" y2="12"/></svg>
            </div>
            <div style="height: 10px; width: 80px; background: #102A56; border-radius: 5px;"></div>
          </div>
          <div style="display: flex; flex-direction: column; gap: 14px; margin-top: 18px;">
            <div style="height: 6px; width: 100%; background: #E2E8F0; border-radius: 3px;"></div>
            <div style="height: 6px; width: 88%; background: #E2E8F0; border-radius: 3px;"></div>
            <div style="height: 6px; width: 75%; background: #E2E8F0; border-radius: 3px;"></div>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #E2E8F0; padding-top: 18px;">
            <div style="height: 10px; width: 70px; background: #94A3B8; border-radius: 5px;"></div>
            <div style="height: 16px; width: 90px; background: linear-gradient(90deg, #0055E6, #00C2FF); border-radius: 8px;"></div>
          </div>
          <div style="position: absolute; bottom: -18px; right: -18px; width: 76px; height: 76px; border-radius: 50%; background: linear-gradient(135deg, #FF8A24 0%, #D96E14 100%); border: 4px solid #FFFFFF; box-shadow: 0 14px 30px rgba(255,138,36,0.4); display: flex; align-items: center; justify-content: center;">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
        </div>
      </div>
    `,
  },

  // 7. eCONTRACT
  {
    id: "econtract",
    out1440: "products/econtract-1440.webp",
    out390: "products/econtract-390.webp",
    html: `
      <div class="stage" style="justify-content: center;">
        <div style="position: absolute; width: 280px; height: 360px; background: rgba(255,255,255,0.7); backdrop-filter: blur(15px); border-radius: 20px; border: 2px solid #FFFFFF; box-shadow: 0 20px 40px rgba(0,85,230,0.15); transform: rotateX(15deg) rotateY(-18deg) translateZ(-40px);"></div>
        <div style="position: relative; z-index: 5; width: 310px; height: 380px; background: rgba(255,255,255,0.92); backdrop-filter: blur(25px); border-radius: 24px; border: 2px solid #FFFFFF; box-shadow: 0 35px 70px rgba(0,85,230,0.25); transform: rotateX(15deg) rotateY(-10deg) translateZ(40px); padding: 26px; display: flex; flex-direction: column; justify-content: space-between;">
          <div style="display: flex; align-items: center; gap: 12px;">
            <div style="width: 36px; height: 36px; border-radius: 10px; background: #0284C7; display: flex; align-items: center; justify-content: center;">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            </div>
            <div style="height: 8px; width: 55%; background: #102A56; border-radius: 4px;"></div>
          </div>
          <div style="display: flex; flex-direction: column; gap: 12px; margin-top: 16px;">
            <div style="height: 6px; width: 100%; background: #E2E8F0; border-radius: 3px;"></div>
            <div style="height: 6px; width: 92%; background: #E2E8F0; border-radius: 3px;"></div>
            <div style="height: 6px; width: 80%; background: #E2E8F0; border-radius: 3px;"></div>
            <div style="height: 6px; width: 65%; background: #E2E8F0; border-radius: 3px;"></div>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #E2E8F0; padding-top: 16px;">
            <div style="height: 8px; width: 60px; background: #94A3B8; border-radius: 4px;"></div>
            <div style="width: 32px; height: 32px; border-radius: 50%; background: #10B981; display: flex; align-items: center; justify-content: center;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
          </div>
          <div style="position: absolute; top: -20px; right: -20px; width: 66px; height: 66px; border-radius: 20px; background: linear-gradient(135deg, #0055E6, #003699); border: 3px solid #FFFFFF; box-shadow: 0 14px 30px rgba(0,85,230,0.35); display: flex; align-items: center; justify-content: center;">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>
          </div>
        </div>
      </div>
    `,
  },

  // 8. TPPOS (Modern Retail POS Terminal / Tablet & Barcode Scanner Metaphor)
  {
    id: "tppos",
    out1440: "products/tppos-pos-1440.webp",
    out390: "products/tppos-pos-390.webp",
    html: `
      <div class="stage" style="justify-content: center;">
        <div style="position: relative; width: 340px; height: 260px; background: linear-gradient(145deg, #102A56 0%, #071329 100%); border-radius: 24px; border: 4px solid #FFFFFF; box-shadow: 0 35px 70px rgba(0,85,230,0.3); transform: rotateX(20deg) rotateY(-10deg); padding: 14px; display: flex; flex-direction: column;">
          <div style="flex: 1; background: #0A1B3D; border-radius: 16px; border: 1px solid rgba(0,194,255,0.35); padding: 18px; display: flex; flex-direction: column; justify-content: space-between;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <div style="width: 32px; height: 32px; border-radius: 8px; background: #FF8A24; display: flex; align-items: center; justify-content: center;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
              </div>
              <div style="height: 8px; width: 60px; background: #00C2FF; border-radius: 4px;"></div>
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px;">
              <div style="height: 36px; background: rgba(255,255,255,0.06); border-radius: 8px; border: 1px solid rgba(255,255,255,0.1);"></div>
              <div style="height: 36px; background: rgba(255,255,255,0.06); border-radius: 8px; border: 1px solid rgba(255,255,255,0.1);"></div>
              <div style="height: 36px; background: rgba(255,255,255,0.06); border-radius: 8px; border: 1px solid rgba(255,255,255,0.1);"></div>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <div style="height: 10px; width: 70px; background: #94A3B8; border-radius: 5px;"></div>
              <div style="height: 20px; width: 80px; background: linear-gradient(90deg, #10B981, #059669); border-radius: 6px;"></div>
            </div>
          </div>
        </div>
        <!-- Stand Base -->
        <div style="position: absolute; bottom: 80px; width: 140px; height: 20px; background: #334155; border-radius: 10px; box-shadow: 0 20px 40px rgba(0,0,0,0.5);"></div>
      </div>
    `,
  },

  // 9. BITDEFENDER (Endpoint Cybersecurity Fortress Shield & Radar)
  {
    id: "bitdefender",
    out1440: "security/bitdefender-cyber-1440.webp",
    out390: "security/bitdefender-cyber-390.webp",
    html: `
      <div class="stage" style="justify-content: center;">
        <div style="position: relative; width: 250px; height: 320px; background: linear-gradient(135deg, rgba(0,85,230,0.4) 0%, rgba(16,42,86,0.85) 100%); backdrop-filter: blur(25px); border-radius: 44px; border: 3px solid #00C2FF; box-shadow: 0 40px 90px rgba(0,85,230,0.5), 0 0 60px rgba(0,194,255,0.35); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px;">
          <div style="width: 90px; height: 90px; border-radius: 50%; background: radial-gradient(circle, #0055E6 0%, #003699 100%); border: 3px solid #FFFFFF; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 35px #00C2FF;">
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <div style="height: 8px; width: 80px; background: #00C2FF; border-radius: 4px; box-shadow: 0 0 15px #00C2FF;"></div>
          <div style="display: flex; gap: 6px;">
            <div style="width: 8px; height: 8px; border-radius: 50%; background: #10B981; box-shadow: 0 0 10px #10B981;"></div>
            <div style="width: 8px; height: 8px; border-radius: 50%; background: #00C2FF; box-shadow: 0 0 10px #00C2FF;"></div>
            <div style="width: 8px; height: 8px; border-radius: 50%; background: #FF8A24; box-shadow: 0 0 10px #FF8A24;"></div>
          </div>
        </div>
      </div>
    `,
  },

  // 10. SECURITY & TRUST
  {
    id: "security-trust",
    out1440: "security/security-trust-1440.webp",
    out390: "security/security-trust-390.webp",
    html: `
      <div class="stage" style="justify-content: center;">
        <div style="position: absolute; width: 440px; height: 440px; border-radius: 50%; border: 1.5px dashed rgba(0,194,255,0.3); transform: rotateX(65deg);"></div>
        <div style="position: relative; width: 240px; height: 300px; background: linear-gradient(135deg, rgba(0,85,230,0.4) 0%, rgba(16,42,86,0.85) 100%); backdrop-filter: blur(20px); border-radius: 40px; border: 3px solid #00C2FF; box-shadow: 0 40px 90px rgba(0,85,230,0.5); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px;">
          <div style="width: 88px; height: 88px; border-radius: 50%; background: radial-gradient(circle, #0055E6 0%, #003699 100%); border: 3px solid #FFFFFF; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 35px #00C2FF;">
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          </div>
          <div style="height: 8px; width: 70px; background: #00C2FF; border-radius: 4px; box-shadow: 0 0 15px #00C2FF;"></div>
        </div>
      </div>
    `,
  },

  // 11. CLOSING CTA
  {
    id: "closing-cta",
    out1440: "campaign/closing-cta-1440.webp",
    out390: "campaign/closing-cta-390.webp",
    html: `
      <div class="stage" style="justify-content: center;">
        <div style="position: relative; width: 330px; height: 380px; background: rgba(255,255,255,0.92); backdrop-filter: blur(25px); border-radius: 28px; border: 3px solid #FFFFFF; box-shadow: 0 40px 80px rgba(0,85,230,0.25); transform: rotateX(12deg) rotateY(-14deg); padding: 28px; display: flex; flex-direction: column; justify-content: space-between;">
          <div style="display: flex; align-items: center; gap: 14px;">
            <div style="width: 44px; height: 44px; border-radius: 14px; background: #0055E6; display: flex; align-items: center; justify-content: center;">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            </div>
            <div style="height: 10px; width: 100px; background: #102A56; border-radius: 5px;"></div>
          </div>
          <div style="display: flex; flex-direction: column; gap: 12px; margin-top: 20px;">
            <div style="height: 6px; width: 100%; background: #E2E8F0; border-radius: 3px;"></div>
            <div style="height: 6px; width: 90%; background: #E2E8F0; border-radius: 3px;"></div>
            <div style="height: 6px; width: 75%; background: #E2E8F0; border-radius: 3px;"></div>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #E2E8F0; padding-top: 20px;">
            <div style="height: 8px; width: 70px; background: #94A3B8; border-radius: 4px;"></div>
            <div style="height: 24px; width: 100px; background: linear-gradient(90deg, #FF8A24, #FFA858); border-radius: 8px;"></div>
          </div>
          <div style="position: absolute; top: -20px; right: -20px; width: 74px; height: 74px; border-radius: 22px; background: linear-gradient(135deg, #0055E6, #003699); border: 3px solid #FFFFFF; box-shadow: 0 16px 36px rgba(0,85,230,0.35); display: flex; align-items: center; justify-content: center;">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
          </div>
        </div>
      </div>
    `,
  },
];

async function main() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1200, height: 900 },
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();

  const generatedFiles = [];

  for (const [index, scene] of scenes.entries()) {
    console.log(`[${index + 1}/${scenes.length}] Generating: ${scene.id}...`);
    const fullHtml = `
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px;
    height: 900px;
    background: radial-gradient(circle at 60% 45%, #EAF4FF 0%, #F5F9FF 55%, #FFFFFF 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  }
  .stage {
    position: relative;
    width: 100%;
    height: 100%;
    perspective: 1400px;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding-right: 60px;
  }
  .ambient-glow {
    position: absolute;
    width: 580px;
    height: 580px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0,85,230,0.16) 0%, rgba(0,194,255,0.08) 50%, transparent 70%);
    filter: blur(50px);
  }
  .scene {
    position: relative;
    width: 720px;
    height: 600px;
    transform-style: preserve-3d;
  }
</style>
</head>
<body>
  ${scene.html}
</body>
</html>
    `;

    await page.setContent(fullHtml);
    const pngBuffer = await page.screenshot({ type: "png" });

    // Output 1440 width WebP (under 150KB)
    const dest1440 = path.join(BASE_DIR, scene.out1440);
    await sharp(pngBuffer)
      .resize({ width: 1200, withoutEnlargement: true })
      .webp({ quality: 82, effort: 6 })
      .toFile(dest1440);

    const stat1440 = fs.statSync(dest1440);
    const kb1440 = (stat1440.size / 1024).toFixed(1);

    // Output 390 width WebP (under 150KB)
    const dest390 = path.join(BASE_DIR, scene.out390);
    await sharp(pngBuffer)
      .resize({ width: 600, withoutEnlargement: true })
      .webp({ quality: 80, effort: 6 })
      .toFile(dest390);

    const stat390 = fs.statSync(dest390);
    const kb390 = (stat390.size / 1024).toFixed(1);

    console.log(`  -> ${scene.out1440} (${kb1440} KB)`);
    console.log(`  -> ${scene.out390} (${kb390} KB)`);

    if (stat1440.size > 150 * 1024 || stat390.size > 150 * 1024) {
      throw new Error(`FILE_TOO_LARGE: File exceeded 150KB limit!`);
    }

    generatedFiles.push({
      group: scene.id,
      dest1440: scene.out1440,
      size1440: `${kb1440} KB`,
      dest390: scene.out390,
      size390: `${kb390} KB`,
    });
  }

  await browser.close();
  console.log("All 11 visual groups generated in WebP format (< 150KB) successfully!");
  return generatedFiles;
}

main().catch(console.error);
