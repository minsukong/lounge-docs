# Lounge Front-end AI 작업 지침

이 파일은 저장소 전체에 항상 적용되는 최소 규칙만 담습니다. 사용자가 지정한 파일과 가장 가까운 `AGENTS.md`, 실제 소스와 설정을 먼저 확인하고, 세부 가이드는 구현 판단에 필요할 때만 선택해서 읽습니다.

## 작업 범위와 우선순위

- 라운지 3.0 과업은 기존 Android·iOS 앱의 Flutter 기반 하이브리드 앱 전면 리뉴얼과 FO 웹(PC WEB·반응형 홈페이지) 구축입니다. 현재 화면·업무 범위는 [IA·WBS 기준](docs/workflow/ia-baseline.md)을 확인합니다. 현 WBS의 우리 FE 범위에는 판매채널과 OO·OO-K 작업이 있고, PO는 FE 범위·실적 집계에서 제외됩니다. 서비스 배경, 과업 범위 또는 플랫폼별 기술 구성을 판단할 때는 [프로젝트 핵심 정보](docs/ai/project.md)를 먼저 확인합니다.
- 사용자가 파일, 선택자, 함수 또는 문구를 지정하면 해당 위치와 필요한 주변 범위부터 확인합니다. 작은 수정에 프로젝트 전체 구조나 관련 문서를 먼저 조사하지 않습니다.
- 애플리케이션 기본 작업 범위는 `front-end/`입니다. `front-end/web/`은 PC·모바일 브라우저와 Flutter 앱 내부 WebView에서 함께 실행되는 단일 Next.js 웹 애플리케이션입니다. Flutter Native 앱 소스는 별도 위치에서 관리하며, OO·OO-K의 위치와 상세 담당은 관련 카드에서 확인합니다. 새 앱은 해당 앱 폴더의 실제 package·설정 유무를 확인한 뒤 구성합니다.
- 웹 애플리케이션과 UI 패키지는 하나의 디자인 시스템과 동일한 웹 기술 스택을 사용합니다. 공통 스타일·디자인 토큰·기본 UI는 `front-end/packages/ui/`에서 단일 소스로 공유하고 공통 Storybook도 이 패키지의 `.storybook/`에서 관리합니다. npm workspace 설치·잠금 파일은 `front-end/`에서 관리합니다. 현재 코드의 이전·패키지 구성 여부는 실제 파일로 확인하며, 세부 범위는 [프로젝트 핵심 정보](docs/ai/project.md)의 공통 기반 기준을 따릅니다.
- 실제 package, 잠금 파일, 설정, import와 기존 소스를 문서 예시보다 우선합니다. 확인되지 않은 기술 선택과 구조는 추측하지 않습니다.
- 요청하지 않은 기능, 상태, 공통화, Wrapper, Adapter, Store 또는 package를 미리 추가하지 않습니다.
- Front-end가 독립적으로 정할 수 없는 기획, 업무 규칙, API·인증·데이터 계약, Native Bridge, 배포·보안 정책은 승인되기 전까지 `TBD`로 둡니다. endpoint, parser, fixture, handler와 Mock을 임의로 구현하지 않습니다.
- 기획서와 IA에는 빈칸과 서로 어긋나는 곳이 많습니다. 원본을 참고하되 그대로 믿지 말고, 빈칸·모순·대응 불가를 발견하면 추측으로 채우지 않고 [GAP 기록](docs/workflow/gaps/README.md)에 남긴 뒤 사용자에게 확인합니다. 헷갈리는 부분은 작업을 멈추고 묻습니다.
- `docs/`는 문서 전용 영역이며 애플리케이션 Build 입력, 정적 자산 또는 배포 Artifact에 포함하지 않습니다.
- 앱 초기 구성·라우트 추가·개발용 preview·Storybook 설정·Build 또는 배포 설정을 만들거나 바꾸기 전에 [앱·개발 화면·배포 경계 필수 기준](docs/guides/architecture/build-boundary.md)을 반드시 읽고 적용합니다. 실제 앱 / Storybook / 개발용 preview / 배포 결과물의 책임과 제외 설정을 처음부터 구분합니다.
- 한국어 문서·주석·사용자 문구와 채팅 답변에는 자연스러운 표준 한국어를 사용합니다. 한자·중국어 문자(한자 병기 포함)와 `U+FFFD` 같은 깨진 문자는 어디에도 출력하지 않습니다. 번역 예시, 고유명사와 코드 식별자는 예외입니다.
- 실제로 쓰이지 않는 자조 용어나 비표준 외래어 음사 표현(예: visual을 '시지컬'로 음사한 형태)을 만들지 않습니다. 실제로 통용되는 표준 명칭과 외래어(예: 비주얼)를 그대로 사용합니다.

