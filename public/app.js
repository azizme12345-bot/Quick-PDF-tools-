/* Quick PDF Tools - shared script for the homepage and all 20 standalone tool pages.
   File location: public/app.js */

const $ = (id) => document.getElementById(id);
const IS_TOOL_PAGE = Boolean(window.INITIAL_TOOL);
const BASE_URL = 'https://quick-pdf-tools-2zxk.vercel.app';
const MAX_FILE_SIZE = 100 * 1024 * 1024;
const PDFLIB_URL = 'https://cdn.jsdelivr.net/npm/@cantoo/pdf-lib@2.11.1/dist/pdf-lib.min.js';
const PDFJS_URL = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
const PDFJS_WORKER_URL = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
const JSZIP_URL = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';

/* ---------- All 20 Client-Side Tools ---------- */
const toolConfig = {
  merge: {
    title: 'Merge PDF', mini: '＋', icon: '＋', path: '/merge-pdf', category: 'organize',
    desc: 'Combine multiple PDF documents into one single organized file.',
    seoTitle: 'Merge PDF — Combine Multiple PDF Documents Free | Quick PDF Tools',
    seoDesc: 'Combine multiple PDF files into one single document securely in your browser. Fast, free, and private PDF merger.',
    accept: 'application/pdf,.pdf', multiple: true,
    drop: 'Drag & drop PDF files here',
    sub: 'PDF files only · Select at least two documents',
    button: 'Merge PDFs →', options: []
  },
  split: {
    title: 'Split PDF', mini: '✂', icon: '✂', path: '/split-pdf', category: 'organize',
    desc: 'Save page ranges as separate PDF files. Example: 1-3,4-6 makes two files.',
    seoTitle: 'Split PDF — Extract Page Ranges Free | Quick PDF Tools',
    seoDesc: 'Split a PDF into separate files by page ranges. Free, fast, and private directly in your browser.',
    accept: 'application/pdf,.pdf', multiple: false,
    drop: 'Choose a PDF to split',
    sub: 'PDF files only · Enter page ranges below',
    button: 'Split PDF →', options: ['range'], placeholder: '1-3,4-6'
  },
  compress: {
    title: 'Compress PDF', mini: '⇩', icon: '⇩', path: '/compress-pdf', category: 'optimize',
    desc: 'Reduce PDF file size directly in your browser for faster sharing.',
    seoTitle: 'Compress PDF to Target KB Size Online Free | Quick PDF Tools',
    seoDesc: 'Compress PDF files to a specific KB limit (100 KB, 200 KB, 500 KB) or choose balanced compression right in your browser. Fast, private, and free.',
    accept: 'application/pdf,.pdf', multiple: false,
    drop: 'Choose a PDF to compress',
    sub: 'PDF files only · Choose your compression level below',
    button: 'Compress PDF →', options: ['compressLevel']
  },
  pdfjpg: {
    title: 'PDF to JPG', mini: '▤', icon: '▤', path: '/pdf-to-jpg', category: 'convert',
    desc: 'Convert each PDF page into a crisp JPG image you can preview and download.',
    seoTitle: 'PDF to JPG — Convert PDF Pages to JPG Free | Quick PDF Tools',
    seoDesc: 'Turn PDF pages into high-quality JPG images locally in your browser. Download individual pages or all at once.',
    accept: 'application/pdf,.pdf', multiple: true,
    drop: 'Drag & drop your PDF files here',
    sub: 'PDF files only · Each page becomes a JPG image',
    button: 'Convert to JPG →', options: []
  },
  jpgpdf: {
    title: 'JPG to PDF', mini: '▧', icon: '▧', path: '/jpg-to-pdf', category: 'convert',
    desc: 'Convert one or more JPG, PNG, or WEBP images into a single PDF document.',
    seoTitle: 'JPG to PDF — Free Online JPG to PDF Converter | Quick PDF Tools',
    seoDesc: 'Convert JPG, PNG, and WEBP images into a single PDF document online for free. Fast, private, browser-based.',
    accept: 'image/jpeg,image/png,image/webp', multiple: true,
    drop: 'Drag & drop your images here',
    sub: 'JPG, PNG, or WEBP · Select multiple images at once',
    button: 'Convert to PDF →', options: ['pageSize']
  },
  rotate: {
    title: 'Rotate PDF', mini: '⟳', icon: '⟳', path: '/rotate-pdf', category: 'organize',
    desc: 'Rotate PDF pages clockwise by 90°, 180°, or 270° cleanly.',
    seoTitle: 'Rotate PDF — Rotate PDF Pages Online Free | Quick PDF Tools',
    seoDesc: 'Fix upside-down or sideways PDF pages permanently in your browser. Rotate PDFs by 90, 180, or 270 degrees for free.',
    accept: 'application/pdf,.pdf', multiple: false,
    drop: 'Choose a PDF to rotate',
    sub: 'PDF files only · Select rotation angle below',
    button: 'Rotate PDF →', options: ['rotate']
  },
  organize: {
    title: 'Organize Pages', mini: '▦', icon: '▦', path: '/organize-pdf', category: 'organize',
    desc: 'Reorder PDF pages in the exact sequence you type, e.g. 3,1,2.',
    seoTitle: 'Organize PDF Pages — Reorder Pages Online Free | Quick PDF Tools',
    seoDesc: 'Rearrange and reorder PDF pages in any sequence directly inside your browser without uploading files.',
    accept: 'application/pdf,.pdf', multiple: false,
    drop: 'Choose a PDF to reorder',
    sub: 'PDF files only · Enter pages in your desired order',
    button: 'Organize Pages →', options: ['range'], placeholder: '3,1,2'
  },
  delete: {
    title: 'Delete PDF Pages', mini: '⌫', icon: '⌫', path: '/delete-pdf-pages', category: 'organize',
    desc: 'Remove unwanted page numbers or page ranges from your PDF.',
    seoTitle: 'Delete PDF Pages — Remove Pages from PDF Free | Quick PDF Tools',
    seoDesc: 'Remove blank or unwanted pages from any PDF document securely in your browser.',
    accept: 'application/pdf,.pdf', multiple: false,
    drop: 'Choose a PDF to edit',
    sub: 'PDF files only · Enter pages to remove below',
    button: 'Delete Pages →', options: ['range'], placeholder: '2,5-7'
  },
  extract: {
    title: 'Extract PDF Pages', mini: '⇱', icon: '⇱', path: '/extract-pages', category: 'organize',
    desc: 'Extract and save only the page numbers or ranges you need.',
    seoTitle: 'Extract PDF Pages — Save Selected Pages Free | Quick PDF Tools',
    seoDesc: 'Pull specific pages out of a PDF document into a clean new PDF file right in your browser.',
    accept: 'application/pdf,.pdf', multiple: false,
    drop: 'Choose a PDF',
    sub: 'PDF files only · Enter pages to keep below',
    button: 'Extract Pages →', options: ['range'], placeholder: '1,3-5'
  },
  watermark: {
    title: 'Add Watermark', mini: '◈', icon: '◈', path: '/add-watermark', category: 'edit',
    desc: 'Stamp custom diagonal watermark text across every page of a PDF.',
    seoTitle: 'Add Watermark to PDF — Stamp PDF Text Online Free | Quick PDF Tools',
    seoDesc: 'Add custom text watermarks across every page of a PDF document securely in your browser.',
    accept: 'application/pdf,.pdf', multiple: false,
    drop: 'Choose a PDF',
    sub: 'PDF files only · Enter watermark text below',
    button: 'Add Watermark →', options: ['watermark']
  },
  protect: {
    title: 'Protect PDF', mini: '🔒', icon: '🔒', path: '/protect-pdf', category: 'security',
    desc: 'Encrypt a PDF with a user-defined password to restrict unauthorized opening.',
    seoTitle: 'Protect PDF — Encrypt PDF with Password Free | Quick PDF Tools',
    seoDesc: 'Password-protect and encrypt PDF files directly in your browser. Zero server uploads for maximum confidentiality.',
    accept: 'application/pdf,.pdf', multiple: false,
    drop: 'Choose a PDF to encrypt',
    sub: 'PDF files only · Set a strong password below',
    button: 'Protect PDF →', options: ['passwordProtect']
  },
  unlock: {
    title: 'Unlock PDF', mini: '🔓', icon: '🔓', path: '/unlock-pdf', category: 'security',
    desc: 'Remove password protection from an encrypted PDF using its current password.',
    seoTitle: 'Unlock PDF — Remove PDF Password Online Free | Quick PDF Tools',
    seoDesc: 'Remove password restrictions from your encrypted PDF documents in your browser using your current password.',
    accept: 'application/pdf,.pdf', multiple: false,
    drop: 'Choose an encrypted PDF',
    sub: 'PDF files only · Enter the current PDF password below',
    button: 'Unlock PDF →', options: ['passwordUnlock']
  },
  numbers: {
    title: 'Add Page Numbers', mini: '№', icon: '№', path: '/add-page-numbers', category: 'edit',
    desc: 'Insert customizable page numbers with position, font size, and starting number.',
    seoTitle: 'Add Page Numbers to PDF Online Free | Quick PDF Tools',
    seoDesc: 'Add page numbers to any PDF with custom position, font size, and starting page number directly in your browser.',
    accept: 'application/pdf,.pdf', multiple: false,
    drop: 'Choose a PDF to number',
    sub: 'PDF files only · Customize page number options below',
    button: 'Add Page Numbers →', options: ['numbers']
  },
  sign: {
    title: 'Sign PDF', mini: '✍', icon: '✍', path: '/sign-pdf', category: 'security',
    desc: 'Draw, type, or upload a signature and click anywhere on the PDF preview to place it.',
    seoTitle: 'Sign PDF — Draw, Type or Upload Signature Free | Quick PDF Tools',
    seoDesc: 'Sign PDF documents online for free by drawing, typing, or uploading your signature completely inside your browser.',
    accept: 'application/pdf,.pdf', multiple: false,
    drop: 'Choose a PDF to sign',
    sub: 'PDF files only · Create your signature and click preview to position',
    button: 'Sign PDF →', options: ['sign']
  },
  crop: {
    title: 'Crop PDF', mini: '◰', icon: '◰', path: '/crop-pdf', category: 'edit',
    desc: 'Trim white margins or set custom crop margins around your PDF pages.',
    seoTitle: 'Crop PDF — Trim PDF Page Margins Online Free | Quick PDF Tools',
    seoDesc: 'Crop PDF margins and trim unwanted whitespace from every page directly inside your browser.',
    accept: 'application/pdf,.pdf', multiple: false,
    drop: 'Choose a PDF to crop',
    sub: 'PDF files only · Set Top, Right, Bottom, and Left trim margins below',
    button: 'Crop PDF →', options: ['crop']
  },
  grayscale: {
    title: 'Grayscale PDF', mini: '◐', icon: '◐', path: '/grayscale-pdf', category: 'optimize',
    desc: 'Convert colored PDF pages into clean black-and-white grayscale to save printer ink.',
    seoTitle: 'Grayscale PDF — Convert PDF to Black & White | Quick PDF Tools',
    seoDesc: 'Convert color PDF documents into crisp black-and-white grayscale PDFs in your browser to reduce ink usage.',
    accept: 'application/pdf,.pdf', multiple: false,
    drop: 'Choose a color PDF',
    sub: 'PDF files only · Converts pages into clean grayscale',
    button: 'Convert to Grayscale →', options: []
  },
  pdfpng: {
    title: 'PDF to PNG', mini: '🖼', icon: '🖼', path: '/pdf-to-png', category: 'convert',
    desc: 'Convert PDF pages into sharp high-resolution PNG images with ZIP download.',
    seoTitle: 'PDF to PNG — Convert PDF to PNG Images Free | Quick PDF Tools',
    seoDesc: 'Export PDF pages as crisp high-resolution PNG images right in your browser. Download single pages or a full ZIP.',
    accept: 'application/pdf,.pdf', multiple: true,
    drop: 'Drag & drop your PDF files here',
    sub: 'PDF files only · Outputs high-resolution PNG images & ZIP',
    button: 'Convert to PNG →', options: []
  },
  pngpdf: {
    title: 'PNG to PDF', mini: '▣', icon: '▣', path: '/png-to-pdf', category: 'convert',
    desc: 'Combine one or more PNG images into a single lossless PDF document.',
    seoTitle: 'PNG to PDF — Convert PNG Images to PDF Online Free | Quick PDF Tools',
    seoDesc: 'Convert multiple PNG images into one clean PDF document directly in your browser with page size options.',
    accept: 'image/png,.png', multiple: true,
    drop: 'Drag & drop your PNG images here',
    sub: 'PNG files only · Reorder images before converting',
    button: 'Convert PNGs to PDF →', options: ['pageSize']
  },
  flatten: {
    title: 'Flatten PDF', mini: '⊟', icon: '⊟', path: '/flatten-pdf', category: 'optimize',
    desc: 'Lock interactive form fields, annotations, and layers so the PDF cannot be edited.',
    seoTitle: 'Flatten PDF — Lock Form Fields & Annotations Free | Quick PDF Tools',
    seoDesc: 'Flatten fillable PDF forms, annotations, and layers into a non-editable document securely in your browser.',
    accept: 'application/pdf,.pdf', multiple: false,
    drop: 'Choose a PDF to flatten',
    sub: 'PDF files only · Choose flattening mode below',
    button: 'Flatten PDF →', options: ['flatten']
  },
  metadata: {
    title: 'Edit PDF Metadata', mini: '🏷', icon: '🏷', path: '/edit-pdf-metadata', category: 'edit',
    desc: 'View and modify PDF Title, Author, Subject, and Keywords properties.',
    seoTitle: 'Edit PDF Metadata — Update Title & Author Free | Quick PDF Tools',
    seoDesc: 'Inspect and update PDF document properties including Title, Author, Subject, and Keywords in your browser.',
    accept: 'application/pdf,.pdf', multiple: false,
    drop: 'Choose a PDF to inspect metadata',
    sub: 'PDF files only · Existing metadata auto-fills once selected',
    button: 'Save Metadata →', options: ['metadata']
  }
};

