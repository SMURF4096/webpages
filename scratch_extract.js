const fs = require('fs');
const content = fs.readFileSync('kage-landing/index.html', 'utf8');

// Find all matches for secret-pathways-assets and any URLs
const assetRegex = /secret-pathways-assets[^\s"'><\)]+/g;
const matches = [...new Set(content.match(assetRegex) || [])];
console.log('Secret pathways assets count:', matches.length);
console.log('Assets:', JSON.stringify(matches, null, 2));

// Also check for any external http/https urls
const urlRegex = /https?:\/\/[^\s"'><\)]+/g;
const urls = [...new Set(content.match(urlRegex) || [])];
console.log('External URLs count:', urls.length);
console.log('External URLs:', JSON.stringify(urls, null, 2));
