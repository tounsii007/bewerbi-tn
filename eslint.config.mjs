// ESLint Flat Config for bewerbi.tn (Expo / React Native + TypeScript).
//
// Run:
//   npm run lint
//   npm run lint:fix

import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

export default tseslint.config(
  {
    ignores: [
      'node_modules',
      '.expo',
      '.expo-shared',
      'dist',
      'build',
      'android/app/build',
      'ios/Pods',
      'ios/build',
      'coverage',
      '*.config.js',
    ],
  },

  js.configs.recommended,
  ...tseslint.configs.recommended,

  {
    files: ['**/*.{ts,tsx,js,jsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      globals: {
        ...globals.browser,
        ...globals.node,
        __DEV__: 'readonly',
      },
    },
    plugins: {
      'react-hooks': reactHooks,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,

      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-require-imports': 'off',

      'prefer-const': 'error',
      'no-var': 'error',
      eqeqeq: ['error', 'smart'],
      'no-console': ['warn', { allow: ['warn', 'error'] }],

      // Empty catch blocks are used intentionally in a few async flows to
      // swallow API errors and fall back to mock/default data. Keep flagging
      // other empty blocks (if/for/etc.).
      'no-empty': ['error', { allowEmptyCatch: true }],

      // React Native — no DOM globals, but make sure people don't reach
      // for them by accident.
      'no-restricted-globals': ['error', 'document', 'window'],
    },
  },

  {
    // i18n bootstrap legitimately touches the DOM, but only inside guarded
    // `Platform.OS === 'web'` + `typeof document !== 'undefined'` branches to
    // set <html dir/lang> for RTL. Allow DOM globals here only.
    files: ['src/i18n/index.ts'],
    rules: {
      'no-restricted-globals': 'off',
    },
  },
);
