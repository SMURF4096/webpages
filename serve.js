const http = require('http');
const fs = require('fs');
const path = require('path');
const { pipeline } = require('stream');

const PORT = 8089;
const ROOT = __dirname;

const MIME = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
};

const fail = (res, code, text) => {
  if (!res.headersSent) { res.statusCode = code; res.end(text); } else res.destroy();
};

// One bad address or one unreadable file must never stop the whole server.
const server = http.createServer((req, res) => {
  let reqPath;
  try { reqPath = decodeURIComponent(req.url.split('?')[0]); } catch { return fail(res, 400, 'Bad Request'); }
  if (reqPath.includes('\0')) return fail(res, 400, 'Bad Request');
  let filePath = path.join(ROOT, reqPath);
  if (filePath !== ROOT && !filePath.startsWith(ROOT + path.sep)) return fail(res, 404, 'Not Found');

  const send = (file, mayBeFolder) => fs.stat(file, (err, stat) => {
    if (!err && stat.isDirectory() && mayBeFolder) return send(path.join(file, 'index.html'), false);
    if (err || !stat.isFile()) return fail(res, 404, 'Not Found');

    // Unchanged files are answered with a short "304", so reloading 1,079 pictures is light work.
    const modified = new Date(Math.floor(stat.mtimeMs / 1000) * 1000);
    res.setHeader('Content-Type', MIME[path.extname(file).toLowerCase()] || 'application/octet-stream');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Last-Modified', modified.toUTCString());
    if (new Date(req.headers['if-modified-since'] || 0) >= modified) { res.statusCode = 304; return res.end(); }

    // pipeline also closes the file when the browser leaves before it has finished loading
    pipeline(fs.createReadStream(file), res, (e) => { if (e) fail(res, 500, 'Could not read the file'); });
  });
  send(filePath, true);
});

server.on('clientError', (err, socket) => socket.destroy());
server.on('error', (err) => {
  console.error(err.code === 'EADDRINUSE' ? `Port ${PORT} is already in use: the server is probably running in another window.` : err);
  process.exit(1);
});

server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
