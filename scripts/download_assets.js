const https = require('https');
const fs = require('fs');
const path = require('path');

const urls = [
  '/img/logo.webp',
  '/img/logo1.png',
  '/img/hero_back.webp',
  '/img/star_back.webp',
  '/img/dentist.jpeg',
  '/img/test2.png',
  '/img/test6.jpeg',
  '/img/test3.png',
  '/img/clinic/about1.jpeg',
  '/img/clinic/about2.jpeg',
  '/img/clinic/clinic1.jpeg',
  '/img/clinic/clinic2.jpeg',
  '/img/clinic/clinic3.jpeg',
  '/img/clinic/clinic4.jpeg',
  '/img/clinic/clinic5.jpeg',
  '/img/clinic/clinic6.jpeg',
  '/img/Gallery/15.webp',
  '/img/Gallery/16.webp',
  '/img/Gallery/17.webp',
  '/img/Gallery/18.webp',
  '/img/Gallery/19.webp',
  '/img/Gallery/29.jpg',
  '/img/Gallery/21.jpg',
  '/img/Gallery/newImg.png',
  '/img/Gallery/23.jpg',
  '/img/Gallery/24.jpg',
  '/img/Gallery/25.jpg',
  '/img/Gallery/gImg34.webp',
  '/img/Gallery/gImg35.png'
];

async function downloadFile(relPath) {
  const dest = path.join(process.cwd(), 'public', relPath);
  fs.mkdirSync(path.dirname(dest), { recursive: true });

  return new Promise((resolve) => {
    const file = fs.createWriteStream(dest);
    https.get(`https://www.ardentsmiles.in${relPath}`, (res) => {
      if (res.statusCode === 200) {
        res.pipe(file);
        file.on('finish', () => {
          file.close();
          console.log(`Downloaded: ${relPath}`);
          resolve(true);
        });
      } else {
        file.close();
        console.warn(`Failed (${res.statusCode}): ${relPath}`);
        resolve(false);
      }
    }).on('error', (err) => {
      file.close();
      console.error(`Error downloading ${relPath}: ${err.message}`);
      resolve(false);
    });
  });
}

async function run() {
  for (const u of urls) {
    await downloadFile(u);
  }
  console.log('All downloads finished.');
}

run();
