// Import Playwright config helper
import { defineConfig } from '@playwright/test';

// Export configuration
export default defineConfig({

  // Test files location
  testDir: './tests',

  //  Browser settings
  use: {
    headless: false, // browser visible
    viewport: { width: 1280, height: 720 },
    screenshot: 'on',
    video: 'on',
  },

  // 
  reporter: [
    ['list'],
    ['html', { open: 'never' }]
  ],
});

