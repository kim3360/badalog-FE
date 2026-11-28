const { evaluateStop } = require('../scripts/codex-stop-check.cjs');

const dirty = { status: 0, stdout: ' M src/App.tsx\n' };

test('변경이 없으면 npm 검사를 다시 실행하지 않는다', () => {
  const run = jest.fn().mockReturnValue({ status: 0, stdout: '' });
  expect(evaluateStop({}, run)).toEqual({});
  expect(run).toHaveBeenCalledTimes(1);
});

test('검사에 통과하면 응답을 종료할 수 있다', () => {
  const run = jest
    .fn()
    .mockReturnValueOnce(dirty)
    .mockReturnValueOnce({ status: 0, stdout: 'Passed' });
  expect(evaluateStop({}, run)).toEqual({});
  expect(run.mock.calls[1].slice(0, 2)).toEqual(['npm', ['run', 'check']]);
});

test('검사 실패는 원인과 함께 수정 기회를 준다', () => {
  const run = jest
    .fn()
    .mockReturnValueOnce(dirty)
    .mockReturnValueOnce({ status: 1, stderr: 'Type error in App.tsx' });
  expect(evaluateStop({}, run)).toMatchObject({
    decision: 'block',
    reason: expect.stringContaining('Type error in App.tsx'),
  });
});

test('수정 후에도 실패하면 무한 재시도 없이 미통과 상태를 알린다', () => {
  const run = jest
    .fn()
    .mockReturnValueOnce(dirty)
    .mockReturnValueOnce({ status: 1, stderr: 'Still failing' });
  const result = evaluateStop({ stop_hook_active: true }, run);
  expect(result.decision).toBeUndefined();
  expect(result.systemMessage).toContain('Still failing');
});

test('검사 시간 초과를 통과로 취급하지 않는다', () => {
  const run = jest
    .fn()
    .mockReturnValueOnce(dirty)
    .mockReturnValueOnce({ status: null, error: new Error('ETIMEDOUT') });
  expect(evaluateStop({}, run)).toMatchObject({
    decision: 'block',
    reason: expect.stringContaining('ETIMEDOUT'),
  });
});

test('Git을 읽지 못하면 검사 미실행을 알린다', () => {
  const run = jest.fn().mockReturnValue({ status: 128, stdout: '' });
  expect(evaluateStop({}, run).systemMessage).toContain('실행하지 못했습니다');
  expect(run).toHaveBeenCalledTimes(1);
});
