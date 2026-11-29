/**
 * @format
 */

import React from 'react';
import { AccessibilityInfo } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import App from '../src/App';
import HomeScreen from '../src/screens/HomeScreen';
import LoginScreen from '../src/screens/LoginScreen';

test('시작 화면을 보여준 뒤 로그인 화면으로 이동한다', async () => {
  jest.useFakeTimers();
  const reducedMotion = jest
    .spyOn(AccessibilityInfo, 'isReduceMotionEnabled')
    .mockResolvedValue(true);
  let renderer: ReactTestRenderer.ReactTestRenderer | undefined;

  try {
    await ReactTestRenderer.act(async () => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider
          initialMetrics={{
            frame: { x: 0, y: 0, width: 390, height: 844 },
            insets: { top: 47, right: 0, bottom: 34, left: 0 },
          }}
        >
          <App />
        </SafeAreaProvider>,
      );
    });
    expect(renderer!.root.findAllByType(HomeScreen)).toHaveLength(1);
    expect(renderer!.root.findAllByType(LoginScreen)).toHaveLength(0);

    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(2200);
    });
    expect(renderer!.root.findAllByType(HomeScreen)).toHaveLength(0);
    expect(renderer!.root.findAllByType(LoginScreen)).toHaveLength(1);
  } finally {
    await ReactTestRenderer.act(async () => renderer?.unmount());
    reducedMotion.mockRestore();
    jest.useRealTimers();
  }
});
