// Tiny static server: no framework, serves ./public and the vosk-browser bundle.
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const PUBLIC = path.join(__dirname, 'public');
const VOSK = path.join(__dirname, 'node_modules', 'vosk-browser', 'dist', 'vosk.js');
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.gz': 'application/octet-stream',
};

http.createServer((req, res) => {
  const urlPath = decodeURIComponent(req.url.split('?')[0]);
  let file;
  if (urlPath === '/vendor/vosk.js') file = VOSK;
  else {
    file = path.join(PUBLIC, urlPath === '/' ? 'index.html' : urlPath);
    if (!file.startsWith(PUBLIC)) { res.writeHead(403); return res.end(); }
  }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found: ' + urlPath); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  });
}).listen(PORT, '127.0.0.1', () =>
  console.log(`Callout display running: http://localhost:${PORT}`));
