// import type { CapacitorConfig } from '@capacitor/cli';

// const config: CapacitorConfig = {
//   appId: 'com.jumsf.app',
//   appName: 'JUMSF',
//   webDir: 'build', // Still needed for native packaging
//   server: {
//     url: 'https://app.jumsf.com',     // ✅ This forces app to load from server
//     cleartext: true,
//     allowNavigation: ['https://app.jumsf.com']
//   }
// };

// export default config;

import { CapacitorConfig } from '@capacitor/cli';
import * as dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

// Get URL from environment variable or fallback
const APP_URL = process.env.APP_URL || 'https://app.jumsf.com';

const config: CapacitorConfig = {
  appId: 'com.jumsf.app',
  appName: 'JUMSF',
  webDir: 'build', // Needed for native packaging
  server: {
    url: APP_URL,                 // ✅ URL from .env
    cleartext: true,
    allowNavigation: [APP_URL]    // ✅ Allow navigation to the same URL
  }
};

export default config;
