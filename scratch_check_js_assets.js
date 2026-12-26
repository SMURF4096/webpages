const fs = require('fs');
const content = fs.readFileSync('kage-landing/index.html', 'utf8');

// Look for asset loaders or urls in JS
const loaderMatches = content.match(/(?:TextureLoader|FileLoader|GLTFLoader|AudioLoader|fetch|load\(|import\()[^;,\)\n]+/g) || [];
console.log('Loader occurrences:', loaderMatches.length);
console.log('Loader occurrences:', loaderMatches.slice(0, 30));

// Check any strings containing extensions like png, jpg, webp, glb, json
const fileMatches = content.match(/['"][^'"]+\.(?:png|jpg|jpeg|webp|glb|gltf|json|wasm|mp3|ogg|wav)['"]/gi) || [];
console.log('File extension occurrences:', fileMatches.length);
console.log('Unique file extensions:', [...new Set(fileMatches)]);
