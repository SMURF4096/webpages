const fs = require('fs');
const https = require('https');
const crypto = require('crypto');

https.get('https://threeui.com/landing-pages/kage.html', (res) => {
  const chunks = [];
  res.on('data', c => chunks.push(c));
  res.on('end', () => {
    const buf = Buffer.concat(chunks);
    const hash = crypto.createHash('sha256').update(buf).digest('hex');
    console.log('Fetched kage.html raw length:', buf.length, 'sha256:', hash);
    console.log('Target sha256: c8e06b90397ac246baf0ab6f32f5f6b570acc6fe03c7009f711b579fb72d9f49');
    console.log('Matches target?:', hash === 'c8e06b90397ac246baf0ab6f32f5f6b570acc6fe03c7009f711b579fb72d9f49');
    fs.writeFileSync('kage-landing/kage.html', buf);
  });
});
