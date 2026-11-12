import sharp from "sharp";
import fs from "fs";
import path from "path";

const targetDirs = [
  "public/images/products",
  "public/images/security",
  "public/images/solutions",
  "public/images/campaign"
];

for (const d of targetDirs) {
  if (!fs.existsSync(d)) {
    fs.mkdirSync(d, { recursive: true });
  }
}

// 1. Remote Signing (Smartphone + Digital Key Beam)
const remoteSigningSvg = `
<svg width="600" height="600" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="rs-phone-grad" x1="150" y1="100" x2="450" y2="500" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#1E3A8A"/>
      <stop offset="50%" stop-color="#0F172A"/>
      <stop offset="100%" stop-color="#020617"/>
    </linearGradient>
    <linearGradient id="rs-screen-grad" x1="200" y1="120" x2="400" y2="480" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#EFF6FF"/>
      <stop offset="100%" stop-color="#DBEAFE"/>
    </linearGradient>
    <linearGradient id="rs-key-grad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0055E6"/>
      <stop offset="100%" stop-color="#5CE1E6"/>
    </linearGradient>
    <filter id="rs-glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="16" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
    <filter id="rs-shadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="20" stdDeviation="25" flood-color="#0055E6" flood-opacity="0.25"/>
    </filter>
  </defs>

  <!-- Phone Shadow & Frame -->
  <g filter="url(#rs-shadow)">
    <!-- Outer Bezel -->
    <rect x="180" y="70" width="240" height="460" rx="44" fill="url(#rs-phone-grad)" stroke="#38BDF8" stroke-width="2" stroke-opacity="0.4"/>
    <!-- Screen Glass -->
    <rect x="194" y="84" width="212" height="432" rx="32" fill="url(#rs-screen-grad)"/>
    <!-- Speaker / Notch -->
    <rect x="260" y="96" width="80" height="6" rx="3" fill="#94A3B8"/>
  </g>

  <!-- Screen UI Elements (Abstracted, No Text) -->
  <rect x="220" y="130" width="160" height="12" rx="6" fill="#BFDBFE"/>
  <rect x="235" y="152" width="130" height="8" rx="4" fill="#CBD5E1"/>

  <!-- Document Card inside Phone -->
  <rect x="216" y="180" width="168" height="180" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/>
  <rect x="232" y="200" width="100" height="10" rx="5" fill="#93C5FD"/>
  <rect x="232" y="220" width="136" height="6" rx="3" fill="#E2E8F0"/>
  <rect x="232" y="234" width="120" height="6" rx="3" fill="#E2E8F0"/>
  <rect x="232" y="248" width="130" height="6" rx="3" fill="#E2E8F0"/>
  
  <!-- Digital Signing Verification Badge on Screen -->
  <circle cx="300" cy="300" r="28" fill="#EEF4FF" stroke="#0055E6" stroke-width="2"/>
  <path d="M290 300L297 307L312 292" stroke="#0055E6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Glowing Cryptographic Key Hologram Floating Forward -->
  <g filter="url(#rs-glow)" transform="translate(40, 20)">
    <circle cx="360" cy="360" r="54" fill="#0055E6" fill-opacity="0.15"/>
    <circle cx="360" cy="360" r="42" fill="url(#rs-key-grad)" stroke="#FFFFFF" stroke-width="2"/>
    <circle cx="360" cy="360" r="16" fill="#FFFFFF" fill-opacity="0.3"/>
    <!-- Key Shape -->
    <path d="M360 344C351.163 344 344 351.163 344 360C344 366.529 347.886 372.152 353.5 374.686V388L360 394L366.5 388V374.686C372.114 372.152 376 366.529 376 360C376 351.163 368.837 344 360 344Z" fill="#FFFFFF"/>
    <!-- Key Teeth -->
    <rect x="360" y="380" width="6" height="3" fill="#FFFFFF"/>
    <rect x="360" y="386" width="4" height="3" fill="#FFFFFF"/>
  </g>
</svg>
`;

