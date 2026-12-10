# web

PC·모바일 브라우저와 Flutter 앱 내부 WebView에서 함께 실행되는 단일 Next.js 웹 애플리케이션의 소스입니다. 과거 `webview/`와 `website/`로 분리돼 있던 앱은 하나의 앱으로 통합됐으며, 통합 근거와 검증 기록은 [웹 애플리케이션 통합 작업 카드](../../docs/workflow/tasks/phase-0-web-integration.md)에 있습니다.

이 앱의 페이지·라우트·환경별 동작·검수 화면을 관리합니다. 공통 UI·스타일·유틸리티는 `../packages/ui/`의 단일 소스로 유지하며 `@lounge/ui/*`로 가져옵니다. Flutter Native 앱은 별도 위치에서 관리합니다.

## 공통 디자인 기준

공통 UI와 스타일은 `@lounge/ui/*`를 사용합니다. lounge의 [디자인 가이드](../../docs/ai/lounge-design-guide.md)와 [토큰 기준](../../docs/ai/design-tokens.md)을 적용합니다. `front-end/`에서 `npm run tokens:sync`로 생성하고 `npm run tokens:check`로 검사합니다.

## 실행

Node.js 22.12 이상에서 의존성 설치는 `front-end/`의 `npm ci`로 수행합니다. 잠금 파일은 `front-end/package-lock.json` 하나로 관리합니다. Next.js와 eslint-config-next는 Storybook App Router 호환성을 위해 16.2.12로 고정했습니다. workspace 루트의 Storybook 의존성도 같은 Next.js를 사용합니다.

이 앱 폴더에서는 `npm run dev`를 실행합니다. 앱은 http://127.0.0.1:3000, 검수 화면은 http://127.0.0.1:3000/preview 입니다. Storybook은 `front-end/`에서 `npm run storybook`으로 실행하며 http://127.0.0.1:6006 에서 공통 UI와 앱의 Story를 확인합니다.

## Phase 0에서 작성한 범위

- `/`: 앱 기본 진입 화면
- `/preview`: 개발 전용 공통 UI 검수 화면. 버튼, 배지, 입력, 체크박스, 팝업을 확인합니다.
- 공통 레이아웃, 로딩·라우트 오류·전역 오류·404 화면과 viewport·Safe Area 기본 스타일
- Storybook의 `Foundations/Preview`와 `Foundations/Tokens`에서 공통 UI와 변수를 확인하고, `App/Routes`에서 운영 기본 화면을 확인합니다.

인계된 서비스 화면의 메뉴·폼 흐름과 인증·API·Native Bridge는 관련 화면과 계약의 작업 카드에서 진행합니다.

공통 스타일은 `../packages/ui/src/styles.css`에 있으며 [lounge 토큰 JSON](../../tokens/lounge/tokens.json)과 공통 컴포넌트를 사용합니다. 앱 최소 지원 범위는 `app_webview_guide.html` 4·5번 섹션과 `react_code_exports.html`의 프로젝트 기준을 따릅니다. 최신 CSS 표현은 기본 스타일로 대체했지만 iOS 15 WKWebView·Android System WebView 호환 결과는 미검증입니다.

## 검증 명령

```bash
npm run typecheck
npm run lint
npm run test
npm run build-storybook --prefix ..
npm run build
```

최신 검증은 [공통 UI·앱 재구성 카드](../../docs/workflow/tasks/phase-0-lounge-ui.md)에서 확인합니다. 운영의 `/preview`는 404로 응답하며, 공통 UI 동작 테스트는 팝업을 닫은 뒤 포커스가 돌아오는지 확인합니다.

작업 범위와 재개 기록은 [공통 UI 이전 작업 카드](../../docs/workflow/tasks/common-ui-workspaces.md)와 [웹 애플리케이션 통합 작업 카드](../../docs/workflow/tasks/phase-0-web-integration.md)에 있습니다. 앱과 Storybook은 `docs/`를 제품 자산으로 복사하지 않습니다.

## 기본 영역

```text
web/
├── AGENTS.md
├── README.md
└── src/
    ├── app/
    ├── dev/  # 앱 화면 Story
    └── test/
```
## 작업 시작과 검증

기술 구현 기준은 개발 가이드에서 확인하고, 이번 작업의 근거·허용 범위·착수 조건·결과 기록은 workflow에 연결합니다. skills는 요청에 맞는 확인·판단·구현·리뷰 방법을 제공하며, 필요한 항목만 선택합니다.

- 팀 공용 절차: [업무 지침 안내](../../docs/workflow/index.html)
- 구현 준비: [현재 기준 작업 가능한 내용](../../docs/workflow/available-work.html)
- AI 요청별 문서·스킬 선택: [AI 작업 진입](../../docs/workflow/AGENTS.md)
- 스킬 연결과 사용: [공용 스킬 안내](../../docs/workflow/skills/AGENTS.md)

## 린트 정책

[린트 적용 기준](LINT.md)에 검사 범위, 접근성 규칙과 수동 검수 경계를 기록했습니다. `npm run lint`는 오류를, `npm run lint:strict`는 오류와 경고를 실패 조건으로 사용합니다.

## 앱 전용 운영 빌드

`npm run build`는 앱 전용 운영 결과물을 생성하며, 배포 폴더는 `dist/runtime/`입니다. 개발 화면은 `/preview`에서만 사용하고 운영 라우트에서 제외합니다. [앱 빌드와 배포 범위](BUILD.md)를 따릅니다.