## 지침과 참고 문서 선택

- 작업 대상 아래에 `AGENTS.md`가 있으면 해당 지침을 함께 적용합니다. 하위 지침은 루트 규칙을 반복하지 않고 해당 영역의 규칙만 보완합니다.
- 기획·IA·작업 분해·착수 판단·진행·재개는 [업무 지침 — AI 작업 진입](docs/workflow/AGENTS.md)에서 요청에 필요한 문서·섹션과 스킬만 선택합니다. 사람용 index.md·usage-guide.md와 전체 workflow 문서를 먼저 읽을 필요는 없습니다.
- 프로젝트 스킬의 공용 원본과 선택 기준은 [스킬 안내](docs/workflow/skills/AGENTS.md)에 있습니다. 특정 AI 도구의 자동 발견·명령 문법은 필수 전제가 아닙니다.
- 현재 작업과 직접 관련 없는 문서를 연쇄적으로 읽지 않습니다. 같은 내용의 Markdown과 HTML이 있으면 Markdown만 읽습니다.
- Archify가 생성한 셀프컨테이너 HTML(`docs/diagrams/*.html`, 수백 KB)은 생성물이라 통째로 읽지 않습니다. 다이어그램 구조를 확인해야 할 때는 같은 이름의 `.workflow.json`을 읽고, 다이어그램 자체는 브라우저로 열어서 확인합니다.
- 브리핑, 교육 자료, 변경 기록과 초안은 그 자료가 작업 대상일 때만 확인합니다.
- `docs/ai/` 요약은 실제 소스만으로 판단하기 어려울 때 다음 표에서 필요한 항목만 읽습니다.

| 작업 | 필요한 요약 |
| --- | --- |
| 서비스 배경·과업 범위·플랫폼별 기술 구성·프로젝트 구조·상태 관리 | `docs/ai/project.md` |
| UI·컴포넌트·스타일 | `docs/ai/ui.md`, 필요 시 `design-tokens.md` |
| 접근성 | `docs/ai/accessibility.md` |
| Figma 구현 | `docs/ai/figma.md`, `ui.md`, `design-tokens.md` |
| Storybook | `docs/ai/storybook.md` |
| Lint·Test·Build | `docs/ai/quality.md` |
| 네트워크·성능 | `docs/ai/performance.md` |
| 인증·외부 입력·보안 | `docs/ai/security.md` |
| 공통 소스·설정 | `docs/ai/common-source.md` |
| 로컬 LLM | `docs/ai/local-llm.md` |

- `docs/common-source/`와 `docs/guides/`는 요약이나 실제 소스만으로 부족한 세부 기준이 있을 때 직접 관련된 문서 하나부터 확인합니다. 예시 코드는 현재 저장소와 비교해 선별 적용합니다.

## 앱 구현 핵심

