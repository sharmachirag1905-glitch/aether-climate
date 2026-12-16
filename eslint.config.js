const browserGlobals = [
  'AbortController',
  'console',
  'CustomEvent',
  'document',
  'FormData',
  'HTMLFormElement',
  'history',
  'HTMLElement',
  'IntersectionObserver',
  'location',
  'matchMedia',
  'navigator',
  'performance',
  'requestAnimationFrame',
  'ResizeObserver',
  'window',
];

export default [
  {
    ignores: ['dist/**', 'node_modules/**'],
  },
  {
    files: ['src/**/*.js', '*.config.js'],
    languageOptions: {
      globals: Object.fromEntries(browserGlobals.map((name) => [name, 'readonly'])),
    },
    rules: {
      'no-debugger': 'error',
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      'no-var': 'error',
      eqeqeq: ['error', 'always'],
    },
  },
];
