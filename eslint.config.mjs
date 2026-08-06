import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist', 'coverage'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2015,
      sourceType: 'module',
    },
    rules: {
      'brace-style': ['error', '1tbs', { allowSingleLine: true }],
    },
  },
);
