import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',

  use: {
    /* Configuración global para el navegador */
    headless: false, // Cambiar a true si no quieres ver el navegador
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    
    // IMPORTANTE: Para maximizar, el viewport debe ser null aquí
    viewport: null, 
  },

  projects: [
    {
      name: 'chromium',
      use: { 
        // No extendemos de devices['Desktop Chrome'] para evitar que el viewport 
        // por defecto (1280x720) bloquee el maximizado.
        launchOptions: {
          args: ['--start-maximized'] // Comando para Chrome/Edge
        },
      },
    },
    {
      name: 'firefox',
      use: { 
        launchOptions: {
          args: ['--width=1920', '--height=1080'] // Firefox usa argumentos distintos
        },
      },
    },
  ],
});