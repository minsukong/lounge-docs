# 변경 기록

이 문서는 Lounge Front-end 가이드와 AI 참고 문서의 주요 변경 이유와 범위를 기록합니다.

## 기록 방식

- 새로운 변경 내역은 이 안내 바로 아래에 추가합니다.
- 가장 최근 변경 내역이 위에 오도록 날짜 내림차순으로 정리합니다.
- 같은 날짜의 변경은 날짜 제목을 반복하지 않고 하나의 날짜 아래에 작업별 수정 내역을 이어서 기록합니다.
- 저장소를 옮겨도 기록을 유지할 수 있도록 commit hash와 저장소별 식별자는 작성하지 않습니다.
- 변경한 파일 목록만 나열하지 않고 변경 목적, 주요 내용, 미확정 항목과 검증 결과를 함께 기록합니다.
- 같은 작업에서 Markdown과 HTML을 함께 수정했다면 하나의 변경 항목으로 기록합니다.

## 2026-12-14

### IA 추적과 업무 지침 간소화

- 목적: 기획서·IA의 빈칸과 불일치가 많은 상황에서 FE 진행을 IA 화면 ID 기준으로 추적하고, 실제로 쓰이지 않던 문서 절차를 줄였습니다.
- IA 추적: `Screens/` Story에 `parameters.ia`(IA 화면 ID 또는 `{ pending }`)를 달고, web 테스트(`src/dev/ia/ia-coverage.test.ts`)가 누락·오타를 잡습니다. Storybook `검수/IA 진행률`과 `docs/workflow/scripts/ia_progress.py`가 만드는 progress의 IA v0.8 화면별 표로 진행을 봅니다. IA v0.2 기준 Phase 후보 표는 제거했습니다.
- IA 원본: 기준 탭을 `TO-BE  FO_APPWEB`(gid 146066869)으로, WBS 링크를 31주차 시트로 바꿨습니다. `refresh_ia.py`가 FO APP/WEB의 진행 열(기능 설명·기획 담당·리뷰·화면설계·디자인·F/E·B/E·설계예정일·비고)도 담게 했습니다. 원본 XLSX는 `docs/workflow/documents/`에 두고 git에서 제외합니다.
- GAP 기록: `docs/workflow/gaps/`를 새로 만들어 기획·IA 문제(회원 10건, 공통 3건, IA·기획 운영 5건)를 기록합니다.
- 스킬·카드: 스킬을 9개에서 6개로 줄였습니다(spec·tickets·ready → lounge-card, impact → lounge-implement의 영향 체크). 명세 양식을 없애고 작업 카드를 기능 묶음(IA 분류)당 한 장으로 줄였으며 첫 카드 TASK-MEM을 만들었습니다.
- 정리: 선행 개발 범위 안내(`available-work.html`)와 초기 적용 보고서(`implementation-report.md`)는 현재 상황과 맞지 않아 삭제했습니다. 시맨틱 제목은 `Heading` 컴포넌트로 그리도록 바꿔 ui 린트 오류 8개를 없앴고, 탭은 공통 `Tabs` 하나를 쓰는 기준을 ui.md에 적었습니다. project.md에 현재 진행 상황(API·Native 담당·오픈 목표)을 추가했습니다.
- 검증: web 테스트 126개, ui 테스트 860개, ui 린트, Storybook 빌드, `validate_workflow.py`, `ia_progress.py --check` 통과. 실기기는 미검증입니다.

## 2026-12-08

### 확정 가이드와 로컬 검수 안내 정리