/* ---------- Homepage Cards (all 20 tools) ---------- */
const toolData = [
  { name: 'Merge PDF', desc: 'Combine multiple PDFs into one', color: 'red', key: 'merge', category: 'organize' },
  { name: 'Split PDF', desc: 'Save page ranges as new PDFs', color: 'orange', key: 'split', category: 'organize' },
  { name: 'Compress PDF', desc: 'Reduce PDF file size', color: 'green', key: 'compress', category: 'optimize' },
  { name: 'PDF to JPG', desc: 'Convert PDF pages to JPG images', color: 'purple', key: 'pdfjpg', category: 'convert' },
  { name: 'JPG to PDF', desc: 'Convert JPG/images to PDF', color: 'orange', key: 'jpgpdf', category: 'convert' },
  { name: 'Rotate PDF', desc: 'Rotate pages 90°, 180°, or 270°', color: 'cyan', key: 'rotate', category: 'organize' },
  { name: 'Organize Pages', desc: 'Reorder PDF pages freely', color: 'purple', key: 'organize', category: 'organize' },
  { name: 'Delete PDF Pages', desc: 'Remove unwanted PDF pages', color: 'pink', key: 'delete', category: 'organize' },
  { name: 'Extract PDF Pages', desc: 'Save selected pages only', color: 'blue', key: 'extract', category: 'organize' },
  { name: 'Add Watermark', desc: 'Stamp text across every page', color: 'purple', key: 'watermark', category: 'edit' },
  { name: 'Protect PDF', desc: 'Encrypt PDF with a password', color: 'red', key: 'protect', category: 'security' },
  { name: 'Unlock PDF', desc: 'Remove PDF password protection', color: 'green', key: 'unlock', category: 'security' },
  { name: 'Add Page Numbers', desc: 'Custom position, size & start', color: 'blue', key: 'numbers', category: 'edit' },
  { name: 'Sign PDF', desc: 'Draw, type or upload signature', color: 'purple', key: 'sign', category: 'security' },
  { name: 'Crop PDF', desc: 'Trim margins & page areas', color: 'orange', key: 'crop', category: 'edit' },
  { name: 'Grayscale PDF', desc: 'Convert to black & white ink-saver', color: 'cyan', key: 'grayscale', category: 'optimize' },
  { name: 'PDF to PNG', desc: 'Export high-res PNGs & ZIP', color: 'blue', key: 'pdfpng', category: 'convert' },
  { name: 'PNG to PDF', desc: 'Combine PNG images into PDF', color: 'pink', key: 'pngpdf', category: 'convert' },
  { name: 'Flatten PDF', desc: 'Lock forms, layers & annotations', color: 'green', key: 'flatten', category: 'optimize' },
  { name: 'Edit PDF Metadata', desc: 'Update Title, Author & Keywords', color: 'cyan', key: 'metadata', category: 'edit' }
];

/* ---------- State ---------- */
let activeTool = 'jpgpdf';
let activeCategoryFilter = 'all';
let selectedFiles = [];
let outputFiles = [];
let outputUrls = [];
let thumbUrls = [];
let libsPromise = null;
let jszipPromise = null;
let toastTimer = null;
let lastPdfPassword = null;
let lastCompressionStats = null;

/* Sign PDF state */
let sigMode = 'draw';
let sigUploadedBytes = null;
let sigUploadedType = null;
let sigPlaceX = 0.68;
let sigPlaceY = 0.82;
let sigPreviewPdf = null;
let sigHasDrawn = false;

/* ---------- Shared CSS injection for workspace controls & dark mode ---------- */
function injectSharedStyles() {
  if ($('qpt-shared-css')) return;
  const style = document.createElement('style');
  style.id = 'qpt-shared-css';
  style.textContent = `
    .tool-sidebar { max-height: 540px; overflow-y: auto; }
    .settings { display: none; gap: 14px; align-items: flex-end; flex-wrap: wrap; margin: 18px 0; }
    .settings label { font-size: 13px; color: var(--muted); display: flex; flex-direction: column; gap: 6px; font-weight: 600; }
    .settings label.inline-check { flex-direction: row; align-items: center; gap: 8px; }
    .settings select,
    .settings input[type="text"],
    .settings input[type="password"],
    .settings input[type="number"],
    .settings input[type="range"] {
      border: 1px solid var(--line);
      border-radius: 10px;
      padding: 8px 12px;
      background: var(--card);
      color: var(--ink);
      outline: 0;
      font-size: 13px;
    }
    .settings input[type="range"] { padding: 4px 0; border: 0; background: transparent; }
    .settings select:focus,
    .settings input:focus { border-color: var(--blue); }
    .settings-panel { width: 100%; background: var(--soft); border: 1px solid var(--line); border-radius: 14px; padding: 14px 16px; display: none; gap: 12px; flex-wrap: wrap; }
    .meta-grid, .crop-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; width: 100%; }
    .sig-tabs { display: flex; gap: 8px; flex-wrap: wrap; width: 100%; }
    .sig-tab { padding: 7px 14px; border-radius: 10px; border: 1px solid var(--line); background: var(--card); color: var(--ink); font-size: 12px; font-weight: 700; cursor: pointer; }
    .sig-tab.active { background: var(--blue); color: #fff; border-color: var(--blue); }
    .sig-pad-wrap { width: 100%; display: flex; flex-direction: column; gap: 8px; }
    .sig-canvas { background: #fff; border: 1px dashed #94a3b8; border-radius: 12px; width: 100%; max-width: 420px; height: 140px; touch-action: none; cursor: crosshair; display: block; }
    .sig-preview-box { width: 100%; display: flex; flex-direction: column; gap: 8px; margin-top: 4px; }
    .sig-preview-stage { position: relative; display: inline-block; max-width: 100%; border: 1px solid var(--line); border-radius: 10px; overflow: hidden; background: #fff; cursor: crosshair; align-self: flex-start; }
    .sig-preview-stage canvas { display: block; max-width: 100%; height: auto; }
    .sig-marker { position: absolute; border: 2px solid var(--blue); background: rgba(23, 105, 255, 0.14); border-radius: 6px; pointer-events: none; transform: translate(-50%, -50%); padding: 2px 6px; font-size: 10px; font-weight: 800; color: var(--blue); white-space: nowrap; }
    .cat-bar { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 18px; }
    .cat-pill { border: 1px solid var(--line); background: var(--card); color: var(--muted); padding: 7px 14px; border-radius: 999px; font-size: 12px; font-weight: 700; cursor: pointer; transition: all 0.15s; }
    .cat-pill.active, .cat-pill:hover { border-color: var(--blue); background: var(--blue); color: #fff; }
    .category.active { border-color: var(--blue); box-shadow: var(--shadow); }
    .zip-btn { background: #059669 !important; box-shadow: 0 4px 14px rgba(5, 150, 105, 0.3) !important; }
    body.dark { --bg: #0b1120; --card: #111827; --soft: #1e293b; --ink: #f8fafc; --muted: #94a3b8; --line: #1f2937; }
    body.dark header { background: rgba(17, 24, 39, 0.88); }
    body.dark nav { background: #111827; border-color: #1f2937; color: #cbd5e1; }
    body.dark .tool-sidebar { background: #0f172a; }
    body.dark .tool-choice.active, body.dark .tool-choice:hover { background: #1e293b; border-color: #334155; }
    body.dark .drop { background: #0f172a; border-color: #3b82f6; }
    body.dark .file-row, body.dark .category, body.dark .searchbox, body.dark .icon-btn, body.dark .secondary, body.dark .preview-item { background: #111827; color: #f8fafc; border-color: #1f2937; }
    body.dark .preview-item .preview-name { color: #e2e8f0; }
    body.dark .result { background: #064e3b; border-color: #059669; }
    body.dark .result-head strong { color: #ecfdf5; }
    body.dark .result-head small { color: #a7f3d0 !important; }
    body.dark #historyModal > div { background: #111827 !important; border-color: #1f2937 !important; color: #f8fafc; }
    body.dark .sig-preview-stage { background: #111827; border-color: #334155; }
    body.dark .work-card .settings select,
    body.dark .work-card .settings input[type="text"],
    body.dark .work-card .settings input[type="password"],
    body.dark .work-card .settings input[type="number"] { background: #0f172a; color: #f8fafc; border-color: #334155; }
    body.dark .searchbox input { background: transparent; color: #f8fafc; }
    body.dark .seo-block { color: #e2e8f0; }
    body.dark .seo-block .box { background: #111827; border-color: #1f2937; }
    body.dark .seo-block h2, body.dark .seo-block h3, body.dark .seo-block summary { color: #f8fafc; }
    body.dark .seo-block p, body.dark .seo-block li { color: #94a3b8; }
    body.dark .seo-block details { background: #0f172a; border-color: #1f2937; }
    @media (max-width: 640px) {
      .tool-sidebar { max-height: none; overflow-y: visible; }
    }
  `;
  document.head.appendChild(style);
}

