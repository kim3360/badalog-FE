import React from 'react';
import { Alert, TextInput } from 'react-native';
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
  alert.mockRestore();
});

function input(label: string) {
  return renderer.root
    .findAllByType(TextInput)
    .find(node => node.props.accessibilityLabel === label)!;
}

function button(label: string) {
  return renderer.root.findAll(
    node =>
      node.props.accessibilityLabel === label &&
      typeof node.props.onPress === 'function',
  )[0];
}

test('빈 입력을 제출하면 각 필드에 오류를 표시한다', async () => {
  await ReactTestRenderer.act(async () => button('로그인').props.onPress());
  const screen = JSON.stringify(renderer.toJSON());
  expect(screen).toContain('이메일을 입력해 주세요.');
  expect(screen).toContain('비밀번호를 입력해 주세요.');
  expect(alert).not.toHaveBeenCalled();
});

test('잘못된 이메일을 거부하고 수정하면 오류를 지운다', async () => {
  await ReactTestRenderer.act(async () => {
    input('이메일').props.onChangeText('invalid-email');
    input('비밀번호').props.onChangeText('example-password');
  });
  await ReactTestRenderer.act(async () => button('로그인').props.onPress());
  expect(JSON.stringify(renderer.toJSON())).toContain(
    '이메일 주소를 다시 확인해 주세요.',
  );
  expect(alert).not.toHaveBeenCalled();

  await ReactTestRenderer.act(async () => {
    input('이메일').props.onChangeText('hello@example.com');
  });
  expect(JSON.stringify(renderer.toJSON())).not.toContain(
    '이메일 주소를 다시 확인해 주세요.',
  );
});

test('비밀번호 보기 전환 후에도 입력한 값은 유지한다', async () => {
  await ReactTestRenderer.act(async () => {
    input('비밀번호').props.onChangeText('example-password');
  });
  expect(input('비밀번호').props.secureTextEntry).toBe(true);
  await ReactTestRenderer.act(async () =>
    button('비밀번호 표시').props.onPress(),
  );
  expect(input('비밀번호').props.secureTextEntry).toBe(false);
  expect(input('비밀번호').props.value).toBe('example-password');
  await ReactTestRenderer.act(async () =>
    button('비밀번호 숨기기').props.onPress(),
  );
  expect(input('비밀번호').props.secureTextEntry).toBe(true);
});

test('유효한 입력은 실제 로그인 성공 대신 미리보기 안내를 표시한다', async () => {
  await ReactTestRenderer.act(async () => {
    input('이메일').props.onChangeText('  hello@example.com  ');
    input('비밀번호').props.onChangeText('abc');
  });
  await ReactTestRenderer.act(async () => button('로그인').props.onPress());
  expect(alert).toHaveBeenCalledWith(
    '로그인 서비스 준비 중',
    expect.stringContaining('전송하거나 저장하지 않아요'),
  );
  expect(JSON.stringify(alert.mock.calls)).not.toContain('abc');
});