// 2. USB Token (Generic PKI Hardware Dongle, Metallic, LED, NO CA2, NO TEXT)
const usbTokenSvg = `
<svg width="600" height="600" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="usb-metal" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#E2E8F0"/>
      <stop offset="40%" stop-color="#CBD5E1"/>
      <stop offset="70%" stop-color="#94A3B8"/>
      <stop offset="100%" stop-color="#64748B"/>
    </linearGradient>
    <linearGradient id="usb-body" x1="200" y1="200" x2="450" y2="450" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#1E3A8A"/>
      <stop offset="35%" stop-color="#0F244F"/>
      <stop offset="75%" stop-color="#0A1B3D"/>
      <stop offset="100%" stop-color="#060E1F"/>
    </linearGradient>
    <linearGradient id="usb-accent" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0055E6"/>
      <stop offset="100%" stop-color="#5CE1E6"/>
    </linearGradient>
    <filter id="usb-shadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="25" stdDeviation="30" flood-color="#0055E6" flood-opacity="0.3"/>
    </filter>
    <filter id="led-glow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="8" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>

  <g filter="url(#usb-shadow)" transform="rotate(-30 300 300)">
    <!-- USB Plug (Type-A Connector) -->
    <rect x="250" y="80" width="100" height="110" rx="8" fill="url(#usb-metal)" stroke="#94A3B8" stroke-width="2"/>
    <!-- Connector Holes -->
    <rect x="270" y="110" width="22" height="30" rx="3" fill="#334155"/>
    <rect x="308" y="110" width="22" height="30" rx="3" fill="#334155"/>
    <!-- Internal Gold Pins -->
    <rect x="274" y="125" width="14" height="15" fill="#F59E0B"/>
    <rect x="312" y="125" width="14" height="15" fill="#F59E0B"/>

    <!-- Main Token Body (High-grade Matte Polymer / Aluminum) -->
    <rect x="225" y="170" width="150" height="340" rx="28" fill="url(#usb-body)" stroke="#3B82F6" stroke-width="2" stroke-opacity="0.5"/>
    
    <!-- Chamfered Edge Line / Precision Bevel -->
    <path d="M245 190L355 190" stroke="#60A5FA" stroke-width="2" stroke-linecap="round" stroke-opacity="0.4"/>
    
    <!-- Minimalist Geometric Security Crest (Generic, No Text) -->
    <rect x="255" y="240" width="90" height="140" rx="14" fill="#0A1B3D" stroke="#1E40AF" stroke-width="1.5"/>
    <path d="M300 270L330 285V320C330 338 317 350 300 355C283 350 270 338 270 320V285L300 270Z" fill="url(#usb-accent)" fill-opacity="0.2" stroke="url(#usb-accent)" stroke-width="2"/>
    <circle cx="300" cy="308" r="8" fill="#5CE1E6"/>

    <!-- Lanyard / Keychain Loop -->
    <rect x="270" y="470" width="60" height="24" rx="12" fill="#060E1F" stroke="#334155" stroke-width="2"/>
    <circle cx="300" cy="482" r="7" fill="none" stroke="#64748B" stroke-width="2"/>

    <!-- Emerald / Cyan Security Status LED -->
    <g filter="url(#led-glow)">
      <circle cx="300" cy="410" r="5" fill="#10B981"/>
      <circle cx="300" cy="410" r="10" fill="#10B981" fill-opacity="0.3"/>
    </g>
  </g>
</svg>
`;