/* ---------- Small helpers ---------- */
function setText(id, text) {
  const el = $(id);
  if (el) el.textContent = text;
}
function setDisplay(id, visible, mode = '') {
  const el = $(id);
  if (el) el.style.display = visible ? mode : 'none';
}
function setStatus(text) {
  setText('engineStatus', text);
}
function setProgress(p) {
  const wrap = $('progressWrap');
  const bar = $('progressBar');
  if (wrap) wrap.style.display = 'block';
  if (bar) bar.style.width = p + '%';
}
function resetProgress() {
  const wrap = $('progressWrap');
  const bar = $('progressBar');
  if (wrap) wrap.style.display = 'none';
  if (bar) bar.style.width = '0%';
}
function toast(msg) {
  const el = $('toast');
  if (!el) { console.log(msg); return; }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3400);
}
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function formatSize(n) {
  if (n < 1024) return n + ' B';
  if (n < 1048576) return (n / 1024).toFixed(1) + ' KB';
  return (n / 1048576).toFixed(2) + ' MB';
}
function downloadBlob(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
function currentPath() {
  return window.location.pathname.replace(/\/$/, '') || '/';
}
function keyForPath(path) {
  return Object.keys(toolConfig).find((k) => toolConfig[k].path === path);
}
function badgeFor(f) {
  return f.name.toLowerCase().endsWith('.pdf') ? 'PDF' : (f.name.split('.').pop() || 'FILE').toUpperCase();
}
function setMetaTag(attr, name, content) {
  if (!content) return;
  let el = document.querySelector(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}
function updateSeoMeta(key) {
  const c = toolConfig[key];
  if (!c || !c.path) return;
  const fullUrl = BASE_URL + c.path;
  if (c.seoTitle) document.title = c.seoTitle;
  setMetaTag('name', 'description', c.seoDesc);
  setMetaTag('property', 'og:title', c.seoTitle);
  setMetaTag('property', 'og:description', c.seoDesc);
  setMetaTag('property', 'og:url', fullUrl);
  setMetaTag('name', 'twitter:title', c.seoTitle);
  setMetaTag('name', 'twitter:description', c.seoDesc);
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', fullUrl);
}

/* ---------- Loading the PDF & ZIP libraries ---------- */
function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = () => reject(new Error('A required library could not load. Check your internet connection and try again.'));
    document.head.appendChild(s);
  });
}
function loadLibs() {
  if (!libsPromise) {
    libsPromise = (async () => {
      if (!window.PDFLib) await loadScript(PDFLIB_URL);
      if (!window.pdfjsLib) await loadScript(PDFJS_URL);
      pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER_URL;
    })().catch((err) => {
      libsPromise = null;
      throw err;
    });
  }
  return libsPromise;
}
function loadJSZip() {
  if (!jszipPromise) {
    jszipPromise = (async () => {
      if (!window.JSZip) await loadScript(JSZIP_URL);
      return window.JSZip;
    })().catch((err) => {
      jszipPromise = null;
      throw err;
    });
  }
  return jszipPromise;
}

/* ---------- Building the sidebar and settings (same on every page) ---------- */
function buildSidebar() {
  const sidebar = document.querySelector('.tool-sidebar');
  if (!sidebar) return;
  sidebar.querySelectorAll('.tool-choice').forEach((b) => b.remove());
  Object.keys(toolConfig).forEach((key) => {
    const c = toolConfig[key];
    const btn = document.createElement('button');
    btn.className = 'tool-choice';
    btn.dataset.tool = key;
    const mini = document.createElement('span');
    mini.className = 'mini';
    mini.textContent = c.mini;
    btn.appendChild(mini);
    btn.appendChild(document.createTextNode(' ' + c.title));
    btn.addEventListener('click', () => openTool(key, false));
    sidebar.appendChild(btn);
  });
}

function buildSettings() {
  let box = $('settings');
  if (!box) {
    box = document.createElement('div');
    box.id = 'settings';
    const row = document.querySelector('.process-row');
    if (row) row.parentNode.insertBefore(box, row);
  }
  box.className = 'settings';
  box.innerHTML = `
    <label id="pageSizeLabel">PDF page size
      <select id="pageSize">
        <option value="fit">Fit to image</option>
        <option value="a4">A4 page</option>
        <option value="letter">Letter page</option>
      </select>
    </label>
    <label id="rangeLabel">Pages (e.g. 1,3-5)
      <input type="text" id="pageRange" placeholder="1,3-5" style="width:160px">
    </label>
    <label id="watermarkLabel">Watermark text
      <input type="text" id="watermarkText" placeholder="CONFIDENTIAL" style="width:180px">
    </label>
    <label id="rotateLabel">Rotation angle
      <select id="rotateAngle">
        <option value="90">90° Clockwise</option>
        <option value="180">180° Flip</option>
        <option value="270">270° Clockwise (90° CCW)</option>
      </select>
    </label>
    <label id="compressLevelLabel">Compression level
      <select id="compressLevel">
        <option value="balanced" selected>Balanced (Recommended — good quality &amp; smaller size)</option>
        <option value="maximum">Maximum Compression (Smallest file size)</option>
        <option value="high">High Quality (Sharper text &amp; graphics)</option>
        <option value="target">Target File Size (Exact KB Limit)</option>
      </select>
    </label>
    <div id="compressTargetPanel" class="settings-panel">
      <label style="flex:1;min-width:190px;">Target maximum size (KB)
        <input type="number" id="compressTargetKb" value="200" min="20" max="50000" placeholder="200">
      </label>
      <div style="display:flex;gap:8px;flex-wrap:wrap;width:100%;align-items:center;">
        <span style="font-size:12px;color:var(--muted);font-weight:700;">Quick presets:</span>
        <button type="button" class="secondary" style="padding:6px 10px;font-size:12px;" onclick="setCompressTargetKb(100)">100 KB</button>
        <button type="button" class="secondary" style="padding:6px 10px;font-size:12px;" onclick="setCompressTargetKb(200)">200 KB</button>
        <button type="button" class="secondary" style="padding:6px 10px;font-size:12px;" onclick="setCompressTargetKb(300)">300 KB</button>
        <button type="button" class="secondary" style="padding:6px 10px;font-size:12px;" onclick="setCompressTargetKb(500)">500 KB</button>
        <button type="button" class="secondary" style="padding:6px 10px;font-size:12px;" onclick="setCompressTargetKb(1024)">1 MB</button>
      </div>
    </div>
    <div id="protectPanel" class="settings-panel">
      <label style="flex:1;min-width:180px;">Set Password
        <input type="password" id="protectPass" placeholder="Enter password">
      </label>
      <label style="flex:1;min-width:180px;">Confirm Password
        <input type="password" id="protectPassConfirm" placeholder="Repeat password">
      </label>
    </div>
    <div id="unlockPanel" class="settings-panel">
      <label style="flex:1;min-width:220px;">Current PDF Password
        <input type="password" id="unlockPass" placeholder="Enter current PDF password">
      </label>
    </div>
    <div id="numbersPanel" class="settings-panel">
      <label>Position
        <select id="numPosition">
          <option value="bottom-center">Bottom Center</option>
          <option value="bottom-right">Bottom Right</option>
          <option value="bottom-left">Bottom Left</option>
          <option value="top-center">Top Center</option>
          <option value="top-right">Top Right</option>
          <option value="top-left">Top Left</option>
        </select>
      </label>
      <label>Font size (pt)
        <input type="number" id="numFontSize" value="12" min="8" max="36" style="width:90px">
      </label>
      <label>Starting number
        <input type="number" id="numStart" value="1" min="1" max="99999" style="width:100px">
      </label>
    </div>
    <div id="cropPanel" class="settings-panel">
      <div class="crop-grid">
        <label>Top margin (pt)
          <input type="number" id="cropTop" value="36" min="0" max="400">
        </label>
        <label>Right margin (pt)
          <input type="number" id="cropRight" value="36" min="0" max="400">
        </label>
        <label>Bottom margin (pt)
          <input type="number" id="cropBottom" value="36" min="0" max="400">
        </label>
        <label>Left margin (pt)
          <input type="number" id="cropLeft" value="36" min="0" max="400">
        </label>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;width:100%;">
        <button type="button" class="secondary" style="padding:6px 10px;font-size:12px;" onclick="setCropPreset(36)">0.5 inch (36 pt)</button>
        <button type="button" class="secondary" style="padding:6px 10px;font-size:12px;" onclick="setCropPreset(72)">1 inch (72 pt)</button>
        <button type="button" class="secondary" style="padding:6px 10px;font-size:12px;" onclick="setCropPreset(0)">Reset 0 pt</button>
      </div>
    </div>
    <div id="flattenPanel" class="settings-panel">
      <label style="flex:1;min-width:240px;">Flattening mode
        <select id="flattenMode">
          <option value="forms">Flatten Form Fields (preserves selectable text)</option>
          <option value="full">Full Page Flatten (locks forms, annotations & layers)</option>
        </select>
      </label>
    </div>
    <div id="metadataPanel" class="settings-panel">
      <div class="meta-grid">
        <label>Document Title
          <input type="text" id="metaTitle" placeholder="PDF Title">
        </label>
        <label>Author
          <input type="text" id="metaAuthor" placeholder="Author Name">
        </label>
        <label>Subject
          <input type="text" id="metaSubject" placeholder="Subject / Summary">
        </label>
        <label>Keywords (comma-separated)
          <input type="text" id="metaKeywords" placeholder="invoice, contract, 2026">
        </label>
      </div>
    </div>
    <div id="signPanel" class="settings-panel">
      <div class="sig-tabs">
        <button type="button" class="sig-tab active" data-sigmode="draw">Draw Signature</button>
        <button type="button" class="sig-tab" data-sigmode="type">Type Signature</button>
        <button type="button" class="sig-tab" data-sigmode="upload">Upload Image</button>
      </div>
      <div id="sigDrawWrap" class="sig-pad-wrap">
        <canvas id="sigCanvas" class="sig-canvas" width="420" height="140"></canvas>
        <div>
          <button type="button" class="secondary" id="clearSigBtn" style="padding:6px 12px;font-size:12px;">Clear Pad</button>
        </div>
      </div>
      <div id="sigTypeWrap" class="sig-pad-wrap" style="display:none;">
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <label style="flex:1;min-width:180px;">Type Full Name
            <input type="text" id="sigTypedText" placeholder="Alex Morgan">
          </label>
          <label>Style
            <select id="sigFontStyle">
              <option value="italic 48px Georgia, serif">Classic Serif Italic</option>
              <option value="italic 48px 'Brush Script MT', 'Segoe Script', 'Apple Chancery', cursive">Handwriting Script</option>
              <option value="bold 40px Inter, sans-serif">Clean Sans</option>
            </select>
          </label>
        </div>
      </div>
      <div id="sigUploadWrap" class="sig-pad-wrap" style="display:none;">
        <label>Upload PNG or JPG signature
          <input type="file" id="sigUploadInput" accept="image/png,image/jpeg,image/webp">
        </label>
        <small id="sigUploadStatus" style="color:var(--muted);font-size:12px;">No signature image uploaded yet.</small>
      </div>
      <div style="display:flex;gap:14px;flex-wrap:wrap;width:100%;align-items:center;">
        <label id="sigInkWrap">Ink color
          <select id="sigColor">
            <option value="#0f172a">Black</option>
            <option value="#1d4ed8">Navy Blue</option>
            <option value="#b91c1c">Dark Red</option>
          </select>
        </label>
        <label>Apply to page
          <select id="sigPageMode">
            <option value="specific">Selected page</option>
            <option value="all">All pages</option>
          </select>
        </label>
        <label id="sigPageNumWrap">Page #
          <input type="number" id="sigPageNum" value="1" min="1" style="width:80px">
        </label>
        <label>Signature width (%)
          <input type="range" id="sigScale" min="10" max="45" value="24">
        </label>
      </div>
      <div id="sigPreviewBox" class="sig-preview-box" style="display:none;">
        <small style="color:var(--muted);font-size:12px;font-weight:600;">Click anywhere on the page preview to position your signature:</small>
        <div class="sig-preview-stage" id="sigPreviewStage">
          <canvas id="sigPreviewCanvas"></canvas>
          <div class="sig-marker" id="sigMarker" style="left:68%;top:82%;">Signature Here</div>
        </div>
      </div>
    </div>
  `;
  wireSignPad();
  const cl = $('compressLevel');
  if (cl) {
    cl.addEventListener('change', () => {
      setDisplay('compressTargetPanel', cl.value === 'target', 'flex');
    });
  }
}