- `front-end/web/`에서는 Next.js 16 App Router, React 19, TypeScript 6, Tailwind CSS 4와 프로젝트의 shadcn/ui 및 의미 기반 토큰을 사용합니다.
- 앱 환경과 일반 웹 환경은 Bridge로 전달되는 환경 값을 기준으로 판별하며, 화면 너비에 따른 반응형 배치와 앱 실행 환경 판별은 별개의 기준입니다. 앱 환경으로 확인된 경우에만 합의된 Native 기능을 사용하고, Native 기능 실행 지점에서도 사용 가능 여부를 확인합니다. Bridge 값 수신 전의 초기 상태와 일반 웹으로 판별된 상태를 구분하며, 값이 없거나 시간 제한만으로 일반 웹을 확정하지 않습니다. 환경 값의 이름·형식·전달 방식과 Native 기능별 지원 계약은 `TBD`이므로 미정 Bridge command, 전역 객체, handler와 parser를 추측해서 구현하지 않습니다. 클라이언트의 앱 환경 값은 UI와 기능 실행 경로를 선택하는 기준이며 서버 인증·권한 검증을 대신하지 않습니다.
- 공통 CSS 하한은 Safari 15입니다. 최신 CSS 표현보다 핵심 정보, 입력, 이동과 업무 흐름의 동작을 우선하고 필요한 경우 호환 표현으로 대체합니다.
- 디자인도 프로젝트의 shadcn/ui `base-nova` 컴포넌트와 의미 토큰을 기준으로 시작합니다. Figma와 코드는 컴포넌트명·variant·size·의미 토큰명을 공유하고, 기존 구성을 조합해 화면을 만듭니다. 필요한 공통 확장은 디자인·개발이 함께 정하며, 디자인을 별도 체계로 만든 뒤 개발에서 전부 맞추는 방식을 기본으로 삼지 않습니다.
- 화면과 공통 UI를 작성하기 전에 [lounge 디자인 가이드](docs/ai/lounge-design-guide.md)와 해당 Figma 컴포넌트를 확인합니다. [디자인 토큰 기준](docs/ai/design-tokens.md)에 따라 컴포넌트가 책임지는 치수는 사용처가 드러나는 이름으로 정하고 Figma px를 코드의 rem으로 환산합니다.
- 공통 UI에서 사용하는 토큰은 `tokens/lounge/tokens.json`에 둡니다. Figma 컴포넌트와 연결된 값, Tokens Studio 세트, 코드 이름을 대조합니다. `front-end/`에서 `npm run tokens:sync`로 CSS와 Storybook 참조를 생성하고 `npm run tokens:check`로 검사합니다.
- 페이지를 구현할 때 [TLDS 3.0 Components](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=2429-55&m=dev)에서 해당 화면에 쓰이는 컴포넌트의 variant·size·상태를 확인합니다. 기존 feature와 공통 UI의 import·Props·variant를 확인해 먼저 재사용하고, 화면에 필요한 요소나 variant가 빠져 있으면 페이지를 만드는 과정에서 추가하거나 컴포넌트로 추출합니다. 구현 범위는 현재 페이지에서 쓰는 요소와 상태를 기준으로 정하며, 여러 화면에서 쓰는 기본 UI는 `front-end/packages/ui/src/components`에서 관리합니다.
- 화면·Feature 신규 구현과 데이터·상태·주요 UI 영역 확장 전에는 [TSX 가독성과 데이터·로직·UI 분리 기준](docs/guides/frontend/component-structure.md)을 반드시 적용합니다. 긴 고정 데이터·복잡한 처리·큰 UI를 한 파일에 누적하지 않고, 직접 작성한 TSX가 약 200줄을 넘으면 구조 검토와 분리 또는 유지 이유를 작업 기록에 남깁니다. 줄 수는 강제 상한이 아니며 작은 수정에 전체 개편을 추가하지 않습니다.
- 공통 UI, 독립 검수 가치가 있는 Feature 또는 사용자 노출 Screen을 추가하거나 공개 Props·주요 상태·화면 구조를 바꾸면 관련 Storybook 대상도 확인합니다. Storybook을 위해 제품에 필요 없는 Props나 Mock을 추가하지 않습니다.
- 시각·신호·Wi-Fi·배터리 등 기기 상태 표시줄을 모사하는 장식과 자산은 `front-end/web/src/dev/storybook/`의 공통 컴포넌트로 관리하고 Storybook UI 검수에만 사용합니다. 운영 앱의 import·스타일 검색·빌드·배포 결과물에는 개발 전용 소스 제외 기준을 적용하며, 배포 결과물에 장식과 자산이 포함되지 않았는지 확인합니다.
- 세부 앱 규칙과 검증은 해당 앱의 `AGENTS.md`를 따릅니다. 이번 FO 공통 구현 초안에서는 실기기 검증을 완료 조건으로 요구하지 않습니다. 지원 환경 기준은 유지하며 미검증 결과를 검증 완료로 기록하지 않습니다.

