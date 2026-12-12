import { existsSync } from 'node:fs';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import type { E2EConfig } from 'e2e';
import { web } from '@e2e-dev/web';
import { htmlReporter } from '@e2e-dev/html-reporter';

// Load .env if it exists (not in CI)
const envFile = new URL('.env', import.meta.url);
if (existsSync(envFile)) process.loadEnvFile(envFile);

const google = createGoogleGenerativeAI({ apiKey: process.env.GEMINI_API_KEY });

export default {
  // Hidden from the model and reports
  secrets: {
    saucePassword: 'secret_sauce',
  },
  // AI model used by the agent
  agents: {
    default: {
      model: google('gemini-3.5-flash-lite'),
      system: 'You are a thorough QA agent. Verify every outcome.',
    },
  },
  targets: [{
    // SauceDemo uses data-test, not data-testid
    engine: web({ testIdAttribute: 'data-test' }),
    app: { url: 'https://www.saucedemo.com' },
  }],
  // Test reports
  reporters: ['list', 'markdown', htmlReporter()],
} satisfies E2EConfig;