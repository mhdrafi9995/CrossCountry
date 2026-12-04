import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function copyStaticAssetsPlugin() {
  return {
    name: 'copy-crosscountry-static-assets',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      if (!fs.existsSync(distDir)) return;

      const copyRecursive = (srcRel, destRel) => {
        const src = path.resolve(__dirname, srcRel);
        const dest = path.resolve(distDir, destRel);
        if (fs.existsSync(src)) {
          fs.mkdirSync(path.dirname(dest), { recursive: true });
          fs.cpSync(src, dest, { recursive: true, force: true });
        }
      };

      // Copy classic script bundle, images, legacy entry folder, and SEO files
      copyRecursive('src/app.bundle.js', 'src/app.bundle.js');
      copyRecursive('assets', 'assets');
      copyRecursive('DOT_JEANS_CO_B2B_Project', 'DOT_JEANS_CO_B2B_Project');
      copyRecursive('robots.txt', 'robots.txt');
      copyRecursive('sitemap.xml', 'sitemap.xml');
    }
  };
}

export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: true
  },
  plugins: [copyStaticAssetsPlugin()]
});
