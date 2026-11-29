# Badalog

React Native Community CLI로 구성한 바다로그 앱입니다. iOS와 Android 네이티브 프로젝트를 직접 관리합니다.

## 서비스 기획

바다로그는 낚시인이 잡은 물고기를 이해하고 조과를 공유하는 낚시 앱입니다.

- AI 물고기 가이드: 잡은 물고기의 금어기, 크기에 따른 방생 기준, 제철과 서식지 정보를 안내합니다.
- 조과 피드: 잡은 물고기를 게시하고 다른 낚시인과 소통합니다.

위 기능은 서비스의 구현 목표이며 아직 연결되지 않았습니다. 현재 구현 범위는 시작 화면과 카카오·Google·Apple 소셜 로그인 미리보기입니다. 로그인 화면은 물고기 심벌과 바다색을 사용하고 AI 물고기 가이드·조과 피드를 소개합니다. 시스템 색상 모드를 따르며, 큰 글씨 모드에서는 장식을 줄이고 스크롤로 로그인 버튼에 접근할 수 있도록 구성합니다.

## 기본 구성

- React Native 0.88.1 / React 19.3.0 / TypeScript
- npm 및 `package-lock.json`으로 의존성 관리
- Hermes / New Architecture (공식 템플릿 기본값)
- Safe Area와 시스템 다크 모드를 지원하는 시작 화면
- NativeWind 4 / Tailwind CSS 3으로 작성한 소셜 로그인 화면
- 시작 화면에서 소셜 로그인 화면으로 전환, 카카오·Google·Apple 준비 중 안내
- ESLint / Prettier / Jest

## 개발 환경

- Node.js: `.nvmrc` 기준 22.17.0. 지원 범위는 `package.json`의 `engines` 참고
- iOS: macOS, Xcode 16.1 이상 및 iOS Simulator, iOS 15.1 이상, Ruby, Bundler
- Android: JDK 17, Android Studio, Android SDK 및 에뮬레이터
- Watchman 권장: `brew install watchman`

Android Studio의 SDK Manager에서 다음 템플릿 요구사항을 설치합니다.

- Android SDK Platform 37 (`compileSdkVersion`)
- Android SDK Build-Tools 37.0.0
- NDK 27.1.12297006
- Android SDK Command-line Tools / Platform-Tools / Emulator

앱의 Android 최소 SDK는 24, 대상 SDK는 36입니다. 설정의 기준은 `android/build.gradle`입니다.

macOS의 Android 환경 변수 예시입니다. JDK 설치 위치에 맞게 설정합니다.

```sh
export JAVA_HOME=$(/usr/libexec/java_home -v 17)
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$JAVA_HOME/bin:$ANDROID_HOME/emulator:$ANDROID_HOME/platform-tools:$PATH
```

## 설치와 실행

```sh
# nvm을 사용하는 경우
nvm install
nvm use

npm ci

# iOS 의존성 설치 (최초 실행 / 네이티브 의존성 변경 시)
bundle install
npm run pods

# 첫 번째 터미널: Metro
npm start
```

두 번째 터미널에서 실행할 플랫폼을 선택합니다.

```sh
npm run ios
# 또는 실행 중인 에뮬레이터 / 연결한 기기에서
npm run android
```

iOS를 Xcode에서 열 때는 Pods 설치 후 생성되는 `ios/Badalog.xcworkspace`를 사용합니다. 실제 기기 실행에는 Xcode의 Signing & Capabilities에서 개발 팀 설정이 필요합니다.

## 명령어

| 명령어                 | 설명                            |
| ---------------------- | ------------------------------- |
| `npm start`            | Metro 개발 서버                 |
| `npm run ios`          | iOS 빌드 및 실행                |
| `npm run android`      | Android 빌드 및 실행            |
| `npm run pods`         | Bundler로 iOS Pods 설치         |
| `npm run typecheck`    | TypeScript 타입 검사            |
| `npm run lint`         | ESLint 검사                     |
| `npm run format`       | Prettier 포맷 적용              |
| `npm run format:check` | 포맷 검사                       |
| `npm test`             | Jest 테스트                     |
| `npm run check`        | 타입·린트·포맷·테스트 전체 검사 |
| `npm run doctor`       | 로컬 네이티브 개발 환경 진단    |

## 폴더 구조

```text
src/
  App.tsx                # 공통 Provider 및 앱 진입점
  screens/
    HomeScreen.tsx       # 시작 화면
    LoginScreen.tsx      # 소셜 로그인 화면 (인증 연결 전 미리보기)
  hooks/
    useSplashMotion.ts   # 시작 화면 모션과 접근성 처리
  assets/login/          # Google·Apple 로그인 아이콘
__tests__/               # 앱 테스트
android/                 # Android 네이티브 프로젝트
ios/                     # iOS 네이티브 프로젝트
index.js                 # 네이티브 앱 등록
```

