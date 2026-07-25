import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANT: If deploying to https://<username>.github.io/<repo-name>/
// set base to '/<repo-name>/'. If deploying to a custom domain or
// https://<username>.github.io/ (root user site), keep base as '/'.
export default defineConfig({
  plugins: [react()],
  base: './',
})
