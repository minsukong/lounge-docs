---
name: lounge-card
description: 더라운지 기능 묶음(IA 분류 단위) 작업 카드를 만들거나 갱신한다. 새 기능 묶음을 시작할 때, 합의된 내용을 정리할 때, 착수 범위(Ready)를 판단할 때 사용한다.
---

# lounge-card

## 시작 위치
문서 저장소와 읽을 범위는 [스킬 공통 시작 위치](../AGENTS.md#시작-위치)를 따른다. 자동 스킬 호출이 없어도 이 SKILL.md를 직접 읽어 수행할 수 있다.
가까운 AGENTS.md와 이번 카드·근거를 우선한다. IA는 후보 자료이며, 승인 없는 정책·endpoint·parser·API mock·fixture·handler·Bridge command를 만들지 않는다.

## docs 적용

이번 작업에 해당하는 항목만 읽는다. 상대 링크는 공용 원본 SKILL.md 위치 기준이다.

- 범위·플랫폼 담당은 [프로젝트 핵심 정보](../../../ai/project.md)를 실제 코드·사용처와 비교해 정한다.
- 화면·폼 범위는 [UI 기준](../../../ai/ui.md)·[접근성 기준](../../../ai/accessibility.md)·[Storybook 기준](../../../ai/storybook.md), 비동기 흐름은 [네트워크·성능 기준](../../../ai/performance.md)으로 상태(성공·실패·취소·로딩·빈 상태)를 빠짐없이 적는다.
- 인증·외부 입력은 [보안 기준](../../../ai/security.md), Native 경계는 [WebView 가이드](../../../guides/platform/webview/app_webview_guide.html), 외부 결제는 [외부 결제 기준](../../../ai/app_external_payment.md)으로 다른 팀과 협의할 항목을 찾는다.
- 검증 방법은 [품질 기준](../../../ai/quality.md)을 따른다. 가이드 예시를 승인된 동작·계약으로 쓰지 않는다.

## 작업

[작업 카드 양식](../../task-card.md)을 사용한다. 카드는 기능 묶음(IA 분류, 예: 회원·로그인) 하나에 한 장이다. 명세를 따로 만들지 않고 이 카드에 모은다.

1. 기존 카드가 있으면 갱신한다. 없을 때만 tasks/에 새로 만든다. 작은 수정에는 카드를 만들지 않는다.
2. 근거를 연결한다: IA 시트·분류, 기획서 Figma 페이지·노드, 디자인 노드, WBS ID. 화면 ID 목록은 카드에 다시 적지 않는다. 화면 ID는 Story의 `parameters.ia`가 기준이고 화면별 진행은 progress의 IA 표가 보여 준다.
3. 범위를 FE가 만드는 것과 제외(BE·Native·다음 단계)로 나눈다. 계약이 미정이면 UI는 진행하고 연동은 상태로 남긴다. 카드를 UI·연동으로 쪼개지 않는다.
4. 기획 빈칸·모순은 [GAP 기록](../../gaps/README.md)에, 결정이 필요한 질문은 [결정 기록](../../decisions.md)에 두고 카드에는 ID와 영향(UI / 연동)만 적는다.
5. Ready를 판정한다. 이번 묶음에 필요한 정책·API·Bridge만 본다. 프로젝트 전체 미정을 blocker로 만들지 않는다.
   - UI만 독립 검수할 수 있으면 Ready-UI, 필요한 계약·선행 조건이 모두 합의되면 Ready-Integration, 필수 결정이 남으면 Blocked, 근거가 부족하면 TBD.
   - API·Bridge를 Agreed로 쓰려면 책임자·문서·버전 근거가 있어야 한다.
6. [진행 현황](../../progress.md)의 작업 대시보드에 카드 링크·상태·막힌 것 한 줄을 남긴다.

정책을 새로 정하거나, 카드가 있다는 이유로 Ready를 주거나, 외부 tracker 게시·코드 구현으로 이어가지 않는다. 결과는 카드 경로·Ready 판정·막힌 ID·다음 행동으로 보고한다.

## 출처와 적용 의도

[to-spec](https://github.com/mattpocock/skills/blob/main/skills/engineering/to-spec/SKILL.md)·[to-tickets](https://github.com/mattpocock/skills/blob/main/skills/engineering/to-tickets/SKILL.md)의 역할(합의 내용 정리, 검수 가능한 단위와 실제 blocker)을 참고해 더라운지에 맞게 재작성했다. 2026-12-14 기존 lounge-spec·lounge-tickets·lounge-ready를 이 스킬 하나로 합쳤다. 명세·카드·Ready를 각각 쓰는 부담이 커서 실제로 쓰이지 않았기 때문이다.

[출처·대응·변경 이유 안내](../../index.md#6-공용-스킬-6개-선택-기준)는 참고 자료다. 실행 기준은 이 스킬과 적용 지침·카드다.
