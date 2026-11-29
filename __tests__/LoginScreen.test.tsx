import React from 'react';
import { Alert, processColor, StyleSheet, TextInput } from 'react-native';
import { colorScheme } from 'nativewind';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import LoginScreen from '../src/screens/LoginScreen';

let renderer: ReactTestRenderer.ReactTestRenderer;
let alert: jest.SpyInstance;

beforeEach(async () => {
  alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
  await ReactTestRenderer.act(async () => {
    renderer = ReactTestRenderer.create(
      <SafeAreaProvider
        initialMetrics={{
          frame: { x: 0, y: 0, width: 390, height: 844 },
          insets: { top: 47, right: 0, bottom: 34, left: 0 },
        }}
      >
        <LoginScreen />
      </SafeAreaProvider>,
    );
  });
});

afterEach(async () => {
  await ReactTestRenderer.act(async () => renderer.unmount());
  colorScheme.set('system');
  alert.mockRestore();
});

function buttons() {
  const isButton = (node: ReactTestRenderer.ReactTestInstance) =>
    node.props.accessibilityRole === 'button' &&
    typeof node.props.onPress === 'function';
  // NativeWind adds a wrapper; interact with each innermost button once.
  return renderer.root
    .findAll(isButton)
    .filter(node => node.findAll(isButton).length === 1);
}

test.each([
  { mode: 'light' as const, background: '#F2F8F7', icon: '#163D48' },
  { mode: 'dark' as const, background: '#081D23', icon: '#F0F6F3' },
])(
  '$mode 모드의 Tailwind 배경과 Apple 아이콘 색상을 적용한다',
  async ({ mode, background, icon }) => {
    await ReactTestRenderer.act(async () => colorScheme.set(mode));
    const screen = renderer.root
      .findAllByProps({ testID: 'login-screen' })
      .slice(-1)[0];
    const apple = renderer.root
      .findAllByProps({ testID: 'apple-login-icon' })
      .slice(-1)[0];
    expect(
      processColor(StyleSheet.flatten(screen.props.style).backgroundColor),
    ).toBe(processColor(background));
    expect(processColor(apple.props.tintColor)).toBe(processColor(icon));
  },
);

test('이메일 입력 없이 카카오·Google·Apple 로그인만 제공한다', () => {
  expect(renderer.root.findAllByType(TextInput)).toHaveLength(0);
  expect(
    buttons().map(node => ({
      role: node.props.accessibilityRole,
      label: node.props.accessibilityLabel,
    })),
  ).toEqual([
    { role: 'button', label: '카카오로 시작하기' },
    { role: 'button', label: 'Google로 시작하기' },
    { role: 'button', label: 'Apple로 시작하기' },
  ]);
  expect(alert).not.toHaveBeenCalled();
});

test.each(['카카오', 'Google', 'Apple'])(
  '%s 버튼은 인증 성공 대신 해당 서비스의 준비 중 안내를 표시한다',
  async provider => {
    const button = buttons().find(
      node => node.props.accessibilityLabel === `${provider}로 시작하기`,
    )!;

    await ReactTestRenderer.act(async () => button.props.onPress());
    expect(alert).toHaveBeenCalledTimes(1);
    expect(alert).toHaveBeenCalledWith(
      `${provider} 로그인 준비 중`,
      expect.stringContaining('연결되지 않았어요'),
    );
  },
);