function setCompressTargetKb(kb) {
  const input = $('compressTargetKb');
  if (input) input.value = String(kb);
  const cl = $('compressLevel');
  if (cl) cl.value = 'target';
  setDisplay('compressTargetPanel', true, 'flex');
}

function setCropPreset(val) {
  ['cropTop', 'cropRight', 'cropBottom', 'cropLeft'].forEach((id) => {
    const el = $(id);
    if (el) el.value = String(val);
  });
}

/* ---------- Signature pad & interactive PDF placement wiring ---------- */
function wireSignPad() {
  const canvas = $('sigCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let drawing = false;
    const getPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * canvas.width,
        y: ((e.clientY - rect.top) / rect.height) * canvas.height
      };
    };
    canvas.addEventListener('pointerdown', (e) => {
      drawing = true;
      sigHasDrawn = true;
      canvas.setPointerCapture(e.pointerId);
      const p = getPos(e);
      ctx.strokeStyle = $('sigColor') ? $('sigColor').value : '#0f172a';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!drawing) return;
      const p = getPos(e);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    });
    const endDraw = () => { drawing = false; };
    canvas.addEventListener('pointerup', endDraw);
    canvas.addEventListener('pointercancel', endDraw);
  }
  if ($('clearSigBtn') && canvas) {
    $('clearSigBtn').onclick = () => {
      canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
      sigHasDrawn = false;
    };
  }
  document.querySelectorAll('.sig-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      sigMode = btn.dataset.sigmode;
      document.querySelectorAll('.sig-tab').forEach((b) => b.classList.toggle('active', b === btn));
      setDisplay('sigDrawWrap', sigMode === 'draw', 'flex');
      setDisplay('sigTypeWrap', sigMode === 'type', 'flex');
      setDisplay('sigUploadWrap', sigMode === 'upload', 'flex');
      setDisplay('sigInkWrap', sigMode !== 'upload', 'flex');
    });
  });
  if ($('sigUploadInput')) {
    $('sigUploadInput').addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      sigUploadedBytes = await file.arrayBuffer();
      sigUploadedType = file.type;
      setText('sigUploadStatus', `Loaded: ${file.name}`);
    });
  }
  if ($('sigPageMode')) {
    $('sigPageMode').addEventListener('change', () => {
      setDisplay('sigPageNumWrap', $('sigPageMode').value === 'specific', 'flex');
    });
  }
  if ($('sigPageNum')) {
    $('sigPageNum').addEventListener('change', () => renderSignPreviewPage());
  }
  const stage = $('sigPreviewStage');
  if (stage) {
    stage.addEventListener('click', (e) => {
      const rect = stage.getBoundingClientRect();
      sigPlaceX = Math.max(0.05, Math.min(0.95, (e.clientX - rect.left) / rect.width));
      sigPlaceY = Math.max(0.05, Math.min(0.95, (e.clientY - rect.top) / rect.height));
      const marker = $('sigMarker');
      if (marker) {
        marker.style.left = Math.round(sigPlaceX * 100) + '%';
        marker.style.top = Math.round(sigPlaceY * 100) + '%';
      }
    });
  }
}

async function renderSignPreviewPage() {
  if (!sigPreviewPdf || !$('sigPreviewCanvas')) return;
  const pageInput = $('sigPageNum');
  let pNum = pageInput ? Math.max(1, parseInt(pageInput.value, 10) || 1) : 1;
  pNum = Math.min(pNum, sigPreviewPdf.numPages);
  if (pageInput) {
    pageInput.max = String(sigPreviewPdf.numPages);
    pageInput.value = String(pNum);
  }
  const page = await sigPreviewPdf.getPage(pNum);
  const base = page.getViewport({ scale: 1 });
  const viewport = page.getViewport({ scale: Math.min(460 / base.width, 1.2) });
  const canvas = $('sigPreviewCanvas');
  canvas.width = Math.ceil(viewport.width);
  canvas.height = Math.ceil(viewport.height);
  await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
  setDisplay('sigPreviewBox', true, 'flex');
}

