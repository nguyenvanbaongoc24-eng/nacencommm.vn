import sharp from "sharp";
import fs from "fs";
import path from "path";

const targets = [
  { name: "remote-signing", path: "public/images/solutions/remote-signing.png" },
  { name: "hsm-server", path: "public/images/solutions/hsm-server.png" },
  { name: "usb-token-ca2", path: "public/images/solutions/usb-token-ca2.png" },
  { name: "usb-clean", path: "public/images/solutions/usb-clean.png" },
  { name: "einvoice-ui", path: "public/images/solutions/einvoice-ui.png" },
  { name: "step-01-kyc-verify", path: "public/images/steps/step-01-kyc-verify.png" },
  { name: "step-02-contract-issue", path: "public/images/steps/step-02-contract-issue.png" },
  { name: "step-03-token-package", path: "public/images/steps/step-03-token-package.png" },
];

async function processAll() {
  const results = [];

  for (const item of targets) {
    if (!fs.existsSync(item.path)) {
      console.log(`Skipping missing: ${item.path}`);
      continue;
    }

    const inputBuffer = fs.readFileSync(item.path);
    const meta = await sharp(inputBuffer).metadata();
    const origW = meta.width;
    const origH = meta.height;

    // 1. Trim transparency
    const trimmedBuffer = await sharp(inputBuffer)
      .trim()
      .toBuffer();

    const trimmedMeta = await sharp(trimmedBuffer).metadata();
    const tW = trimmedMeta.width;
    const tH = trimmedMeta.height;

    // 2. Add 5% even transparent margin
    const padX = Math.max(8, Math.round(tW * 0.05));
    const padY = Math.max(8, Math.round(tH * 0.05));

    const finalBuffer = await sharp(trimmedBuffer)
      .extend({
        top: padY,
        bottom: padY,
        left: padX,
        right: padX,
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      })
      .png()
      .toBuffer();

    const finalMeta = await sharp(finalBuffer).metadata();

    // Save PNG
    fs.writeFileSync(item.path, finalBuffer);

    // Save WebP Q85
    const webpPath = item.path.replace(/\.png$/, ".webp");
    await sharp(finalBuffer)
      .webp({ quality: 85 })
      .toFile(webpPath);

    results.push({
      name: item.name,
      orig: `${origW}×${origH}`,
      trimmed: `${tW}×${tH}`,
      final: `${finalMeta.width}×${finalMeta.height}`,
    });
    console.log(`Processed ${item.name}: ${origW}×${origH} -> trimmed ${tW}×${tH} -> final ${finalMeta.width}×${finalMeta.height}`);
  }

  // 3. Special handling for USB: Create rotated USB (-25 deg) to fill horizontal frame
  const usbCleanPath = "public/images/solutions/usb-clean.png";
  if (fs.existsSync(usbCleanPath)) {
    console.log("Generating rotated USB (-25 deg)...");
    const rawUsb = fs.readFileSync(usbCleanPath);
    const rotatedTrimmed = await sharp(rawUsb)
      .rotate(-25, { background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .trim()
      .toBuffer();

    const rMeta = await sharp(rotatedTrimmed).metadata();
    const padX = Math.round(rMeta.width * 0.05);
    const padY = Math.round(rMeta.height * 0.05);

    const rotatedFinal = await sharp(rotatedTrimmed)
      .extend({
        top: padY,
        bottom: padY,
        left: padX,
        right: padX,
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      })
      .png()
      .toBuffer();

    const outRotatedPng = "public/images/solutions/usb-clean-rotated.png";
    const outRotatedWebp = "public/images/solutions/usb-clean-rotated.webp";
    fs.writeFileSync(outRotatedPng, rotatedFinal);
    await sharp(rotatedFinal).webp({ quality: 85 }).toFile(outRotatedWebp);

    const fRotMeta = await sharp(rotatedFinal).metadata();
    results.push({
      name: "usb-clean-rotated",
      orig: "Rotated -25° from usb-clean",
      trimmed: `${rMeta.width}×${rMeta.height}`,
      final: `${fRotMeta.width}×${fRotMeta.height}`,
    });
    console.log(`Created usb-clean-rotated: ${fRotMeta.width}×${fRotMeta.height}`);
  }

  // Write report to JSON for easy reference
  fs.writeFileSync("docs/trim-results.json", JSON.stringify(results, null, 2), "utf8");
  console.log("Trim and pad completed successfully!");
}

processAll().catch(console.error);
