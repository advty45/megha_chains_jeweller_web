import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const START_TIME = Date.now();

function loadDotEnv() {
  const envPath = path.join(__dirname, '.env');
  if (!fs.existsSync(envPath)) return;
  try {
    const raw = fs.readFileSync(envPath, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx <= 0) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (!(key in process.env)) {
        process.env[key] = val;
      }
    }
  } catch (err) {
    console.warn('Warning: could not parse .env file:', err.message);
  }
}

loadDotEnv();

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.pdf': 'application/pdf',
  '.ico': 'image/x-icon',
  '.zip': 'application/zip',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};

const BLOCKED_TOP_LEVEL = new Set([
  'node_modules',
  'scripts',
  'server.mjs',
  'package.json',
  'package-lock.json',
  'metadata.json',
  'README.md',
  '.git',
  '.aistudio',
]);

function sendJson(res, statusCode, payload, method = 'GET') {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
  });
  if (method === 'HEAD') {
    res.end();
    return;
  }
  res.end(body);
}

function sendText(res, statusCode, message, method = 'GET') {
  res.writeHead(statusCode, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Content-Length': Buffer.byteLength(message),
  });
  if (method === 'HEAD') {
    res.end();
    return;
  }
  res.end(message);
}

function streamFile(filePath, options, res, method) {
  if (method === 'HEAD') {
    res.end();
    return;
  }
  const stream = fs.createReadStream(filePath, options);
  stream.on('error', (err) => {
    console.error(`File stream error for ${filePath}:`, err.message);
    if (!res.headersSent) {
      sendText(res, 500, '500 Internal Server Error', method);
    } else if (!res.destroyed) {
      res.destroy(err);
    }
  });
  stream.pipe(res);
}

const server = http.createServer((req, res) => {
  try {
    const method = (req.method || 'GET').toUpperCase();
    if (method !== 'GET' && method !== 'HEAD') {
      sendText(res, 405, '405 Method Not Allowed', method);
      return;
    }

    const reqUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    let decodedPath;
    try {
      decodedPath = decodeURIComponent(reqUrl.pathname);
    } catch {
      sendText(res, 400, '400 Bad Request', method);
      return;
    }

    if (decodedPath === '/health' || decodedPath === '/api/health') {
      sendJson(
        res,
        200,
        {
          status: 'ok',
          service: 'megha-chains-jewellers',
          uptimeSeconds: Math.floor((Date.now() - START_TIME) / 1000),
          timestamp: new Date().toISOString(),
        },
        method
      );
      return;
    }

    const relPath = decodedPath === '/' ? 'index.html' : decodedPath.replace(/^\/+/, '');
    const normalized = path.posix.normalize(relPath).replace(/^(\.\.\/)+/, '');
    const segments = normalized.split('/').filter(Boolean);

    if (
      segments.some((seg) => seg.startsWith('.') || seg === '..') ||
      (segments.length > 0 && BLOCKED_TOP_LEVEL.has(segments[0]))
    ) {
      sendText(res, 404, '404 Not Found', method);
      return;
    }

    let filePath = path.resolve(__dirname, ...segments);
    if (filePath !== __dirname && !filePath.startsWith(__dirname + path.sep)) {
      sendText(res, 403, '403 Forbidden', method);
      return;
    }

    if (!fs.existsSync(filePath)) {
      sendText(res, 404, '404 Not Found', method);
      return;
    }

    let stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      const indexInsideDir = path.join(filePath, 'index.html');
      if (!fs.existsSync(indexInsideDir)) {
        sendText(res, 404, '404 Not Found', method);
        return;
      }
      filePath = indexInsideDir;
      stat = fs.statSync(filePath);
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const cacheControl =
      ext === '.html' ? 'no-cache' : 'public, max-age=3600';

    const range = req.headers.range;
    if (range && ext === '.mp4') {
      const match = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
      if (!match) {
        res.writeHead(416, { 'Content-Range': `bytes */${stat.size}` });
        res.end();
        return;
      }

      const start = match[1] ? Number.parseInt(match[1], 10) : 0;
      const end = match[2] ? Math.min(Number.parseInt(match[2], 10), stat.size - 1) : stat.size - 1;

      if (Number.isNaN(start) || Number.isNaN(end) || start < 0 || start > end || start >= stat.size) {
        res.writeHead(416, { 'Content-Range': `bytes */${stat.size}` });
        res.end();
        return;
      }

      const chunkSize = end - start + 1;
      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${stat.size}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': chunkSize,
        'Content-Type': contentType,
        'Cache-Control': cacheControl,
      });
      streamFile(filePath, { start, end }, res, method);
      return;
    }

    const headers = {
      'Content-Length': stat.size,
      'Content-Type': contentType,
      'Accept-Ranges': 'bytes',
      'Cache-Control': cacheControl,
    };
    if (ext === '.zip') {
      headers['Content-Disposition'] = `attachment; filename="${path.basename(filePath)}"`;
    }

    res.writeHead(200, headers);
    streamFile(filePath, undefined, res, method);
  } catch (err) {
    console.error('Unhandled request error:', err);
    if (!res.headersSent) {
      sendText(res, 500, '500 Internal Server Error', 'GET');
    } else if (!res.destroyed) {
      res.destroy(err);
    }
  }
});

server.on('error', (err) => {
  console.error(`Server failed to start on ${HOST}:${PORT}:`, err.message);
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  console.log(`Megha Chains & Jewellers website running at http://${HOST}:${PORT}`);
});

function shutdown(signal) {
  console.log(`Received ${signal}, shutting down server gracefully...`);
  server.close(() => process.exit(0));
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
