# TASK-MEM: 회원·로그인

| 항목 | 내용 |
| --- | --- |
| 카드 ID | TASK-MEM |
| IA 범위 | TO-BE FO_APPWEB / 회원·로그인 (FO-MEM-A01~A03 로그인·찾기, B01~B02 가입) |
| 기획서 | [03 로그인&회원가입](https://www.figma.com/design/fEvoOoUjZLoGIZpIMOIgS0/?node-id=40002113-4) |
| 디자인 | [TLDS3.0 로그인·회원가입](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5029-45347&m=dev) |
| 코드·Story | `front-end/web/src/features/auth/`, Storybook `Screens/로그인·회원가입/*` |
| WBS | 2.4.1.2.2.3 회원/로그인 2026-11-17~12-11(실API 2027-02-01 이후), 2.4.1.2.1 범위·IA·연동 확인 2026-12-14~12-24 |
| Ready | Ready-UI. 연동은 Blocked(API·세션·Bridge 계약 없음) |
| 진행 | UI: 검수 · 연동: 미착수 |
| API·Bridge 계약 | API: TBD(투비소프트 제작 중, Swagger 형태 예정) · Bridge: TBD(앱 개발자 미정) |
| 담당 | FE: FE PL · BE: 투비소프트 · Native: TBD · 기획: 새 기획 PL |

## 범위

- FE가 만드는 것: 로그인(일반·SNS·최근 로그인·간편비밀번호), 아이디·비밀번호 찾기, 내국인·외국인·어린이·SNS 후 가입 화면과 각 상태.
- 제외: 인증·세션 API와 토큰 저장(BE·DEC-002), 본인인증·SNS SDK·생체인증 호출(Native), 약관 전문(기획·운영).
- 흐름: 로그인 유형 선택 → 입력 → 성공 / 오류 얼럿·인증번호 만료·재발송·잠금. 가입은 회원 유형 → 본인인증 → 기존 계정 확인 → 방법 → ID/PW → 약관 → 정보 → 완료(→ 간편비밀번호).

## 막힌 것

| ID | 내용 | 영향 | 담당 |
| --- | --- | --- | --- |
| [GAP-MEM-001](../gaps/member.md) | SNS 가입정보 없음 알림의 IA 화면 불명확 | UI(IA 연결 보류) | 기획 |
| [GAP-MEM-002](../gaps/member.md), GAP-MEM-003 | 어린이 보호자 본인확인·공통 단계 IA 행 없음 | UI(IA 연결 보류) | 기획 |
| GAP-MEM-004, GAP-MEM-005 | 간편비밀번호·생체인증의 웹·Native 경계 | 연동 | 기획·Native |
| [DEC-002](../decisions.md) | 세션·자동 로그인·로그아웃과 Web/Native 책임 | 연동 | BE·Native·FE |
| [DEC-003](../decisions.md) | 가입·약관·미성년자·소셜 연결 정책 | 연동 | 기획·운영·BE |

## 작업 기록

- 2026-12-11: 모바일 Figma 프레임 60개 UI 구현·로컬 검수. 상세는 [이전 카드](fo-auth-ui.md). Safari 15·실기기 미검증.
- 2026-12-14: Story에 IA ID 연결(23개 ID, 보류 9개). 보류·불일치는 [GAP 기록](../gaps/member.md)에 정리. web 테스트 126개·ui 린트·Storybook 빌드 Pass.

## 다음 행동

- 새 기획 PL에게 GAP-MEM-001~005 확인 요청(kong 전달).
- Swagger 초안이 오면 lounge-api-review로 로그인·가입 API 대조 후 연동 칸을 Draft로 갱신.