## 작업과 편집 방식

- 한 번에 하나의 명확하고 검증 가능한 작업 단위를 완료합니다. 여러 목적이 섞인 요청은 조사, 구현, 검증처럼 확인 가능한 단계로 나눕니다.
- 필요한 범위를 확인한 뒤 수정하며, 같은 파일의 관련 변경은 가능한 한 한 번의 `apply_patch` 또는 실제 다중 편집 호출로 묶습니다.
- 기존 파일 전체를 다시 쓰거나 전체 formatter를 실행하지 말고 요청된 범위와 기존 인코딩·줄바꿈·서식을 보존합니다. 파일 전체 개편이 요청된 경우에만 예외로 합니다.
- 작은 수정마다 같은 파일을 반복해서 읽지 않습니다. 수정 후 영향 범위와 간결한 diff를 한 번 확인합니다.
- 설명과 로그를 길게 출력하지 말고 실제 수정과 검증을 우선합니다. 도구 호출 전에 장문의 추론을 생성하지 않습니다.
- 중단 또는 재시도 뒤에는 현재 파일 상태를 먼저 확인합니다. 같은 편집이 두 번 실패하면 같은 방식의 반복을 멈추고 오류와 대안을 보고합니다.
- 도구 형식 오류, 일반 텍스트로 나온 도구 호출 또는 같은 출력 반복이 발생하면 범위를 줄여 한 번만 다시 시도합니다. 출력 한도를 늘려 우회하지 않습니다.

## Windows PowerShell

- 기본 Shell은 PowerShell 7입니다. 이미 활성화된 Shell 안에서 `pwsh -Command`, `powershell -Command` 또는 `pwsh -File NUL -Command`로 PowerShell을 중첩 실행하지 않습니다.
- `$변수`, 따옴표, 정규식 또는 여러 줄 Script가 포함된 명령을 중첩 Shell 문자열로 감싸지 않습니다. 복잡한 파일 변경은 `Get-Content`·`Set-Content` 문자열 치환 대신 `apply_patch` 또는 승인된 편집 도구를 사용합니다.
- 터미널이 busy 상태로 남거나 quoting·parser 오류가 발생하면 다른 Shell Wrapper로 반복하지 않습니다. 명령을 중단하고 상태를 확인한 뒤 더 작은 직접 명령으로 한 번만 다시 시도합니다.
- `&&`, `||`, CMD의 `2>nul`과 PowerShell 문법을 섞지 않습니다. 명령을 별도로 실행하고 알려진 경로에는 `-LiteralPath`를 우선합니다.

## 검증과 완료 보고

- 편집 후 `git diff --numstat`과 관련 diff를 확인합니다. 파일 대부분이 예상 밖으로 바뀌면 추가 쓰기나 formatter를 중단하고 줄바꿈·인코딩 변동을 조사합니다.
- 완료 전에 `git diff --check`를 실행하고 현재 작업에서 만든 관련 없는 변경이 없는지 확인합니다.
- 앱 변경은 실제 `package.json`에 정의된 script만 사용합니다. 기본 순서는 typecheck, lint, test이며 Story 변경은 Storybook 정적 Build, 통합 영향은 production Build를 추가합니다.
- 검증할 수 없는 환경이나 실행하지 못한 검사가 있으면 완료 보고에 짧게 명시합니다.
- 기존 사용자 변경은 수정하거나 되돌리지 않습니다.