- 정식 HTML과 내용이 겹치는 브라우저 지원·Storybook·성능·보안 초안 4개를 정리했습니다. AI 성능 안내는 [정식 성능 가이드](guides/performance/index.html)를 참조합니다.
- 예전 공개 검수 경로 안내를 [로컬 빌드 절차](../front-end/web/BUILD.md#정적-검수-빌드)로 정리하고, Figma 변수 상태를 [공통 UI 카드](workflow/tasks/phase-0-lounge-ui.md)에 모았습니다.

### IA·WBS 원본 링크와 작업 현황 갱신

- [IA·WBS 기준](workflow/ia-baseline.md)에 현행 Google Drive 링크와 교체 절차를 모았습니다. 로컬 검토 백업에 의존하던 링크와 검사 경로를 정리했습니다.
- Drive의 최신 FO IA 원본으로 305행을 다시 대조하고, WBS Schedule의 계획일과 비고를 확인했습니다. [공통 UI·앱 재구성 카드](workflow/tasks/phase-0-lounge-ui.md)에 빌드·브라우저 검증 및 Figma 변수 후속 반영을 기록했습니다.

### lounge 토큰 운영과 디자인 가이드 이름 통일

- [lounge 토큰 기준](ai/design-tokens.md)을 공통 UI와 Figma 작업 지침에 연결했습니다. Figma의 px와 코드·Tokens Studio의 rem 환산, 사용처가 드러나는 이름, 변경 검수 순서를 문서화했습니다.
- 테스트 테마를 lounge 색상과 컴포넌트 치수로 교체하고 CSS와 Storybook 참조를 다시 생성했습니다. 디자인 가이드 Markdown·HTML·이미지 경로와 검색을 `lounge` 명칭으로 정리했습니다.

### lounge Figma 디자인 가이드 정리

- Design Guide 초안 81쪽을 [AI용 Markdown](ai/lounge-design-guide.md)과 [사람용 HTML](guides/ui/lounge-design-guide.html)로 정리했습니다. 컴포넌트 70종을 역할별로 찾아 원본 프레임으로 이동할 수 있으며, 모바일 구조도와 원본 이미지 3장을 추가했습니다.
- Figma의 버튼·입력 규격, 브랜드 색, Pretendard를 현재 Nova 공통 UI와 대조했습니다. 실제 공통 코드에 적용할 값과 범위는 디자인 인계 과정에서 확인합니다.
- Markdown·HTML의 링크와 예시 이미지, 문서 검색 섹션 7개, 데스크톱과 모바일 너비의 표시를 검증했습니다.

### FO IA v0.8 및 WBS v4.0 문서 반영

- FO APP/WEB 통합 IA와 판매채널·PO/PO-K·OO/OO-K 시트로 화면 기준을 갱신했습니다. 시트·행·구현 표시를 추출하고 ID 공백·중복을 원본 위치와 연결했습니다.
- 작업 카드·프로젝트 가이드·진행/결정 기록에 WBS 근거를 연결했습니다. PO의 우리 FE 범위 및 실적 제외, OO·OO-K와 대시보드의 WBS 작업, 디자인 인계·실API·통합검증의 계획을 당시 팀 공유 문서에 정리했습니다. 현행 대조 결과는 [IA·WBS 기준](workflow/ia-baseline.md#확인한-wbs-계획)에서 확인합니다.
- IA 원본을 대조할 수 있도록 문서 검증 명령에 XLSX 입력을 추가했습니다. 과거 일정 산정은 작성 당시 가정을 보존합니다.

## 2026-10-27

### 공식 shadcn 기본값으로 소스 전환

- 사용자 후속 승인으로 문서 단계의 코드 반영 유예를 해제했습니다. 공통 컴포넌트 10종을 공식 base-nova로, 의미 테마를 공식 neutral light·dark 31개와 radius 7단계로 맞췄습니다. 이전 Figma 팔레트·샘플 토큰·원시 색상 생성기·lounge-* CSS와 전용 색상표는 삭제했습니다.
- 토큰 JSON 단일 원본과 생성·최신 검사·생성기 테스트를 구성하고 Storybook 색상표·버튼 종류·크기·포털 테마를 갱신했습니다. 실행 코드의 사용자 동작과 지원 환경을 위한 최소 scroll·Safe Area·색상 fallback을 유지했습니다.
- 디자인 공유 문서와 개발 지침·결정·작업 카드를 실제 기본값에 맞췄습니다. DEC-014가 코드 반영 유예를 대체하며 이전 색상 작업은 Superseded입니다. 토큰 테스트 3개·공통 UI 행동 테스트 4개, 두 workspace 타입·린트, Storybook(31 Story)·운영 빌드·단독 실행 검사를 통과했습니다. Chromium에서 기본 크기·dark 팝업·포커스 복귀와 대표 320px 화면을 확인했습니다. Safari 15·실기기·Figma 시각 일치는 미검증이며 세부 결과는 [작업 카드](workflow/tasks/phase-0-shadcn-defaults.md)에 기록합니다. 디자인 Figma·API·인증·Bridge·배포는 변경하지 않습니다.

### shadcn 기반 디자인으로 작업 기준 전환

- 디자인도 프로젝트의 shadcn/ui `base-nova`를 출발점으로 컴포넌트명·variant·size·의미 토큰명을 공유하고 기존 구성을 조합하도록 기준을 명시했습니다. 필요한 확장은 디자인·개발이 함께 정합니다. `base`의 동작 기반과 `nova`의 외형 스타일을 구분했습니다.
- 루트 지침, project·UI·Figma·토큰 AI 요약, Front-End·토큰·React Code Exports·Storybook·브리핑 가이드를 갱신했습니다. 기존 자체 디자인을 별도 체계로 만들고 개발에서 전부 맞추는 접근 대신 공유 기준을 사용하며, 디자인 전달 문서 `work/design_tobe.md`를 연결했습니다. DEC-013에 결정 근거와 적용 경계를 기록했습니다.
- 이번에는 문서와 문서 검색 색인만 변경합니다. `front-end/`의 코드·스타일·토큰·설정·Story는 보존하고 디자인 확정 후 별도 작업에서 반영합니다. 현재 neutral 초안을 최종 디자인으로 승인하지 않으며 브랜드 매핑·폰트·수치·추가 variant·dark 범위는 미확정입니다. 과거 완료·검증 이력은 소급 수정하지 않았습니다.
- 검증: 변경 문서의 저장 내용·로컬 링크·인코딩·공백과 HTML 구조, Markdown·HTML 대응 및 검색 색인 생성을 확인했습니다. front-end 소스·설정의 전후 해시는 동일합니다. workflow 검사는 수정 전후 모두 기존 IA 원본 6개의 추출 해시 불일치가 남아 전체 통과하지 못했습니다. 앱 테스트·빌드·실기기와 디자인 시각 비교는 실행하지 않았습니다.

## 2026-10-23

### WebView·website 단일 웹 애플리케이션 통합

- 분리돼 있던 `front-end/webview/`와 `front-end/website/`를 브라우저와 Flutter 앱 내부 WebView에서 함께 실행되는 단일 Next.js 앱 `front-end/web/`(package `lounge-web`)로 통합했습니다. 기준 앱은 superset인 webview였고 `git mv`로 이력을 보존했으며, website의 preview·Story는 같은 FoundationPreview 본문 기반 중복으로 정리했습니다. workspace·실행·빌드 명령은 `dev`/`build`/`build:preview` 단일 체계로 정리했습니다.
- `packages/ui`는 실제 소비자(앱 import, 패키지 기준 Storybook, 토큰 생성 출력 경로)와 디자인 시스템·앱 경계를 근거로 독립 패키지를 유지했습니다. Storybook Story 수집 경로와 alias, 공용 패키징 스크립트의 앱 이름 검사를 새 구조에 맞췄습니다.
- 화면 너비 반응형 배치와 앱 환경 판별을 별개 기준으로 두고, Bridge 환경 값 기준 판별·Native 기능 사용 원칙을 루트·front-end·앱 AGENTS.md와 project.md에 반영했습니다. 환경 값과 Native 기능 계약은 TBD(DEC-005)로 남기고 Bridge 코드는 구현하지 않았습니다.
- 문서: project.md·build-boundary(md/html)·architecture/index.html·storybook/quality/common-source 요약·workflow README/index/usage-guide/task-card/available-work.html·lounge-implement 스킬·frontend-internal 다이어그램의 위치 표기를 갱신했습니다. 결정 기록에 DEC-012를 추가하고 progress.md에 TASK-P0-WEB-INTEGRATION-001(Done)를 연결했습니다. 과거 카드·검증 기록은 소급 수정하지 않았습니다.
- 검증: 두 workspace 타입·린트, packages/ui 폼 테스트 2개(web 앱 테스트 파일 없음은 미검증으로 기록), Storybook 정적 빌드 34 Story 수집, production 빌드 후 `dist/runtime/` 단독 실행(홈·CSS 200, `/preview` 404), 운영 결과물 개발 파일 0건, `build:preview` 4화면 생성을 확인했습니다. 브라우저·실기기와 Bridge 환경 판별은 미검증·미구현입니다.

- Codex 후속 검수에서 남은 구조도·두 앱 표현·검수 문구와 제품 metadata를 보완했습니다. 토큰 검사의 Windows 줄바꿈 오탐을 수정했고 토큰 값은 보존했습니다. 타입·린트·폼 테스트 2개·Storybook·운영/preview 빌드·결과물 단독 실행을 재확인하고, 브라우저 부분 검수·문서 검사 결과와 미검증 범위를 [통합 카드](workflow/tasks/phase-0-web-integration.md#codex-후속-검수와-보완)에 기록했습니다.

## 2026-10-19

### Figma 색상 export와 공통 CSS 팔레트 연결

- 사용자가 제공한 light·dark 색상 export를 수정 없이 보존하고, 변환 스크립트로 공통 CSS 변수·Tailwind 색상·개발 색상표를 생성하도록 연결했습니다. 기존 색상표의 Gray 400·Blue 500·Blue 600을 최신 값으로 반영하고 Dim 투명도도 표시합니다. 현재 두 모드의 표시 색상은 같고 dark 원본을 나중에 독립적으로 갱신할 수 있습니다.
- 의미 토큰은 원시 색상만으로 추측하지 않고 기존 neutral 초안을 유지합니다. 폰트·간격·라운드는 이번 파일에 없으며 디자인 토큰·CSS 전체 완료는 아닙니다. 작업 범위와 남은 연결은 phase-0-color-tokens 카드에 기록했습니다.
- 검증: 원본 바이트·파생 일치·투명도, dark 변경 독립성·잘못된 alpha 거부·변경 감지, 세 workspace 타입·린트, 공통 폼 테스트 2개, Storybook·두 앱 운영 빌드·패키징과 브라우저의 두 모드 색상표를 확인했습니다. 앱 화면 테스트는 파일이 없으며 Figma 화면 비교·모바일·실기기 검증은 미실행입니다. Storybook 기존 번들 경고는 남아 있습니다.


### 워크플로의 구축 전 안내와 현재 구현 상태 정리

- 사용법·선행 개발 안내·결정 기록·작업 카드 예시·구현 스킬의 앱 생성 전 설명을 두 앱·공통 UI·npm workspace 구조에 맞췄습니다. 홈페이지 공통 기반의 확정 범위와 미정인 업무 기능 공유·PO/OO 범위를 구분했습니다.
- 사람용 Markdown·HTML의 현재 상태를 맞추고, 적용 보고서는 도입 당시 이력임을 명시했습니다. 기존 IA 추출 수치는 원본 해시 불일치가 해소되기 전 최신 대조 결과로 사용하지 않도록 안내했습니다. IA 원본·파생 목록·과거 검증 기록은 보존했습니다.
- 문서 링크·HTML 구조·인코딩·공백과 실제 package의 경로·명령을 확인했습니다. 앱 소스·테스트·빌드는 이번 문서 정리에서 변경하거나 재실행하지 않았습니다. 전체 workflow 검사는 기존 IA 원본 6개의 추출 해시 불일치로 통과하지 못했습니다.


### 업무 스킬과 docs 개발 기준 연결

- 공용 스킬 9개 본문에 작업 조건·직접 문서 링크·판단 항목을 추가했습니다. 기획·명세·작업 분해·착수 판단·API·Bridge·영향 분석·구현·리뷰에서 프로젝트·UI·토큰·접근성·네트워크·보안·WebView·품질·Storybook 기준을 필요한 범위에 적용하도록 연결했습니다.
- workflow 공통 지침·스킬 안내·작업 기준과 카드·명세 양식에 문서 선택, 참고 구현과 실제 소스·승인 계약의 구분, 적용 기준과 완료 조건·검증 결과의 연결을 반영했습니다. 내보낸 스킬의 상대 링크는 문서 저장소의 공용 원본 위치를 기준으로 해석하도록 명시했습니다. 이번 변경에서 업무 정책이나 API·Bridge 계약을 확정하지 않았습니다.
- 검증: 추가한 상대 링크 대상, 스킬 메타데이터, 인코딩·공백을 확인했습니다. workflow 검사에서 IA 6개 원본과 기존 추출 해시의 불일치가 확인되어 전체 검사는 통과하지 못했습니다. IA 원본·추출 목록은 이번 변경에서 수정하지 않았습니다. skill-creator 개별 검증기는 실행 환경의 PyYAML 부재로 실행하지 못해 workflow 검사의 메타데이터 검증으로 보완했습니다.

## 2026-10-14

### 빌드 시나리오 다이어그램을 현재 워크스페이스 기준으로 갱신

- `docs/diagrams/build-scenario-webview.*`가 2026-09-28 시점의 "초기화 전 가상 시나리오"에 머물러 실제 구성과 어긋난 것을 바로잡았습니다. 기준 원본인 workflow JSON에 npm workspace 세 단위와 공통 UI 패키지, `postbuild` 런타임 패키징, `build:preview` 정적 경로·GitHub Pages 갈래를 반영하고, 실제 exit code가 확인된 노드만 `PASS`로 표시했습니다. 배포 대상과 API 통합 검사, 실기기 검증은 계속 TBD로 남겼습니다.
- 인터랙티브 HTML은 Archify 생성물이라 새 노드까지 되살릴 수 없어, 노드 문구·상태 태그·안내 카드와 `index.html` 설명만 현재 사실로 사후 반영했습니다. 새 단계가 화면에 나타나려면 Archify 재생성이 필요하며, 이 경계는 `docs/diagrams/README.md`에 기록했습니다.
- `[TBD]_frontend-internal.md`의 공통 UI·Storybook·테스트 위치를 `packages/ui` 기준으로 고르고 의존 방향에 import 경계 규칙을 적었습니다. workflow JSON의 파싱과 노드·연결 참조 정합성은 확인했지만, 다이어그램 표시는 브라우저로 열어 확인하지 않았습니다.

### 홈페이지 테스트 실행 누락 보완

- 홈페이지에 Vitest 실행 명령·jsdom·React 변환·앱 경로 설정과 Testing Library 초기화·정리 설정을 추가했습니다. 루트 workspace 테스트가 홈페이지를 건너뛰던 누락을 보완하고 테스트 도구를 해당 앱의 개발 의존성으로 명시했습니다.
- 홈페이지 화면 테스트는 앱에, 공통 UI 테스트는 공통 패키지에 두며, 현재 홈페이지 테스트가 없다는 사실을 실행 결과와 빌드 안내에 명시했습니다. 테스트가 없을 때 성공 종료하는 것은 테스트 통과로 기록하지 않습니다.
- 검증: 전체 workspace 타입·린트와 루트 테스트 실행을 확인했습니다. 홈페이지와 WebView는 테스트 파일 없음으로 성공 종료했고 공통 UI 폼 테스트 2개는 통과했습니다. 홈페이지 개발 의존성과 잠금 파일의 일치, 공백 검사와 문서 검색 색인 갱신을 확인했습니다. 화면·운영 빌드·공개 preview 재배포는 이번 변경에서 수행하지 않았습니다.


### 공통 UI 테스트 실행 위치와 Next.js 생성 파일 관리 정리

- 공통 폼 행동 테스트를 `packages/ui`로 옮겨 `@lounge/ui` 자체의 동작을 검증하는 통로를 패키지에 두었습니다. 루트 `npm run test`는 테스트가 정의된 workspace만 실행하며, 아직 화면 테스트가 없는 앱은 테스트 없이도 통과합니다. 앱 화면·Native 연동 테스트는 각 앱에 두는 기준으로 정리했습니다.
- `next-env.d.ts`는 Next.js가 생성하는 파일이라는 공식 기준에 따라 Git에서 제외하고, 타입 검사 전에 `next typegen`으로 생성하도록 두 앱의 `typecheck`를 바꿨습니다. `next dev`와 `next build`가 서로 다른 경로를 적어 두어 커밋이 흔들리는 문제를 없앴습니다.
- 검증: 세 workspace 타입·린트 통과, 공통 패키지 폼 테스트 2개 통과, 공통 Storybook 정적 빌드와 두 앱 운영 빌드·패키징, 두 앱 정적 preview 빌드 통과. `next-env.d.ts`를 지운 뒤에도 타입 검사가 통과하는 것을 확인했습니다. 실제 브라우저와 실기기는 이번 범위에 포함하지 않습니다.

### GitHub Pages 임시 preview 공유 구성

- 기존 문서 Pages와 분리한 임시 검수 저장소에 홈페이지·WebView·Storybook의 정적 빌드 결과만 게시하도록 구성했습니다. 앱 소스와 공통 UI의 단일 관리 위치는 유지합니다.
- 두 앱에 별도 `build:preview`와 정적 검수 결과물 경계를 마련하고, preview 빌드에서만 지정한 하위 주소를 링크·정적 자산에 적용하도록 했습니다. 운영 빌드와 서버 런타임 배포는 기존 방식을 사용합니다.
- 앱별 빌드 안내에 검수 주소·명령·결과물 복사 범위와 공통 UI 수정 후 각각 재빌드하는 절차를 기록했습니다. 검증 결과는 배포 확인 후 기록합니다.


### 두 앱 preview 본문 통일과 WebView 헤더 다크모드 추가

- 입력 폼·버튼·배지·다이얼로그·Sheet·여러 줄 입력·화면 상태의 개발용 예제를 `packages/ui/src/dev/`에서 함께 사용하도록 맞췄습니다. WebView의 헤더·하단 탐색과 홈페이지의 헤더·푸터는 각 앱에 유지합니다.
- WebView 헤더에 즉시 전환하는 다크모드 버튼을 추가하고 기존 설정 화면과 연결했습니다. 홈페이지도 같은 테마 전환을 사용하며 문서 루트에 적용해 Portal 다이얼로그·Sheet에도 반영합니다. 설정 저장·Native 테마 연동은 포함하지 않습니다.
- 공통 preview export는 개발 화면에서만 사용하도록 앱 린트·운영 파일 추적·패키징 경계를 보완했습니다. 공통 폼의 기존 행동 테스트는 이전한 개발 예제를 직접 검증합니다.
- 검증: 타입·린트·폼 테스트 2개 통과. 두 앱 운영 빌드와 공통 Storybook 정적 빌드, 브라우저의 동일 본문·헤더 테마 전환·다크 다이얼로그·Escape 닫기를 확인했습니다. 운영 라우트에는 preview가 생성되지 않습니다.

### 공통 UI 실제 이전과 website Next.js·preview 구성

- `front-end/`에 npm workspace와 공용 잠금 파일을 구성하고 WebView의 기본 UI 11종·공통 스타일·유틸리티·공통 Story를 `packages/ui/`로 이전했습니다. 두 앱이 `@lounge/ui/*`와 같은 스타일을 사용하며 앱별 페이지·라우트·지역 상태는 각 앱에 유지합니다.
- website에 기존과 같은 Next.js 16 App Router 기반·기본 오류/로딩·운영 준비 안내와 개발용 `/preview`를 구성했습니다. 공통 UI Storybook에서 두 앱의 화면 Story도 수집하고, 앱과 검수 도구의 Next.js 버전을 동일하게 고정했습니다.
- 두 앱의 파일 추적·CSS 검색·운영 라우트 제외와 공용 standalone 패키징을 실제 구성에 맞췄습니다. README·AGENTS·빌드 안내·프로젝트/스타일/Storybook 요약·구조 가이드와 [작업 기록](workflow/tasks/common-ui-workspaces.md)을 갱신했습니다. 아래 단일 관리 기준 정리 기록은 이전 전 당시 상태를 보존합니다.
- 검증: 세 workspace 타입·린트, 기존 폼 테스트 2개, 공통 Storybook 정적 빌드, 두 앱 운영 빌드·패키징 통과. 배포 결과물 단독 실행에서 홈·CSS 200과 preview 404, 검수 파일 제외를 확인했습니다. 홈페이지 preview의 모바일·데스크톱 표시와 버튼·다이얼로그 동작을 확인했습니다. 실제 서비스 연동·실기기는 이번 범위에 포함하지 않습니다.

### WebView·website 공통 UI 단일 관리와 앱별 빌드 기준 정리

- FO 반응형 홈페이지의 소스 위치를 `front-end/website/`로 정하고 WebView와 동일한 웹 기술 스택을 적용했습니다. 기존 홈페이지는 콘텐츠·서비스 안내의 참고 자료로 연결했습니다.
- 하나의 디자인 시스템을 사용하는 공통 스타일·토큰·기본 컴포넌트와 공통 UI Storybook은 `front-end/packages/ui/`에서 단일 소스로 관리하도록 기준을 정리했습니다. 앱별 중복 수정과 스타일·Props·동작·검수 차이를 방지하고, 페이지·라우트·앱별 레이아웃·Native 연동은 각 앱에 유지합니다.
- 루트·Front-end·앱 지침, 프로젝트 요약·구조 가이드와 [공용 빌드 기준](guides/architecture/build-boundary.md), [WebView 빌드 안내](../front-end/web/BUILD.md), [website 빌드 기준](../front-end/web/BUILD.md)에 공유 범위와 변경 이유를 반영했습니다. 앱별 빌드에 공통 의존성·스타일을 포함하고, CSS 검색·외부 파일 추적·standalone 실행 및 자산 경로·검수 코드 제외를 함께 확인하도록 명시했습니다.
- 공통 패키지 생성·기존 UI와 Storybook 이전·website 앱 구성·실제 빌드 설정 변경은 아직 진행하지 않았습니다. 패키지 연결과 공개 export, 앱별 배포 결과물·실행 경로는 실제 구성 시 검증합니다. 이번 FO 공통 구현 초안의 완료 조건에서는 실기기 검증을 제외합니다.
- 검증: 변경 문서의 내부 링크·HTML 구조·Markdown/HTML 빌드 기준 일치·인코딩·줄바꿈·공백을 확인하고 공식 검색 색인을 갱신했습니다. 앱 코드는 변경하지 않았으며 공통 패키지 이전 후의 빌드·배포 검증은 수행하지 않았습니다.

### AI 협업 Front-End 교육 과정에 고급 트랙(14~16단계) 추가

- 핵심 13단계 수료 후 선택하는 고급 트랙으로 React 렌더링 비용과 성능(14), WebView 실기기 성능 검증(15), 다국어와 번역 경계(16) 단위를 추가했습니다. 공통 완료 기준과 13단계 흐름은 바꾸지 않았습니다.
- 기존 단위의 심화 섹션을 보강했습니다. 06단계에 Client Bundle 전송 비용과 `NEXT_PUBLIC_` 노출 경계, 근거 있는 Code splitting을, 09단계에 동시 변경 충돌의 계약 구분(ETag·If-Match)과 초안 보존을, 11단계에 Source Map 전제, 운영 관찰과 개발 재현의 분리, 로그의 개인정보 기준을 연결했습니다.
- 16단계는 내용을 새로 쓰지 않고 기존 다국어 가이드를 학습 단위로 연결했으며, 교육 과정과 index 내비게이션에 고급 트랙을 연결했습니다. AI 협업 시에는 새 교육 문서를 읽지 않고 `docs/ai/performance.md`의 렌더링 성능 규칙으로 판단합니다.
- 성능 목표 수치, 환경 변수 구성, 충돌 응답 계약, Source Map 보관 정책, 누락 번역 품질 Gate 시점은 제품·배포·API 계약 확정 전까지 TBD로 두었습니다.
- 검증: 변경 문서의 구조·내부 링크·태그 균형·문자를 확인하고 검색 색인을 공식 스크립트로 재생성했습니다. 앱 코드는 변경하지 않았습니다.

## 2026-10-12

### 백엔드 URL 접근 통제 기준을 Front-end·APP 연동 가이드에 반영

- 백엔드 가이드의 서버 접근 검사, Spring 최종 인가, fetch 호출 위치별 책임, 401·403·404 의미와 보호 데이터·공용 캐시 제한을 반영했습니다.
- 세션 예시의 401 권한 부족 표현을 바로잡고 APP Cookie 참고 흐름에서 Next.js 렌더링과 Spring 데이터 검증을 구분했습니다. AI 보안 요약과 계약 검토 항목도 연결했습니다.
- 첫 요청 인증, 직접 호출/Next.js 경유, 쿠키·헤더, 갱신·로그아웃, CSRF 조건, 관리자 배포와 외부 콜백의 실제 방식·값은 TBD입니다. 문서 반영을 합의 또는 실제 연동 완료로 표시하지 않습니다.
- 검증: 변경 범위의 문서 구조·링크·Markdown/HTML 일치·문자·공백·검색 색인을 확인합니다. 앱 소스·배포 설정은 변경하지 않으며 실제 인증·통합 검증은 계약 확정 후 수행합니다.

### TSX 가독성과 책임 분리를 구현·리뷰·카드 기록에 연결

- 화면 TSX의 역할, 데이터·조회·변환·상태/폼·반복 UI·큰 영역별 분리 기준과 기능 가까이의 배치를 공용 가이드로 추가했습니다.
- 약 200줄을 강제 상한이 아닌 구조 검토 신호로 정하고 상태 소유권·의존 방향·Server/Client 및 제품/개발 경계 보존 기준을 명시했습니다.
- 루트·앱 지침, AI UI·프로젝트·로컬 LLM 요약, workflow 진입·구현·리뷰 절차와 카드 양식에서 적용·기록하도록 연결했습니다. 실제 파일 세트는 기능별 필요에 따라 정합니다.
- 검증: 문서 구조·관련 링크·Markdown/HTML 내용 일치·검색 색인·변경 문자 및 diff 확인. 앱 코드는 변경하지 않았으며 앱 실행 검사는 수행하지 않았습니다.

### 앱·개발 화면·배포 경계를 필수 구현 기준으로 연결

- 앱 / Storybook / 개발용 preview / 배포 결과물의 책임, 구현 전 확인과 운영 제외 기준을 공용 가이드로 추가했습니다.
- 루트·Front-end·WebView 지침, 구현 절차와 품질·Storybook 요약, 개발·구조 가이드에서 필수 기준으로 연결했습니다. 현재 착수 안내를 실제 기반 코드와 맞췄습니다.
- WebView의 현재 배포 폴더는 dist/runtime/이며 FO 웹·PO·OO의 구체적인 경로와 설정은 해당 앱 구성 시 정합니다.
- 문서 링크·HTML 구조·검색 색인·변경 diff를 확인합니다. 앱 코드와 빌드 설정은 변경하지 않았으며 앱 실행 검증은 이 문서 작업 범위에 포함하지 않습니다.

## 2026-10-08

### APP IA의 WebView 중심 구현 구분과 파생 자료 갱신

- 사용자 수정 IA를 다시 대조해 APP 업무 화면을 대부분 WebView로 설명하고, Native 잔여 5개 ID를 원본 View·행 기준으로 연결했습니다. 화면 구현 구분과 Native 지원·Bridge 계약은 별도로 유지합니다.
- IA inventory·대조 결과, 화면군·결정 대기·작업 카드·스킬·프로젝트 요약과 APP·Front-End 가이드를 갱신했습니다. 현재 추출 레코드는 550개이며 고유 ID는 APP 193개·WEB 161개입니다.
- APP 상품·일부 사용처와 WEB 이벤트의 ID 공백, 수식 오류, 사용처 중복 ID를 기능 제외로 해석하지 않도록 기록했습니다. 원본 IA와 과거 검증·변경 이력은 보존합니다.
- 검증: 갱신한 17개 파일의 HTML·링크·문자·공백 검사, 공식 추출 도구 실행·재생성 일치, workflow Markdown 27개·IA 레코드 550개·해시 검사와 git diff --check 통과. 원본 IA 파일 해시를 보존했고 검색 색인을 갱신했습니다.


### 구축부터 운영 중 변경까지 문서 적용 맥락 정리

- 업무 지침의 제목·소개·연결 문구를 구축·운영 작업 기준으로 맞추고, 최초 구축·개발·검증·배포 준비와 운영 중 변경·유지 관리를 함께 다루는 범위를 설명했습니다.
- Storybook·브리핑·도구 구성·다이어그램 안내에서 운영만 전제하던 표현을 최초 구성, 작성·검수와 유지 관리의 실제 의미에 맞게 정리했습니다. 운영 환경·보안·배포·담당과 OO 명칭은 유지했습니다. 과거 변경 이력과 원본 IA는 보존합니다.
- 검증: 변경한 32개 문서의 추가 링크·HTML 구조·문자·공백과 섹션 수 확인 통과. workflow Markdown 27개와 IA 레코드 587개 검사 통과, 검색 색인은 40개 문서·398개 섹션으로 갱신했습니다.


### workflow와 실행 스킬의 진입 링크 보강

- 루트·docs·Front-end 안내와 주요 개발 가이드에 기술 기준, workflow의 작업 절차, skills의 실행 방법을 구분하는 설명과 진입 링크를 추가했습니다. workflow 첫 화면에서 현재 작업 가능 범위와 공용 스킬의 선택·출처를 바로 찾도록 연결했습니다.
- 현재 작업 가능 범위 HTML을 문서 검색 대상에 추가했습니다. 실행 규칙과 기술·업무 계약은 변경하지 않았습니다.
- 검증: 추가 링크·HTML 구조·문자 검사와 검색 생성 스크립트 문법 검사 통과, workflow Markdown 27개·IA 레코드 587개 검사 통과. 검색 색인은 40개 문서·398개 섹션으로 갱신했습니다.


### 웹 영역 명칭과 구현 위치의 전체 대조

- 웹 소스는 front-end/, 앱 WebView는 front-end/webview/로 유지하고 Flutter Native 소스만 별도 위치로 구분했습니다. FO 웹(PC WEB·반응형 홈페이지)·PO(파트너오피스)·OO(현장운영시스템)를 IA 기준으로 구분하고 AS-IS 홈페이지는 FO 웹의 참고 자료로 연결했습니다.
- 루트·하위 지침·프로젝트 요약·구조 가이드·작업 가능 범위·workflow·다이어그램 원본의 명칭과 설명을 대조했습니다. 예전 보고서의 구현 위치 미정 설명은 현재 결정으로 갱신했고, 산정 가정과 현재 확정 구조를 구분했습니다. 하위 폴더·스택·공유 범위와 계약 미정은 임의 확정하지 않았습니다.
- 검증: 변경 문서 25개의 추가 내용에서 HTML 구조·상대 링크·문자·공백 신규 오류 없음, workflow Markdown 27개·IA 레코드 587개 검사 통과, 검색 색인 39개 문서·390개 섹션 갱신, git diff --check 통과. 앱 Build는 제품 코드 미구현으로 미실행이며 브라우저 화면 검수는 미실행입니다.
- 아래 이전 기록은 당시 변경 이력입니다. 과거의 참고용 골격·별도 웹 소스 위치 설명은 현재 운영 기준이 아니며 위의 구현 위치를 따릅니다.


### Front-end 구현 위치를 lounge-docs의 front-end/로 확정

- 문서 전반에 적혀 있던 "front-end/는 참고 골격, 실제 소스는 별도 저장소" 기준을 Front-end는 이 저장소 `front-end/`에서 구현하는 기준으로 바꿨습니다. WebView 화면은 `front-end/webview/`, 향후 반응형 웹은 `front-end/` 아래에 두고, Flutter Native 앱만 별도 위치로 남겼습니다.
- 루트와 docs의 README·AGENTS.md, `front-end/`와 `front-end/webview/`의 README·AGENTS.md, `docs/ai/project.md`, 저장소 구조·Front-End·APP·브리핑 가이드의 구조 설명과 트리 주석을 같은 기준으로 맞췄습니다. `docs/workflow/`의 운영 기준·사용법·AI 진입·작업 카드 양식·lounge-implement 스킬에서도 "실제 코드 저장소" 표현을 `front-end/` 기준으로 바꿨습니다.
- DEC-001을 Confirmed로 바꾸고 결정 근거를 기록했습니다. `front-end/webview/`의 package·설정, 패키지 관리 도구와 설치 버전, 반응형 웹의 공유 범위와 Flutter Native 연결·검증 환경는 여전히 미정입니다.
- `docs/workflow/available-work.html`의 새 저장소 제안과 3장 구성을 실제 저장소 구조에 맞게 다시 쓰고, 사람이 읽는 안내 기준으로 문체를 정리했습니다.
- 검증: 워크플로 Markdown 27개·IA 레코드 587개 검사 통과, 검색 색인 재생성(39개 문서·390개 섹션), HTML 태그와 내부 링크 확인. 앱 Build와 브라우저 화면 확인은 `front-end/webview/`에 아직 package가 없어 미실행입니다.

## 2026-10-07

### 개발 가이드와 업무 지침 구분 및 AI 진입 안내 정리

- 루트·docs 목록에서 업무 지침을 개발 참고 가이드와 분리하고, workflow 문서 제목·HTML 표시·링크 명칭을 업무 지침으로 맞췄습니다.
- AI 진입 지침에 최소 실행 기준과 요청별 문서·섹션·스킬 경로를 정리했습니다. 사람용 설명 전체를 먼저 읽지 않으며 적용 지침과 선택한 스킬의 필수 읽기는 유지합니다.
- 기존 결정·계약·Ready·IA 후보의 내용과 상태는 변경하지 않습니다. 문서 정리만으로 실제 AI 수행·제품 동작을 검증한 것은 아닙니다.
- 검증: Markdown 27개·IA 레코드 587개 검사, HTML 구조·링크·Markdown 섹션 일치, 업무 지침 제목의 검색 색인 11개와 AI 요청 경로 13개를 확인했습니다. 브라우저의 로컬 파일 접근 제한으로 화면 확인은 미실행입니다.

### 워크플로 안내와 운영 문서를 docs/workflow로 통합

- guides/workflow의 Markdown·HTML·스타일을 docs/workflow로 이동하고, 업무 지침 문서의 역할과 결정·계약·명세·작업 카드·진행 현황의 연결을 정리했습니다.
- docs 진입 안내·영역 지침·사용 가이드·검사 스크립트·검색 색인 생성 경로를 새 위치에 맞췄습니다. 사용 가이드의 오래된 work/ 스킬 원본 문구도 정정했습니다.
- 기존 결정·IA 후보·IA 원본·공용 스킬 내용은 유지합니다. 실제 정책·계약·개발 착수 상태는 새로 확정하지 않습니다.
- 검증: 워크플로 Markdown 27개·IA 레코드 587개 검사, HTML 구조·내부 링크·자산과 Markdown 섹션 일치, 검색 색인 재생성(39개 문서·390개 섹션 및 워크플로 11개 검색 결과), IA 원본 11개 파일 해시 보존을 확인했습니다.

## 2026-10-06

### 팀 운영 원본을 docs/workflow로 통합

- work/workflow의 운영 문서와 스크립트, work/skills의 공용 스킬을 docs/workflow로 이동했습니다. IA 원본과 검토 자료는 work에 유지합니다.
- 루트와 영역 안내, 내부 링크, IA 입력·생성 경로, 검사와 선택적 내보내기 설정, 사람용 Markdown·HTML을 새 구조에 맞췄습니다.
- 정책·계약·제품 구현 범위는 변경하지 않습니다. 이동 후 Markdown 27개·IA 레코드 587개 검사, 원본 11개 파일의 해시 보존, IA 파생 결과 일치, 네 가지 내보내기의 미리보기·재실행·사용자 변경 보호, HTML 링크 검사를 통과했습니다.


### 사람이 읽는 팀 공용 워크플로 가이드 추가

- Markdown 원본과 HTML에 파일별 생성 이유·관리 시점, 공용 스킬 9개, Ready와 실제 사용 흐름을 정리했습니다.
- 공통 스타일과 자동 메뉴를 사용하고 가이드 목록과 검색에 연결했습니다. 운영 원본과 IA는 변경하지 않습니다.
- 정책·계약의 미정 사항과 문서 검사·제품 검증의 차이를 명시했습니다.

## 2026-09-30

### HTML 공용 발표자 모드 추가

- 브리핑 HTML에서 공통으로 사용할 수 있는 발표자 패널 스타일과 실행 코드를 `docs/assets/style/briefing-presenter.css`, `docs/assets/js/briefing-presenter.js`에 추가했습니다.
- 공용 실행 코드와 문서별 발표 노트를 분리해, 각 문서는 `window.LoungeBriefingPresenterConfig`에 섹션별 핵심 문장·주의 표현·확인 질문만 정의하도록 구성했습니다.
- `Ctrl + Shift + .`와 `/briefing`, URL의 `?briefing=1`, `Esc` 종료, 현재 섹션 자동 감지, 이전·다음 이동과 인쇄 제외 동작을 공통으로 제공합니다.
- `docs/README.md`에 공통 자산 연결 순서와 문서별 노트 설정 방법을 기록했습니다.
- 검증: 공통 JavaScript 문법, CSS 괄호, HTML 자산 경로, 문서 섹션과 노트 수 일치 및 `git diff --check`를 확인했습니다.

## 2026-09-28

### 앱 골격 위치 재배치(`front-end/webview`)와 저장소 구조 명시

- WebView 애플리케이션 폴더명을 `apps/app-webview`에서 `webview`로 통일하던 중 `apps/` 폴더를 없애고 골격을 `front-end/webview`로 이동해, 관련 경로·구조도를 함께 반영했습니다.
- 이 저장소는 문서·디자인 토큰과 참고용 앱 골격(`front-end/webview/`)을 함께 두는 구조이며, 실제 WebView·Flutter 애플리케이션의 소스·빌드·배포는 각자 별도 저장소에서 관리한다는 점을 구조 문서에 명시했습니다.
- `docs/ai/project.md`, `docs/guides/architecture/index.html`, 루트·docs README·AGENTS.md, `front-end/webview/` 자기 설명문에 참고 골격과 별도 저장소 문구를 보강했습니다.
- 문서 검색 색인(`search-data.js`)은 가이드 반영 후 공식 스크립트로 재생성합니다.
- 검증: `git diff --check` 통과, 토큰 치환이 줄바꿈·인코딩을 보존하는지 파일별로 확인했습니다.

### `apps/` 경로 참조 잔여분 정리

- `apps/` 폴더 삭제와 `front-end/webview` 이동 이후 가이드에 남아 있던 오래된 경로 참조를 실제 구조에 맞게 통일했습니다.
- 저장소 구조 기준, APP 개발 표준, Front-End 개발 가이드의 저장소 구조 트리와 애플리케이션 범위 표를 `front-end/`(webview) 구조로 갱신했고, `apps/mobile` 참조는 "Flutter Native 앱(별도 저장소)" 기준으로 바꿨습니다.
- 구조 기준의 Workspace·의존성 항목에 Flutter Native 앱이 별도 저장소에서 관리된다는 기준을 반영하고, Directory 책임 표에 `front-end`와 `tokens` 영역을 정리했습니다.
- Briefing·발표 자료, i18n, Lint, Storybook, 접근성, React Code Exports, 다이어그램 안내와 `docs/common-source/` 묶음의 `apps/webview` 참조를 `front-end/webview`로 교체했습니다.
- `docs/AGENTS.md`의 "실제 애플리케이션 코드는 `apps/`에 둔다" 문구를 참고 골격과 별도 저장소 기준으로 바로잡았습니다.
- 가이드 반영 후 문서 검색 색인(`search-data.js`)을 공식 스크립트(`node docs/search/build-search-index.mjs`)로 재생성했습니다.
- 검증: 가이드와 검색 색인에 잔여 `apps/` 참조가 없음을 검사하고, 과거 변경 기록의 `apps/` 표기는 역사이므로 그대로 유지했습니다.

## 2026-09-18

### Flutter 카드 스캔 기술 가이드 추가

- 실제 Flutter 프로젝트의 Provider, 화면, Router, Android·iOS 설정과 잠금 파일을 기준으로 [`Flutter 카드 스캔 기술 가이드`](guides/platform/webview/card_scan.html)를 추가했습니다.
- `flutter_card_scanner_plus 0.1.2`의 설치 소스와 공식 문서를 대조해 OCR 처리, 완료 조건, 결과 필드, 지원 카드, 카메라 권한과 플랫폼 최소 버전을 정리했습니다.
- 전체 카드 번호의 로그·일반 저장소 보관 금지, CVV 제외, 화면 캡처 방지 미구현과 PCI DSS 책임 경계를 현재 구현과 권장사항으로 구분했습니다.
- 현재 Flutter Route와 결과 화면은 개발 확인용 임시 구현으로 구분하고, 최종 방향을 WebView 요청 → Native Scanner 실행 → 기존 WebView 복귀·카드정보 반환 흐름으로 명시했습니다. 구체적인 Bridge Method, 요청 ID, Payload와 오류 계약은 `TBD`로 남겼습니다.
- 검증: HTML 구조와 공통 자산 경로, 코드 블록 Highlight Markup, Mermaid 접근성 설명, Prettier, 임시 검색 색인 생성과 로컬 브라우저 렌더링을 확인했습니다.

## 2026-09-17

### 빌드·API 검증 시나리오와 다이어그램 상호작용 정리

설계 단계의 가상 화면이 실제 검증 완료 상태처럼 보이지 않도록 현재 상태와 향후 검증 방식을 분리하고, 다이어그램의 연결 관계를 더 쉽게 탐색할 수 있도록 개선했습니다.

- **현재 상태:** `apps/app-webview`에는 아직 `package.json`과 실제 구현 소스가 없습니다. 빌드 명령과 API 통신은 실행할 수 없으므로 모든 검증 항목을 `TBD` 또는 `NOT RUN`으로 표시했습니다.
- **검증 범위:** 실제 파일, import와 의존 관계를 확인하는 **정적 구조 검증**과 빌드 명령, 품질 검사 또는 API 요청을 직접 실행하는 **실행 검증**을 구분했습니다. 코드 연결이 있다는 사실만으로 실행 성공을 판단하지 않습니다.
- **다이어그램 구성:** 빌드 흐름을 `SOURCE → COMPILE → OUTPUT → VERIFY → RESULT → DEPLOY`로 정리했습니다. `VERIFY`에는 typecheck, lint, test, Storybook 정적 빌드, 제품 빌드와 승인된 API 통합 테스트 후보를 배치했습니다. `RESULT`에는 종료 코드, 요약 로그, 응답 상태와 실행 시각을 수집하는 구조를 표시했습니다.
- **향후 결과 연동:** 실제 프로젝트 또는 CI가 만든 결과를 얇은 어댑터로 읽어 관련 노드와 연결에 `PASS`, `FAIL`, `SKIP`, `NOT RUN`을 표시하는 방향을 문서화했습니다. API 검증은 승인된 계약, 테스트 주소와 인증 조건이 있을 때만 수행합니다.
- **연결 관계 강조:** 노드를 선택하면 선택한 노드, 직접 연결된 노드와 그 사이 화살표가 함께 강조됩니다. 관계없는 항목은 흐리게 표시되며, 같은 노드나 배경을 다시 선택하면 강조가 해제됩니다. 이 동작을 향후 Archify HTML 산출물의 공통 기준으로 추가했습니다.
- **기존 화면 정리:** 테마 저장 키를 `archify-theme`으로 통일하고 React 19, 빌드 설정과 `.storybook/` 노드의 표현을 미확정 상태에 맞게 정리했습니다. 잘못 닫힌 HTML 구조도 바로잡았습니다.
- **관련 문서:** `docs/diagrams/README.md`, `docs/diagrams/index.html`과 `[TBD]_api-layers.md`에도 같은 판단 기준을 반영했습니다.
- **검증 결과:** 23개 노드와 21개 연결에 중복이나 끊어진 참조가 없으며 HTML 구조, 인라인 JavaScript 문법과 Git 공백 검사를 통과했습니다. 실제 빌드와 API 테스트는 실행 가능한 소스와 환경이 없어 수행하지 않았습니다.

## 2026-09-15

### NInfer(Docker) 256K 컨텍스트 옵션 추가

- [`react_code_exports.html`](guides/ui/react_code_exports.html)의 로컬 LLM 섹션에 Ollama(64K)와 함께 NInfer(Docker, 256K)를 병행 실행 옵션으로 추가했습니다.
- Ollama는 64K 컨텍스트에서 안정적으로 동작하지만 128K 이상으로 확장 시 RTX 4090 24GB VRAM 한계로 응답 속도가 크게 떨어지는 한계를 명시했습니다.
- NInfer는 WSL2 + Docker Desktop에서 RTX 4090 전용 포크(`sergiuszm/ninfer-4090`, `rtx4090-port` 브랜치)를 실행하여 256K 컨텍스트를 고속 처리합니다. MTP 스펙케줄과 `rk4v4-e8` KV 양자화 설정을 포함합니다.
- Cline에서 NInfer는 OpenAI Compatible Provider로 연결하며(Base URL: `http://127.0.0.1:8080/v1`, Model: `qwen3.8-27b`, Context: 262144), Ollama(포트 11434)와 NInfer(포트 8080)가 동시에 실행되어 작업 규모에 따라 전환할 수 있습니다.
- 성능 비교표, 테스트 결과(Ollama 64K / NInfer 256K 분리)와 개발 PC 권장 사양에 256K 확장 행을 추가했습니다.
- 검증: HTML 구조, 섹션 번호 연속성(5.1~5.9), 코드 블록과 테이블 마크업, 기존 Ollama 내용 보존 여부를 확인했습니다.

## 2026-09-09

### 앱 소스 상위 경로와 Flutter·WebView 역할 기준 정리

- 애플리케이션 소스의 상위 경로를 `apps/`로 정의하고 Flutter Native는 `apps/mobile/`, WebView Front-end는 `apps/app-webview/`에서 관리하도록 저장소 지침과 가이드의 상위 구조 설명을 통일했습니다.
- 저장소 구조를 설명하는 문장과 흐름에서는 `apps/`를 사용하고, Next.js·TypeScript·Storybook 등 WebView 구현을 직접 가리키는 경로는 `apps/app-webview/`로 유지했습니다.
- 두 애플리케이션은 담당자별로 Toolchain, Build, Test와 배포 범위를 각각 관리하며, Front-end의 기본 구현 범위는 `apps/app-webview/`, `apps/mobile/`은 별도 앱 개발자 책임임을 명확히 했습니다. `docs/`는 어느 애플리케이션의 제품 Bundle이나 Build 입력에도 포함하지 않습니다.
- 검증: 변경된 Markdown과 HTML의 경로 표현을 다시 검색하고 `git diff --check`로 공백 오류와 관련 없는 전체 파일 변동이 없는지 확인했습니다.

## 2026-09-04

### 접근성 AI 요약 문서 완성

- UI 접근성 준수 가이드의 핵심 판단 기준을 AI 코딩용 요약으로 정리해 [`docs/ai/accessibility.md`](ai/accessibility.md)를 완성했습니다. 기본 원칙(WCAG 2.1 AA, HTML 원어 우선, ARIA 4개 규칙), 색상 대비, 키보드 접근성, 스크린 리더·ARIA, 폼, Dialog·오버레이, 모션, 터치·반응형과 자동화 검사를 다룹니다.
- 같은 폴더의 `accessibility.html`은 Markdown 본문을 렌더링하는 기존 재사용 뷰이며, 저장소 루트 `AGENTS.md`의 작업별 요약 표와 필수 문서 목록에 이미 연결되어 있어 이번 작업에서 참조 파일 수정은 필요하지 않았습니다.
- 미확정 항목: Accessibility Mark(KACA) 취득, `axe-core`의 CI/CD 통합과 `prefers-contrast` 검증은 승인 단계가 된 뒤에 진행하는 확장 검토 항목으로 문서에 남겼습니다.
- 검증: 기준 원본(UI 접근성 준수 가이드, 디자인 토큰 가이드, Lint 가이드) 존재와 `docs/ai/accessibility.html` → `accessibility.md` 렌더링 경로, 루트 `AGENTS.md`·`docs/README.md`의 접근성 문서 링크가 실제 파일 경로와 일치하는지 확인했습니다.

## 2026-09-02

### main 최신 변경의 실무 구조 반영

- 구축 브리핑 발표 자료의 확장된 장면과 설명을 `docs/guides/briefing/presentation.html`에 반영하고 문서 자산·README·검색 링크를 현재 `docs/` 구조에 맞게 조정했습니다.
- 통합 전 별도 Front-end 참고 구조를 설명하던 발표 문구는 현재 프로젝트의 `apps/app-webview`와 `docs` 책임 구조를 설명하도록 갱신했습니다.
- Cline이 일반 구현 작업에서 브리핑·초안·변경 이력·생성 검색 데이터 등을 불필요하게 읽지 않도록 현재 폴더 구조에 맞춘 `.clineignore`와 최소 문서 확인 규칙을 추가했습니다.
- 문서 작업 시 README, 템플릿, 구조 가이드와 Front-end 가이드를 매번 모두 읽지 않고 변경 범위에 직접 필요한 기준만 선택하도록 `docs/AGENTS.md`를 갱신했습니다.

### project 브랜치 폴더 구조로 통합

- `project` 브랜치에서 애플리케이션과 가이드를 함께 운영하는 현재 저장소 구조로 전환했습니다.
- 모든 상세 HTML 가이드, AI 요약, 공통 소스 기준, 검색, 템플릿과 문서 자산을 `docs/` 아래로 이동하고 내부 상대 경로를 새 위치에 맞게 갱신했습니다.
- 저장소 Root `AGENTS.md`는 구현 지침, `docs/AGENTS.md`는 문서 작성 지침, `apps/app-webview/AGENTS.md`는 WebView 앱 전용 지침을 담당하도록 분리했습니다.
- 애플리케이션 source와 설정은 `apps/app-webview`, 모든 구현·검토 문서는 `docs`에서 관리하도록 기준을 통일했습니다.
- 저장소 생성 전·앱 초기화 후·빈 골격 같은 과도기 설명과 현재 존재하지 않는 복수 앱·공통 package 목표 구조를 제거하고, 실제 파일과 승인된 계약만 판단 근거로 사용하도록 문서를 정리했습니다.
- 애플리케이션 Build와 배포 범위를 `apps/app-webview`로 한정하고 `docs/`의 가이드, 검색과 문서 자산은 제품 Bundle·정적 자산·배포 Artifact에서 제외하도록 기준을 추가했습니다.
- GitLab Pages의 문서 전용 CI Job, 게시 범위, Access Control과 Confluence iframe 검증 기준을 저장소 구조 가이드의 운영 원칙으로 추가했습니다.
- `docs/guides` 전체 35개 HTML에서 351개 검색 Section을 다시 생성하고, HTML·Markdown 99개의 로컬 링크와 문서 JavaScript 문법을 확인했습니다.

### Front-end 및 Flutter APP 구축 일정 산정 보고서 연결

- [`Front-end 구축 일정 산정 보고서`](guides/planning/web.html)는 반응형 웹사이트 약 225개 화면 및 상태와 앱 WebView 166개 대응 범위를 기준으로 산정했습니다.
- Front-end는 시니어 2명 중 1명이 PL과 개발을 겸하는 구성에서 90~115근무일, 약 4.5~5.75개월로 정리했습니다.
- [`Flutter APP 구축 일정 산정 보고서`](guides/planning/app.html)는 미들급 Flutter 개발자 1명이 AI를 적극 활용하는 조건에서 기능 구현 95~120근무일, 통합 QA와 출시 준비까지 120~155근무일로 정리했습니다.
- 두 일정은 기획·디자인·승인된 API 계약과 WebView Bridge 정보가 기능 개발 순서에 맞춰 제공되는 조건의 추정치이며, 미확정 사항과 반복 변경은 별도 일정 위험으로 구분했습니다.
- Root README의 공통 가이드 목록과 예정 문서 위치 표에서 두 일정 보고서를 바로 열 수 있도록 연결했습니다.
- HTML 문서 구조와 README 내부 링크가 실제 파일 경로와 일치하는지 확인했습니다.

## 2026-08-31

### Tailwind CSS v4 유지 및 구형 브라우저 지원 기준 변경

- Tailwind CSS v4의 공식 완전 호환 버전을 프로젝트의 일괄 최소 버전으로 사용하던 기준을 제거하고, Safari 15와 주요 구형 브라우저에서 실제 사용 CSS와 Utility를 검증하는 정책으로 변경했습니다.
- 공통 CSS 하한을 Safari 15에서 지원되는 기능 범위로 정하고 iOS·iPadOS 및 WebView 최소 기준을 15 이상으로 통일했습니다.
- Chrome·Edge·Firefox·Samsung Internet은 Safari 15에 특정 제품 버전을 기계적으로 대응시키지 않고, 지원 대상 구형 버전에서 실제 사용하는 Tailwind Utility와 핵심 기능을 검증하도록 변경했습니다.
- 지원 환경에서 동작하지 않는 최신 CSS 기능은 사용하지 않거나 대체하며, Tailwind CSS v4.1 이상의 검증 버전을 잠금 파일에 고정하도록 정리했습니다.
- WebView 개요·개발 가이드, 브라우저 지원 가이드, 구축 브리핑과 발표 페이지를 함께 수정하고 문서 검색 인덱스를 다시 생성했습니다.
- 실제 AI 작업 진입점인 Root `AGENTS.md`, UI·Figma 작업 요약과 React Code Exports 검수 기준에도 Safari 15 공통 CSS 하한과 구형 브라우저 검증 규칙을 추가했습니다.
- AI가 복사하는 Tailwind 공통 소스 예시의 토큰 색상과 WebView 높이도 Safari 15 호환 값으로 변경했습니다.

## 2026-08-28

### Front-end 구축 브리핑 문서와 PC 발표 페이지 추가

- 오늘 정리한 Figma 구현 설명, AI의 기존 Component 탐색, Storybook 우선 개발과 반자동 운영, Tailwind CSS v4 기반 Browser 지원, 반응형 구간과 중앙 검색 운영을 하나의 브리핑으로 연결했습니다.
- 일반 [`브리핑 문서`](guides/briefing/index.html)는 공통 가이드 템플릿을 사용하고, Figma → AI → Storybook → 프로젝트 → 운영의 순환을 접근성 설명이 포함된 Mermaid로 정리했습니다.
- 별도 [`PC 발표 페이지`](guides/briefing/presentation.html)는 1440~1600px 콘텐츠 폭과 전면 장면을 사용하며, 대형 타이포그래피, 개발 도구 Panel, Storybook 상태 Canvas, Browser·Viewport 시각화와 운영 순환도를 추가했습니다.
- 발표 페이지는 외부 CDN이나 Animation Library 없이 독립 실행되며 Scroll Snap, 장면 노출 효과, 진행률, 우측 장면 Navigation과 방향키·Page Up/Down 이동을 제공합니다.
- Archify는 핵심 Workflow를 별도 검증 산출물로 확장할 수 있도록 후보로 남기고, 현재 발표 페이지에서는 동일한 내용을 가벼운 자체 Workflow로 표현했습니다.
- HTML 구조, JavaScript 문법과 자산 경로를 확인했으며, 1440×900 화면에서 표지와 핵심 Workflow를 시각 검증하고 일반 문서의 Mermaid 렌더링과 Console 오류가 없음을 확인했습니다.

### 반응형 웹 브라우저 지원 기준과 가이드 검색 추가

- Tailwind CSS v4의 공식 핵심 호환 조건을 기준으로 Chrome·Edge 111 이상, Safari 16.4 이상, Firefox 128 이상과 Samsung Internet 23 이상을 최소 지원 버전으로 정리했습니다.
- PC, 태블릿과 모바일의 브라우저 지원 표를 분리하고 Whale, 360 Safe, UC와 QQ처럼 제품 버전과 Chromium 엔진 버전의 대응이 일정하지 않은 브라우저는 Chromium 111 이상 엔진을 탑재한 최신 안정 버전에서 호환성을 확인하도록 구분했습니다.
- 한국·중국·일본·영문과 전 세계의 2026년 7월 StatCounter 브라우저 제품군 점유율을 브라우저 선정의 보조 근거로 추가하고, 제품군 점유율을 특정 최소 버전 이상의 정확한 사용자 비율로 해석하지 않도록 제한을 명시했습니다.
- 현대 브라우저의 자동 업데이트가 최소 버전 기준의 현실성을 높이지만, 기업 관리 정책, 장기 미재시작과 구형 OS에서는 업데이트가 지연될 수 있으므로 실제 운영 사용자 버전을 확인하도록 했습니다.
- 반응형 화면을 물리 해상도가 아닌 CSS viewport 기준으로 Mobile 320–767px, Tablet 768–1023px, PC 1024px 이상으로 구분하고 Tailwind CSS의 `md` 768px, `lg` 1024px 경계와 대표 검증 너비를 추가했습니다.
- 화면 구간은 기존 가이드와 같은 Mermaid 구조로 시각화하고 767·768px 및 1023·1024px 경계값, 세로·가로 전환, 확대와 넓은 화면 검증 항목을 정리했습니다.
- [`반응형 웹 브라우저 지원 가이드`](guides/browser-support/index.html)와 당시 검토 초안을 추가하고 Root README에서 연결했습니다.

#### 전체 가이드 검색

- 기존 가이드에 검색 UI를 반복 삽입하지 않고 중앙 [`가이드 검색`](search/index.html) 페이지 한 곳에서 주요 가이드의 문서명, 목차와 본문을 검색하도록 구성했습니다.
- 검색 대상은 `docs/guides/` 아래의 HTML 가이드로 한정하고 README, 변경 로그, AI 요약, 공통 소스 문서와 검색 페이지 자체는 제외했습니다.
- 검색 결과는 관련 문서의 `h2` 목차로 직접 이동하며 Tailwind, Storybook, Figma, 브라우저, WebView, TypeScript, 테스트, 보안, 다국어와 성능 추천 검색어를 제공합니다.
- 의존성이나 검색 서버 없이 파일을 직접 열어도 동작하도록 [`build-search-index.mjs`](search/build-search-index.mjs)가 전체 HTML에서 정적 색인을 생성하게 했습니다.
- 가이드 변경 후 `node .\search\build-search-index.mjs`를 실행하면 [`search-data.js`](assets/js/search-data.js)가 갱신되며, 생성 파일을 직접 수정하지 않도록 검색 페이지에 운영 방법을 기록했습니다.
- 검색 전용 스타일과 브라우저 실행 코드는 각각 [`search.css`](assets/style/search.css), [`search.js`](assets/js/search.js)로 공통 자산 폴더에서 관리하고 색인 생성 스크립트만 검색 페이지 가까이에 유지했습니다.

#### 검증

- 브라우저 지원 가이드 HTML의 Section, 표, Mermaid 접근성 설명과 공통 자산 경로를 확인했습니다.
- 검색 색인에서 16개 가이드 HTML의 177개 목차가 생성되는 것을 확인했습니다.
- 모든 추천 검색어에 결과가 존재하고 교육용 커리큘럼, `reference`와 검색 페이지 자체가 색인에서 제외되는 것을 확인했습니다.
- 검색 HTML과 JavaScript 문법, CSS·검색 코드·검색 데이터 경로를 확인했습니다.
- 로컬 파일 URL은 브라우저 자동 검수 환경의 보안 정책으로 열 수 없어 최종 시각 검증은 수행하지 않았습니다.

### Figma 기반 UI 구현과 Storybook 반자동 운영 연결

- Figma 디자인을 Cline의 로컬 LLM, Codex, Claude Code 등 AI 코딩 도구로 React와 Tailwind CSS 4 코드에 옮기되, 생성 결과를 완성 코드가 아닌 구현 초안으로 검수하는 흐름을 정리했습니다.
- Code Connect를 도입하기 전에는 Figma Main Component의 Description과 Dev resource에 실제 코드 컴포넌트 이름, import 경로, 주요 Props, variant와 사용 설명을 기록해 AI의 추측 범위를 줄이도록 했습니다.
- AI는 Figma 설명을 참고한 뒤 프로젝트 파일에서 named export, Props, variant와 사용처를 다시 확인하고 기존 shadcn/ui 및 프로젝트 컴포넌트를 우선 사용하도록 기준을 보강했습니다.
- Storybook을 공통·재사용 UI 컴포넌트의 독립 개발, 공개 API 확인, 주요 상태 검수와 문서화를 위한 기본 운영 도구로 도입했습니다.
- Button처럼 공통 컴포넌트임이 확실하면 실제 컴포넌트와 Story를 함께 작성해 Storybook에서 먼저 검수한 뒤 화면에 사용하고, 재사용 여부가 불확실하면 기능 가까이에서 구현한 후 실제 반복이 확인될 때 Story를 추가하도록 두 가지 개발 경로를 구분했습니다.
- 모든 `.tsx` 파일에 Story를 생성하지 않고 공통 UI, 실제 공유 UI와 독립 검증 가치가 있는 feature 컴포넌트만 대상으로 삼으며, 페이지·단순 레이아웃·도우미 파일과 과도한 Mock이 필요한 내부 구현은 기본 대상에서 제외했습니다.
- Story 작성과 갱신, 누락·불일치 조사 및 정적 Build는 AI가 우선 수행할 수 있고, 프론트엔드 개발자가 등록 대상, 실제 상태, Figma 일치 여부, 접근성과 결과를 검수하는 반자동 운영 기준을 마련했습니다.
- 최초 구축, 일상적인 컴포넌트 변경과 정기 누락 점검에 사용할 수 있는 도구 독립적인 AI 요청 예시를 추가했습니다.
- 기존 Front-End 가이드의 “Storybook은 기본 도구에 포함하지 않는다”는 정책을 제거하고 React Code Exports, Storybook, 프로젝트 구조, UI, Figma와 품질 문서의 흐름을 같은 기준으로 연결했습니다.

#### project 브랜치 적용 구조

- 실제 업무용 [`AGENTS.md`](../AGENTS.md)에 Figma 구현 전 확인, 기존 컴포넌트 재사용과 Storybook 반자동 운영 규칙을 추가했습니다.
- AI가 Storybook 작업 전에 읽는 [`storybook.md`](ai/storybook.md)와 실제 `.storybook`, `*.stories.tsx`, Autodocs 및 정적 Build 적용 절차를 설명하는 [`common-source/storybook.md`](common-source/storybook.md)를 추가했습니다.
- Root README, AI 문서 선택 흐름, 프로젝트 구조, UI·Figma·품질 요약과 공통 소스 목록에 Storybook 진입점을 연결했습니다.
- 실제 애플리케이션이 생성되면 `apps/app-webview/.storybook`에 실행 설정을 두고 Story는 실제 컴포넌트 가까이에 배치합니다. Framework, Addon, package와 Script 이름은 실제 `package.json`과 Lock File을 확인한 뒤 확정합니다.
- 여러 애플리케이션에서 의미와 변경 이유가 같은 재사용이 확인되기 전에는 별도 Storybook 애플리케이션이나 `packages/ui` 구성을 미리 만들지 않습니다.

#### 주요 문서

- [`Storybook 운영 가이드`](guides/storybook/index.html)
- [`React Code Exports 가이드`](guides/ui/react_code_exports.html)
- [`Front-End 개발 가이드`](guides/frontend/index.html)
- [`Storybook AI 요약`](ai/storybook.md) · [`HTML`](ai/storybook.html)
- [`Storybook 적용 가이드`](common-source/storybook.md) · [`HTML`](common-source/storybook.html)

#### 검증

- 기존 Storybook 미도입 정책이 관련 Markdown과 HTML에 남아 있지 않은지 확인했습니다.
- `docs/ai`와 `docs/common-source`의 Markdown·HTML 파일 쌍, 새 내부 링크와 Storybook 문서 진입점을 확인했습니다.
- 수정한 주요 HTML의 문법과 Section, Code Block 및 닫는 태그 구조를 확인했습니다.
- 실제 package와 애플리케이션이 아직 생성되지 않아 Storybook 설치, 정적 Build와 브라우저 시각 검증은 수행하지 않았습니다.

## 2026-08-26

### 네트워크 지연·Offline 검증과 API Mock 기준 정리

- 문서의 독자 수준을 성능 전문가가 아닌 시니어 Front-end 개발자로 맞추고, “느림”의 원인 구분과 실제 기능에 필요한 항목만 적용한다는 읽기 기준을 추가했습니다.
- Skeleton·Spinner·Progress·Toast, Cache·Background 갱신·Optimistic Update, Query Key, 멱등성, Timeout·Retry, Offline Queue와 Network Throttling 용어를 처음 나오는 문맥에서 설명했습니다.
- Core Web Vitals, LCP·CLS·INP, Bundle·Chunk·Main Thread, Lighthouse, 성능 회귀와 성능 Budget의 의미와 측정 목적을 보강했습니다.
- 이 저장소는 Front-end 가이드이며 Front-end가 독립적으로 결정할 수 있는 구현·검증 원칙만 현재 기준으로 확정합니다. 기획, 업무 규칙, API·인증·데이터 계약, Backend 제공 환경, Native App 책임과 배포·운영처럼 다른 담당 영역이 필요한 내용은 승인 전까지 미확정으로 유지합니다.
- 보안 문서에 적힌 Backend·Native App·배포 책임은 Front-end가 확인해야 할 외부 조건이며, 현재 프로젝트에서 구현이나 제공이 확정됐다는 의미가 아님을 명시했습니다.
- [`성능 가이드`](guides/performance/index.html)에 느린 네트워크, API 응답 지연, Timeout, Offline과 연결 복구 시 Front-end 처리 기준을 추가했습니다.
- 최초 로딩과 기존 데이터 갱신을 구분하고 Skeleton, Spinner, Progress와 Toast는 설치된 shadcn/ui 및 프로젝트 컴포넌트를 우선 사용하도록 했습니다.
- Chrome 개발자 도구의 `Network`, `Disable cache`, 저속 Profile과 `Offline` 전환을 이용한 단계별 검증 절차를 추가했습니다.
- Chrome Network Throttling은 Bundle·이미지·폰트·API를 포함한 저속 전송 환경 확인에 사용합니다.
- 특정 API의 처리 지연, 오류와 응답 순서 역전은 사용할 수 있는 Backend 환경 또는 승인된 계약에서 파생한 Front-end 재현 도구로 확인합니다.
- Backend가 별도의 지연·오류 환경을 제공하거나 Mock 사용을 승인할 것이라고 전제하지 않습니다.
- API 계약 확정 후 실제 환경으로 필요한 상태를 반복 재현하기 어렵다면 Front-end 책임자 또는 프로젝트 담당자와 범위·관리 책임·폐기 조건을 정한 뒤 MSW 같은 도구를 선택할 수 있습니다. 이 도구가 API 계약을 대신하지 않는다는 점은 Backend에 공유합니다.
- MSW는 실제 Backend의 계약 준수, 인증, Cookie, CORS, 데이터 정합성과 운영 네트워크 검증을 대신하지 않으며 Production 실행과 Bundle에 포함하지 않습니다.
- 사람용 가이드, AI 요약, 성장·테스트 가이드와 공통 소스 문서에서 MSW를 Backend 승인 사항처럼 표현한 문구를 제거하고, 승인된 계약 이후 Front-end 테스트 범위에서 선택하는 도구로 기준을 맞췄습니다.
- 오프라인 지원 범위를 확정 요구처럼 표현하지 않고 미확정 정책으로 정리했으며, 성능 가이드의 검증 항목은 실제 기능과 위험에 따라 선택하는 후보임을 명시했습니다.
- 최종 Markdown을 프로젝트 HTML 템플릿 구조로 변환하고 Root README에서 사람용 가이드로 연결했습니다.

#### API 확정 전 제한

- 기획과 Backend API 계약 확정 전에는 endpoint, method, status, 요청·응답 필드, parser, fixture, handler와 Mock을 선행 구현하지 않습니다.
- Swagger 또는 OpenAPI 제공을 미리 가정하지 않고 Backend가 실제로 전달하고 승인한 계약 형식을 기준으로 사용합니다.
- API 미확정 단계에서는 사용자 흐름, 필요한 화면 상태, 확인 질문과 `TBD`만 정리합니다.
- API별 Timeout, 재시도 횟수, Offline 지원 범위, Skeleton 상세 디자인과 성능 Budget은 실제 화면·API·운영 환경을 확인한 뒤 결정합니다.

#### 주요 문서

- [`성능 가이드`](guides/performance/index.html)
- [`performance.md`](ai/performance.md)
- [`api-mocking.md`](common-source/api-mocking.md) · [`api-mocking.html`](common-source/api-mocking.html)
- [`network.md`](common-source/network.md) · [`network.html`](common-source/network.html)

### 로컬 LLM 실사용 평가와 모델 선택 원칙 추가

- [`react_code_exports.html`](guides/ui/react_code_exports.html)에 파라미터 수나 출시 시점보다 동일한 실제 업무 프롬프트의 결과를 비교하는 원칙을 추가했습니다.
- Gemma4는 커뮤니케이션과 Soul 준수가 뛰어나며 문서 리뷰, 프로젝트 전체 맥락 파악과 범용 Agent 작업을 안정적으로 수행하는 모델로 평가했습니다.
- Qwen 계열은 Cline 코딩 작업에는 강점이 있지만 Hermes에서는 과도한 Reasoning과 출력 불안정이 관찰되어, 코드 구현·수정·리팩터링 용도로만 사용하도록 범위를 명시했습니다.
- 모델 평가는 고정된 종합 순위가 아니라 현재 환경의 업무별 관찰값이며 모델이나 실행 도구가 바뀌면 같은 테스트를 다시 수행합니다.

### React·Next.js Framework 보안 업데이트 원칙 보강

- React·Next.js 공식 Security Advisory를 기준으로 선언·설치·배포 Version을 비교하고 고위험 취약점을 우선 대응하도록 했습니다.
- WAF, 입력 검증과 CSP가 취약 package의 공식 Patch를 대신하지 않음을 명시했습니다.
- 외부에 노출된 취약 Version은 Patch·재배포와 함께 로그, 영향 범위와 자격 증명 교체 필요성을 검토하도록 했습니다.
- 특정 과거 Patch Version을 고정하지 않고 React2Shell은 Framework 취약점 대응 사례로만 연결했습니다.

### npm 공급망 침해 예방과 대응 보강

- Axios는 현재 프로젝트 사용 기술이 아닌 실제 사고 사례로만 제시하고, 공식 Registry에도 탈취된 배포 권한으로 악성 Version이 올라갈 수 있음을 설명했습니다.
- package와 Lock File 변경 검토, 재현 가능한 설치, 설치 Script·공식 공지·서명과 Provenance 확인 및 `npm audit`의 탐지 한계를 추가했습니다.
- 악성 package 설치 시 단순 Version 교체로 끝내지 않고 개발 PC·CI Runner 격리, 자격 증명 교체, 깨끗한 환경에서 재빌드, 영향 로그와 배포 Artifact 확인을 수행하도록 보강했습니다.
- 초기 도입은 최신 안정 Version을 자동 채택하지 않고 공식 지원·보안 공지·호환성을 검토한 뒤 고정하며, 취약점 대응은 현재 사용 계열의 공식 수정 Version을 우선 적용하도록 기준을 명확히 했습니다.

### Front-end 보안과 개인정보 기준 추가

- 문서의 독자 수준을 보안 전문가가 아닌 시니어 Front-end 개발자로 명확히 맞추고, 각 보안 기준에서 의미·확인 범위·Front-end 행동을 함께 이해할 수 있도록 설명을 보강했습니다.
- “신뢰하지 않는다”는 값의 사용 금지가 아니라 저장·전달 당시의 상태를 단정하지 않고 위험도에 맞게 확인한다는 뜻으로 정의했으며, Storage는 UI 설정과 권한·사용자 데이터의 검증 수준을 구분했습니다.
- 보안 용어를 삭제하거나 지나치게 단순화하지 않고, XSS, Sanitizer, Tag·Attribute, URL Scheme, CSRF, CORS, Origin, CSP, Client Bundle, Source Map과 공급망 보안이 처음 나오는 위치에 한글 의미와 원어 설명을 추가했습니다.
- 아직 정하지 않은 Sanitizer 도구와 HTML 허용 범위는 승인된 것처럼 표현하지 않고 미정 상태로 바로잡았습니다.
- [`보안 가이드`](guides/security/index.html)와 당시 검토 초안을 추가했습니다.
- Client 신뢰 경계, XSS, URL·Redirect, 인증·권한, Cookie·CSRF·CORS, Secret, 저장소, 개인정보·로그, CSP, WebView Bridge와 공급망 기준을 정리했습니다.
- AI용 요약인 [`security.md`](ai/security.md)와 [`security.html`](ai/security.html)을 추가했습니다.
- 성장 과정에 [`13-frontend-security-and-privacy.html`](guides/learning/ai-frontend-growth/13-frontend-security-and-privacy.html)을 연결했습니다.
- 인증 제공자, Cookie 또는 token 방식, CSRF 구현, CSP 값, 허용 Origin, 개인정보 보존 기간과 외부 Script 목록은 확정하지 않았습니다.

### AI 협업 Front-end 성장 과정 실무 기준 보강

- JavaScript 비동기 실행과 Closure, 요청 취소, TypeScript Union과 Runtime 검증, React 상태 보존, Effect 경쟁 상태와 Next.js Hydration 기준을 보강했습니다.
- API 단계는 승인된 계약이 전달된 뒤 공통 요청 계층과 parser를 적용하고, 계약 전에는 API와 Mock 구현을 선행하지 않도록 최신 기준으로 수정했습니다.
- 테스트 단계는 사용할 수 있는 Backend 환경과 필요한 경우 승인된 계약 기반의 Front-end Mock을 구분하도록 했습니다.
- AI의 조사 범위, 변경 파일, 추측과 일정 산정 확장을 통제하고 실제 기능의 병합 여부를 판단하는 것을 완료 기준으로 삼았습니다.
- API path, 인증 저장 방식, 세션 갱신, Cache 정책과 실제 package는 미확정 상태로 유지했습니다.

### Front-end 공통 소스와 AI 작업 기준 정비

- [API 요청 기반](common-source/network.md)에 `HttpError`, 공통 `request`, 빈 본문·JSON 오류·취소 신호와 기능별 parser 경계를 정리했습니다.
- [세션과 회원 경계](common-source/session.md)에 로그인 확인 중·비로그인·로그인·확인 실패 구분과 사용자 전환 시 Cache 정리 기준을 추가했습니다.
- [API Mock 도입 판단 기준](common-source/api-mocking.md)은 Backend 준비 전 임시 API를 만드는 가이드가 아니라, 승인된 API 계약 이후 지연·오류 상태를 반복 검증할 도구의 선택 기준으로 최신화했습니다.
- 공통 소스 진입점·브리핑·카탈로그·테스트·통합 예시와 Front-End·Test 가이드의 설명을 같은 기준으로 연결했습니다.
- 인증 방식, API origin·endpoint·응답·오류 계약, Query 정책, Native Bridge와 CI 범위는 확정하지 않았습니다.
- 사람은 상세 가이드를 보고 AI는 `AGENTS.md`에서 시작해 현재 작업에 필요한 문서만 선택하도록 진입 경로를 정리했습니다.

### 검증

- 관련 Markdown과 HTML의 현재 API 계약·Mock·네트워크 기준이 일치하는지 확인했습니다.
- 계약 확정 전 Mock 선행 구현과 `401 = 세션 만료` 같은 확정 표현이 현재 기준에 남지 않도록 정리했습니다.
- 수정한 HTML의 Section·Heading·닫는 태그, 내부 링크와 코드 블록 구조를 확인했습니다.
- Git diff 형식 검사를 통과했으며 Windows 환경의 LF/CRLF 변환 안내 외 오류는 없습니다.
