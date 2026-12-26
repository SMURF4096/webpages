const fs = require('fs');
const crypto = require('crypto');

let content = fs.readFileSync('kage-landing/kage.html', 'utf8');

// 1. Remove the injected __threeuiStorageImage script
content = content.replace(/<script>function __threeuiStorageImage[\s\S]*?<\/script>\n?/, '');

// 2. Check supabase URL replacements:
// Notice:
// https://ublctyddhtbgaersvxxb.supabase.co/storage/v1/object/public/threeui-media/scene-images/6884c5281949d2c3530ad4cf/kage-sanmon-preview.webp
// => secret-pathways-assets/generated/kage-sanmon-preview.webp
content = content.replace(/https:\/\/ublctyddhtbgaersvxxb\.supabase\.co\/storage\/v1\/object\/public\/threeui-media\/scene-images\/[a-f0-9]+\/(kage-[a-z-]+)\.webp/g, 'secret-pathways-assets/generated/$1.webp');

// and foreground png:
// https://ublctyddhtbgaersvxxb.supabase.co/storage/v1/object/public/threeui-media/scene-images/35388445965f970fa28af333/temple-wall.webp
// => secret-pathways-assets/foreground/png/temple-wall.webp
content = content.replace(/https:\/\/ublctyddhtbgaersvxxb\.supabase\.co\/storage\/v1\/object\/public\/threeui-media\/scene-images\/[a-f0-9]+\/([a-z-]+)\.webp/g, 'secret-pathways-assets/foreground/png/$1.webp');

const buf = Buffer.from(content, 'utf8');
const hash = crypto.createHash('sha256').update(buf).digest('hex');
console.log('Processed length:', buf.length, 'sha256:', hash);
console.log('Target sha256:   c8e06b90397ac246baf0ab6f32f5f6b570acc6fe03c7009f711b579fb72d9f49');
console.log('Matches?:', hash === 'c8e06b90397ac246baf0ab6f32f5f6b570acc6fe03c7009f711b579fb72d9f49');