/* ---------- Choosing a tool ---------- */
function selectTool(key, updateUrl, shouldScroll) {
  const c = toolConfig[key];
  if (!c) return;
  activeTool = key;
  document.querySelectorAll('.tool-choice').forEach((b) => b.classList.toggle('active', b.dataset.tool === key));
  setText('activeTitle', c.title);
  setText('activeDesc', c.desc);
  setText('activeIcon', c.icon);
  setText('dropTitle', c.drop);
  setText('dropSub', c.sub);
  const pb = $('processBtn');
  if (pb) pb.textContent = c.button;
  const fi = $('fileInput');
  if (fi) {
    fi.accept = c.accept;
    fi.multiple = c.multiple;
    fi.value = '';
  }

  const opts = c.options || [];
  const hasAny = opts.length > 0;
  const box = $('settings');
  if (box) box.style.display = hasAny ? 'flex' : 'none';

  setDisplay('pageSizeLabel', opts.includes('pageSize'), 'flex');
  setDisplay('rangeLabel', opts.includes('range'), 'flex');
  setDisplay('watermarkLabel', opts.includes('watermark'), 'flex');
  setDisplay('rotateLabel', opts.includes('rotate'), 'flex');
  setDisplay('compressLevelLabel', opts.includes('compressLevel'), 'flex');
  const cl = $('compressLevel');
  setDisplay('compressTargetPanel', opts.includes('compressLevel') && cl && cl.value === 'target', 'flex');
  setDisplay('protectPanel', opts.includes('passwordProtect'), 'flex');
  setDisplay('unlockPanel', opts.includes('passwordUnlock'), 'flex');
  setDisplay('numbersPanel', opts.includes('numbers'), 'flex');
  setDisplay('cropPanel', opts.includes('crop'), 'flex');
  setDisplay('flattenPanel', opts.includes('flatten'), 'flex');
  setDisplay('metadataPanel', opts.includes('metadata'), 'flex');
  setDisplay('signPanel', opts.includes('sign'), 'flex');

  const pr = $('pageRange');
  if (pr) {
    pr.value = '';
    pr.placeholder = c.placeholder || '1,3-5';
  }
  if ($('watermarkText')) $('watermarkText').value = '';
  if ($('protectPass')) $('protectPass').value = '';
  if ($('protectPassConfirm')) $('protectPassConfirm').value = '';
  if ($('unlockPass')) $('unlockPass').value = '';
  if ($('metaTitle')) $('metaTitle').value = '';
  if ($('metaAuthor')) $('metaAuthor').value = '';
  if ($('metaSubject')) $('metaSubject').value = '';
  if ($('metaKeywords')) $('metaKeywords').value = '';
  setDisplay('sigPreviewBox', false);
  sigPreviewPdf = null;

  selectedFiles = [];
  clearOutputs();
  renderFiles();
  setStatus('Ready to use');

  if (updateUrl && c.path) {
    updateSeoMeta(key);
    try { history.pushState({ tool: key }, '', c.path); } catch (e) {}
  }
  if (shouldScroll && $('workspace')) {
    $('workspace').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function openTool(key, shouldScroll) {
  const c = toolConfig[key];
  if (!c) return;
  if (IS_TOOL_PAGE && c.path && currentPath() !== c.path) {
    window.location.href = c.path;
    return;
  }
  selectTool(key, !IS_TOOL_PAGE, shouldScroll);
}

function toolCardClick(e, key) {
  if (e) e.preventDefault();
  const c = toolConfig[key];
  if (!c) { toast('This tool is not available yet.'); return; }
  if (c.path && currentPath() !== c.path) {
    window.location.href = c.path;
    return;
  }
  openTool(key, true);
}

/* ---------- Homepage cards, category filtering, and search ---------- */
function card(t) {
  const c = toolConfig[t.key];
  const href = c && c.path ? c.path : '#workspace';
  return `<a href="${href}" class="tool-card" data-category="${t.category}"><h3>${escapeHtml(t.name)}</h3><p>${escapeHtml(t.desc)}</p></a>`;
}

function renderToolsGrid(cat) {
  activeCategoryFilter = cat || 'all';
  const pop = $('popularGrid');
  if (!pop) return;
  const list = activeCategoryFilter === 'all'
    ? toolData
    : toolData.filter((t) => t.category === activeCategoryFilter);
  pop.innerHTML = list.map(card).join('');
  document.querySelectorAll('.cat-pill').forEach((p) => {
    p.classList.toggle('active', p.dataset.cat === activeCategoryFilter);
  });
  document.querySelectorAll('.category[data-cat]').forEach((c) => {
    c.classList.toggle('active', c.dataset.cat === activeCategoryFilter);
  });
}

function filterByCategory(e, cat) {
  if (e) e.preventDefault();
  renderToolsGrid(cat || 'all');
  const sec = $('tools');
  if (sec && e) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function showAllTools(e) {
  if (e) e.preventDefault();
  renderToolsGrid('all');
  const sec = $('all-tools');
  if (sec && $('allGrid')) {
    sec.hidden = false;
    $('allGrid').innerHTML = toolData.map(card).join('');
    sec.scrollIntoView({ behavior: 'smooth' });
  } else if ($('tools')) {
    $('tools').scrollIntoView({ behavior: 'smooth' });
  }
}

function searchTools() {
  const input = $('toolSearch');
  const sec = $('all-tools');
  if (!input || !sec || !$('allGrid')) return;
  const q = input.value.trim().toLowerCase();
  sec.hidden = false;
  const found = toolData.filter((t) => (t.name + ' ' + t.desc + ' ' + t.category).toLowerCase().includes(q));
  $('allGrid').innerHTML = found.map(card).join('') || '<p style="grid-column:1/-1;text-align:center;padding:20px;color:var(--muted)">No matching tools found.</p>';
  sec.scrollIntoView({ behavior: 'smooth' });
}

/* ---------- Files ---------- */
function isAcceptedFile(f) {
  const name = f.name.toLowerCase();
  if (activeTool === 'jpgpdf') return f.type.startsWith('image/') || /\.(jpe?g|png|webp)$/.test(name);
  if (activeTool === 'pngpdf') return f.type === 'image/png' || /\.png$/.test(name);
  return f.type === 'application/pdf' || name.endsWith('.pdf');
}

async function onFileReadyForTool() {
  if (!selectedFiles.length) return;
  const f = selectedFiles[0];
  if (activeTool === 'metadata') {
    try {
      setStatus('Reading metadata…');
      await loadLibs();
      const doc = await loadPdf(f);
      if ($('metaTitle')) $('metaTitle').value = doc.getTitle() || '';
      if ($('metaAuthor')) $('metaAuthor').value = doc.getAuthor() || '';
      if ($('metaSubject')) $('metaSubject').value = doc.getSubject() || '';
      if ($('metaKeywords')) $('metaKeywords').value = doc.getKeywords() || '';
      setStatus('Metadata loaded — edit fields & save');
    } catch (e) {
      setStatus('Ready to edit metadata');
    }
  } else if (activeTool === 'sign') {
    try {
      setStatus('Loading page preview…');
      await loadLibs();
      sigPreviewPdf = await openPdfJs(f);
      await renderSignPreviewPage();
      setStatus('Ready to sign — click preview to position');
    } catch (e) {
      setStatus('Could not preview PDF');
    }
  }
}

function addFiles(files) {
  if (!files || !files.length) return;
  const cfg = toolConfig[activeTool];
  let emptyCount = 0;
  let bigCount = 0;
  let wrongCount = 0;
  const valid = files.filter((f) => {
    if (f.size === 0) { emptyCount++; return false; }
    if (f.size > MAX_FILE_SIZE) { bigCount++; return false; }
    if (!isAcceptedFile(f)) { wrongCount++; return false; }
    return true;
  });
  if (emptyCount) toast('Empty (0 KB) files cannot be processed.');
  else if (bigCount) toast('A file is larger than the 100 MB limit.');
  else if (wrongCount) toast('Some files were skipped because they are the wrong type for this tool.');
  if (!valid.length) { updateProcessButton(); return; }
  selectedFiles = cfg.multiple ? [...selectedFiles, ...valid] : valid.slice(0, 1);
  renderFiles();
  clearOutputs();
  setStatus(selectedFiles.length + ' file(s) selected');
  updateProcessButton();
  onFileReadyForTool();
}

function revokeThumbUrls() {
  thumbUrls.forEach((u) => URL.revokeObjectURL(u));
  thumbUrls = [];
}

function renderFiles() {
  revokeThumbUrls();
  setText('fileCountBanner', selectedFiles.length ? `${selectedFiles.length} File(s) Selected` : '');
  updateProcessButton();
  const list = $('fileList');
  if (!list) return;
  const isImageTool = activeTool === 'jpgpdf' || activeTool === 'pngpdf';
  const allowReorder = isImageTool || activeTool === 'merge';
  list.innerHTML = selectedFiles.map((f, i) => {
    const isImg = isImageTool && (f.type.startsWith('image/') || /\.(jpe?g|png|webp)$/i.test(f.name));
    let thumb = `<span class="file-badge">${escapeHtml(badgeFor(f))}</span>`;
    if (isImg) {
      const url = URL.createObjectURL(f);
      thumbUrls.push(url);
      thumb = `<img src="${url}" alt="preview" style="width:40px;height:40px;object-fit:cover;border-radius:8px;border:1px solid var(--line);">`;
    }
    const reorder = allowReorder && selectedFiles.length > 1
      ? `<div style="display:flex;gap:4px;"><button class="secondary" style="padding:4px 8px;font-size:12px;" onclick="moveFile(${i}, -1)" title="Move up">↑</button><button class="secondary" style="padding:4px 8px;font-size:12px;" onclick="moveFile(${i}, 1)" title="Move down">↓</button></div>`
      : '';
    return `<div class="file-row" style="align-items:center;gap:12px;">${thumb}<div class="file-meta"><strong title="${escapeHtml(f.name)}">${escapeHtml(f.name)}</strong><small>${formatSize(f.size)}${isImg ? ' · Page ' + (i + 1) : ''}</small></div>${reorder}<button class="remove" aria-label="Remove file" onclick="removeFile(${i})">×</button></div>`;
  }).join('');
}

function moveFile(index, dir) {
  const n = index + dir;
  if (n < 0 || n >= selectedFiles.length) return;
  [selectedFiles[index], selectedFiles[n]] = [selectedFiles[n], selectedFiles[index]];
  renderFiles();
  clearOutputs();
}

function removeFile(i) {
  selectedFiles.splice(i, 1);
  renderFiles();
  clearOutputs();
  setDisplay('sigPreviewBox', false);
  setStatus(selectedFiles.length ? selectedFiles.length + ' file(s) selected' : 'Ready to use');
}

function clearFiles() {
  selectedFiles = [];
  const fi = $('fileInput');
  if (fi) fi.value = '';
  setDisplay('sigPreviewBox', false);
  sigPreviewPdf = null;
  renderFiles();
  clearOutputs();
}

function updateProcessButton() {
  const b = $('processBtn');
  if (b) b.disabled = selectedFiles.length === 0;
}

function clearOutputs() {
  outputFiles = [];
  lastPdfPassword = null;
  lastCompressionStats = null;
  outputUrls.forEach((u) => URL.revokeObjectURL(u));
  outputUrls = [];
  const r = $('result');
  if (r) r.style.display = 'none';
  const g = $('previewGrid');
  if (g) g.innerHTML = '';
  const zb = $('downloadZipBtn');
  if (zb) zb.style.display = 'none';
}

/* ---------- Processing Dispatcher ---------- */
async function processFiles() {
  if (!selectedFiles.length) { toast('Please select file(s) first.'); return; }
  clearOutputs();
  setProgress(5);
  setStatus('Processing…');
  const pb = $('processBtn');
  if (pb) pb.disabled = true;
  try {
    await loadLibs();
    switch (activeTool) {
      case 'jpgpdf':
      case 'pngpdf': await imagesToPdf(); break;
      case 'pdfjpg': await pdfToImages('image/jpeg', 'jpg', 1.6, 0.92); break;
      case 'pdfpng': await pdfToImages('image/png', 'png', 2.0, 1.0); break;
      case 'merge': await mergePdfs(); break;
      case 'compress': await compressPdf(); break;
      case 'split': await splitPdf(); break;
      case 'rotate': await rotatePdf(); break;
      case 'organize': await pageOperation('organize'); break;
      case 'delete': await pageOperation('delete'); break;
      case 'extract': await pageOperation('extract'); break;
      case 'watermark': await watermarkPdf(); break;
      case 'numbers': await numberPdf(); break;
      case 'protect': await protectPdf(); break;
      case 'unlock': await unlockPdf(); break;
      case 'sign': await signPdf(); break;
      case 'crop': await cropPdf(); break;
      case 'grayscale': await grayscalePdf(); break;
      case 'flatten': await flattenPdf(); break;
      case 'metadata': await editMetadataPdf(); break;
      default: throw new Error('This tool is not available.');
    }
    setProgress(100);
    showResult();
    addHistoryRecord(toolConfig[activeTool].title, selectedFiles.map((f) => f.name).join(', '));
    toast('Processing finished successfully!');
  } catch (err) {
    console.error(err);
    toast(err.message || 'Could not process files. Please check the file format.');
    setStatus('Needs attention');
    resetProgress();
  } finally {
    updateProcessButton();
  }
}

function showResult() {
  const r = $('result');
  if (r) r.style.display = 'block';
  setText('resultTitle', '✓ Conversion complete');
  if (lastCompressionStats) {
    const { origSize, newSize, targetKb, targetMet } = lastCompressionStats;
    if (targetKb) {
      const savedPct = newSize < origSize ? Math.round(((origSize - newSize) / origSize) * 100) : 0;
      if (targetMet) {
        setText('resultSub', `Compressed from ${formatSize(origSize)} to ${formatSize(newSize)} (${savedPct}% smaller — fits under ${targetKb} KB target). Preview and download below.`);
      } else {
        setText('resultSub', `Smallest achievable size: ${formatSize(newSize)} (original: ${formatSize(origSize)} — ${targetKb} KB target is below minimum image limit).`);
      }
    } else if (newSize < origSize) {
      const savedPct = Math.round(((origSize - newSize) / origSize) * 100);
      setText('resultSub', `Reduced from ${formatSize(origSize)} to ${formatSize(newSize)} (${savedPct}% smaller). Preview and download below.`);
    } else {
      setText('resultSub', `Output size: ${formatSize(newSize)} (original: ${formatSize(origSize)} — file was already optimized).`);
    }
  } else {
    setText('resultSub', outputFiles.length + ' result file(s) ready. Preview below and download when ready.');
  }
  setStatus('Completed');

  const head = r ? r.querySelector('.result-head') : null;
  if (head && outputFiles.length > 1) {
    let zipBtn = $('downloadZipBtn');
    if (!zipBtn) {
      zipBtn = document.createElement('button');
      zipBtn.id = 'downloadZipBtn';
      zipBtn.className = 'primary zip-btn';
      zipBtn.textContent = 'Download ZIP';
      zipBtn.onclick = downloadAsZip;
      head.appendChild(zipBtn);
    }
    zipBtn.style.display = '';
  } else if ($('downloadZipBtn')) {
    $('downloadZipBtn').style.display = 'none';
  }

  renderPreviews();
}

/* ---------- Core PDF Helpers ---------- */
async function loadPdf(file) {
  try {
    return await PDFLib.PDFDocument.load(await file.arrayBuffer());
  } catch (e) {
    throw new Error(`"${file.name}" is password-protected, damaged, or not a valid PDF.`);
  }
}
async function openPdfJs(file) {
  try {
    return await pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise;
  } catch (e) {
    throw new Error(`"${file.name}" is password-protected, damaged, or not a valid PDF.`);
  }
}
async function savePdf(doc, name) {
  const bytes = await doc.save();
  outputFiles = [{ name, blob: new Blob([bytes], { type: 'application/pdf' }), type: 'pdf' }];
}

/* ---------- Tool Implementations ---------- */
async function embedViaCanvas(pdf, file) {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement('canvas');
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  canvas.getContext('2d').drawImage(bitmap, 0, 0);
  bitmap.close();
  const png = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  canvas.width = 0;
  canvas.height = 0;
  return pdf.embedPng(await png.arrayBuffer());
}

async function imagesToPdf() {
  const pdf = await PDFLib.PDFDocument.create();
  const size = $('pageSize') ? $('pageSize').value : 'fit';
  for (let i = 0; i < selectedFiles.length; i++) {
    const f = selectedFiles[i];
    const bytes = await f.arrayBuffer();
    let img;
    try {
      const isJpg = /jpe?g/i.test(f.type) || /\.jpe?g$/i.test(f.name);
      const isPng = f.type === 'image/png' || /\.png$/i.test(f.name);
      if (isJpg) img = await pdf.embedJpg(bytes);
      else if (isPng) img = await pdf.embedPng(bytes);
      else img = await embedViaCanvas(pdf, f);
    } catch (err) {
      throw new Error(`Could not read the image "${f.name}". It may be damaged or unsupported.`);
    }
    const w = img.width;
    const h = img.height;
    if (size === 'a4' || size === 'letter') {
      const pageW = size === 'a4' ? 595.28 : 612;
      const pageH = size === 'a4' ? 841.89 : 792;
      const scale = Math.min(pageW / w, pageH / h);
      const dw = w * scale;
      const dh = h * scale;
      const page = pdf.addPage([pageW, pageH]);
      page.drawImage(img, { x: (pageW - dw) / 2, y: (pageH - dh) / 2, width: dw, height: dh });
    } else {
      const page = pdf.addPage([w, h]);
      page.drawImage(img, { x: 0, y: 0, width: w, height: h });
    }
    setProgress(10 + Math.round(((i + 1) / selectedFiles.length) * 80));
  }
  const bytes = await pdf.save();
  const outName = activeTool === 'pngpdf' ? 'png-to-pdf-converted.pdf' : 'quick-pdf-converted.pdf';
  outputFiles = [{ name: outName, blob: new Blob([bytes], { type: 'application/pdf' }), type: 'pdf' }];
}

async function pdfToImages(mime, ext, scale, quality) {
  outputFiles = [];
  for (let fi = 0; fi < selectedFiles.length; fi++) {
    const f = selectedFiles[fi];
    const doc = await openPdfJs(f);
    for (let p = 1; p <= doc.numPages; p++) {
      const page = await doc.getPage(p);
      const viewport = page.getViewport({ scale });
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      try {
        const ctx = canvas.getContext('2d');
        if (mime === 'image/jpeg') {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        await page.render({ canvasContext: ctx, viewport }).promise;
        const blob = await new Promise((resolve) => canvas.toBlob(resolve, mime, quality));
        outputFiles.push({
          name: `${f.name.replace(/\.pdf$/i, '')}-page-${p}.${ext}`,
          blob,
          type: 'image'
        });
      } finally {
        canvas.width = 0;
        canvas.height = 0;
      }
      setProgress(10 + Math.round(((fi + p / doc.numPages) / selectedFiles.length) * 80));
    }
  }
}

async function mergePdfs() {
  if (selectedFiles.length < 2) throw new Error('Select at least two PDF files to merge.');
  const merged = await PDFLib.PDFDocument.create();
  for (let i = 0; i < selectedFiles.length; i++) {
    const src = await loadPdf(selectedFiles[i]);
    const pages = await merged.copyPages(src, src.getPageIndices());
    pages.forEach((p) => merged.addPage(p));
    setProgress(10 + Math.round(((i + 1) / selectedFiles.length) * 80));
  }
  await savePdf(merged, 'merged-document.pdf');
}

async function buildPdfFromCanvases(pagesData, quality, scaleFactor) {
  const out = await PDFLib.PDFDocument.create();
  for (let i = 0; i < pagesData.length; i++) {
    const p = pagesData[i];
    let srcCanvas = p.canvas;
    let tempCanvas = null;
    if (scaleFactor < 0.99) {
      tempCanvas = document.createElement('canvas');
      tempCanvas.width = Math.max(120, Math.round(p.canvas.width * scaleFactor));
      tempCanvas.height = Math.max(120, Math.round(p.canvas.height * scaleFactor));
      const tctx = tempCanvas.getContext('2d');
      tctx.fillStyle = '#ffffff';
      tctx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
      tctx.drawImage(p.canvas, 0, 0, tempCanvas.width, tempCanvas.height);
      srcCanvas = tempCanvas;
    }
    const blob = await new Promise((resolve) => srcCanvas.toBlob(resolve, 'image/jpeg', quality));
    const img = await out.embedJpg(await blob.arrayBuffer());
    const pdfPage = out.addPage([p.baseW, p.baseH]);
    pdfPage.drawImage(img, { x: 0, y: 0, width: p.baseW, height: p.baseH });
    if (tempCanvas) {
      tempCanvas.width = 0;
      tempCanvas.height = 0;
    }
  }
  return await out.save();
}

async function compressPdf() {
  const level = $('compressLevel') ? $('compressLevel').value : 'balanced';
  const origFile = selectedFiles[0];
  const source = await openPdfJs(origFile);

  if (level === 'target') {
    const targetKb = Math.max(20, parseInt($('compressTargetKb')?.value, 10) || 200);
    const targetBytes = targetKb * 1024;
    const baseScale = source.numPages <= 6 ? 1.35 : source.numPages <= 15 ? 1.05 : 0.85;
    const pagesData = [];

    try {
      for (let i = 1; i <= source.numPages; i++) {
        const page = await source.getPage(i);
        const baseVp = page.getViewport({ scale: 1 });
        const viewport = page.getViewport({ scale: baseScale });
        const canvas = document.createElement('canvas');
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: ctx, viewport }).promise;
        pagesData.push({ canvas, baseW: baseVp.width, baseH: baseVp.height });
        setProgress(10 + Math.round((i / source.numPages) * 40));
      }

      let bestUnder = null;
      let smallestBytes = null;
      const track = (bytes) => {
        if (!smallestBytes || bytes.byteLength < smallestBytes.byteLength) smallestBytes = bytes;
        if (bytes.byteLength <= targetBytes && (!bestUnder || bytes.byteLength > bestUnder.byteLength)) {
          bestUnder = bytes;
        }
      };

      let lowQ = 0.18;
      let highQ = 0.90;
      for (let step = 0; step < 5; step++) {
        const midQ = Number(((lowQ + highQ) / 2).toFixed(2));
        const bytes = await buildPdfFromCanvases(pagesData, midQ, 1.0);
        track(bytes);
        if (bytes.byteLength <= targetBytes) {
          lowQ = midQ;
        } else {
          highQ = midQ;
        }
        setProgress(52 + step * 6);
      }

      if (!bestUnder && smallestBytes && smallestBytes.byteLength > targetBytes) {
        let scaleF = Math.max(0.28, Math.min(0.85, Math.sqrt((targetBytes * 0.88) / smallestBytes.byteLength)));
        for (const q of [0.62, 0.40, 0.22]) {
          const bytes = await buildPdfFromCanvases(pagesData, q, scaleF);
          track(bytes);
          if (bestUnder) break;
        }
        setProgress(88);
        if (!bestUnder && smallestBytes && smallestBytes.byteLength > targetBytes) {
          scaleF = Math.max(0.20, scaleF * Math.sqrt((targetBytes * 0.85) / smallestBytes.byteLength));
          const bytes = await buildPdfFromCanvases(pagesData, 0.25, scaleF);
          track(bytes);
        }
      }

      const finalBytes = bestUnder || smallestBytes;
      outputFiles = [{ name: 'compressed-target.pdf', blob: new Blob([finalBytes], { type: 'application/pdf' }), type: 'pdf' }];
      lastCompressionStats = {
        origSize: origFile.size,
        newSize: finalBytes.byteLength,
        targetKb,
        targetMet: finalBytes.byteLength <= targetBytes
      };
    } finally {
      pagesData.forEach((p) => { p.canvas.width = 0; p.canvas.height = 0; });
    }
    return;
  }

  const presets = {
    maximum: { scale: 1.0, quality: 0.55 },
    balanced: { scale: 1.25, quality: 0.72 },
    high: { scale: 1.6, quality: 0.88 }
  };
  const cfg = presets[level] || presets.balanced;
  const out = await PDFLib.PDFDocument.create();
  for (let i = 1; i <= source.numPages; i++) {
    const page = await source.getPage(i);
    const viewport = page.getViewport({ scale: cfg.scale });
    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport }).promise;
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', cfg.quality));
    const img = await out.embedJpg(await blob.arrayBuffer());
    const baseVp = page.getViewport({ scale: 1 });
    const pdfPage = out.addPage([baseVp.width, baseVp.height]);
    pdfPage.drawImage(img, { x: 0, y: 0, width: baseVp.width, height: baseVp.height });
    canvas.width = 0;
    canvas.height = 0;
    setProgress(10 + Math.round((i / source.numPages) * 80));
  }
  await savePdf(out, 'compressed-optimized.pdf');
  if (outputFiles[0]) {
    lastCompressionStats = { origSize: origFile.size, newSize: outputFiles[0].blob.size };
  }
}

