import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const currentDir = path.dirname(__filename);

// Intelligent directory resolution:
// If running from repo root where Clix_With_Frames_HTML_Website is a subfolder, serve from subfolder.
// Otherwise, serve from current directory.
const candidatePaths = [
  currentDir,
  path.join(currentDir, 'Clix_With_Frames_HTML_Website'),
];
const root = candidatePaths.find((dir) => fs.existsSync(path.join(dir, 'index.html'))) || currentDir;

// Dynamic port from cloud environment (e.g., Anybuild, Render, Heroku) or default to 8080 / 3000
const port = Number(process.env.PORT) || 8080;
const host = '0.0.0.0';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
};

const SECURITY_HEADERS = {
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: https: blob:; media-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self';",
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Access-Control-Allow-Origin': '*',
};

function sendResponse(res, status, headers, body) {
  res.writeHead(status, { ...SECURITY_HEADERS, ...headers });
  res.end(body);
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return sendResponse(res, 405, { Allow: 'GET, HEAD', 'Content-Type': 'text/plain' }, 'Method Not Allowed');
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, `http://${req.headers.host || 'localhost'}`).pathname);
  } catch {
    return sendResponse(res, 400, { 'Content-Type': 'text/plain' }, 'Bad Request');
  }

  // Prevent directory traversal
  if (pathname.includes('\0') || pathname.split('/').some((part) => part.startsWith('.') && part !== '.')) {
    return sendResponse(res, 404, { 'Content-Type': 'text/plain' }, 'Not Found');
  }

  if (pathname === '/' || pathname === '') {
    pathname = '/index.html';
  }

  const filePath = path.join(root, pathname);

  // Security check: ensure path is within root
  if (!filePath.startsWith(root + path.sep) && filePath !== root && filePath !== path.join(root, 'index.html')) {
    return sendResponse(res, 404, { 'Content-Type': 'text/plain' }, 'Not Found');
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      // If direct file not found, try fallback to index.html for SPA-like routing or return 404
      if (pathname !== '/index.html' && !path.extname(pathname)) {
        const fallback = path.join(root, 'index.html');
        return fs.stat(fallback, (fErr, fStats) => {
          if (fErr || !fStats.isFile()) return sendResponse(res, 404, { 'Content-Type': 'text/plain' }, 'Not Found');
          res.writeHead(200, {
            ...SECURITY_HEADERS,
            'Content-Type': 'text/html; charset=utf-8',
            'Content-Length': fStats.size,
            'Cache-Control': 'no-cache',
          });
          if (req.method === 'HEAD') return res.end();
          fs.createReadStream(fallback).pipe(res);
        });
      }
      return sendResponse(res, 404, { 'Content-Type': 'text/plain' }, 'File Not Found');
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, {
      ...SECURITY_HEADERS,
      'Content-Type': contentType,
      'Content-Length': stats.size,
      'Cache-Control': contentType.startsWith('text/html') ? 'no-cache' : 'public, max-age=86400',
    });

    if (req.method === 'HEAD') {
      return res.end();
    }

    const stream = fs.createReadStream(filePath);
    stream.on('error', () => {
      if (!res.headersSent) {
        sendResponse(res, 500, { 'Content-Type': 'text/plain' }, 'Internal Server Error');
      } else {
        res.destroy();
      }
    });
    stream.pipe(res);
  });
});

server.listen(port, host, () => {
  console.log('======================================================');
  console.log('  CLIX WITH FRAMES — THE OG CLICKERS');
  console.log(`  Root:        ${root}`);
  console.log(`  Environment: ${process.env.NODE_ENV || 'production'}`);
  console.log(`  Listening on: http://${host}:${port}`);
  console.log('======================================================');
});
