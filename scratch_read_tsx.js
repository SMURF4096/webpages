const fs = require('fs');
const data = JSON.parse(fs.readFileSync('kage-landing-page.json', 'utf8'));

for (const f of data.files) {
  console.log(`=== File: ${f.path} (${f.bytes} bytes, ${f.lines} lines) ===`);
  if (f.path.endsWith('.tsx') || f.path.endsWith('.ts') || f.path.endsWith('.css')) {
    console.log(f.code.slice(0, 500));
    console.log('\n--- (trimmed) ---\n');
  }
}
