# Front-end 작업 진행 현황과 IA 화면 진행

실제 작업은 [작업 카드 양식](task-card.md)으로 만든 카드에서 관리합니다. [결정 기록](decisions.md)·[계약 검토](contract-review.md)·[IA 기준](ia-baseline.md)의 근거를 카드에 연결하고, 여기에는 상태와 다음 행동을 요약합니다. [전체 연결 안내](index.md)를 참고합니다.

> 아래 [IA v0.8 화면별 FE 진행](#ia-v08-화면별-fe-진행)의 FE 상태는 Storybook 화면 유무이며 Ready 판정이 아닙니다.

## 현행 FE 계획과 실제 진행 기준

현행 [Drive 원본과 WBS 계획 대조](ia-baseline.md#확인한-wbs-계획)의 Schedule 행·계획일·비고를 기준으로 아래 범위를 확인합니다.

| WBS ID | 이번 기준의 작업 | 착수·다음 행동 |
| --- | --- | --- |
| `2.4.1.2.1`, `2.4.1.2.2.1` | 범위·IA·연동 확인과 공통 UI 기반 | 현행 IA의 화면 행과 미정 계약을 연결하고 인계된 화면에서 공통 셸·입력 상태를 검수합니다. 공통 기반 실적과 서비스 화면 실적을 구분합니다. |
| `2.4.1.2.2.2~.16` | FO APP/WEB 및 판매채널 | 화면별 인계와 실API 제공을 확인합니다. 회원/로그인은 WBS 31주차 기준 2026-11-17~12-11 계획이며 실API는 2/1 이후입니다. |
| `2.4.1.2.2.17~.19` | PO, OO·OO-K, 경영진 대시보드 | PO는 우리 FE 범위·실적 집계에서 제외합니다. OO·OO-K 및 대시보드는 상세 화면·API·검수 범위를 카드에서 확인합니다. |
| `2.4.1.2.3~.6` | 웹 측 Bridge, 결제·외부 서비스, 통합검증·회귀, 결함 수정·안정화 | Flutter `2.4.1.5`, 통합테스트 `2.5.1.1`과 연결합니다. 웹·Flutter 책임과 API 제공일, 복귀·실패 검증 조건을 확인합니다. |

## 기능 묶음 카드

카드는 기능 묶음(IA 분류)당 한 장입니다. 양식은 [작업 카드](task-card.md)입니다.

| 카드 | Ready · 진행 | 막힌 것 · 다음 행동 |
| --- | --- | --- |
| [TASK-MEM: 회원·로그인](tasks/mem.md) | Ready-UI · UI 검수, 연동 미착수 | GAP-MEM-001~005, DEC-002/003 · 기획 확인 요청, Swagger 오면 API 대조 |

## Phase 0 선행 구현 작업

| 작업 | 브랜치·상태 | 다음 행동 |
| --- | --- | --- |
| [TASK-P0-LOUNGE-UI-001: lounge 공통 UI·앱 소스 재구성](tasks/phase-0-lounge-ui.md) | Review · Ready-UI. 정적 Storybook·개발 프리뷰·운영 빌드 및 브라우저 검수 통과 | Figma 컬렉션 저장·재조회와 레이어 연결 확인, 인계된 서비스 화면의 UI 카드 선정 |
| [TASK-P0-SHADCN-001: base-nova 기본 컴포넌트와 neutral 토큰](tasks/phase-0-shadcn-defaults.md) | Done · 공식 기본값·토큰·Storybook·운영 빌드·부분 브라우저 검수 | 초기 기반 검증 이력입니다. 현재 공통 토큰은 [lounge 기준](../ai/design-tokens.md)을 적용하며, 실기기 검증은 별도입니다. |
| [TASK-P0-FOUNDATION-001: 실행 기반과 공통 UI 초안](tasks/phase-0-foundation.md) | Review · 초기 카드의 최종 리뷰 미완료. `phase-0-foundation`은 초기 브랜치 이력 | 후속 카드의 완료·검증 기록을 반영해 초기 범위의 리뷰·완료 조건 정리 |
| [TASK-P0-COLOR-001: Figma 색상 export와 공통 CSS 연결](tasks/phase-0-color-tokens.md) | Superseded · 공식 shadcn 기본값 전환으로 대체 | TASK-P0-SHADCN-001 참조 |
| [TASK-P0-SHARED-UI-001: 공통 UI 이전과 website 실행 기반](tasks/common-ui-workspaces.md) | Done · 공통 소스·workspace·두 앱 preview 구성 및 빌드 확인 | 실제 서비스 화면·승인 디자인·계약 연동은 별도 작업 |
| [TASK-P0-WEB-INTEGRATION-001: WebView·website 단일 웹 애플리케이션 통합](tasks/phase-0-web-integration.md) | Done · `front-end/web/` 단일 앱 통합, packages/ui 독립 패키지 유지, 구조·설정·문서 정리와 코드 검증 | Bridge 환경 판별 구현은 DEC-005 계약 후, APP/WEB IA 대조와 환경별 동작 정리는 후속 카드 |

**현재 공통 UI와 운영 앱의 기본 화면은 브라우저 검수까지 진행했습니다.** 최신 구현·검증 기록은 [TASK-P0-LOUNGE-UI-001](tasks/phase-0-lounge-ui.md)에서 확인합니다. 서비스 셸·화면 구현과 연동·실기기 검증은 각 후속 카드에서 진행합니다.

- 남은 구현·합의: 실제 서비스 셸·메뉴·설정·승인 디자인, 보호 라우트·인증·API/Query, 업무 오류·재시도·캐시·복구·Native 연동.
- 남은 검증: 실제 서비스 흐름과 대상 WebView의 키보드·회전·Safe Area 등. 초안의 일부 브라우저 확인을 전체 검증으로 해석하지 않습니다.
- 다음 행동: 남은 목표별 범위·담당·근거를 확인하고 후속 카드에서 착수 조건을 판정합니다. 계약이 필요한 항목과 독립 UI 작업을 구분합니다.

아래 IA 화면별 FE 진행과 별도로 관리합니다. 검수용 UI 초안은 실제 서비스 공통 셸이나 연동의 완료를 뜻하지 않습니다. 인프라의 `[~]`는 일부 기반·초안이 구현됐다는 뜻이며 해당 항목 전체의 완료나 Ready를 뜻하지 않습니다.

## 기술 기반 (IA 화면 아님)

| ID | 항목 | 상태 | 비고 |
|----|------|------|------|
| INFRA-01 | 라우팅 구조 (app/ 폴더, protected route) | [~] | App Router 기본 라우트 구현. 서비스 라우트·보호 라우트와 인증 계약은 남음 |
| INFRA-02 | WebView Safe Area, viewport, 키보드 대응 | [~] | viewport·Safe Area 기본 스타일 구현. 실기기 키보드·회전·Native 컨테이너 미검증 |
| INFRA-03 | shadcn/ui 커스텀 세트 | [~] | 공통 UI 패키지·Storybook과 일부 브라우저 확인 기록. 승인 디자인·토큰·대상 기기 검수는 남음 |
| INFRA-04 | Skeleton, Empty State, Error Boundary | [~] | 공통 상태 표현·라우트 오류 경계 구현. 실제 데이터·업무 오류 통합은 남음 |
| INFRA-05 | Zustand auth store 골격 | [ ] | 미착수. 인증 상태 책임·토큰 저장 계약·보안 기준과 실제 필요 확인 후 판단 |
| INFRA-06 | API 클라이언트 wrapper + TanStack Query Provider | [ ] | 미착수. API 계약·실제 조회 책임 확인 후 client·Provider·query key 범위 판단 |
| INFRA-07 | React Hook Form + zod 공통 폼 패턴 | [~] | 공통 폼 예제·행동 테스트 2개 통과 기록. 실제 업무별 규칙·화면 적용은 남음 |
| INFRA-08 | 공통 에러 처리 (Toast, Alert, 인라인 분기) | [~] | 인라인 오류·Dialog 구조 구현. 실제 오류 계약·분기·Toast 사용처는 남음 |
| INFRA-09 | 네트워크 끊김 / 오프라인 대응 | [~] | 연결 안내·상태 표현 구현. 요청 재시도·캐시·복구 정책과 연동은 남음 |


---

## IA v0.8 화면별 FE 진행

[IA·WBS 기준](ia-baseline.md)의 v0.8 원본에서 만든 [IA 목록](ia-inventory.csv)과 Storybook Story의 `parameters.ia`를 대조한 표입니다. FE 상태의 `Story N`은 그 화면 ID에 연결된 화면 Story가 N개 있다는 뜻이며, 기획 확정·API·Bridge 연동·실기기 검증 완료를 뜻하지 않습니다. `Native`는 Native만 표시된 행(앱 담당 후보), `—`는 아직 Story가 없는 행입니다.

- 실시간 확인: Storybook `검수/IA 진행률`(front-end/web/src/dev/ia). 시트·Story 유무로 걸러 볼 수 있습니다.
- 빠짐·오타 검사: `front-end/web`의 `npm test`(src/dev/ia/ia-coverage.test.ts). `Screens/` Story는 IA 화면 ID 배열이나 `{ pending: "이유" }`를 가져야 하고, 적은 ID는 IA 목록에 있어야 합니다.
- 이 표 갱신: Story 연결이나 IA 목록이 바뀌면 `python docs/workflow/scripts/ia_progress.py`를 실행합니다. `--check`는 쓰지 않고 최신 여부만 확인합니다.
- 기획·디자인 진행(화면설계·디자인·리뷰)은 IA 원본 시트의 열이 기준입니다. 이 표에는 복사하지 않습니다.

<!-- ia-progress:start -->

_`python docs/workflow/scripts/ia_progress.py`로 생성합니다. 직접 고치지 말고 Story의 `parameters.ia`를 고친 뒤 다시 실행합니다._

`TO-BE  FO_APPWEB` 원본 234행, 고유 화면 ID 220개 중 Story 연결 42개. Web view 표시 화면은 208개 중 40개입니다.

| 분류 | 원본 행 | 고유 화면 ID | Story 연결 |
| --- | ---: | ---: | ---: |
| 공통 | 19 | 15 | 1 |
| 설정 | 5 | 5 | 0 |
| 회원/로그인 | 24 | 24 | 21 |
| 메인 | 8 | 4 | 1 |
| 마이페이지 | 53 | 53 | 12 |
| 사용처 | 33 | 33 | 0 |
| 상품 | 38 | 38 | 0 |
| 제휴카드 | 7 | 7 | 7 |
| 회원 주문/결제 | 17 | 17 | 0 |
| 비회원 주문/결제 | 7 | 7 | 0 |
| 프로모션/이벤트 | 6 | 6 | 0 |
| 쿠폰북 | 3 | 3 | 0 |
| 공항 안내 | 1 | 1 | 0 |
| 고객센터 | 7 | 6 | 0 |
| ETC | 6 | 5 | 0 |

### 공통

| 행 | 화면 ID | 메뉴 경로 | 유형 | 구현 표시 | FE 상태 |
| ---: | --- | --- | --- | --- | --- |
| 4 | FO-CMM-A010000 | 앱 실행 | Page | Native | Native |
| 5 | FO-CMM-B020100 | 헤더 > 알림 목록 | Page | Web view | — |
| 6 | FO-CMM-B020200 | 헤더 > 키워드 검색 | Page | Web view | — |
| 7 | FO-CMM-B020201 | 헤더 > 키워드 검색 > 사용처 검색결과 | Page | Web view | — |
| 8 | FO-CMM-B020202 | 헤더 > 키워드 검색 > 이용권 | Page | Web view | — |
| 9 | FO-CMM-C000000 | 플로팅 메뉴 | Layer | Web view | — |
| 10 | FO-CMM-D000000 | 전체 보기 | Page | Web view | Story 2 |
| 11 | FO-CMM-D010000 | 전체 보기 > 유튜브 | Link | Web view | — |
| 12 | FO-CMM-D020000 | 전체 보기 > 네이버 블로그 | Link | Web view | — |
| 13 | FO-CMM-D030000 | 전체 보기 > 카카오톡 채널 | Link | Web view | — |
| 14 | FO-CMM-D030000 | 전체 보기 > 인스타그램 | Link | Web view | — |
| 15 | (ID 없음) | GNB | - | Web view | — |
| 16 | (ID 없음) | Footer | - | Web view | — |
| 17 | FO-CMM-J010000 | 네비게이션 > 뒤로가기 공통 처리 | Layer | Native | Native |
| 18 | FO-CMM-K010000 | 노티피케이션 > 알림 공통 처리 | Layer | Native | Native |
| 19 | FO-CMM-I000000 | 보안 위협 탐지 안내 | Layer | Native | Native |
| 20 | FO-CMM-F000000 | 장애 대응 안내 | Page | Native | Native |
| 21 | FO-CMM-F000000 | 이메일 Form | Page | Web view | — |
| 22 | FO-CMM-E000000 | 오프라인 모드 | Page | Native | Native |

### 설정

| 행 | 화면 ID | 메뉴 경로 | 유형 | 구현 표시 | FE 상태 |
| ---: | --- | --- | --- | --- | --- |
| 23 | FO-MYP-A010900 | 목록 > 기본화면 | Page | Native · Web view | — |
| 24 | FO-MYP-A010600 | 목록 > 다국어 설정 | Page | Native | Native |
| 25 | FO-CMM-G000000 | 목록 > 앱 접근권한 안내 | Page | Native | Native |
| 26 | FO-CMM-H000000 | 목록 > 앱 업데이트 안내 | Layer | Native | Native |
| 27 | FO-MYP-A110000 | 목록 > 사업자 정보 | Page | Web view | — |

### 회원/로그인

| 행 | 화면 ID | 메뉴 경로 | 유형 | 구현 표시 | FE 상태 |
| ---: | --- | --- | --- | --- | --- |
| 28 | FO-MEM-A010000 | 로그인-로그인 선택 > 기본화면 | Page | Web view | Story 4 |
| 29 | FO-MEM-A010100 | 로그인-로그인 선택 > ID/비번 로그인 | Page | Web view | Story 4 |
| 30 | FO-MEM-A010200 | 로그인-로그인 선택 > 생체인증 로그인 | Page | Native | Native |
| 31 | FO-MEM-A010300 | 로그인-로그인 선택 > SNS 토큰 인증 | Page | Web view | — |
| 32 | FO-MEM-A010400 | 로그인-로그인 선택 > 잠금 비밀번호 입력 | Layer | Native | Story 1 |
| 33 | FO-MEM-A020100 | 아이디-비번 찾기 > 아이디 찾기 > 휴대전화번호로 찾기 | Page | Web view | Story 4 |
| 34 | FO-MEM-A020200 | 아이디-비번 찾기 > 아이디 찾기 > 이메일로 찾기 | Page | Web view | Story 1 |
| 35 | FO-MEM-A020201 | 아이디-비번 찾기 > 아이디 찾기 > 이메일로 찾기 > ID 찾기 결과 | Page | Web view | Story 1 |
| 36 | FO-MEM-A030100 | 아이디-비번 찾기 > 비밀번호 찾기 > 휴대전화번호로 찾기 | Page | Web view | Story 3 |
| 37 | FO-MEM-A030200 | 아이디-비번 찾기 > 비밀번호 찾기 > 이메일로 찾기 | Page | Web view | — |
| 38 | FO-MEM-A030201 | 아이디-비번 찾기 > 비밀번호 찾기 > 이메일로 찾기 > 새 비밀번호 입력 | Page | Web view | Story 2 |
| 39 | FO-MEM-A030202 | 아이디-비번 찾기 > 비밀번호 찾기 > 이메일로 찾기 > 비밀번호 변경완료 | Page | Web view | Story 1 |
| 40 | FO-MEM-B010000 | 회원가입-회원 유형 선택 > 기본화면 | Page | Web view | Story 1 |
| 41 | FO-MEM-B010100 | 회원가입-회원 유형 선택 > 내국인, 외국인 > 본인인증 요청 | External Page | Web view | Story 3 |
| 42 | FO-MEM-B010200 | 회원가입-회원 유형 선택 > 내국인, 외국인 > 본인인증 결과 | External Page | Web view | Story 1 |
| 43 | FO-MEM-B010300 | 회원가입-회원 유형 선택 > 내국인, 외국인 > 로그인 방법 선택 | Page | Native · Web view | Story 2 |
| 44 | FO-MEM-B010400 | 회원가입-회원 유형 선택 > 내국인, 외국인 > ID/PW 설정하기 | Page | Web view | Story 2 |
| 45 | FO-MEM-B010500 | 회원가입-회원 유형 선택 > 내국인, 외국인 > 약관 동의 | Page | Web view | Story 1 |
| 46 | FO-MEM-B010501 | 회원가입-회원 유형 선택 > 내국인, 외국인 > 약관 동의 > 약관보기 상세 | Layer | Web view | Story 1 |
| 47 | FO-MEM-B010600 | 회원가입-회원 유형 선택 > 내국인, 외국인 > 회원정보 추가입력 | Page | Web view | Story 4 |
| 48 | FO-MEM-B010700 | 회원가입-회원 유형 선택 > 내국인, 외국인 > 회원가입 완료 | Page | Web view | Story 2 |
| 49 | FO-MEM-B010800 | 회원가입-회원 유형 선택 > 내국인, 외국인 > 핀번호 설정 | Page | Web view | Story 3 |
| 50 | FO-MEM-B020100 | 회원가입-회원 유형 선택 > 어린이 회원 > 보호자 결제 동의 | Page | Web view | Story 1 |
| 51 | FO-MEM-B020200 | 회원가입-회원 유형 선택 > 어린이 회원 > 보호자(법정 대리인) 동의 | Layer | Web view | Story 1 |

### 메인

| 행 | 화면 ID | 메뉴 경로 | 유형 | 구현 표시 | FE 상태 |
| ---: | --- | --- | --- | --- | --- |
| 52 | FO-MAI-A010000 | 홈 > 기본화면 | Page | Native · Web view | Story 6 |
| 53 | (ID 없음) | 홈 > 팝업 | Layer | Native · Web view | — |
| 54 | (ID 없음) | 홈 > 스플래시 | Layer | Native · Web view | — |
| 55 | (ID 없음) | 홈 > 전체 보기 | Layer | Native · Web view | — |
| 56 | FO-MAI-A010000 | 홈 > 회원가입 혜택 | Layer | Native · Web view | Story 6 |
| 57 | FO-MAI-A010100 | 홈 > 개인화 서비스 안내 | Layer | Native · Web view | — |
| 58 | FO-MAI-A010200 | 홈 > GPS 감지 안내 (공항 내) | Layer | Native · Web view | — |
| 59 | FO-MAI-A010300 | 홈 > GPS 감지 안내 (공항 외) | Layer | Native · Web view | — |

### 마이페이지

| 행 | 화면 ID | 메뉴 경로 | 유형 | 구현 표시 | FE 상태 |
| ---: | --- | --- | --- | --- | --- |
| 60 | FO-MYP-A000000 | 마이페이지 > 기본화면 | Page | Web view | — |
| 61 | FO-MYP-A010100 | 마이페이지 > 내 번호 | Layer | Native · Web view | — |
| 62 | FO-MYP-A010101 | 마이페이지 > 내 정보관리 내 정보 보기 > 간편 로그인 연결 > 생체인증 | Page | Native | Story 7 |
| 63 | FO-MYP-A010102 | 마이페이지 > 내 정보관리 내 정보 보기 > 간편 로그인 연결 > 간편비밀번호 | Page | Native · Web view | Story 3 |
| 64 | FO-MYP-A010200 | 마이페이지 > 내 정보관리 내 정보 보기 > 회원정보 변경 | Page | Web view | Story 6 |
| 65 | FO-MYP-A010201 | 마이페이지 > 내 정보관리 내 정보 보기 > 회원정보 변경 > 본인인증 정보 변경 | Page | Web view | Story 1 |
| 66 | FO-MYP-A010300 | 마이페이지 > 내 정보관리 내 정보 보기 > 비밀번호 변경 | Page | Web view | Story 4 |
| 67 | FO-MYP-A010400 | 마이페이지 > 내 정보관리 내 정보 보기 > 정보수신 설정 | Page | Web view | Story 4 |
| 68 | FO-MYP-A010500 | 마이페이지 > 내 정보관리 내 정보 보기 > 기업회원 설정 | Page | Web view | — |
| 69 | FO-MYP-A010700 | 마이페이지 > 내 정보관리 내 정보 보기 > 이용약관 | Page | Web view | Story 1 |
| 70 | FO-MYP-A010800 | 마이페이지 > 내 정보관리 내 정보 보기 > 개인정보처리방침 | Page | Web view | — |
| 71 | FO-MYP-A011000 | 마이페이지 > 내 정보관리 내 정보 보기 > 로그아웃 | function | Web view | — |
| 72 | FO-MYP-A011100 | 마이페이지 > 내 정보관리 내 정보 보기 > 회원탈퇴 | Page | Web view | Story 5 |
| 73 | FO-MYP-A020100 | 마이페이지 > 이용권 > 이용권 보관함 | Swipe View | Native · Web view | — |
| 74 | FO-MYP-A020201 | 마이페이지 > 이용권 > 사용내역 > 목록 | Page | Web view | — |
| 75 | FO-MYP-A020202 | 마이페이지 > 이용권 > 사용내역 > 상세_카드 혜택용 | Page | Web view | Story 2 |
| 76 | FO-MYP-A020203 | 마이페이지 > 이용권 > 사용내역 > 상세_구매/증정용 | Page | Web view | — |
| 77 | FO-MYP-A020300 | 마이페이지 > 이용권 > 이용권 등록 | Page | Web view | — |
| 78 | FO-MYP-A020301 | 마이페이지 > 이용권 > 이용권 등록 > QR/바코드 스캔 | Page | Web view | — |
| 79 | FO-MYP-A020400 | 마이페이지 > 이용권 > 유효기간 연장 | Layer | Web view | — |
| 80 | FO-MYP-A030100 | 마이페이지 > 내 카드 > 목록 | Page | Web view | Story 6 |
| 81 | FO-MYP-A030200 | 마이페이지 > 내 카드 > 상세 | Page | Web view | Story 10 |
| 82 | FO-MYP-A030201 | 마이페이지 > 내 카드 > 상세 > 이용권 발급 내역 | Layer | Web view | — |
| 83 | FO-MYP-A040101 | 마이페이지 > 내 주문관리 주문 내역 > 주문 내역 > 주문 목록 | Page | Web view | — |
| 84 | FO-MYP-A040102 | 마이페이지 > 내 주문관리 주문 내역 > 주문 내역 > 주문 상세 | Page | Web view | — |
| 85 | FO-MYP-A040103 | 마이페이지 > 내 주문관리 주문 내역 > 주문 내역 > 취소신청 정보입력 | Page | Web view | — |
| 86 | FO-MYP-A040104 | 마이페이지 > 내 주문관리 주문 내역 > 주문 내역 > 교환신청 정보입력 | Page | Web view | — |
| 87 | FO-MYP-A040105 | 마이페이지 > 내 주문관리 주문 내역 > 주문 내역 > 선물하기 정보입력 | Page | Web view | — |
| 88 | FO-MYP-A040200 | 마이페이지 > 내 주문관리 주문 내역 > 취소/교환 내역 | Page | Web view | — |
| 89 | FO-MYP-A050100 | 마이페이지 > 내 활동관리 활동 내역 > 위시 리스트 | Page | Web view | — |
| 90 | FO-MYP-A050201 | 마이페이지 > 내 활동관리 활동 내역 > 내 리뷰 > 작성한 리뷰 | Page | Web view | — |
| 91 | FO-MYP-A050202 | 마이페이지 > 내 활동관리 활동 내역 > 내 리뷰 > 작성 가능한 리뷰 | Page | Web view | — |
| 92 | FO-MYP-A050301 | 마이페이지 > 내 활동관리 활동 내역 > 1:1문의 > 목록 | Page | Web view | — |
| 93 | FO-MYP-A050302 | 마이페이지 > 내 활동관리 활동 내역 > 1:1문의 > 상세 | Page | Web view | — |
| 94 | FO-MYP-A050400 | 마이페이지 > 내 활동관리 활동 내역 > 참여 이벤트 | Page | Web view | — |
| 95 | FO-MYP-A060000 | 마이페이지 > 포인트 현황 | Page | Web view | Story 4 |
| 96 | FO-MYP-A070000 | 마이페이지 > 등급 혜택 | Page | Web view | — |
| 97 | FO-MYP-A080100 | 마이페이지 > 선물함 > 보낸 선물 목록 | Page | Web view | — |
| 98 | FO-MYP-A080201 | 마이페이지 > 선물함 > 보낸 선물 목록 > 이용권 | Page | Web view | — |
| 99 | FO-MYP-A080202 | 마이페이지 > 선물함 > 보낸 선물 목록 > 보낸 선물 이력보기 | Page | Web view | — |
| 100 | FO-MYP-A080203 | 마이페이지 > 선물함 > 보낸 선물 목록 > 선물 취소 | Layer | Web view | — |
| 101 | FO-MYP-A080200 | 마이페이지 > 선물함 > 받은 선물 목록 | Page | Web view | — |
| 102 | FO-MYP-A090101 | 마이페이지 > 내 쿠폰함 > 쿠폰 목록 > 할인 쿠폰 | tab | Web view | — |
| 103 | FO-MYP-A090102 | 마이페이지 > 내 쿠폰함 > 쿠폰 목록 > 제휴사 쿠폰 | tab | Web view | — |
| 104 | FO-MYP-A090200 | 마이페이지 > 내 쿠폰함 > 쿠폰 등록 | Page | Web view | — |
| 105 | FO-MYP-A090201 | 마이페이지 > 내 쿠폰함 > 쿠폰 등록 > QR code•Barcode scan | Page | Web view | — |
| 106 | FO-MYP-A090300 | 마이페이지 > 내 쿠폰함 > 할인 쿠폰 상세 | Page | Web view | — |
| 107 | FO-MYP-A090400 | 마이페이지 > 내 쿠폰함 > 제휴사 쿠폰 상세 | Page | Web view | — |
| 108 | FO-AIP-A010000 | 마이페이지 > 내 항공편 관리 내 항공편 > 항공편 등록 | Page | Web view | — |
| 109 | FO-AIP-A010100 | 마이페이지 > 내 항공편 관리 내 항공편 > 항공편 검색 결과 | Page | Web view | — |
| 110 | FO-MYP-A100100 | 마이페이지 > 내 항공편 관리 내 항공편 > 항공편 목록 | Page | Web view | — |
| 111 | FO-MYP-A100200 | 마이페이지 > 내 항공편 관리 내 항공편 > 항공편 상세(항공편 등록 완료) | Page | Web view | — |
| 112 | FO-PRD-C030304 | 마이페이지 > 더라운지 eSIM > eSIM 데이터 상세 > 데이터 그래프 | Link | Web view | — |

### 사용처

| 행 | 화면 ID | 메뉴 경로 | 유형 | 구현 표시 | FE 상태 |
| ---: | --- | --- | --- | --- | --- |
| 113 | FO-SCM-A010000 | 사용처 탐색 > 공항 라운지 목록 | Page | Web view | — |
| 114 | FO-SCM-A010100 | 사용처 탐색 > 공항 라운지 목록 > 사용처 탐색(공항) | Layer | Web view | — |
| 115 | FO-SCM-A010201 | 사용처 탐색 > 공항 라운지 목록 > 라운지 상세 > 상세설명 | Tab | Web view | — |
| 116 | FO-SCM-A010202 | 사용처 탐색 > 공항 라운지 목록 > 라운지 상세 > 리뷰 | Tab | Web view | — |
| 117 | FO-SCM-A020000 | 사용처 탐색 > 공항 F&B 목록 | Page | Web view | — |
| 118 | FO-SCM-A020100 | 사용처 탐색 > 공항 F&B 목록 > 사용처 탐색(공항) | Layer | Web view | — |
| 119 | FO-SCM-A020201 | 사용처 탐색 > 공항 F&B 목록 > 다이닝 상세 > 상세설명 | Tab | Web view | — |
| 120 | FO-SCM-A020202 | 사용처 탐색 > 공항 F&B 목록 > 다이닝 상세 > 리뷰 | Tab | Web view | — |
| 121 | FO-SCM-A020301 | 사용처 탐색 > 공항 F&B 목록 > 공항커피 상세 > 상세설명 | Tab | Web view | — |
| 122 | FO-SCM-A020302 | 사용처 탐색 > 공항 F&B 목록 > 공항커피 상세 > 리뷰 | Tab | Web view | — |
| 123 | FO-SCM-A030000 | 사용처 탐색 > 공항 교통 목록 | Page | Web view | — |
| 124 | FO-SCM-A030100 | 사용처 탐색 > 공항 교통 목록 > 사용처 탐색(교통) | Layer | Web view | — |
| 125 | FO-SCM-A030200 | 사용처 탐색 > 공항 교통 목록 > 리무진 상세 | Page | Web view | — |
| 126 | FO-SCM-A030300 | 사용처 탐색 > 공항 교통 목록 > 공항직통열차 상세 | Page | Web view | — |
| 127 | FO-SCM-A040000 | 사용처 탐색 > 공항 편의 목록 | Page | Web view | — |
| 128 | FO-SCM-A040100 | 사용처 탐색 > 공항 편의 목록 > 사용처 탐색(공항) | Layer | Web view | — |
| 129 | FO-SCM-A040201 | 사용처 탐색 > 공항 편의 목록 > 공항편의 상세 > 상세설명 | Tab | Web view | — |
| 130 | FO-SCM-A040202 | 사용처 탐색 > 공항 편의 목록 > 공항편의 상세 > 리뷰 | Tab | Web view | — |
| 131 | FO-SCM-A040300 | 사용처 탐색 > 공항 편의 목록 > 공항발렛 상세 | Page | Web view | — |
| 132 | FO-SCM-A050000 | 사용처 탐색 > 호텔 목록 | Page | Web view | — |
| 133 | FO-SCM-A050100 | 사용처 탐색 > 호텔 목록 > 사용처 탐색(호텔) | Layer | Web view | — |
| 134 | FO-SCM-A050201 | 사용처 탐색 > 호텔 목록 > 호텔 상세 > 상세설명 | Tab | Web view | — |
| 135 | FO-SCM-A050202 | 사용처 탐색 > 호텔 목록 > 호텔 상세 > 리뷰 | Tab | Web view | — |
| 136 | FO-SCM-A050300 | 사용처 탐색 > 호텔 목록 > 호텔발렛 상세 | Page | Web view | — |
| 137 | FO-SCM-A060000 | 사용처 탐색 > 골프장 목록 | Page | Web view | — |
| 138 | FO-SCM-A060100 | 사용처 탐색 > 골프장 목록 > 사용처 탐색(골프) | Layer | Web view | — |
| 139 | FO-SCM-A060201 | 사용처 탐색 > 골프장 목록 > 골프장 상세 > 상세설명 | Tab | Web view | — |
| 140 | FO-SCM-A060202 | 사용처 탐색 > 골프장 목록 > 골프장 상세 > 리뷰 | Tab | Web view | — |
| 141 | FO-SCM-A060301 | 사용처 탐색 > 골프장 목록 > 골프연습장 상세 > 상세설명 | Tab | Web view | — |
| 142 | FO-SCM-A060302 | 사용처 탐색 > 골프장 목록 > 골프연습장 상세 > 리뷰 | Tab | Web view | — |
| 143 | FO-PRD-B010000 | 사용처 탐색 > 패스트트랙 > 소개 | Link | Web view | — |
| 144 | FO-PRD-B010100 | 사용처 탐색 > 패스트트랙 > 상세 | Link | Web view | — |
| 145 | FO-PRD-C010000 | 사용처 탐색 > 더라운지 eSIM > 더라운지 eSIM 상세 | Link | Web view | — |

### 상품

| 행 | 화면 ID | 메뉴 경로 | 유형 | 구현 표시 | FE 상태 |
| ---: | --- | --- | --- | --- | --- |
| 146 | FO-PRD-A010000 | 상품 > 상품 목록 | Page | Web view | — |
| 147 | FO-PRD-A010100 | 상품 > 상품 목록 > 상품 상세_공통 | Page | Web view | — |
| 148 | FO-PRD-B010000 | 상품 > 패스트 트랙 > 상품 상세_패스트트랙 | Page | Web view | — |
| 149 | FO-PRD-B010100 | 상품 > 패스트 트랙 > 상품 상세_패스트트랙 > 상품소개 | External Page | Web view | — |
| 150 | FO-PRD-B010200 | 상품 > 패스트 트랙 > 상품 상세_패스트트랙 > 공항 검색 | External Page | Web view | — |
| 151 | FO-PRD-B010300 | 상품 > 패스트 트랙 > 상품 상세_패스트트랙 > 상품 선택 | External Page | Web view | — |
| 152 | FO-PRD-B010400 | 상품 > 패스트 트랙 > 상품 상세_패스트트랙 > 예약 정보 입력_1. 날짜/시간 | External Page | Web view | — |
| 153 | FO-PRD-B010500 | 상품 > 패스트 트랙 > 상품 상세_패스트트랙 > 예약 정보 입력_2.예약자 | External Page | Web view | — |
| 154 | FO-PRD-B010105 | 상품 > 패스트 트랙 > 상품 상세_패스트트랙 > 주문정보 확인 | External Page | Web view | — |
| 155 | FO-PRD-C010000 | 상품 > eSIM > eSIM 상품 선택 | Page | Web view | — |
| 156 | FO-PRD-C020100 | 상품 > eSIM > 국가별 eSIM > 국가 선택 | External Page | Web view | — |
| 157 | FO-PRD-C020200 | 상품 > eSIM > 국가별 eSIM > 플랜 선택 | External Page | Web view | — |
| 158 | FO-PRD-C020201 | 상품 > eSIM > 국가별 eSIM > 플랜 선택 > 선택한 플랜 확인 | External Page | Web view | — |
| 159 | FO-PRD-C020301 | 상품 > eSIM > 국가별 eSIM > 구매/선물 > eSIM_선물하기 | Page | Web view | — |
| 160 | FO-PRD-C020302 | 상품 > eSIM > 국가별 eSIM > 구매/선물 > eSIM_주문/결제 | Page | Web view | — |
| 161 | FO-PRD-C020303 | 상품 > eSIM > 국가별 eSIM > 구매/선물 > 알림톡_구매 완료 | 알림톡 | Web view | — |
| 162 | FO-PRD-C020304 | 상품 > eSIM > 국가별 eSIM > 구매/선물 > 알림톡_eSIM 발급 완료 | 알림톡 | Web view | — |
| 163 | FO-PRD-C020305 | 상품 > eSIM > 국가별 eSIM > 구매/선물 > 알림톡_출국일 입력 안내 | 알림톡 | Web view | — |
| 164 | FO-PRD-C020306 | 상품 > eSIM > 국가별 eSIM > 구매/선물 > eSIM 상세 정보_국가별 | External Page | Web view | — |
| 165 | FO-PRD-C030100 | 상품 > eSIM > 글로벌 eSIM > 상품 상세 | Page | Web view | — |
| 166 | FO-PRD-C030201 | 상품 > eSIM > 글로벌 eSIM > 구매/선물 > 용량 선택 | Bottom Sheet | Web view | — |
| 167 | FO-PRD-C030202 | 상품 > eSIM > 글로벌 eSIM > 구매/선물 > 선물하기_공통 | 중복 | Web view | — |
| 168 | FO-PRD-C030203 | 상품 > eSIM > 글로벌 eSIM > 구매/선물 > 주문/결제_공통 | 중복 | Web view | — |
| 169 | FO-PRD-C030301 | 상품 > eSIM > 글로벌 eSIM > eSIM 발급 > eSIM 충전/발급 진행중 | External Page | Web view | — |
| 170 | FO-PRD-C030302 | 상품 > eSIM > 글로벌 eSIM > eSIM 발급 > eSIM 발급 완료 | External Page | Web view | — |
| 171 | FO-PRD-C030303 | 상품 > eSIM > 글로벌 eSIM > eSIM 발급 > eSIM 간편등록 안내 | External Page | Web view | — |
| 172 | FO-PRD-C030304 | 상품 > eSIM > 글로벌 eSIM > eSIM 발급 > 데이터 그래프 | External Page | Web view | — |
| 173 | FO-PRD-C030305 | 상품 > eSIM > 글로벌 eSIM > eSIM 발급 > eSIM 상세 정보_전세계 | External Page | Web view | — |
| 174 | FO-PRD-C030306 | 상품 > eSIM > 글로벌 eSIM > eSIM 발급 > 디바이스 변경 안내 | External Page | Web view | — |
| 175 | FO-PRD-C030307 | 상품 > eSIM > 글로벌 eSIM > eSIM 발급 > 충전 내역 | External Page | Web view | — |
| 176 | FO-PRD-C030401 | 상품 > eSIM > 글로벌 eSIM > 가이드 > eSIM 지원 단말기 보기 | External Page | Web view | — |
| 177 | FO-PRD-C030402 | 상품 > eSIM > 글로벌 eSIM > 가이드 > 이용 가능 국가 목록 | External Page | Web view | — |
| 178 | FO-PRD-C030403 | 상품 > eSIM > 글로벌 eSIM > 가이드 > 휴대폰 설정 가이드_AOS | External Page | Web view | — |
| 179 | FO-PRD-C030404 | 상품 > eSIM > 글로벌 eSIM > 가이드 > 휴대폰 설정 가이드_IOS | External Page | Web view | — |
| 180 | FO-PRD-C030405 | 상품 > eSIM > 글로벌 eSIM > 가이드 > 출국/귀국시 설정 가이드 | External Page | Web view | — |
| 181 | FO-PRD-C030406 | 상품 > eSIM > 글로벌 eSIM > 가이드 > 일별 사용 내역 | External Page | Web view | — |
| 182 | FO-PRD-C030407 | 상품 > eSIM > 글로벌 eSIM > 가이드 > 국가별 사용 내역 | External Page | Web view | — |
| 183 | FO-PRD-C030408 | 상품 > eSIM > 글로벌 eSIM > 가이드 > 홍콩/대만 실명인증 안내 | External Page | Web view | — |

### 제휴카드

| 행 | 화면 ID | 메뉴 경로 | 유형 | 구현 표시 | FE 상태 |
| ---: | --- | --- | --- | --- | --- |
| 184 | FO-PLC-A010000 | 제휴카드 > 제휴카드 등록 | Page | Web view | Story 7 |
| 185 | FO-PLC-A010100 | 제휴카드 > 제휴카드 등록 > OCR 스캔 | Page | Native · Web view | Story 4 |
| 186 | FO-PLC-A010101 | 제휴카드 > 제휴카드 등록 > OCR 스캔 > 추가정보 입력 | Page | Native · Web view | Story 1 |
| 187 | FO-PLC-A010200 | 제휴카드 > 제휴카드 등록 > 카드번호 직접입력 | Page | Native · Web view | Story 5 |
| 188 | FO-PLC-A010201 | 제휴카드 > 제휴카드 등록 > 카드번호 직접입력 > 검색된 카드 | Page | Web view | Story 7 |
| 189 | FO-PLC-A010202 | 제휴카드 > 제휴카드 등록 > 카드번호 직접입력 > 제휴카드 등록완료 | Page | Web view | Story 4 |
| 190 | FO-PLC-A020000 | 제휴카드 > 제휴카드 검색 | Page | Web view | Story 5 |

### 회원 주문/결제

| 행 | 화면 ID | 메뉴 경로 | 유형 | 구현 표시 | FE 상태 |
| ---: | --- | --- | --- | --- | --- |
| 191 | FO-ORD-A000000 | 장바구니 > 기본화면 | Page | Web view | — |
| 192 | FO-ORD-A010000 | 장바구니 > 옵션 변경(인원, 매수) | Page | Web view | — |
| 193 | FO-ORD-A020000 | 장바구니 > 옵션 변경(연령별) | Page | Web view | — |
| 194 | FO-ORD-A030000 | 장바구니 > 옵션 변경(시간대별, 연령별) | Page | Web view | — |
| 195 | FO-ORD-A040000 | 장바구니 > 옵션 변경(패키지 상품) | Page | Web view | — |
| 196 | FO-ORD-B000000 | 주문서_바로구매 > 기본화면 | Page | Web view | — |
| 197 | FO-ORD-B010000 | 주문서_바로구매 > 블루멤버스 약관 동의 | Layer | Web view | — |
| 198 | FO-ORD-B020000 | 주문서_바로구매 > 기아멤버스 약관 동의 | Layer | Web view | — |
| 199 | FO-ORD-B030000 | 주문서_바로구매 > 엘포인트 약관 동의 | Layer | Web view | — |
| 200 | FO-ORD-B040000 | 주문서_바로구매 > 쿠폰 적용 | Page | Web view | — |
| 201 | FO-ORD-B050000 | 주문서_바로구매 > 주문실패 | Layer | Web view | — |
| 202 | FO-ORD-B060000 | 주문서_바로구매 > 예약실패 | Layer | Web view | — |
| 203 | FO-ORD-B070000 | 주문서_바로구매 > 주문완료 | Page | Web view | — |
| 204 | FO-ORD-B080000 | 주문서_바로구매 > 예약완료 | Page | Web view | — |
| 205 | FO-ORD-B090000 | 주문서_바로구매 > 개인정보 제공 동의 | Layer | Web view | — |
| 206 | FO-ORD-C000000 | 주문서_선물하기 > 기본화면 | Page | Web view | — |
| 207 | FO-ORD-C010000 | 주문서_선물하기 > 선물발송완료 | Layer | Web view | — |

### 비회원 주문/결제

| 행 | 화면 ID | 메뉴 경로 | 유형 | 구현 표시 | FE 상태 |
| ---: | --- | --- | --- | --- | --- |
| 208 | FO-ORD-D000000 | 비회원 주문서_바로구매 > 기본화면 | Page | Web view | — |
| 209 | FO-ORD-D010000 | 비회원 주문서_바로구매 > 쿠폰 등록 | Layer | Web view | — |
| 210 | FO-ORD-D020000 | 비회원 주문서_바로구매 > 주문완료 | Page | Web view | — |
| 211 | FO-ORD-D030000 | 비회원 주문서_바로구매 > 예약완료 | Page | Web view | — |
| 212 | FO-ORD-E000000 | 비회원 주문서_선물하기 > 기본화면 | Page | Web view | — |
| 213 | FO-ORD-F000000 | 비회원 주문조회 > 기본화면 | Page | Web view | — |
| 214 | FO-ORD-F010000 | 비회원 주문조회 > 비회원 주문 상세 | Page | Web view | — |

### 프로모션/이벤트

| 행 | 화면 ID | 메뉴 경로 | 유형 | 구현 표시 | FE 상태 |
| ---: | --- | --- | --- | --- | --- |
| 215 | FO-PMT-A010000 | 이벤트 > 이벤트 목록 | Page | Web view | — |
| 216 | FO-PMT-A010200 | 이벤트 > 이벤트 상세 > 기본형 | Page | Web view | — |
| 217 | FO-PMT-A010210 | 이벤트 > 이벤트 상세 > 룰렛 | Page | Web view | — |
| 218 | FO-PMT-A010220 | 이벤트 > 이벤트 상세 > 출석체크 | Page | Web view | — |
| 219 | FO-PMT-A010230 | 이벤트 > 이벤트 상세 > 친구초대 | Page | Web view | — |
| 220 | FO-PMT-A010300 | 이벤트 > 당첨자 발표 | Page | Web view | — |

### 쿠폰북

| 행 | 화면 ID | 메뉴 경로 | 유형 | 구현 표시 | FE 상태 |
| ---: | --- | --- | --- | --- | --- |
| 221 | FO-COU-A000000 | 쿠폰북 > 기본화면 | Page | Web view | — |
| 222 | FO-COU-A010000 | 쿠폰북 > 쿠폰북 목록 | Page | Web view | — |
| 223 | FO-COU-A020000 | 쿠폰북 > 쿠폰북 상세 | Layer | Web view | — |

### 공항 안내

| 행 | 화면 ID | 메뉴 경로 | 유형 | 구현 표시 | FE 상태 |
| ---: | --- | --- | --- | --- | --- |
| 224 | FO-AIP-A020100 | 공항 안내 > 국내 공항 라운지 안내 | Page | Web view | — |

### 고객센터

| 행 | 화면 ID | 메뉴 경로 | 유형 | 구현 표시 | FE 상태 |
| ---: | --- | --- | --- | --- | --- |
| 225 | FO-CSO-A010000 | 고객센터 > 공지사항 > 목록 | Page | Web view | — |
| 226 | (ID 없음) | 고객센터 > 공지사항 > 상세 | - | 공백 | — |
| 227 | FO-CSO-A020000 | 고객센터 > 자주 묻는 질문 | Page | Web view | — |
| 228 | FO-CSO-A030000 | 고객센터 > 1:1문의 | Page | Web view | — |
| 229 | FO-CSO-A040100 | 고객센터 > 이용안내 > 목록 | Page | Web view | — |
| 230 | FO-CSO-A040200 | 고객센터 > 이용안내 > 상세 | Page | Web view | — |
| 231 | FO-CSO-A050000 | 고객센터 > 제휴문의 | Page | Web view | — |

### ETC

| 행 | 화면 ID | 메뉴 경로 | 유형 | 구현 표시 | FE 상태 |
| ---: | --- | --- | --- | --- | --- |
| 232 | (ID 없음) | 오퍼월 > 동의화면 | Page | 공백 | — |
| 233 | FO-ETC-B010000 | 쿠폰팩 > 외부 화면 | Page | Web view | — |
| 234 | FO-ETC-C010100 | Error > Error 페이지 | Page | Native · Web view | — |
| 235 | FO-ETC-C010200 | Error > 시스템 점검 | Page | Native · Web view | — |
| 236 | FO-ETC-D000001 | Loading > 스켈레톤 | - | 공백 | — |
| 237 | FO-ETC-D000000 | Loading > 스피너 | Page | Native · Web view | — |

### IA 대응 보류 Story

- Screens/로그인·회원가입/B SNS 로그인 / B-1 가입정보 없음 알림: SNS 로그인 후 알림. 로그인 기본화면(FO-MEM-A010000)과 SNS 토큰 인증(FO-MEM-A010300) 중 어디에 속하는지 IA 대응 확인 필요(GAP-MEM-001)
- Screens/로그인·회원가입/B SNS 로그인 / B-2a 기존 계정에 SNS 연결 알림: SNS 로그인 후 알림. 로그인 기본화면(FO-MEM-A010000)과 SNS 토큰 인증(FO-MEM-A010300) 중 어디에 속하는지 IA 대응 확인 필요(GAP-MEM-001)
- Screens/로그인·회원가입/B SNS 로그인 / B-2b SNS 연결 불가 알림: SNS 로그인 후 알림. 로그인 기본화면(FO-MEM-A010000)과 SNS 토큰 인증(FO-MEM-A010300) 중 어디에 속하는지 IA 대응 확인 필요(GAP-MEM-001)
- Screens/마이페이지/내 정보 / J-1 앱 잠금 (OFF): 앱 잠금 설정은 IA에 화면 ID가 없습니다(시안 J).
- Screens/마이페이지/내 정보 / J-2 앱 잠금 (ON): 앱 잠금 설정은 IA에 화면 ID가 없습니다(시안 J).
- Screens/마이페이지/내 정보 / J-3 앱 잠금 OFF에서 생체ID 선택: 앱 잠금 설정은 IA에 화면 ID가 없습니다(시안 J).
- Screens/마이페이지/내 정보 / J-4 현재 잠금 비밀번호 입력: 앱 잠금 설정은 IA에 화면 ID가 없습니다(시안 J).
- Screens/마이페이지/내 정보 / J-5 잠금 비밀번호 입력: 앱 잠금 설정은 IA에 화면 ID가 없습니다(시안 J).
- Screens/마이페이지/내 정보 / J-6 생체인식 사용 확인: 앱 잠금 설정은 IA에 화면 ID가 없습니다(시안 J).

### 다른 TO-BE 시트

| 시트 | 원본 행 | 고유 화면 ID | Story 연결 | 비고 |
| --- | ---: | ---: | ---: | --- |
| `TO-BE  FO_판매채널` | 18 | 18 | 16 | DEC-006 |
| `TO-BE  PO-PO-K` | 28 | 28 | 0 | WBS `2.4.1.2` 비고에 따라 우리 FE 범위·실적에서 제외 |
| `TO-BE  OO` | 14 | 13 | 0 | DEC-007 |
| `TO-BE  OO_K` | 11 | 11 | 0 | DEC-007 |

<!-- ia-progress:end -->

이전 IA v0.2(MO-·구 APP/WEB ID) 기반 Phase 후보 표는 2026-12-14에 이 표로 교체했습니다. 이전 내용은 저장소 이력에서 확인합니다.

---

## 화면 수와 개발량의 구분

[자동 대조 결과](ia-audit.md)는 원본 행·화면 ID·구현 표시를 집계합니다. 카드에서는 공통 구현, 환경별 동작, 외부 계약, 통합검증을 확인해 작업량과 실제 진행을 기록합니다.

---

## 변경 이력

| 날짜 | 변경 |
|------|------|
| 2026-12-29 | `ia_progress.py`가 `screenParameters(...)`와 `const ia = [...]`로 적은 IA 연결도 읽도록 고치고 표를 다시 생성. Story 연결 화면 ID 23개 → 42개, 판매채널 시트 0개 → 16개 |
| 2026-12-14 | IA v0.2 기반 Phase 후보 표를 IA v0.8 화면별 FE 진행 표로 교체. Story `parameters.ia` 연결·검사 테스트·Storybook `검수/IA 진행률`·`ia_progress.py` 추가. 인프라 표는 기술 기반 섹션으로 유지 |
| 2026-12-08 | Drive 원본 기준으로 IA 305행을 다시 대조하고 WBS 계획·비고와 lounge 공통 UI 재구성 카드를 연결 |
| 2026-10-23 | WebView·website를 `front-end/web/` 단일 앱으로 통합(TASK-P0-WEB-INTEGRATION-001, DEC-012). 실행 기반 행과 Phase 0 구조 문서의 위치 표기를 갱신. 과거 카드·검증 기록은 원본대로 보존하고 후속 카드로 연결 |
| 2026-10-06 | 초기 생성 |
| 2026-10-06 | 기존 IA 기반 화면 후보 입력. 원본 ID·이름·담당 일치 재검토 필요 |
| 2026-10-06 | Ready·실제 카드 대시보드 분리, Phase·계약 규칙 정합, 원본 IA 대조 연결 |
| 2026-10-08 | APP IA의 WebView 중심 구분과 Native 잔여 5개 ID를 반영. 현재 APP 193개·WEB 161개 고유 ID로 화면군 갱신. ID 공백·수식 오류·중복은 기능 제외로 확정하지 않고 원본 행으로 보존 |
| 2026-10-07 | MO 계열에서 원본에 있는 ID를 빠진 것만 반영 (CMM B/C/D/E/F, MAI A/B/C, MEM A02~A04, SRC A02, PMT A01/A02). 판매채널 14개와 OO 44개 행 추가. `FO_APP`·`FO_WEB` 393개가 미반영임이 확인되어 APP·WEB 화면군 섹션 추가. 원본 미확인 ID(MO-MEM-A000000, MO-PMT-A010000)는 행에 표시 |
