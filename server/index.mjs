// Servidor de Zeply para el VPS (copia de prueba y futura producción).
// Sirve el frontend compilado (dist) con fallback SPA y monta las funciones
// de api/ en las mismas rutas /api/... que usa Vercel, con un shim mínimo
// estilo Vercel: req.query, req.body (JSON) y res.status().json().
//
// Ojo con los webhooks firmados (api/wava/webhook.js y
// api/gateways/webhook/[provider].js): leen el cuerpo crudo del stream para
// verificar la firma HMAC, así que en esas rutas el servidor NO consume el
// cuerpo antes de entregar la petición al handler.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

import wavaConfig from '../api/wava/config.js';
import wavaConnect from '../api/wava/connect.js';
import wavaWebhook from '../api/wava/webhook.js';
import gatewaysAvailable from '../api/gateways/available.js';
import gatewaysCheckout from '../api/gateways/checkout.js';
import gatewaysConnect from '../api/gateways/connect.js';
import gatewaysStatus from '../api/gateways/status.js';
import gatewaysWebhook from '../api/gateways/webhook/[provider].js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIST = join(ROOT, 'dist');
const PORT = Number(process.env.PORT || 4173);
const HOST = process.env.HOST || '127.0.0.1';

// Rutas de API: rawBody=true deja el stream intacto para el handler.
const API_ROUTES = [
  { pattern: /^\/api\/wava\/config$/, handler: wavaConfig },
  { pattern: /^\/api\/wava\/connect$/, handler: wavaConnect },
  { pattern: /^\/api\/wava\/webhook$/, handler: wavaWebhook, rawBody: true },
  { pattern: /^\/api\/gateways\/available$/, handler: gatewaysAvailable },
  { pattern: /^\/api\/gateways\/checkout$/, handler: gatewaysCheckout },
  { pattern: /^\/api\/gateways\/connect$/, handler: gatewaysConnect },
  { pattern: /^\/api\/gateways\/status$/, handler: gatewaysStatus },
  {
    pattern: /^\/api\/gateways\/webhook\/([^/]+)$/,
    handler: gatewaysWebhook,
    rawBody: true,
    param: 'provider',
  },
];

// Mismas cabeceras de seguridad que vercel.json.
const SECURITY_HEADERS = {
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'X-XSS-Protection': '1; mode=block',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https:; connect-src 'self' https://*.supabase.co wss://*.supabase.co https://api.whatsapp.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self';",
};

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
};

function applySecurityHeaders(res) {
  for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
    res.setHeader(key, value);
  }
}

// Shim de respuesta estilo Vercel sobre http.ServerResponse.
function shimResponse(res) {
  res.status = (code) => {
    res.statusCode = code;
    return res;
  };
  res.json = (data) => {
    if (!res.headersSent) res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(data ?? null));
    return res;
  };
  res.send = (data) => {
    if (data != null && typeof data === 'object') return res.json(data);
    res.end(data == null ? '' : String(data));
    return res;
  };
  return res;
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return Buffer.concat(chunks).toString('utf8');
}

async function handleApi(req, res, url) {
  for (const route of API_ROUTES) {
    const match = url.pathname.match(route.pattern);
    if (!match) continue;
    req.query = Object.fromEntries(url.searchParams.entries());
    if (route.param) req.query[route.param] = decodeURIComponent(match[1]);
    if (!route.rawBody) {
      const raw = await readBody(req);
      if (raw) {
        try { req.body = JSON.parse(raw); } catch { req.body = {}; }
      } else {
        req.body = {};
      }
    }
    await route.handler(req, res);
    return true;
  }
  return false;
}

async function serveStatic(req, res, url) {
  const pathname = decodeURIComponent(url.pathname);
  const safePath = normalize(pathname).replace(/^(\.\.[/\\])+/, '');
  let filePath = join(DIST, safePath);
  let info = await stat(filePath).catch(() => null);
  if (info?.isDirectory()) {
    filePath = join(filePath, 'index.html');
    info = await stat(filePath).catch(() => null);
  }
  if (!info?.isFile()) {
    // Fallback SPA: cualquier ruta no-API devuelve index.html.
    filePath = join(DIST, 'index.html');
    info = await stat(filePath).catch(() => null);
    if (!info?.isFile()) {
      res.statusCode = 503;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.end('Zeply aun no esta compilado. Ejecuta npm run build.');
      return;
    }
  }
  const body = await readFile(filePath);
  res.statusCode = 200;
  res.setHeader('Content-Type', MIME[extname(filePath).toLowerCase()] || 'application/octet-stream');
  // Los assets de Vite llevan hash: se pueden cachear fuerte. El index no.
  res.setHeader(
    'Cache-Control',
    pathname.startsWith('/assets/')
      ? 'public, max-age=31536000, immutable'
      : 'no-cache'
  );
  res.end(req.method === 'HEAD' ? undefined : body);
}

const server = createServer(async (req, res) => {
  applySecurityHeaders(res);
  shimResponse(res);
  try {
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    if (url.pathname.startsWith('/api/')) {
      const handled = await handleApi(req, res, url);
      if (!handled && !res.writableEnded) {
        res.status(404).json({ error: 'Ruta de API no encontrada' });
      }
      return;
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.status(405).json({ error: 'Método no permitido' });
      return;
    }
    await serveStatic(req, res, url);
  } catch (error) {
    console.error('Error en servidor Zeply:', error?.message || error);
    if (!res.writableEnded) {
      res.status(500).json({ error: 'Error interno del servidor' });
    }
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Zeply escuchando en http://${HOST}:${PORT}`);
});
