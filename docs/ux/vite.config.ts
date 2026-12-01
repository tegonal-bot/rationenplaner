import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// The build inlines all JavaScript and CSS into dist/index.html. The file opens offline
// from disk, and other documentation links to it.
export default defineConfig({
  plugins: [viteSingleFile({ removeViteModuleLoader: true })],
})