// 3. HSM Cryptographic Hardware Server (19" Rack-mount, NO TEXT, NO LABELS)
const hsmServerSvg = `
<svg width="600" height="600" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="hsm-body-grad" x1="100" y1="150" x2="500" y2="450" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#1E293B"/>
      <stop offset="50%" stop-color="#0F172A"/>
      <stop offset="100%" stop-color="#020617"/>
    </linearGradient>
    <linearGradient id="hsm-bezel" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#334155"/>
      <stop offset="50%" stop-color="#475569"/>
      <stop offset="100%" stop-color="#1E293B"/>
    </linearGradient>
    <filter id="hsm-shadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="25" stdDeviation="30" flood-color="#0055E6" flood-opacity="0.3"/>
    </filter>
  </defs>

  <g filter="url(#hsm-shadow)">
    <!-- Isometric Chassis Base / Upper Shell -->
    <path d="M120 220L300 130L480 220L300 310L120 220Z" fill="#1E293B" stroke="#475569" stroke-width="2"/>
    <!-- Left Side Plate -->
    <path d="M120 220L300 310V410L120 320V220Z" fill="#0F172A" stroke="#334155" stroke-width="1.5"/>
    <!-- Front Faceplate (Sleek 2U Cryptographic Bezel) -->
    <path d="M300 310L480 220V320L300 410V310Z" fill="url(#hsm-bezel)" stroke="#64748B" stroke-width="2"/>

    <!-- Front Bezel Details: Dual Security Keylocks & Ventilation Array -->
    <!-- Status Indicator LED Strip -->
    <circle cx="340" cy="330" r="3" fill="#10B981"/>
    <circle cx="350" cy="325" r="3" fill="#10B981"/>
    <circle cx="360" cy="320" r="3" fill="#38BDF8"/>
    <circle cx="370" cy="315" r="3" fill="#38BDF8"/>

    <!-- Fiber Optic / High-Speed HSM Interfaces (Geometric Hex/Rect) -->
    <rect x="390" y="295" width="16" height="10" transform="skewY(-26)" rx="2" fill="#020617" stroke="#38BDF8" stroke-width="1"/>
    <rect x="415" y="282" width="16" height="10" transform="skewY(-26)" rx="2" fill="#020617" stroke="#38BDF8" stroke-width="1"/>
    <rect x="440" y="270" width="16" height="10" transform="skewY(-26)" rx="2" fill="#020617" stroke="#38BDF8" stroke-width="1"/>

    <!-- HSM Physical Keylock Cylinder -->
    <circle cx="330" cy="360" r="6" fill="#94A3B8" stroke="#020617" stroke-width="1.5"/>
    <rect x="329" y="357" width="2" height="6" fill="#020617"/>

    <!-- Glowing Cryptographic Core Vault Hologram Above Server -->
    <g transform="translate(300, 190)">
      <polygon points="0,-40 35,-20 35,20 0,40 -35,20 -35,-20" fill="#0055E6" fill-opacity="0.25" stroke="#38BDF8" stroke-width="2"/>
      <polygon points="0,-25 22,-12 22,12 0,25 -22,12 -22,-12" fill="#5CE1E6" fill-opacity="0.35" stroke="#FFFFFF" stroke-width="1.5"/>
      <circle cx="0" cy="0" r="6" fill="#FFFFFF"/>
    </g>
  </g>
</svg>
`;

// 4. eInvoice (Electronic Invoice Document + TSA Timestamp Seal)
const eInvoiceSvg = `
<svg width="600" height="600" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="inv-paper" x1="150" y1="100" x2="450" y2="500" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#F8FAFC"/>
    </linearGradient>
    <filter id="inv-shadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="25" stdDeviation="30" flood-color="#0055E6" flood-opacity="0.2"/>
    </filter>
  </defs>

  <g filter="url(#inv-shadow)">
    <!-- Main Invoice Document Folio -->
    <rect x="150" y="80" width="300" height="420" rx="20" fill="url(#inv-paper)" stroke="#E2E8F0" stroke-width="2"/>
    
    <!-- Top Brand Accent Bar -->
    <path d="M150 100C150 88.9543 158.954 80 170 80H430C441.046 80 450 88.9543 450 100V120H150V100Z" fill="#0055E6"/>
    
    <!-- Abstract Invoice Content Lines -->
    <rect x="190" y="150" width="120" height="12" rx="6" fill="#0055E6" fill-opacity="0.8"/>
    <rect x="360" y="150" width="50" height="12" rx="6" fill="#94A3B8"/>
    
    <!-- Table Header & Rows -->
    <rect x="190" y="190" width="220" height="24" rx="6" fill="#EEF4FF"/>
    <rect x="190" y="230" width="140" height="8" rx="4" fill="#CBD5E1"/>
    <rect x="370" y="230" width="40" height="8" rx="4" fill="#94A3B8"/>
    <rect x="190" y="255" width="160" height="8" rx="4" fill="#CBD5E1"/>
    <rect x="370" y="255" width="40" height="8" rx="4" fill="#94A3B8"/>
    <rect x="190" y="280" width="110" height="8" rx="4" fill="#CBD5E1"/>
    <rect x="370" y="280" width="40" height="8" rx="4" fill="#94A3B8"/>
    
    <!-- QR Code / Data Matrix Abstract Box -->
    <rect x="190" y="320" width="60" height="60" rx="8" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.5"/>
    <rect x="200" y="330" width="16" height="16" fill="#0A1B3D"/>
    <rect x="224" y="330" width="16" height="16" fill="#0A1B3D"/>
    <rect x="200" y="354" width="16" height="16" fill="#0A1B3D"/>
    <rect x="224" y="354" width="8" height="8" fill="#0055E6"/>

    <!-- TSA Timestamp Certificate Seal (RFC 3161) -->
    <g transform="translate(370, 390)">
      <circle cx="0" cy="0" r="44" fill="#0055E6" fill-opacity="0.12"/>
      <circle cx="0" cy="0" r="34" fill="#0055E6" stroke="#FFFFFF" stroke-width="2"/>
      <circle cx="0" cy="0" r="26" fill="none" stroke="#5CE1E6" stroke-dasharray="4 3" stroke-width="2"/>
      <!-- Clock Icon / Verification -->
      <circle cx="0" cy="0" r="14" fill="#FFFFFF"/>
      <path d="M0 -7V0L5 3" stroke="#0055E6" stroke-width="2.5" stroke-linecap="round"/>
    </g>
  </g>
</svg>
`;

