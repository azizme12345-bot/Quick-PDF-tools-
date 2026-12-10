import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

function cleanUrlsPlugin() {
  return {
    name: 'clean-urls-dev-rewrite',
    configureServer(server: { middlewares: { use: (fn: (req: { url?: string }, res: unknown, next: () => void) => void) => void } }) {
      server.middlewares.use((req, _res, next) => {
        const rawUrl = req.url || '/';
        const [pathname, query] = rawUrl.split('?');
        if (pathname !== '/' && !path.extname(pathname)) {
          const clean = pathname.replace(/\/$/, '');
          const candidate = path.resolve(__dirname, clean.slice(1) + '.html');
          if (fs.existsSync(candidate)) {
            req.url = clean + '.html' + (query ? '?' + query : '');
          }
        }
        next();
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), cleanUrlsPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          jpgToPdf: path.resolve(__dirname, 'jpg-to-pdf.html'),
          pdfToJpg: path.resolve(__dirname, 'pdf-to-jpg.html'),
          mergePdf: path.resolve(__dirname, 'merge-pdf.html'),
          compressPdf: path.resolve(__dirname, 'compress-pdf.html'),
          splitPdf: path.resolve(__dirname, 'split-pdf.html'),
          rotatePdf: path.resolve(__dirname, 'rotate-pdf.html'),
          organizePdf: path.resolve(__dirname, 'organize-pdf.html'),
          deletePdfPages: path.resolve(__dirname, 'delete-pdf-pages.html'),
          extractPages: path.resolve(__dirname, 'extract-pages.html'),
          addWatermark: path.resolve(__dirname, 'add-watermark.html'),
          protectPdf: path.resolve(__dirname, 'protect-pdf.html'),
          unlockPdf: path.resolve(__dirname, 'unlock-pdf.html'),
          addPageNumbers: path.resolve(__dirname, 'add-page-numbers.html'),
          signPdf: path.resolve(__dirname, 'sign-pdf.html'),
          cropPdf: path.resolve(__dirname, 'crop-pdf.html'),
          grayscalePdf: path.resolve(__dirname, 'grayscale-pdf.html'),
          pdfToPng: path.resolve(__dirname, 'pdf-to-png.html'),
          pngToPdf: path.resolve(__dirname, 'png-to-pdf.html'),
          flattenPdf: path.resolve(__dirname, 'flatten-pdf.html'),
          editPdfMetadata: path.resolve(__dirname, 'edit-pdf-metadata.html'),
          wordToPdf: path.resolve(__dirname, 'word-to-pdf.html'),
          privacy: path.resolve(__dirname, 'privacy.html'),
          about: path.resolve(__dirname, 'about.html'),
          contact: path.resolve(__dirname, 'contact.html'),
          terms: path.resolve(__dirname, 'terms.html'),
        },
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