`app.json`의 등록 이름과 iOS/Android의 모듈 이름은 `Badalog`로 맞춰져 있습니다. Android의 applicationId와 iOS의 Bundle Identifier는 `com.badalog`입니다. 배포 전 소유한 고유 식별자로 변경하세요. `android/app/debug.keystore`는 개발 빌드 전용이며, 릴리스 서명은 별도로 설정해야 합니다.

화면은 `src/screens`에 추가하고 공통 UI, API, 상태 관리 코드는 실제 기능이 생길 때 확장합니다.

앱 실행 후 시작 화면을 2.2초간 표시한 뒤 로그인 화면으로 이동합니다. 로그인 화면은 카카오·Google·Apple 버튼만 제공하는 UI 미리보기입니다. 각 버튼은 서비스 준비 중 안내를 표시하며 실제 인증을 요청하거나 계정 정보를 저장하지 않습니다. 실제 로그인에는 각 제공자의 인증 설정과 서버 연동이 필요합니다.

## 화면 스타일

로그인 화면은 NativeWind의 `className`과 Tailwind 유틸리티로 스타일을 지정합니다. 공통 색상은 `tailwind.config.js`, CSS 진입점은 `global.css`입니다. `dark:` 변형은 시스템 색상 모드를 따릅니다. 기존 화면 크기와 간격을 유지하도록 Metro의 `inlineRem`은 16으로 설정합니다. 카카오 아이콘의 변환 순서는 네이티브 `transform`으로 유지하고, Apple 아이콘 색상은 `cssInterop`으로 연결합니다. 시작 화면의 기존 `StyleSheet`와 애니메이션은 유지합니다.

설정 연결은 [NativeWind의 React Native CLI 설치 안내](https://www.nativewind.dev/docs/getting-started/installation/frameworkless)를 따릅니다. Babel·Metro·Tailwind 설정을 바꾼 뒤에는 `npm start -- --reset-cache`로 Metro를 재시작합니다. 처음 설치하거나 Reanimated·Worklets 버전을 바꿀 때는 `npm run pods` 후 네이티브 앱을 다시 빌드합니다.

Jest는 `scripts/jest-setup.cjs`에서 실제 Tailwind CSS를 컴파일해 등록합니다. 버튼 동작뿐 아니라 다크·라이트 배경과 Apple 아이콘의 색상 전환도 검사합니다.

## 작업과 커밋

에이전트의 작업 규칙과 검증 기준은 [AGENTS.md](AGENTS.md), 폴더 배치와 의존성 경계는 [ARCHITECTURE.md](ARCHITECTURE.md)에 정리합니다.

1. `main`에서 작업 목표와 완료 기준을 정한 뒤 구현합니다. 기본적으로 별도 작업 브랜치를 만들지 않습니다.
2. `npm run check`를 실행합니다. 화면 동작과 관련 플랫폼의 네이티브 빌드는 변경에 맞게 별도로 확인합니다.
3. 변경 내용과 검사 결과를 검토한 뒤 해당 작업의 변경만 로컬 `main`에 직접 커밋합니다. 사용자가 커밋하지 말라고 요청하면 변경 상태로 남깁니다.
4. 푸시·PR 생성·병합은 별도 요청이 있을 때만 수행합니다. PR을 요청한 경우 [PR 템플릿](.github/pull_request_template.md)에 목적, 변경 사항, 결정 이유와 검증 결과를 기록합니다.

[Checks 워크플로](.github/workflows/check.yml)는 `main` 대상 PR과 `main` 푸시에서 `.nvmrc`의 Node 버전으로 `npm ci`와 `npm run check`를 실행합니다. GitHub Actions에서 수동 실행도 가능합니다. 이 워크플로의 검사 범위는 JavaScript/TypeScript이며, iOS·Android 네이티브 빌드는 포함하지 않습니다.

병합 시 자동 검사 통과를 필수로 요구하려면 GitHub 저장소의 브랜치 보호 또는 Ruleset에서 `Quality checks`를 필수 상태 검사로 지정합니다.

## Codex 하네스

레포 전용 화면 작업·리뷰 스킬, 커스텀 리뷰 에이전트, 종료 전 검사 훅을 구성했습니다. 호출 예시와 훅 검토·신뢰 절차는 [하네스 사용법](docs/harness.md)을 참고하세요.

```text
$badalog-screen 기록 목록 화면을 구현하고 검증해줘.
$badalog-review 현재 미커밋 변경을 검토해줘.
```

폴더 간 의존성 경계는 `npm run lint`와 `npm run check`에서 검사합니다. 스킬은 `.agents/skills/`, 프로젝트 설정과 훅은 `.codex/`에서 관리합니다.

## 참고

- [React Native CLI 공식 시작 가이드](https://reactnative.dev/docs/getting-started-without-a-framework)
- [네이티브 개발 환경 설정](https://reactnative.dev/docs/set-up-your-environment)