function parseOnePart(part, total) {
  const bits = part.trim().split('-').map((x) => Number(x.trim()));
  if (bits.length > 2 || bits.some((n) => !Number.isInteger(n) || n < 1 || n > total)) {
    throw new Error(`Invalid page "${part.trim()}". Valid pages are 1 to ${total}.`);
  }
  const from = bits[0];
  const to = bits.length === 2 ? bits[1] : from;
  if (to < from) throw new Error('In a range, the first page must be smaller than the last page.');
  const list = [];
  for (let n = from; n <= to; n++) list.push(n - 1);
  return list;
}
function parsePages(text, total, keepOrder) {
  const parts = text.split(',').map((s) => s.trim()).filter(Boolean);
  if (!parts.length) throw new Error(`Enter page numbers or ranges, e.g. 1,3-5. Valid pages are 1 to ${total}.`);
  let list = [];
  parts.forEach((p) => { list = list.concat(parseOnePart(p, total)); });
  if (!keepOrder) list = [...new Set(list)].sort((a, b) => a - b);
  return list;
}

async function pageOperation(mode) {
  const src = await loadPdf(selectedFiles[0]);
  const total = src.getPageCount();
  let indexes = parsePages($('pageRange').value, total, mode === 'organize');
  if (mode === 'delete') {
    indexes = Array.from({ length: total }, (_, i) => i).filter((i) => !indexes.includes(i));
  }
  if (!indexes.length) throw new Error('The result would be an empty PDF. Change the page numbers.');
  const out = await PDFLib.PDFDocument.create();
  const pages = await out.copyPages(src, indexes);
  pages.forEach((p) => out.addPage(p));
  const names = { extract: 'extracted-pages.pdf', delete: 'pages-removed.pdf', organize: 'organized-pages.pdf' };
  await savePdf(out, names[mode]);
}

