// npm install -D eslint eslint-config-qzqt@latest @types/node typescript@~5.9.0

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharedConfig from 'eslint-config-qzqt';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default [
  {
    ignores: ['eslint.config.ts', 'dist/**', 'node_modules/**', 'vite.config.ts'],
  },
  ...sharedConfig,
  {
    files: ['src/**/*.ts'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: __dirname,
      },
    },
  },
];
