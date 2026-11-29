# 바다로그 구조

React Native Community CLI 기반 단일 앱이다. 앱 등록은 `index.js`, 화면 조립은 `src/App.tsx`에서 시작한다. 화면과 재사용 로직을 분리하고, 필요한 폴더를 기능이 생길 때 추가한다.

## 현재 배치

```text
src/
  App.tsx                 # 공통 Provider와 시작 화면 → 로그인 흐름
  screens/
    HomeScreen.tsx        # 현재 시작 화면의 레이아웃과 스타일
    LoginScreen.tsx       # 낚시 앱 소개, 소셜 로그인 버튼과 준비 중 안내
  hooks/
    useSplashMotion.ts    # 시작 화면 모션과 접근성 설정 처리
  assets/login/           # Google·Apple 로그인 아이콘
  nativewind-env.d.ts      # NativeWind className 타입 확장
__tests__/                # 앱 동작 및 개발 규칙 회귀 테스트
ios/                      # iOS 네이티브 프로젝트
android/                  # Android 네이티브 프로젝트
scripts/                  # 개발 도구와 Codex 훅 실행 코드
.agents/skills/           # 레포에서 공유하는 Codex 작업 절차
.codex/                   # 프로젝트 Codex 설정, 훅, 커스텀 에이전트
.github/                  # PR 템플릿과 CI
docs/                     # 사용법과 유지할 개발 지식
```

## 새 파일의 위치

| 위치              | 책임                              | 추가 기준                                            |
| ----------------- | --------------------------------- | ---------------------------------------------------- |
| `src/App.tsx`     | Provider, 네비게이션 등 앱 조립   | 화면의 상세 UI와 기능 로직은 분리                    |
| `src/screens/`    | 화면 단위 UI와 사용자 흐름        | 새 화면은 이곳에 추가                                |
| `src/hooks/`      | React 상태, 수명주기, 재사용 동작 | 이름은 `use`로 시작하며 관련 해제 로직을 함께 관리   |
| `src/components/` | 재사용할 UI 조각                  | 실제 재사용이나 화면의 독립된 UI 책임이 생길 때 추가 |
| `src/services/`   | API·저장소 등 외부 데이터 입출력  | 실제 데이터 연동이 생길 때 추가                      |
| `src/utils/`      | UI와 독립된 계산·변환             | React 수명주기가 필요 없는 공통 로직에 사용          |
| `src/types/`      | 여러 계층이 공유하는 타입         | 한 파일에서만 사용하는 타입은 해당 파일에 유지       |
| `src/assets/`     | 번들에 포함할 이미지·폰트         | 실제 사용하는 자산만 추가                            |
| `__tests__/`      | 관찰 가능한 동작과 회귀 검증      | 화면, 훅, 도구의 책임에 맞춰 테스트 작성             |

예정된 폴더를 미리 비워서 만들지 않는다. 기존 분류로 표현하기 어려운 책임이 생기면 이 문서와 관련 검사 규칙을 함께 바꾼다.

## 의존성 경계

화면은 훅과 컴포넌트를 조립하고, 하위 로직은 자신을 사용하는 화면을 알지 않도록 한다.

- `components`는 `screens`, `App.tsx`를 가져오지 않는다.
- `hooks`는 `screens`, `components`, `App.tsx`를 가져오지 않는다. React Native의 애니메이션·접근성 API는 사용할 수 있다.
- `services`, `utils`, `types`는 `screens`, `components`, `hooks`, `App.tsx`를 가져오지 않는다.
- 위 경계는 상대 경로의 직접 import와 re-export를 `.eslintrc.js`의 `no-restricted-imports`로 검사한다. 허용·금지 예시는 `__tests__/architecture.test.js`에서 검증한다.
- 순환 참조 전체나 런타임 동작까지 이 검사로 판정하지는 않는다. 경로 별칭을 도입하면 검사 규칙과 테스트도 함께 갱신한다.

## 화면과 네이티브 코드

- Safe Area, 시스템 색상 모드, 접근성 글자 크기를 고려한다. 모션에는 동작 줄이기 설정과 해제 처리를 포함한다.
- 화면 코드와 스타일은 우선 같은 파일에 둔다. 실제 공통 책임이 생기면 분리한다.
- 로그인 화면은 NativeWind의 Tailwind `className`을 사용한다. 공통 색상은 루트 `tailwind.config.js`, CSS 진입점은 `global.css`, 연결 설정은 Babel·Metro에 둔다. `dark:`는 시스템 색상 모드를 따르며, 네이티브 속성이나 변환 순서가 필요한 경우에만 기존 속성·스타일을 유지한다. 시작 화면의 기존 `StyleSheet`와 애니메이션은 유지한다.
- 네이티브 설정은 `ios/`, `android/`에서 관리한다. 네이티브 의존성 변경 시 필요한 Pods·잠금 파일을 갱신하고 관련 플랫폼 빌드를 확인한다.
- 생성 파일과 기기별 경로, 릴리스 서명 정보는 소스에 섞지 않는다.

시작 화면은 2.2초 후 로그인 화면으로 전환한다. 로그인은 카카오·Google·Apple 버튼만 제공하는 미리보기다. 각 버튼은 해당 서비스의 준비 중 안내를 표시한다. 소셜 인증, 계정 생성, 토큰 저장은 아직 연결하지 않았다. Google 아이콘은 Google Identity의 공개 자산(`https://developers.google.com/static/identity/images/g-logo.png`), Apple 아이콘은 macOS `apple.logo` 심벌을 PNG로 번들한 자산이다.

## 구조를 바꾸는 작업

변경 이유와 영향받는 import를 확인하고 문서·검사·소스를 함께 갱신한다. `npm run check`를 통과시킨 뒤 화면 또는 네이티브 변경에 맞는 실행 결과를 PR에 기록한다.
