# Codex 하네스 사용법

프로젝트 규칙은 `AGENTS.md`, 폴더 설계는 `ARCHITECTURE.md`, 반복 작업 절차는 `.agents/skills/`에 둔다. 도구가 확인할 수 있는 규칙은 ESLint·테스트·CI로 검사한다.

## 설정 지도

| 파일                                                                          | 역할                                       |
| ----------------------------------------------------------------------------- | ------------------------------------------ |
| [AGENTS.md](../AGENTS.md)                                                     | 작업 시작점과 공통 규칙                    |
| [ARCHITECTURE.md](../ARCHITECTURE.md)                                         | 파일 배치와 의존성 경계                    |
| [화면 스킬](../.agents/skills/badalog-screen/SKILL.md)                        | React Native 화면 구현·검증 절차           |
| [리뷰 스킬](../.agents/skills/badalog-review/SKILL.md)                        | 요청한 변경의 결함과 검증 공백 검토        |
| [.codex/config.toml](../.codex/config.toml)                                   | 프로젝트의 서브에이전트 동시 실행 상한     |
| [.codex/agents/badalog_reviewer.toml](../.codex/agents/badalog_reviewer.toml) | 코드 변경 없이 검토하도록 지시한 리뷰 역할 |
| [.codex/hooks.json](../.codex/hooks.json)                                     | 응답 종료 전 공통 검사 실행                |
| [훅 스크립트](../scripts/codex-stop-check.cjs)                                | 변경 감지, 검사 실행과 실패 피드백         |
| [CI](../.github/workflows/check.yml)                                          | `main` 대상 PR과 `main` 푸시의 검사        |

## 처음 적용할 때

1. `nvm use`와 `npm ci`로 개발 환경을 준비한다.
2. 이 저장소에서 새 Codex 채팅 또는 CLI 세션을 시작한다. 프로젝트 `.codex/` 설정은 신뢰한 프로젝트에서 로드된다.
3. 훅은 정의와 명령을 검토한 뒤 Codex에서 신뢰해야 실행된다. CLI는 `/hooks`, 데스크톱은 표시되는 **Review hooks** 또는 **Settings > Hooks**에서 확인한다. 정의나 스크립트가 바뀌면 다시 검토가 필요할 수 있다.
4. 스킬 목록에 `badalog-screen`, `badalog-review`가 나타나는지 확인한다. 나타나지 않으면 새 세션을 시작한다.

모델·추론 강도·권한·샌드박스·계정 연결은 현재 세션 설정을 따른다. 리뷰 역할의 수정 금지는 작업 지침이며 별도의 읽기 전용 샌드박스를 만드는 설정은 아니다.

## 화면 작업 요청

```text
$badalog-screen
기록 목록 화면을 만들어줘.
목업 데이터로 제목과 날짜를 표시하고, 최신순으로 정렬해줘.
데이터가 없으면 안내 문구를 보여줘.
검사 결과와 실제로 확인한 플랫폼을 알려줘.
```

요구사항에 해당하면 스킬을 자동 선택할 수도 있다. `$스킬이름`으로 명시하면 의도를 더 분명히 전달할 수 있다. 기본적으로 별도 작업 브랜치 없이 `main`에서 작업하며, 작업 완료 후 필요한 검증을 통과하면 해당 작업의 변경만 로컬 `main`에 직접 커밋한다. 변경 상태로 남기려면 커밋하지 말라고 요청한다. 푸시·PR 생성·병합은 명시적으로 요청한 경우에만 수행한다.

## 리뷰 요청

```text
$badalog-review
main 대비 현재 브랜치와 미커밋 변경을 검토해줘.
버그와 검증 누락을 파일·줄 번호, 재현 조건과 함께 알려줘.
```

서브에이전트에 맡기려면 `badalog_reviewer 서브에이전트로 같은 범위를 검토해줘`라고 요청한다. 기본 작업은 현재 에이전트에서 수행하며 커스텀 리뷰 역할에 모델을 고정하지 않는다.

## 검사 동작

`npm run check`는 타입·ESLint·포맷·Jest를 실행한다. ESLint에는 폴더 간 의존성 경계가 포함되며 Jest는 경계 규칙과 훅의 실패·재시도 동작도 검증한다.

신뢰한 `Stop` 훅은 Git 작업 트리에 변경이 있을 때 같은 명령을 실행한다. 검사 실패는 로그와 함께 Codex에 한 번 수정 기회를 준다. 이어진 검사도 실패하면 경고를 남기고 반복을 끝내므로, 미해결 검사 결과를 완료 보고에서 확인해야 한다. 미커밋 변경이 남아 있으면 설명만 요청한 턴에서도 검사가 실행될 수 있다.

훅의 npm 검사는 최대 45초, 훅 전체는 최대 60초다. 환경 문제나 긴 테스트로 실행하지 못하면 로컬에서 `npm run check`를 직접 실행해 원인을 확인한다. Git 상태를 읽지 못한 경우에는 경고를 남기며 검사 완료로 취급하지 않는다.

CI는 로컬 훅의 신뢰 상태와 별개로 실행한다. GitHub에서 병합을 검사 성공에 종속시키려면 `Quality checks`를 필수 상태 검사로 지정한다. 실제 화면과 iOS·Android 빌드는 변경 내용에 맞춰 별도로 확인한다.

## 규칙을 개선할 때

- 폴더 책임 변경: `ARCHITECTURE.md`, ESLint 경계, 회귀 테스트를 함께 갱신한다.
- 반복되는 작업 절차: 해당 `SKILL.md`를 갱신한다.
- 재현된 버그: 동작을 검증하는 회귀 테스트를 추가한다.
- 중요한 기술 선택: PR에 이유와 대안을 남기고, 계속 참고할 결정은 관련 문서에 연결한다.

MCP와 플러그인은 연결할 서비스나 필요한 도구가 생길 때 추가한다. 이 구성은 외부 계정 연결 없이 동작한다.

## 공식 문서

- [AGENTS.md](https://developers.openai.com/codex/guides/agents-md)
- [스킬](https://developers.openai.com/codex/skills)
- [프로젝트 설정](https://developers.openai.com/codex/config-advanced)
- [커스텀 에이전트](https://developers.openai.com/codex/multi-agent)
- [훅과 신뢰 검토](https://learn.chatgpt.com/docs/hooks)
