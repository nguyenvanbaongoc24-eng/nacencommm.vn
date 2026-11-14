import sharp from "sharp";
import fs from "fs";
import path from "path";

// 1. Ecosystem Hub (Clean Connected Architecture, No Text, Transparent Background)
const ecosystemHubSvg = `
<svg width="720" height="450" viewBox="0 0 720 450" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="hub-core-grad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0055E6"/>
      <stop offset="100%" stop-color="#0A1B3D"/>
    </linearGradient>
    <filter id="hub-shadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="15" stdDeviation="20" flood-color="#0055E6" flood-opacity="0.25"/>
    </filter>
  </defs>

  <!-- Network Connection Vectors -->
  <path d="M360 225L160 130" stroke="#93C5FD" stroke-width="2.5" stroke-dasharray="6 4"/>
  <path d="M360 225L560 130" stroke="#93C5FD" stroke-width="2.5" stroke-dasharray="6 4"/>
  <path d="M360 225L160 320" stroke="#93C5FD" stroke-width="2.5" stroke-dasharray="6 4"/>
  <path d="M360 225L560 320" stroke="#93C5FD" stroke-width="2.5" stroke-dasharray="6 4"/>

  <!-- Satellite Node 1: Top-Left (Remote Mobile Signing) -->
  <g filter="url(#hub-shadow)">
    <circle cx="160" cy="130" r="44" fill="#FFFFFF" stroke="#0055E6" stroke-width="2"/>
    <rect x="144" y="108" width="32" height="44" rx="6" fill="#EEF4FF" stroke="#0055E6" stroke-width="1.5"/>
    <circle cx="160" cy="144" r="2.5" fill="#0055E6"/>
  </g>

  <!-- Satellite Node 2: Top-Right (Hardware USB Token) -->
  <g filter="url(#hub-shadow)">
    <circle cx="560" cy="130" r="44" fill="#FFFFFF" stroke="#0055E6" stroke-width="2"/>
    <rect x="548" y="108" width="24" height="44" rx="4" fill="#0A1B3D" stroke="#3B82F6" stroke-width="1.5"/>
    <rect x="554" y="102" width="12" height="8" rx="1" fill="#94A3B8"/>
    <circle cx="560" cy="138" r="2.5" fill="#10B981"/>
  </g>

  <!-- Satellite Node 3: Bottom-Left (Enterprise HSM Server) -->
  <g filter="url(#hub-shadow)">
    <circle cx="160" cy="320" r="44" fill="#FFFFFF" stroke="#0055E6" stroke-width="2"/>
    <rect x="140" y="306" width="40" height="28" rx="4" fill="#1E293B" stroke="#64748B" stroke-width="1.5"/>
    <circle cx="148" cy="316" r="2" fill="#10B981"/>
    <circle cx="154" cy="316" r="2" fill="#38BDF8"/>
    <circle cx="160" cy="316" r="2" fill="#38BDF8"/>
  </g>

  <!-- Satellite Node 4: Bottom-Right (Electronic Invoices / Contracts) -->
  <g filter="url(#hub-shadow)">
    <circle cx="560" cy="320" r="44" fill="#FFFFFF" stroke="#0055E6" stroke-width="2"/>
    <rect x="544" y="304" width="32" height="36" rx="4" fill="#FFFFFF" stroke="#0055E6" stroke-width="1.5"/>
    <rect x="550" y="312" width="20" height="3" rx="1.5" fill="#0055E6"/>
    <rect x="550" y="318" width="15" height="3" rx="1.5" fill="#93C5FD"/>
    <rect x="550" y="324" width="18" height="3" rx="1.5" fill="#93C5FD"/>
  </g>

  <!-- Central Trust Hub Vault -->
  <g filter="url(#hub-shadow)">
    <circle cx="360" cy="225" r="70" fill="#EEF4FF" stroke="#0055E6" stroke-width="2.5"/>
    <circle cx="360" cy="225" r="54" fill="url(#hub-core-grad)" stroke="#5CE1E6" stroke-width="2"/>
    <!-- Central Cryptographic Shield / Lock Icon -->
    <path d="M360 196L384 207V227C384 242 374 252 360 256C346 252 336 242 336 227V207L360 196Z" fill="#5CE1E6"/>
    <path d="M353 226L358 231L368 221" stroke="#0055E6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
</svg>
`;

// 2. Closing CTA Consultation Visual (Advisory Support Center, No Text, Transparent Background)
const closingCtaSvg = `
<svg width="600" height="340" viewBox="0 0 600 340" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="cta-shield-grad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0055E6"/>
      <stop offset="100%" stop-color="#0F244F"/>
    </linearGradient>
    <filter id="cta-shadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="15" stdDeviation="20" flood-color="#0055E6" flood-opacity="0.25"/>
    </filter>
  </defs>

  <g filter="url(#cta-shadow)" transform="translate(300, 170)">
    <!-- Concentric Orbit Rings -->
    <circle cx="0" cy="0" r="130" fill="none" stroke="#FFFFFF" stroke-opacity="0.1" stroke-width="2"/>
    <circle cx="0" cy="0" r="100" fill="none" stroke="#5CE1E6" stroke-opacity="0.25" stroke-dasharray="6 4" stroke-width="2"/>

    <!-- Central Advisory Shield -->
    <circle cx="0" cy="0" r="70" fill="url(#cta-shield-grad)" stroke="#5CE1E6" stroke-width="2.5"/>

    <!-- 24/7 Digital Trust Headset & Security Crest -->
    <path d="M-30 0C-30 -18 -16 -32 0 -32C16 -32 30 -18 30 0" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
    <rect x="-35" y="-5" width="10" height="20" rx="4" fill="#5CE1E6"/>
    <rect x="25" y="-5" width="10" height="20" rx="4" fill="#5CE1E6"/>
    <path d="M30 10L16 26H5" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
    <circle cx="2" cy="26" r="3.5" fill="#5CE1E6"/>

    <!-- Floating Security Badge -->
    <g transform="translate(45, -45)">
      <circle cx="0" cy="0" r="20" fill="#10B981" stroke="#FFFFFF" stroke-width="2"/>
      <path d="M-6 0L-2 4L6 -4" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
  </g>
</svg>
`;

async function generate() {
  // Ecosystem Hub
  const hubBuf = Buffer.from(ecosystemHubSvg);
  fs.writeFileSync("public/images/solutions/ecosystem-hub.svg", ecosystemHubSvg, "utf8");
  await sharp(hubBuf).resize(720, 450).webp({ quality: 85, effort: 6 }).toFile("public/images/solutions/ecosystem-hub-1440.webp");
  await sharp(hubBuf).resize(360, 225).webp({ quality: 80, effort: 6 }).toFile("public/images/solutions/ecosystem-hub-390.webp");

  // Closing CTA
  const ctaBuf = Buffer.from(closingCtaSvg);
  fs.writeFileSync("public/images/campaign/closing-cta.svg", closingCtaSvg, "utf8");
  await sharp(ctaBuf).resize(600, 340).webp({ quality: 85, effort: 6 }).toFile("public/images/campaign/closing-cta-1440.webp");
  await sharp(ctaBuf).resize(360, 204).webp({ quality: 80, effort: 6 }).toFile("public/images/campaign/closing-cta-390.webp");

  console.log("Generated ecosystem-hub and closing-cta cleanly!");
}

generate().catch(console.error);
