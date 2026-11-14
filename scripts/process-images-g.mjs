import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

// Đảm bảo thư mục đích tồn tại
const dirs = [
  'public/images/hero',
  'public/images/audience',
  'public/images/backgrounds',
  'public/images/official',
  'public/images/campaign'
];

dirs.forEach(d => {
  if (!fs.existsSync(d)) {
    fs.mkdirSync(d, { recursive: true });
  }
});

async function processImages() {
  console.log('🚀 Bắt đầu xử lý hình ảnh tối ưu bằng sharp cho PHẦN G...\n');

  // 1. Hero Photo (171dcef6: Doanh nhân cầm smartphone ký số)
  // Gốc: 1672 x 941 (người ở bên phải x: 900-1672)
  console.log('1. Xử lý ảnh HeroPhotoStage (171dcef6)...');
  const heroInput = 'Design/171dcef6-2187-4ae7-9fa0-177f21ad3f34.png';
  
  // 1440w: giữ toàn cảnh để người ở bên phải, nền sáng bên trái
  await sharp(heroInput)
    .resize(1440, 810, { fit: 'cover', position: 'right' })
    .webp({ quality: 82, effort: 6 })
    .toFile('public/images/hero/hero-person-1440.webp');

  // 768w: tablet crop
  await sharp(heroInput)
    .resize(768, 512, { fit: 'cover', position: 'right' })
    .webp({ quality: 80, effort: 6 })
    .toFile('public/images/hero/hero-person-768.webp');

  // 390w: mobile art direction - crop chặt vào người doanh nhân cầm điện thoại
  // Extract phần người bên phải (từ x: 800 đến 1672) để người không bị trôi ra khỏi màn hình
  await sharp(heroInput)
    .extract({ left: 820, top: 0, width: 852, height: 941 })
    .resize(390, 480, { fit: 'cover', position: 'top' })
    .webp({ quality: 80, effort: 6 })
    .toFile('public/images/hero/hero-person-390.webp');

  // 2. Audience Cards (de1648c4, bb5c80fb, d36e10a5, 24b0f1a6)
  // Cùng tỉ lệ 16:9, cùng bo góc
  console.log('2. Xử lý 4 ảnh AudienceQuickSelect...');
  const audienceList = [
    { key: 'ke-toan', file: 'Design/de1648c4-9325-4fa3-b49e-809634c661e4.png', pos: 'center' },
    { key: 'lanh-dao', file: 'Design/bb5c80fb-329d-49aa-a7d1-17fd4929cab9.png', pos: 'right' },
    { key: 'he-thong', file: 'Design/d36e10a5-ed14-4263-ae5d-d5dee6ebf67e.png', pos: 'center' },
    { key: 'sme', file: 'Design/24b0f1a6-bd69-4cac-b088-d3a12bcf324c.png', pos: 'right' },
  ];

  for (const aud of audienceList) {
    // 1440 (desktop card: 800x450)
    await sharp(aud.file)
      .resize(800, 450, { fit: 'cover', position: aud.pos })
      .webp({ quality: 82, effort: 6 })
      .toFile(`public/images/audience/audience-${aud.key}-1440.webp`);

    // 768 (tablet card: 600x338)
    await sharp(aud.file)
      .resize(600, 338, { fit: 'cover', position: aud.pos })
      .webp({ quality: 80, effort: 6 })
      .toFile(`public/images/audience/audience-${aud.key}-768.webp`);

    // 390 (mobile card: 390x220)
    await sharp(aud.file)
      .resize(390, 220, { fit: 'cover', position: aud.pos })
      .webp({ quality: 80, effort: 6 })
      .toFile(`public/images/audience/audience-${aud.key}-390.webp`);
  }

  // 3. Dark Blue Abstract Tech Background (ba5e7bf5)
  console.log('3. Xử lý ảnh nền công nghệ ba5e7bf5...');
  const bgInput = 'Design/ba5e7bf5-d6c3-4c89-a809-07e90867ac5f.png';
  await sharp(bgInput)
    .resize(1440, 810, { fit: 'cover', position: 'center' })
    .webp({ quality: 80, effort: 6 })
    .toFile('public/images/backgrounds/tech-wave-bg-1440.webp');

  await sharp(bgInput)
    .resize(768, 432, { fit: 'cover', position: 'center' })
    .webp({ quality: 78, effort: 6 })
    .toFile('public/images/backgrounds/tech-wave-bg-768.webp');

  await sharp(bgInput)
    .resize(390, 450, { fit: 'cover', position: 'center' })
    .webp({ quality: 75, effort: 6 })
    .toFile('public/images/backgrounds/tech-wave-bg-390.webp');

  // 4. Real Photos of CA2 Hardware (23f91f1e, f5ebf275)
  console.log('4. Xử lý ảnh chụp thật phần cứng CA2 (23f91f1e & f5ebf275)...');
  // Box and Token Group (23f91f1e)
  const boxGroupInput = 'Design/23f91f1e-9ab3-4304-9d4b-1da6c58dcd2d.jpg';
  await sharp(boxGroupInput)
    .resize(1200, 750, { fit: 'cover', position: 'center' })
    .webp({ quality: 82, effort: 6 })
    .toFile('public/images/official/ca2-token-box-real-1440.webp');

  await sharp(boxGroupInput)
    .resize(768, 480, { fit: 'cover', position: 'center' })
    .webp({ quality: 80, effort: 6 })
    .toFile('public/images/official/ca2-token-box-real-768.webp');

  await sharp(boxGroupInput)
    .resize(390, 245, { fit: 'cover', position: 'center' })
    .webp({ quality: 80, effort: 6 })
    .toFile('public/images/official/ca2-token-box-real-390.webp');

  // Closeup (f5ebf275)
  const closeupInput = 'Design/f5ebf275-9393-4b48-8f9d-f1bce39ddb52.jpg';
  await sharp(closeupInput)
    .resize(1200, 675, { fit: 'cover', position: 'center' })
    .webp({ quality: 82, effort: 6 })
    .toFile('public/images/official/ca2-token-closeup-real-1440.webp');

  await sharp(closeupInput)
    .resize(768, 432, { fit: 'cover', position: 'center' })
    .webp({ quality: 80, effort: 6 })
    .toFile('public/images/official/ca2-token-closeup-real-768.webp');

  await sharp(closeupInput)
    .resize(390, 220, { fit: 'cover', position: 'center' })
    .webp({ quality: 80, effort: 6 })
    .toFile('public/images/official/ca2-token-closeup-real-390.webp');

  // Kiểm tra kích thước toàn bộ tệp đầu ra để đảm bảo < 150KB
  console.log('\n📊 KẾT QUẢ XUẤT ẢNH & KIỂM TRA DUNG LƯỢNG:');
  const allOutputs = [
    'public/images/hero/hero-person-1440.webp',
    'public/images/hero/hero-person-768.webp',
    'public/images/hero/hero-person-390.webp',
    'public/images/audience/audience-ke-toan-1440.webp',
    'public/images/audience/audience-ke-toan-768.webp',
    'public/images/audience/audience-ke-toan-390.webp',
    'public/images/audience/audience-lanh-dao-1440.webp',
    'public/images/audience/audience-lanh-dao-768.webp',
    'public/images/audience/audience-lanh-dao-390.webp',
    'public/images/audience/audience-he-thong-1440.webp',
    'public/images/audience/audience-he-thong-768.webp',
    'public/images/audience/audience-he-thong-390.webp',
    'public/images/audience/audience-sme-1440.webp',
    'public/images/audience/audience-sme-768.webp',
    'public/images/audience/audience-sme-390.webp',
    'public/images/backgrounds/tech-wave-bg-1440.webp',
    'public/images/backgrounds/tech-wave-bg-768.webp',
    'public/images/backgrounds/tech-wave-bg-390.webp',
    'public/images/official/ca2-token-box-real-1440.webp',
    'public/images/official/ca2-token-box-real-768.webp',
    'public/images/official/ca2-token-box-real-390.webp',
    'public/images/official/ca2-token-closeup-real-1440.webp',
    'public/images/official/ca2-token-closeup-real-768.webp',
    'public/images/official/ca2-token-closeup-real-390.webp'
  ];

  let allPass = true;
  for (const out of allOutputs) {
    const stat = fs.statSync(out);
    const sizeKB = (stat.size / 1024).toFixed(1);
    const pass = stat.size < 150 * 1024;
    if (!pass) allPass = false;
    console.log(` - ${out.padEnd(55)}: ${sizeKB.padStart(6)} KB ${pass ? '✅' : '❌ VƯỢT 150KB'}`);
  }

  if (allPass) {
    console.log('\n🎉 TẤT CẢ ẢNH ĐỀU ĐẠT CHUẨN: Định dạng WebP, < 150KB, 3 kích thước responsive.');
  } else {
    throw new Error('Một số ảnh vượt ngưỡng 150KB!');
  }
}

processImages().catch(err => {
  console.error(err);
  process.exit(1);
});
