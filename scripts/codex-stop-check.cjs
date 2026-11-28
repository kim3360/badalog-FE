const { spawnSync } = require('node:child_process');
const { readFileSync } = require('node:fs');
const path = require('node:path');

function evaluateStop(input, run = spawnSync) {
  const cwd = path.resolve(__dirname, '..');
  const status = run(
    'git',
    ['status', '--porcelain', '--untracked-files=normal'],
    { cwd, encoding: 'utf8', timeout: 5000 },
  );

  if (status.error || status.status !== 0) {
    return {
      systemMessage:
        'Badalog: Git 상태를 읽지 못해 자동 검사를 실행하지 못했습니다. npm run check를 직접 확인하세요.',
    };
  }

  if (!status.stdout.trim()) {
    return {};
  }

  const check = run('npm', ['run', 'check'], {
    cwd,
    encoding: 'utf8',
    timeout: 45000,
    maxBuffer: 1024 * 1024,
    env: { ...process.env, CI: 'true' },
  });

  if (!check.error && check.status === 0) {
    return {};
  }

  const details = [check.error?.message, check.stdout, check.stderr]
    .filter(Boolean)
    .join('\n')
    .slice(-6000);

  if (input.stop_hook_active) {
    return {
      systemMessage: `Badalog 검사 미통과: 자동 수정 재시도를 끝냅니다. 실패 또는 미확인 항목과 이유를 완료 보고에 남기세요.\n${details}`,
    };
  }

  return {
    decision: 'block',
    reason: `Badalog npm run check가 통과하지 못했습니다. 요청 범위의 실패를 수정하고 다시 검증하세요. 환경 문제 또는 범위 밖의 실패라면 검사 결과와 이유를 보고하세요.\n${details}`,
  };
}

if (require.main === module) {
  try {
    const input = JSON.parse(readFileSync(0, 'utf8'));
    process.stdout.write(`${JSON.stringify(evaluateStop(input))}\n`);
  } catch (error) {
    process.stdout.write(
      `${JSON.stringify({
        systemMessage: `Badalog 자동 검사를 실행하지 못했습니다: ${error.message}. npm run check를 직접 확인하세요.`,
      })}\n`,
    );
  }
}

module.exports = { evaluateStop };
