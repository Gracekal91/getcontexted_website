const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

async function processImage() {
  const inputPath = path.join(__dirname, 'public', 'logo.jpeg');
  
  console.log('Reading image...');
  const metadata = await sharp(inputPath).metadata();
  console.log('Dimensions:', metadata.width, 'x', metadata.height);

  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const threshold = 25; // Tolerance for JPEG black compression artifacts
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    if (r < threshold && g < threshold && b < threshold) {
      data[i + 3] = 0; // Make transparent
    }
  }

  const transparentImg = sharp(data, {
    raw: { width: info.width, height: info.height, channels: 4 }
  });

  // Save full transparent logo
  await transparentImg.png().toFile(path.join(__dirname, 'public', 'logo.png'));
  console.log('public/logo.png created!');

  // Calculate crop for favicon (a square on the left side)
  // The bracket is on the left. We'll take a square based on the height.
  // The logo width is usually much wider than height.
  const cropSize = info.height;
  
  await transparentImg
    .extract({ left: Math.floor(info.width * 0.05), top: 0, width: cropSize, height: cropSize })
    .resize(64, 64, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(__dirname, 'src', 'app', 'icon.png'));
    
  console.log('src/app/icon.png created!');
}

processImage().catch(console.error);
