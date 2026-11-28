const appImports = ['**/App', '**/App.*'];
const screenImports = ['**/screens', '**/screens/**'];
const componentImports = ['**/components', '**/components/**'];
const hookImports = ['**/hooks', '**/hooks/**'];

const restrictLayers = groups => [
  'error',
  {
    patterns: [
      {
        group: groups,
        message:
          '상위 UI 계층을 역참조할 수 없습니다. 공통 책임을 하위 폴더로 분리하세요. ARCHITECTURE.md를 참고하세요.',
      },
    ],
  },
];

module.exports = {
  root: true,
  extends: '@react-native',
  ignorePatterns: ['android/', 'ios/', 'vendor/', 'coverage/'],
  overrides: [
    {
      files: ['src/components/**/*.{ts,tsx,js,jsx}'],
      rules: {
        'no-restricted-imports': restrictLayers([
          ...appImports,
          ...screenImports,
        ]),
      },
    },
    {
      files: ['src/hooks/**/*.{ts,tsx,js,jsx}'],
      rules: {
        'no-restricted-imports': restrictLayers([
          ...appImports,
          ...screenImports,
          ...componentImports,
        ]),
      },
    },
    {
      files: ['src/{services,utils,types}/**/*.{ts,tsx,js,jsx}'],
      rules: {
        'no-restricted-imports': restrictLayers([
          ...appImports,
          ...screenImports,
          ...componentImports,
          ...hookImports,
        ]),
      },
    },
  ],
};
