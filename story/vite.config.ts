import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Single-file build so `dist/index.html` can be opened directly in Chrome
// (or attached to an email) with no server and no build step.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
})
