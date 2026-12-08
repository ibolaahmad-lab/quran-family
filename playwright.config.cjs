// Playwright configuration: headless smoke tests against the local static server.
const { defineConfig } = require('@playwright/test');
const PORT = Number(process.env.QF_TEST_PORT || 8090);
module.exports = defineConfig({
  testDir: 'tests/e2e',
  timeout: 60000,
  retries: 0,
  workers: 1,
  reporter: [['list']],
  use: { baseURL: `http://127.0.0.1:${PORT}`, headless: true, trace: 'off', screenshot: 'off', serviceWorkers: 'block' },
  projects: [
    { name: '360', use: { viewport: { width: 360, height: 780 } } },
    { name: '768', use: { viewport: { width: 768, height: 1024 } } },
    { name: '1280', use: { viewport: { width: 1280, height: 800 } } },
  ],
  webServer: {
    command: 'node tests/e2e/serve.cjs',
    url: `http://127.0.0.1:${PORT}/index.html`,
    reuseExistingServer: true,
    env: { QF_TEST_PORT: String(PORT) },
  },
});