async function splitPdf() {
  const src = await loadPdf(selectedFiles[0]);
  const total = src.getPageCount();
  const parts = $('pageRange').value.split(',').map((s) => s.trim()).filter(Boolean);
  if (!parts.length) throw new Error('Enter page ranges, e.g. 1-3,4-6.');
  outputFiles = [];
  for (let i = 0; i < parts.length; i++) {
    const indexes = parsePages(parts[i], total, true);
    const out = await PDFLib.PDFDocument.create();
    const pages = await out.copyPages(src, indexes);
    pages.forEach((p) => out.addPage(p));
    const bytes = await out.save();
    outputFiles.push({
      name: `split-${i + 1}-${parts[i].replace(/\s+/g, '')}.pdf`,
      blob: new Blob([bytes], { type: 'application/pdf' }),
      type: 'pdf'
    });
    setProgress(10 + Math.round(((i + 1) / parts.length) * 80));
  }
}

async function rotatePdf() {
  const deg = $('rotateAngle') ? parseInt($('rotateAngle').value, 10) || 90 : 90;
  const doc = await loadPdf(selectedFiles[0]);
  doc.getPages().forEach((p) => p.setRotation(PDFLib.degrees((p.getRotation().angle + deg) % 360)));
  await savePdf(doc, 'rotated.pdf');
}

async function watermarkPdf() {
  const text = $('watermarkText').value.trim();
  if (!text) throw new Error('Enter watermark text first.');
  const doc = await loadPdf(selectedFiles[0]);
  const font = await doc.embedFont(PDFLib.StandardFonts.HelveticaBold);
  try {
    doc.getPages().forEach((p) => {
      const { width, height } = p.getSize();
      const size = Math.max(18, Math.min(width, height) * 0.055);
      p.drawText(text, {
        x: width * 0.14,
        y: height * 0.46,
        size,
        font,
        color: PDFLib.rgb(0.65, 0.65, 0.65),
        rotate: PDFLib.degrees(35),
        opacity: 0.35
      });
    });
  } catch (e) {
    throw new Error('Watermark text can use only standard ASCII letters, numbers, and simple symbols.');
  }
  await savePdf(doc, 'watermarked.pdf');
}

async function numberPdf() {
  const doc = await loadPdf(selectedFiles[0]);
  const font = await doc.embedFont(PDFLib.StandardFonts.Helvetica);
  const pos = $('numPosition') ? $('numPosition').value : 'bottom-center';
  const size = $('numFontSize') ? Math.max(8, Math.min(36, parseInt($('numFontSize').value, 10) || 12)) : 12;
  const start = $('numStart') ? Math.max(1, parseInt($('numStart').value, 10) || 1) : 1;

  doc.getPages().forEach((p, i) => {
    const { width, height } = p.getSize();
    const label = String(start + i);
    const textWidth = font.widthOfTextAtSize(label, size);
    const marginX = 28;
    const marginY = 20;
    let x = (width - textWidth) / 2;
    let y = marginY;
    if (pos.endsWith('left')) x = marginX;
    else if (pos.endsWith('right')) x = width - textWidth - marginX;
    if (pos.startsWith('top')) y = height - marginY - size;
    p.drawText(label, { x, y, size, font, color: PDFLib.rgb(0.2, 0.23, 0.28) });
  });
  await savePdf(doc, 'numbered-pages.pdf');
}

async function protectPdf() {
  const pw = $('protectPass') ? $('protectPass').value : '';
  const pwConfirm = $('protectPassConfirm') ? $('protectPassConfirm').value : '';
  if (!pw) throw new Error('Please enter a password to encrypt this PDF.');
  if ($('protectPassConfirm') && pw !== pwConfirm) throw new Error('Passwords do not match. Please re-enter them.');
  const doc = await loadPdf(selectedFiles[0]);
  if (typeof doc.encrypt !== 'function') {
    throw new Error('Encryption module did not initialize. Please reload and try again.');
  }
  await doc.encrypt({
    userPassword: pw,
    ownerPassword: pw,
    permissions: {
      printing: 'highResolution',
      modifying: false,
      copying: false,
      annotating: false
    }
  });
  lastPdfPassword = pw;
  setProgress(85);
  await savePdf(doc, 'protected-encrypted.pdf');
}

async function unlockPdf() {
  const pw = $('unlockPass') ? $('unlockPass').value : '';
  if (!pw) throw new Error('Please enter the current PDF password to unlock this file.');
  const bytes = await selectedFiles[0].arrayBuffer();
  let src;
  try {
    src = await PDFLib.PDFDocument.load(bytes, { password: pw });
  } catch (err) {
    throw new Error('Incorrect password or unsupported encryption algorithm. Please check your password.');
  }
  const out = await PDFLib.PDFDocument.create();
  const pages = await out.copyPages(src, src.getPageIndices());
  pages.forEach((p) => out.addPage(p));
  setProgress(85);
  await savePdf(out, 'unlocked.pdf');
}

async function buildSignaturePngBytes() {
  if (sigMode === 'upload') {
    if (!sigUploadedBytes) throw new Error('Please upload a PNG or JPG signature image first.');
    if (/png/i.test(sigUploadedType || '')) return { bytes: sigUploadedBytes, kind: 'png' };
    const blob = new Blob([sigUploadedBytes], { type: sigUploadedType || 'image/jpeg' });
    const bmp = await createImageBitmap(blob);
    const c = document.createElement('canvas');
    c.width = bmp.width;
    c.height = bmp.height;
    c.getContext('2d').drawImage(bmp, 0, 0);
    bmp.close();
    const pngBlob = await new Promise((r) => c.toBlob(r, 'image/png'));
    c.width = 0;
    c.height = 0;
    return { bytes: await pngBlob.arrayBuffer(), kind: 'png' };
  }
  if (sigMode === 'type') {
    const txt = ($('sigTypedText') ? $('sigTypedText').value : '').trim();
    if (!txt) throw new Error('Please type your signature text first.');
    const fontStr = $('sigFontStyle') ? $('sigFontStyle').value : 'italic 48px Georgia, serif';
    const inkColor = $('sigColor') ? $('sigColor').value : '#0f172a';
    const c = document.createElement('canvas');
    c.width = 560;
    c.height = 160;
    const ctx = c.getContext('2d');
    ctx.font = fontStr;
    ctx.fillStyle = inkColor;
    ctx.textBaseline = 'middle';
    ctx.fillText(txt, 20, 80);
    const pngBlob = await new Promise((r) => c.toBlob(r, 'image/png'));
    c.width = 0;
    c.height = 0;
    return { bytes: await pngBlob.arrayBuffer(), kind: 'png' };
  }
  // Draw mode
  const canvas = $('sigCanvas');
  if (!canvas || !sigHasDrawn) throw new Error('Please draw your signature on the pad first.');
  const pngBlob = await new Promise((r) => canvas.toBlob(r, 'image/png'));
  return { bytes: await pngBlob.arrayBuffer(), kind: 'png' };
}

async function signPdf() {
  const sig = await buildSignaturePngBytes();
  const doc = await loadPdf(selectedFiles[0]);
  const img = await doc.embedPng(sig.bytes);
  const pages = doc.getPages();
  const mode = $('sigPageMode') ? $('sigPageMode').value : 'specific';
  const targetNum = $('sigPageNum') ? Math.max(1, Math.min(pages.length, parseInt($('sigPageNum').value, 10) || 1)) : 1;
  const scalePct = $('sigScale') ? (parseInt($('sigScale').value, 10) || 24) / 100 : 0.24;

  const targetIndexes = mode === 'all' ? pages.map((_, i) => i) : [targetNum - 1];
  targetIndexes.forEach((idx) => {
    const p = pages[idx];
    const { width, height } = p.getSize();
    const drawW = width * scalePct;
    const drawH = (img.height / img.width) * drawW;
    const cx = sigPlaceX * width;
    const cy = (1 - sigPlaceY) * height;
    const x = Math.max(8, Math.min(width - drawW - 8, cx - drawW / 2));
    const y = Math.max(8, Math.min(height - drawH - 8, cy - drawH / 2));
    p.drawImage(img, { x, y, width: drawW, height: drawH });
  });
  await savePdf(doc, 'signed.pdf');
}

async function cropPdf() {
  const top = Math.max(0, Number($('cropTop')?.value || 0));
  const right = Math.max(0, Number($('cropRight')?.value || 0));
  const bottom = Math.max(0, Number($('cropBottom')?.value || 0));
  const left = Math.max(0, Number($('cropLeft')?.value || 0));
  const doc = await loadPdf(selectedFiles[0]);
  doc.getPages().forEach((p, idx) => {
    const box = p.getCropBox() || { x: 0, y: 0, ...p.getSize() };
    const newW = box.width - left - right;
    const newH = box.height - top - bottom;
    if (newW < 24 || newH < 24) {
      throw new Error(`Crop margins are too large for page ${idx + 1}. Reduce the margin values.`);
    }
    const nx = box.x + left;
    const ny = box.y + bottom;
    p.setCropBox(nx, ny, newW, newH);
    p.setMediaBox(nx, ny, newW, newH);
  });
  await savePdf(doc, 'cropped.pdf');
}

async function grayscalePdf() {
  const source = await openPdfJs(selectedFiles[0]);
  const out = await PDFLib.PDFDocument.create();
  for (let i = 1; i <= source.numPages; i++) {
    const page = await source.getPage(i);
    const viewport = page.getViewport({ scale: 1.5 });
    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);
    try {
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvasContext: ctx, viewport }).promise;

      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const d = imgData.data;
      for (let k = 0; k < d.length; k += 4) {
        const lum = Math.round(0.299 * d[k] + 0.587 * d[k + 1] + 0.114 * d[k + 2]);
        d[k] = lum;
        d[k + 1] = lum;
        d[k + 2] = lum;
      }
      ctx.putImageData(imgData, 0, 0);

      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.88));
      const embedded = await out.embedJpg(await blob.arrayBuffer());
      const baseVp = page.getViewport({ scale: 1 });
      const pdfPage = out.addPage([baseVp.width, baseVp.height]);
      pdfPage.drawImage(embedded, { x: 0, y: 0, width: baseVp.width, height: baseVp.height });
    } finally {
      canvas.width = 0;
      canvas.height = 0;
    }
    setProgress(10 + Math.round((i / source.numPages) * 80));
  }
  await savePdf(out, 'grayscale.pdf');
}

