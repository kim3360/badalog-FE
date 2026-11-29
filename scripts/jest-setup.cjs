const { readFileSync } = require('node:fs');
const path = require('node:path');

// Compile the same native Tailwind utilities as Metro, so screen tests resolve
// classes and dark variants instead of silently rendering without styles.
process.env.NATIVEWIND_OS = 'ios';
const postcss = require('postcss');
const tailwindcss = require('tailwindcss');
const {
  cssToReactNativeRuntime,
} = require('react-native-css-interop/css-to-rn');
const { StyleSheet } = require('nativewind');
require('react-native-css-interop/dist/runtime/components');

beforeAll(async () => {
  const input = path.join(__dirname, '../global.css');
  const { css } = await postcss([
    tailwindcss(require('../tailwind.config')),
  ]).process(readFileSync(input, 'utf8'), { from: input });

  StyleSheet.registerCompiled(
    cssToReactNativeRuntime(css, {
      inlineRem: 16,
      ignorePropertyWarningRegex: ['^--tw-'],
    }),
  );
});
