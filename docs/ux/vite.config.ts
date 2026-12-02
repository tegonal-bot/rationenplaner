import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

import pkg from './package.json' with { type: 'json' }

const mermaidUrl = `https://cdn.jsdelivr.net/npm/mermaid@${pkg.dependencies.mermaid}/dist/mermaid.esm.min.mjs`

// The build inlines the app JavaScript and CSS into dist/index.html. The page loads Mermaid from the CDN
// at the version that package.json pins, so it needs a network connection.
export default defineConfig({
	build: {
		rolldownOptions: {
			external: ['mermaid'],
			output: { paths: { mermaid: mermaidUrl } },
		},
	},
	plugins: [viteSingleFile({ removeViteModuleLoader: true })],
})
