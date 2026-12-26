const fs = require('fs');
const data = JSON.parse(fs.readFileSync('kage-landing-page.json', 'utf8'));

console.log('Files:');
for (const f of data.files) {
  console.log('-', f.path, '(', f.role, ')', f.content ? f.content.length + ' chars' : 'no content');
}

console.log('\nAssets:');
for (const a of data.assets || []) {
  console.log('-', a.path, a.mimeType, a.byteLength, a.url || '(no url)');
}
