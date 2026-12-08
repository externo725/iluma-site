import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE } from './src/config.ts';

export default defineConfig({
  site: SITE.url,
  trailingSlash: 'never',
  // CSS her sayfanın içine gömülür: yeni yayın sonrası eski önbellekli sayfa
  // silinmiş bir CSS dosyasını isteyip tasarımsız açılmaz, ilk boyama da hızlanır.
  build: { format: 'file', inlineStylesheets: 'always' },
  // Site betiği de sayfaya gömülür (yalnızca betikler; görsel ve yazı tipleri dosya olarak kalır).
  vite: { build: { assetsInlineLimit: (file) => (file.endsWith('.js') || file.endsWith('.ts') ? true : undefined) } },
  integrations: [sitemap()],
});
