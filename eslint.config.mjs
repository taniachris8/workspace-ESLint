import js from '@eslint/js';
import globals from 'globals';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  {
    files: ['**/*.{js,mjs,cjs}'],
    plugins: { js },
    extends: ['js/recommended'],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    ignores: ['dist/**'],
    rules: {
      'no-restricted-syntax': ['error', 'LabeledStatement', 'WithStatement'],
      quotes: ['error', 'single'],
      semi: ['error', 'always'],
      indent: ['error', 2],
      'arrow-parens': ['error', 'as-needed'],
    },
  },
  { files: ['**/*.js'], languageOptions: { sourceType: 'script' } },
]);
