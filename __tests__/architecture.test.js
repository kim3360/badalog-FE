const { ESLint } = require('eslint');
const path = require('node:path');

const eslint = new ESLint({ cwd: path.resolve(__dirname, '..') });

async function boundaryErrors(filePath, target) {
  const [result] = await eslint.lintText(
    `export { default } from '${target}';`,
    { filePath },
  );
  return result.messages.filter(
    message => message.ruleId === 'no-restricted-imports',
  );
}

test.each([
  ['src/hooks/useExample.ts', '../screens/HomeScreen'],
  ['src/hooks/nested/useExample.ts', '../../components/Button'],
  ['src/components/Button.tsx', '../screens'],
  ['src/hooks/useExample.ts', '../App'],
  ['src/services/records.ts', '../hooks/useSplashMotion'],
  ['src/utils/date.ts', '../components/Button'],
])('%s에서 상위 계층 %s를 가져올 수 없다', async (filePath, target) => {
  expect(await boundaryErrors(filePath, target)).toHaveLength(1);
});

test.each([
  ['src/screens/HomeScreen.tsx', '../hooks/useSplashMotion'],
  ['src/components/Button.tsx', '../hooks/useTheme'],
  ['src/hooks/useExample.ts', '../services/records'],
  ['src/services/records.ts', '../types/record'],
])('%s에서 하위 계층 %s를 가져올 수 있다', async (filePath, target) => {
  expect(await boundaryErrors(filePath, target)).toHaveLength(0);
});
