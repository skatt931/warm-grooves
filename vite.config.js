import { defineConfig } from 'vite';
import { catalogueAssets } from './scripts/catalogue-assets.js';

export default defineConfig(({command}) => ({
  base: './',
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {name:'liner-notes-rock',test:/[\\/]readings[\\/]rock\.js$/,priority:1},
            {name:'liner-notes',test:/[\\/]src[\\/]readings[\\/]/}
          ]
        }
      }
    }
  },
  define: {
    __CATALOGUE_ASSETS__: JSON.stringify(catalogueAssets(command==='build' ? 'public' : undefined)),
  },
}));