// 5. eContract (Mutual Digital Contract Handshake & Dual Signature Seals)
const eContractSvg = `
<svg width="600" height="600" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="ec-shadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="25" stdDeviation="30" flood-color="#0055E6" flood-opacity="0.2"/>
    </filter>
  </defs>

  <g filter="url(#ec-shadow)">
    <!-- Back Document Page -->
    <rect x="180" y="80" width="280" height="380" rx="20" fill="#E2E8F0" stroke="#CBD5E1" stroke-width="1.5" transform="rotate(6 320 270)"/>
    
    <!-- Front Document Page -->
    <rect x="140" y="90" width="280" height="400" rx="20" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>

    <!-- Contract Header Elements -->
    <rect x="175" y="130" width="130" height="14" rx="7" fill="#0055E6"/>
    <rect x="175" y="160" width="210" height="8" rx="4" fill="#E2E8F0"/>
    <rect x="175" y="178" width="190" height="8" rx="4" fill="#E2E8F0"/>
    <rect x="175" y="196" width="200" height="8" rx="4" fill="#E2E8F0"/>

    <!-- Clause Paragraphs -->
    <rect x="175" y="230" width="150" height="10" rx="5" fill="#93C5FD"/>
    <rect x="175" y="250" width="210" height="8" rx="4" fill="#E2E8F0"/>
    <rect x="175" y="268" width="180" height="8" rx="4" fill="#E2E8F0"/>

    <!-- Dual Signature Badges (Party A & Party B) -->
    <!-- Party A Digital Seal -->
    <rect x="170" y="320" width="100" height="60" rx="10" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="1.5"/>
    <circle cx="195" cy="350" r="14" fill="#0055E6"/>
    <path d="M190 350L193 353L200 346" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
    <rect x="215" y="342" width="45" height="6" rx="3" fill="#0055E6"/>
    <rect x="215" y="353" width="35" height="5" rx="2.5" fill="#93C5FD"/>

    <!-- Party B Digital Seal -->
    <rect x="290" y="320" width="100" height="60" rx="10" fill="#ECFDF5" stroke="#A7F3D0" stroke-width="1.5"/>
    <circle cx="315" cy="350" r="14" fill="#10B981"/>
    <path d="M310 350L313 353L320 346" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
    <rect x="335" y="342" width="45" height="6" rx="3" fill="#10B981"/>
    <rect x="335" y="353" width="35" height="5" rx="2.5" fill="#6EE7B7"/>

    <!-- Verified Legal Integrity Shield Overlay -->
    <g transform="translate(300, 440)">
      <circle cx="0" cy="0" r="32" fill="#0055E6" stroke="#FFFFFF" stroke-width="3"/>
      <path d="M0 -15L14 -8V3C14 12 8 18 0 21C-8 18 -14 12 -14 3V-8L0 -15Z" fill="#5CE1E6"/>
      <path d="M-5 1L-1 5L6 -2" stroke="#0055E6" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
  </g>
</svg>
`;