async function flattenPdf() {
  const mode = $('flattenMode') ? $('flattenMode').value : 'forms';
  if (mode === 'full') {
    const source = await openPdfJs(selectedFiles[0]);
    const out = await PDFLib.PDFDocument.create();
    for (let i = 1; i <= source.numPages; i++) {
      const page = await source.getPage(i);
      const viewport = page.getViewport({ scale: 1.6 });
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      try {
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: ctx, viewport }).promise;
        const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.92));
        const embedded = await out.embedJpg(await blob.arrayBuffer());
        const baseVp = page.getViewport({ scale: 1 });
        const pdfPage = out.addPage([baseVp.width, baseVp.height]);
        pdfPage.drawImage(embedded, { x: 0, y: 0, width: baseVp.width, height: baseVp.height });
      } finally {
        canvas.width = 0;
        canvas.height = 0;
      }
      setProgress(10 + Math.round((i / source.numPages) * 80));
    }
    await savePdf(out, 'flattened-locked.pdf');
    return;
  }

  const doc = await loadPdf(selectedFiles[0]);
  try {
    const form = doc.getForm();
    if (form && form.getFields().length > 0) {
      form.flatten();
    }
  } catch (e) {
    // PDF may not contain an interactive AcroForm
  }
  await savePdf(doc, 'flattened.pdf');
}

async function editMetadataPdf() {
  const doc = await loadPdf(selectedFiles[0]);
  const title = $('metaTitle') ? $('metaTitle').value.trim() : '';
  const author = $('metaAuthor') ? $('metaAuthor').value.trim() : '';
  const subject = $('metaSubject') ? $('metaSubject').value.trim() : '';
  const kwRaw = $('metaKeywords') ? $('metaKeywords').value : '';
  const keywords = kwRaw.split(',').map((s) => s.trim()).filter(Boolean);

  doc.setTitle(title);
  doc.setAuthor(author);
  doc.setSubject(subject);
  doc.setKeywords(keywords);
  doc.setModificationDate(new Date());
  await savePdf(doc, 'updated-metadata.pdf');
}

/* ---------- Results and Previews ---------- */
function drawPreviewFallback(canvas, label) {
  canvas.width = 500;
  canvas.height = 650;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 500, 650);
  ctx.fillStyle = '#1769ff';
  ctx.font = 'bold 52px sans-serif';
  ctx.fillText('PDF', 195, 290);
  ctx.fillStyle = '#475569';
  ctx.font = '20px sans-serif';
  ctx.fillText(label || 'Preview unavailable', 120, 345);
}

async function renderPdfPreview(blob, canvas) {
  await loadLibs();
  const opts = { data: await blob.arrayBuffer() };
  if (lastPdfPassword) opts.password = lastPdfPassword;
  const doc = await pdfjsLib.getDocument(opts).promise;
  const page = await doc.getPage(1);
  const base = page.getViewport({ scale: 1 });
  const viewport = page.getViewport({ scale: Math.min(500 / base.width, 650 / base.height) });
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
}

function renderPreviews() {
  outputUrls.forEach((u) => URL.revokeObjectURL(u));
  outputUrls = [];
  const grid = $('previewGrid');
  if (!grid) return;
  grid.innerHTML = '';
  outputFiles.forEach((f) => {
    const url = URL.createObjectURL(f.blob);
    outputUrls.push(url);
    const item = document.createElement('div');
    item.className = 'preview-item';
    if (f.type === 'image') {
      const img = document.createElement('img');
      img.src = f.preview || url;
      img.alt = f.name;
      item.appendChild(img);
    } else {
      const canvas = document.createElement('canvas');
      canvas.width = 500;
      canvas.height = 650;
      item.appendChild(canvas);
      renderPdfPreview(f.blob, canvas).catch(() =>
        drawPreviewFallback(canvas, lastPdfPassword ? 'Encrypted PDF Ready' : 'Preview unavailable')
      );
    }
    const name = document.createElement('div');
    name.className = 'preview-name';
    name.textContent = f.name;
    item.appendChild(name);
    const a = document.createElement('a');
    a.href = url;
    a.download = f.name;
    a.textContent = 'Download';
    item.appendChild(a);
    grid.appendChild(item);
  });
}

async function downloadAsZip() {
  if (!outputFiles.length) return;
  try {
    toast('Creating ZIP archive…');
    const JSZip = await loadJSZip();
    const zip = new JSZip();
    outputFiles.forEach((f) => zip.file(f.name, f.blob));
    const zipBlob = await zip.generateAsync({ type: 'blob' });
    const baseName = selectedFiles[0] ? selectedFiles[0].name.replace(/\.[^.]+$/, '') : 'quick-pdf';
    downloadBlob(zipBlob, `${baseName}-files.zip`);
  } catch (e) {
    toast(e.message || 'Could not create ZIP archive.');
  }
}

function downloadAll() {
  if (!outputFiles.length) return;
  if (outputFiles.length === 1) {
    downloadBlob(outputFiles[0].blob, outputFiles[0].name);
    return;
  }
  outputFiles.forEach((f, i) => setTimeout(() => downloadBlob(f.blob, f.name), i * 250));
  toast('Download started for ' + outputFiles.length + ' files.');
}

/* ---------- History ---------- */
function readHistory() {
  try { return JSON.parse(localStorage.getItem('qpt_history') || '[]'); } catch (e) { return []; }
}
function writeHistory(list) {
  try { localStorage.setItem('qpt_history', JSON.stringify(list)); } catch (e) {}
}
function addHistoryRecord(tool, file) {
  const list = readHistory();
  list.unshift({ tool, file, date: new Date().toLocaleString(), status: 'Completed' });
  writeHistory(list.slice(0, 50));
}
function renderHistoryList() {
  const box = $('historyList');
  if (!box) return;
  const list = readHistory();
  if (!list.length) {
    box.innerHTML = '<p style="text-align:center;color:var(--muted);padding:20px;font-size:13px;">No history yet.</p>';
    return;
  }
  box.innerHTML = list.map((item, i) => `<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px;border:1px solid var(--line);border-radius:12px;background:var(--card);"><div><strong style="font-size:13px;font-weight:700;">${escapeHtml(item.tool)}</strong><small style="color:var(--muted);font-size:11px;display:block;margin-top:2px;word-break:break-all;">${escapeHtml(item.file)}</small><span style="color:var(--muted);font-size:10px;display:block;margin-top:1px;">${escapeHtml(item.date)}</span></div><button class="remove" aria-label="Delete record" onclick="deleteHistoryItem(${i})">×</button></div>`).join('');
}
function deleteHistoryItem(i) {
  const list = readHistory();
  list.splice(i, 1);
  writeHistory(list);
  renderHistoryList();
  toast('History item deleted.');
}
let clearHistoryArmTimer = null;
let clearHistoryArmed = false;
function clearAllHistory(btn) {
  const target = btn || document.querySelector('#historyModal button[onclick*="clearAllHistory"]');
  if (!clearHistoryArmed) {
    clearHistoryArmed = true;
    if (target) target.textContent = 'Click again to confirm';
    toast('Click "Click again to confirm" to clear all history.');
    clearTimeout(clearHistoryArmTimer);
    clearHistoryArmTimer = setTimeout(() => {
      clearHistoryArmed = false;
      if (target) target.textContent = 'Clear All History';
    }, 3500);
    return;
  }
  clearHistoryArmed = false;
  clearTimeout(clearHistoryArmTimer);
  if (target) target.textContent = 'Clear All History';
  try { localStorage.removeItem('qpt_history'); } catch (e) {}
  renderHistoryList();
  toast('All history cleared.');
}

/* ---------- Modals ---------- */
function openModal(id, e) {
  if (e) e.preventDefault();
  const m = $(id);
  if (m) m.style.display = 'grid';
}
function closeModal(id) {
  const m = $(id);
  if (m) m.style.display = 'none';
}
function openHistory(e) {
  if (e) e.preventDefault();
  const nav = $('nav');
  if (nav) nav.classList.remove('open');
  renderHistoryList();
  openModal('historyModal');
}
function closeHistory() { closeModal('historyModal'); }

/* ---------- Theme, menu, service worker ---------- */
function setupTheme() {
  const btn = $('themeBtn');
  if (!btn) return;
  const apply = (dark) => {
    document.body.classList.toggle('dark', dark);
    btn.textContent = dark ? '☀' : '☾';
  };
  let saved = '0';
  try { saved = localStorage.getItem('qpt-dark') || '0'; } catch (e) {}
  apply(saved === '1');
  btn.onclick = () => {
    const dark = !document.body.classList.contains('dark');
    apply(dark);
    try { localStorage.setItem('qpt-dark', dark ? '1' : '0'); } catch (e) {}
  };
}
function setupMenu() {
  const b = $('menuBtn');
  const n = $('nav');
  if (b && n) b.onclick = () => n.classList.toggle('open');
  if (n) {
    n.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => n.classList.remove('open')));
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (n) n.classList.remove('open');
      closeHistory();
    }
  });
}
function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

/* ---------- Wiring the workspace buttons ---------- */
function wireWorkspace() {
  const fi = $('fileInput');
  const dz = $('dropZone');
  if ($('chooseBtn') && fi) $('chooseBtn').onclick = () => fi.click();
  if (fi) {
    fi.addEventListener('change', (e) => {
      const files = [...e.target.files];
      e.target.value = '';
      addFiles(files);
    });
  }
  if ($('clearBtn')) $('clearBtn').onclick = () => clearFiles();
  if ($('resetBtn')) {
    $('resetBtn').onclick = () => {
      clearFiles();
      resetProgress();
      setStatus('Ready to use');
    };
  }
  if ($('processBtn')) $('processBtn').onclick = processFiles;
  if ($('downloadAllBtn')) $('downloadAllBtn').onclick = downloadAll;
  if (dz) {
    ['dragenter', 'dragover'].forEach((ev) => dz.addEventListener(ev, (e) => { e.preventDefault(); dz.classList.add('drag'); }));
    ['dragleave', 'drop'].forEach((ev) => dz.addEventListener(ev, (e) => { e.preventDefault(); dz.classList.remove('drag'); }));
    dz.addEventListener('drop', (e) => addFiles([...e.dataTransfer.files]));
  }
}

/* ---------- Start ---------- */
function init() {
  injectSharedStyles();
  buildSidebar();
  buildSettings();
  renderToolsGrid('all');
  wireWorkspace();
  setupTheme();
  setupMenu();
  registerServiceWorker();
  const si = $('toolSearch');
  if (si) si.addEventListener('keydown', (e) => { if (e.key === 'Enter') searchTools(); });
  window.addEventListener('popstate', () => {
    const k = keyForPath(currentPath());
    if (k) selectTool(k, false, false);
  });
  const pathKey = keyForPath(currentPath());
  const start = IS_TOOL_PAGE ? window.INITIAL_TOOL : (pathKey || 'jpgpdf');
  selectTool(toolConfig[start] ? start : 'jpgpdf', Boolean(pathKey && !IS_TOOL_PAGE), false);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
