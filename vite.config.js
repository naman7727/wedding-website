import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { env } from 'node:process'
import { readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { getPreviewUrl, templates } from './src/templates.js'

function templateFiles() {
  const id = 'virtual:template-files'
  const publicTemplates = resolve('public/templates')

  function listFiles(directory, prefix = '') {
    return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
      if (entry.name.startsWith('.') || entry.name === 'node_modules' || entry.name === 'Thumbs.db') return []
      const relative = prefix + entry.name
      if (entry.isDirectory()) return listFiles(join(directory, entry.name), relative + '/')
      return entry.isFile() ? [relative] : []
    })
  }

  return {
    name: 'wedding-template-files',
    resolveId(source) {
      if (source === id) return '\0' + id
    },
    load(source) {
      if (source !== '\0' + id) return
      const folders = new Set(templates.map((template) => getPreviewUrl(template).split('/')[2]))
      const files = Object.fromEntries([...folders].map((folder) => [folder, listFiles(join(publicTemplates, folder))]))
      return 'export default ' + JSON.stringify(files)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
    tailwindcss(),
    templateFiles()
  ],
  server: {
    proxy: {
      '/api': {
        target: env.STUDIO_API_TARGET || 'http://127.0.0.1:3001',
        changeOrigin: true,
      },
    },
  },
})
