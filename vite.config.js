import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { createInspectApiPlugin } from './server/inspectWebsite.js'

export default defineConfig({
  plugins: [react(), createInspectApiPlugin()],
})
