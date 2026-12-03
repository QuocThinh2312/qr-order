// npm install -D eslint eslint-config-qzqt@latest @types/node typescript@~5.9.0

import sharedConfig from 'eslint-config-qzqt';

const __dirname = import.meta.dirname;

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
