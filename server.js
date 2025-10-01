import express from 'express';
import cookieParser from 'cookie-parser';
import multer from 'multer';
import morgan from 'morgan';
import fs from 'fs';
import path from 'path';

const app = express();
const port = process.env.PORT || 3000;

// Ensure base directories exist
const ROOT_DIR = process.cwd();
const UPLOAD_DIR = path.join(ROOT_DIR, 'uploads');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
[UPLOAD_DIR, PUBLIC_DIR].forEach((dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

// Middlewares
app.use(morgan('dev'));
// Accept JSON as text first to handle edge cases where quotes leak into payload (PowerShell, etc.)
app.use(express.text({ limit: '2mb', type: [ 'application/json', 'application/*+json' ] }));
// Normalize JSON body: strip wrapping quotes if present and parse into object
app.use((req, res, next) => {
  const contentType = (req.headers['content-type'] || '').toLowerCase();
  if (typeof req.body === 'string' && contentType.includes('application/json')) {
    let text = req.body.trim();
    // Remove BOM if any
    if (text.charCodeAt(0) === 0xfeff) {
      text = text.slice(1);
    }
    // If payload is wrapped in single or double quotes, unwrap
    if ((text.startsWith("'") && text.endsWith("'")) || (text.startsWith('"') && text.endsWith('"'))) {
      text = text.slice(1, -1);
    }
    try {
      req.body = text.length ? JSON.parse(text) : {};
    } catch {
      // Keep as text; downstream handlers or error handler will respond
      req.body = text;
    }
  }
  return next();
});
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Serve static files from ./public under /public/* route
app.use('/public', express.static(PUBLIC_DIR, { index: false, fallthrough: true }));

// Configure multer to save uploads to disk
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const safeName = file.originalname.replace(/[^A-Za-z0-9._-]/g, '_');
    cb(null, `${Date.now()}-${safeName}`);
  }
});
const upload = multer({ storage });

// Standard response wrapper
function makeResponse(req, payload = {}) {
  return {
    status: true,
    headers: req.headers,
    response: payload,
  };
}

// Home page - minimal design
app.get('/', (req, res) => {
  res.type('html').send(`<!doctype html>
<html lang="fa" dir="rtl">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>cURL Tutorial Endpoints</title>
    <style>
      :root{ --bg:#0f1115; --fg:#e6e6e6; --muted:#9aa0a6; --acc:#7c3aed; }
      *{ box-sizing:border-box }
      body{ margin:0; font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Arial, "Apple Color Emoji", "Segoe UI Emoji"; background:var(--bg); color:var(--fg); display:grid; min-height:100vh; place-items:center }
      .wrap{ text-align:center; padding:40px }
      h1{ font-weight:700; letter-spacing:.5px; margin:0 0 12px; font-size: clamp(24px, 5vw, 40px) }
      p{ margin:8px 0; color:var(--muted) }
      .badge{ margin-top:12px; display:inline-block; font-size:12px; color:#bcbcbc }
      .pill{ display:inline-block; margin-top:18px; padding:8px 14px; background: #151823; border:1px solid #1f2433; border-radius:999px; color:#cfd3dc }
      .pill b{ color:var(--acc) }
      footer{ position:fixed; inset:auto 0 8px 0; text-align:center; font-size:11px; color:#8b8b8b }
    </style>
  </head>
  <body>
    <main class="wrap">
      <h1>cURL Tutotrial Endpoints</h1>
      <p class="pill">شروع سرور روی <b>http://localhost:${port}</b></p>
      <p class="badge">برای تست از cURL استفاده کنید</p>
    </main>
    <footer>Academy.01 @ MajidHnT</footer>
  </body>
</html>`);
});

// GET /get - echoes query params
app.get('/get', (req, res) => {
  res.json(makeResponse(req, { method: 'GET', query: req.query }));
});

// POST /post - form urlencoded or JSON
app.post('/post', upload.any(), (req, res) => {
  const contentType = req.headers['content-type'] || '';
  const isJson = contentType.includes('application/json');
  const isForm = contentType.includes('application/x-www-form-urlencoded');
  const isMultipart = contentType.includes('multipart/form-data');

  const body = isJson ? req.body : isForm ? req.body : isMultipart ? req.body : req.body;
  const files = (req.files || []).map(f => ({
    fieldname: f.fieldname,
    originalname: f.originalname,
    mimetype: f.mimetype,
    size: f.size,
    filename: f.filename,
    path: path.relative(ROOT_DIR, f.path),
  }));

  res.json(makeResponse(req, { method: 'POST', contentType, body, files }));
});

// Bearer token
app.get('/bearer', (req, res) => {
  const auth = req.headers['authorization'] || '';
  const match = auth.match(/^Bearer\s+(.+)$/i);
  res.json(makeResponse(req, { authorized: Boolean(match), token: match ? match[1] : null }));
});

// /anything - echo method, path, headers, body
app.all('/anything', upload.any(), (req, res) => {
  const files = (req.files || []).map(f => ({ originalname: f.originalname, size: f.size, mimetype: f.mimetype }));
  res.json(makeResponse(req, {
    method: req.method,
    path: req.path,
    query: req.query,
    body: req.body,
    files,
  }));
});

// redirect-to
app.get('/redirect-to', (req, res) => {
  const url = req.query.url;
  if (!url) return res.status(400).json(makeResponse(req, { error: 'Missing url parameter' }));
  res.redirect(String(url));
});

// cookies set
app.get('/cookies/set', (req, res) => {
  // Accept query string as cookies
  const entries = Object.entries(req.query || {});
  entries.forEach(([k, v]) => {
    res.cookie(k, String(v), { httpOnly: false });
  });
  res.json(makeResponse(req, { set: Object.fromEntries(entries) }));
});

// cookies list
app.get('/cookies', (req, res) => {
  res.json(makeResponse(req, { cookies: req.cookies || {} }));
});

// Error handler for body parser and others (JSON parse, etc.)
// Must be defined after parsers and before 404
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  const statusCode = err.status || err.statusCode || 400;
  const isSyntax = err instanceof SyntaxError && 'body' in err;
  if (isSyntax) {
    return res.status(statusCode).json(makeResponse(req, {
      error: 'Invalid JSON body',
      message: err.message,
    }));
  }
  return res.status(statusCode >= 400 ? statusCode : 500).json(makeResponse(req, {
    error: 'Request handling error',
    message: err.message,
  }));
});

// Fallback 404 JSON
app.use((req, res) => {
  res.status(404).json(makeResponse(req, { error: 'Not Found' }));
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});



