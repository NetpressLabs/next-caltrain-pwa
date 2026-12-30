import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    setupFiles: ['test/setup.js'],
    execArgv: ['--no-experimental-webstorage'], // Node 26's own empty localStorage hides jsdom's
  },
})