// 6. Security Trust Shield (PKI Multi-layer Defense & Digital Keyhole)
const securityTrustSvg = `
<svg width="600" height="600" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sec-shield-grad" x1="150" y1="100" x2="450" y2="500" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#0055E6"/>
      <stop offset="50%" stop-color="#0A1B3D"/>
      <stop offset="100%" stop-color="#060E1F"/>
    </linearGradient>
    <linearGradient id="sec-rim-grad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#5CE1E6"/>
      <stop offset="100%" stop-color="#0055E6"/>
    </linearGradient>
    <filter id="sec-shadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="25" stdDeviation="35" flood-color="#0055E6" flood-opacity="0.35"/>
    </filter>
  </defs>

  <g filter="url(#sec-shadow)">
    <!-- Outer Radiant Ring -->
    <circle cx="300" cy="300" r="220" fill="none" stroke="#0055E6" stroke-opacity="0.15" stroke-width="2"/>
    <circle cx="300" cy="300" r="200" fill="none" stroke="#5CE1E6" stroke-opacity="0.2" stroke-dasharray="10 8" stroke-width="2"/>

    <!-- Multi-tier Security Shield -->
    <path d="M300 120L450 180V310C450 405 385 465 300 490C215 465 150 405 150 310V180L300 120Z" fill="url(#sec-shield-grad)" stroke="url(#sec-rim-grad)" stroke-width="3"/>
    
    <!-- Inner Polished Crest -->
    <path d="M300 150L420 200V305C420 380 370 430 300 450C230 430 180 380 180 305V200L300 150Z" fill="#0F244F" fill-opacity="0.6" stroke="#38BDF8" stroke-opacity="0.4" stroke-width="1.5"/>

    <!-- Central Cryptographic Keyhole & Integrity Beam -->
    <circle cx="300" cy="285" r="30" fill="url(#sec-rim-grad)"/>
    <circle cx="300" cy="285" r="14" fill="#0A1B3D"/>
    <path d="M295 292L290 330H310L305 292Z" fill="#0A1B3D"/>

    <!-- Verification Check Pulse -->
    <circle cx="300" cy="385" r="18" fill="#10B981" stroke="#FFFFFF" stroke-width="2"/>
    <path d="M293 385L298 390L308 380" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
</svg>
`;

const items = [
  { name: "remote-signing", dir: "public/images/products", svg: remoteSigningSvg },
  { name: "usb-token", dir: "public/images/products", svg: usbTokenSvg },
  { name: "hsm-server", dir: "public/images/products", svg: hsmServerSvg },
  { name: "einvoice", dir: "public/images/products", svg: eInvoiceSvg },
  { name: "econtract", dir: "public/images/products", svg: eContractSvg },
  { name: "security-trust", dir: "public/images/security", svg: securityTrustSvg }
];

async function generate() {
  for (const item of items) {
    const svgBuffer = Buffer.from(item.svg);

    // Save SVG version
    const svgPath = path.join(item.dir, `${item.name}.svg`);
    fs.writeFileSync(svgPath, item.svg, "utf8");

    // Save Desktop 1440 WebP (600x600, transparent)
    const out1440 = path.join(item.dir, `${item.name}-1440.webp`);
    await sharp(svgBuffer)
      .resize(600, 600)
      .webp({ quality: 85, effort: 6, alphaQuality: 100 })
      .toFile(out1440);

    // Save Mobile 390 WebP (360x360, transparent)
    const out390 = path.join(item.dir, `${item.name}-390.webp`);
    await sharp(svgBuffer)
      .resize(360, 360)
      .webp({ quality: 82, effort: 6, alphaQuality: 100 })
      .toFile(out390);

    const stat1440 = fs.statSync(out1440);
    const stat390 = fs.statSync(out390);
    console.log(`Generated ${item.name}: 1440 = ${(stat1440.size/1024).toFixed(1)} KB, 390 = ${(stat390.size/1024).toFixed(1)} KB`);
  }
}

generate().catch(console.error);
