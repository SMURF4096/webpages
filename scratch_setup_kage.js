const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const baseDir = path.join(__dirname, 'kage-landing');
const pkgDir = path.join(baseDir, 'package');
const pkgLanding = path.join(pkgDir, 'lib-dist', 'assets', 'landing-pages');

// 1. Copy canonical kage.html to kage.html and index.html
const canonicalKage = fs.readFileSync(path.join(pkgLanding, 'kage.html'));
fs.writeFileSync(path.join(baseDir, 'kage.html'), canonicalKage);
fs.writeFileSync(path.join(baseDir, 'index.html'), canonicalKage);

// 2. Ensure secret-pathways-assets directory and copy fonts.css and three.min.js
const targetAssetsDir = path.join(baseDir, 'secret-pathways-assets');
fs.mkdirSync(path.join(targetAssetsDir, 'generated'), { recursive: true });
fs.mkdirSync(path.join(targetAssetsDir, 'foreground', 'png'), { recursive: true });

fs.copyFileSync(
  path.join(pkgLanding, 'secret-pathways-assets', 'fonts.css'),
  path.join(targetAssetsDir, 'fonts.css')
);
fs.copyFileSync(
  path.join(pkgLanding, 'secret-pathways-assets', 'three.min.js'),
  path.join(targetAssetsDir, 'three.min.js')
);

// 3. Copy all generated and foreground webp images
const sourceAssets = path.join(pkgLanding, 'secret-pathways-assets');
function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const item of fs.readdirSync(src)) {
    const sPath = path.join(src, item);
    const dPath = path.join(dest, item);
    if (fs.statSync(sPath).isDirectory()) {
      copyDir(sPath, dPath);
    } else {
      fs.copyFileSync(sPath, dPath);
    }
  }
}

copyDir(path.join(sourceAssets, 'generated'), path.join(targetAssetsDir, 'generated'));
copyDir(path.join(sourceAssets, 'foreground', 'png'), path.join(targetAssetsDir, 'foreground', 'png'));

// 4. Also write the registered TSX/TS source files from kage-landing-page.json into src/
const data = JSON.parse(fs.readFileSync('kage-landing-page.json', 'utf8'));
const srcDir = path.join(baseDir, 'src');
fs.mkdirSync(path.join(srcDir, 'shaders', 'landing-pages'), { recursive: true });

for (const f of data.files) {
  if (f.code) {
    const outPath = path.join(baseDir, f.path);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, f.code, 'utf8');
  }
}

// 5. Create Scene.tsx implementing the exact configured usage
const sceneContent = `import { KageLandingPage } from "./shaders/landing-pages/LandingPages";
import "./shaders/threeui.css";

export function Scene() {
  return (
    <div className="shader-frame">
      <KageLandingPage
        headingFont="onest"
        bodyFont="onest"
        headingWeight="400"
        bodyWeight="300"
        primaryColor="#e0231c"
        headingSize={46}
        bodySize={17}
        headingLetterSpacing={-0.012}
      />
    </div>
  );
}
`;
fs.writeFileSync(path.join(srcDir, 'Scene.tsx'), sceneContent, 'utf8');

console.log('Setup completed successfully!');
