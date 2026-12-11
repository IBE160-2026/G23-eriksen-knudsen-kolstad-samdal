import { defineConfig, devices } from '@playwright/test'

// Chromium dekker Chrome og Edge, og Firefox dekker Firefox på PC (NFR-6).
// Testene kjører mot det ferdige bygget med `vite preview`, som har samme CSP som Vercel (AD-17).
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  // 10 s i stedet for standard 5 s for hver `expect`. Under høy belastning kan beregningen i Firefox bruke over 5 s før
  // Resultat vises (5 av 500 kjøringer av opplasting.spec.ts 7.12, alle i løpet av 85 s), og sensor kan ha en tregere
  // maskin. Ingen retry: en test som feiler, feiler fortsatt, den bruker bare lenger tid på det.
  expect: { timeout: 10_000 },
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:4173',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  ],
  webServer: {
    command: 'npm run build && npm run preview -- --port 4173 --strictPort',
    url: 'http://localhost:4173',
    reuseExistingServer: false,
    timeout: 120_000,
  },
})
