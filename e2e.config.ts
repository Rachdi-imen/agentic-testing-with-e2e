import { existsSync } from 'node:fs';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import type { E2EConfig } from 'e2e';
import { web } from '@e2e-dev/web';

// Charge .env s'il existe (il sera absent en CI)
const envFile = new URL('.env', import.meta.url);
if (existsSync(envFile)) process.loadEnvFile(envFile);

const google = createGoogleGenerativeAI({ apiKey: process.env.GEMINI_API_KEY });

export default {
  // Valeurs cachées au modèle et dans les rapports
  secrets: {
    saucePassword: 'secret_sauce',
  },
  // Les modèles utilisés par l'agent
  agents: {
    default: {
      model: google('gemini-3.5-flash-lite'),
      system: 'You are a thorough QA agent. Verify every outcome.',
    },
  },
  targets: [{
    // SauceDemo utilise data-test et non data-testid
    engine: web({ testIdAttribute: 'data-test' }),
    app: { url: 'https://www.saucedemo.com' },
  }],
} satisfies E2EConfig;