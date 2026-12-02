import { defineConfig } from 'vite';
import { catalogueAssets } from './scripts/catalogue-assets.js';

export default defineConfig(({command}) => ({
  base: './',
  define: {
    __CATALOGUE_ASSETS__: JSON.stringify(catalogueAssets(command==='build' ? 'public' : undefined)),
  },
}));
