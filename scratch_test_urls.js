const https = require('https');

async function checkUrl(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      resolve({ url, statusCode: res.statusCode, headers: res.headers });
    }).on('error', (err) => {
      resolve({ url, error: err.message });
    });
  });
}

async function run() {
  const tests = [
    'https://threeui.com/landing-pages/secret-pathways-assets/fonts.css',
    'https://threeui.com/secret-pathways-assets/fonts.css',
    'https://threeui.com/landing-pages/secret-pathways-assets/three.min.js',
    'https://threeui.com/secret-pathways-assets/three.min.js',
  ];
  for (const t of tests) {
    const res = await checkUrl(t);
    console.log(res.url, '=>', res.statusCode);
  }
}

run();
