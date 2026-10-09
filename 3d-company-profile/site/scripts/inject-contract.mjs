import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const outputRoot = path.resolve('out');
const contract = `<!--
THESIS: A company profile behaves like a laminated engineering control surface, not a long stack of inert corporate sections.
OWN-WORLD: SSI blue, daylight white, navy equipment glass, rounded technical controls, authored system routes, and quiet depth.
STORY: Visitors choose working stages, inspect connected disciplines, follow verified company milestones, review references, and contact SSI.
FIRST VIEWPORT: A full-height building-services cutaway holds one legible glass control plate, visible company facts, and a direct project action.
FORM: Functional engineering glass extends the established Blueprint & Steel world; migration key laminated-flow-20260901.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
-->`;

async function collectHtml(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await collectHtml(target));
    else if (entry.name.endsWith('.html')) files.push(target);
  }
  return files;
}

for (const file of await collectHtml(outputRoot)) {
  let html = await readFile(file, 'utf8');
  html = html.replace(/<body([^>]*)>/, `<body$1>${contract}`);
  if (file.includes(`${path.sep}en${path.sep}`)) {
    html = html.replace(/<html lang="th">/, '<html lang="en">');
  }
  await writeFile(file, html);
}
