# 공용 스킬 원본 안내

docs/workflow/skills/[스킬 이름]/SKILL.md가 여섯 프로젝트 스킬의 기준 원본입니다. 특정 AI 제품·모델·전용 도구 호출에 의존하지 않는 Markdown 지침으로 관리합니다.

## 출처와 적용 의도

현재 lounge-*는 Matt Pocock의 skills를 참고해 더라운지에 맞게 재작성한 프로젝트 지침이다. 원본 설치본이나 자동 동기화본이 아니다. 출처·원본 대응·프로젝트 추가·변경 이유는 [사람용 안내의 출처와 적용 의도](../index.html#workflow-skill-origin)와 [같은 내용의 Markdown](../index.md#6-공용-스킬-6개-선택-기준)에 있다. 실행은 현재 스킬과 적용 지침·카드에 따르며, 원본 링크를 실행 규칙으로 자동 적용하지 않는다. 출처 설명은 참고 자료이며 매 작업의 추가 필수 읽기를 뜻하지 않는다.

## 선택

| 상황 | 읽을 스킬 |
| --- | --- |
| 기획·정책·용어·담당 미정 | [lounge-grill](lounge-grill/SKILL.md) |
| 기능 묶음 카드 작성·갱신, 착수 범위(Ready) 판정 | [lounge-card](lounge-card/SKILL.md) |
| API 계약의 누락·충돌·영향 | [lounge-api-review](lounge-api-review/SKILL.md) |
| Native·WebView 책임·계약·검증 | [lounge-bridge-review](lounge-bridge-review/SKILL.md) |
| 카드 구현·착수 체크·영향 체크·필요 테스트·기록 | [lounge-implement](lounge-implement/SKILL.md) |
| 규칙과 카드 범위 두 관점 리뷰 | [lounge-review](lounge-review/SKILL.md) |

2026-12-14에 lounge-spec·lounge-tickets·lounge-ready는 lounge-card로, lounge-impact는 lounge-implement의 영향 체크로 합쳤습니다.

## 시작 위치

각 스킬은 아래 순서로 문서 저장소를 찾습니다.

- 사용자가 지정한 문서 저장소의 루트 AGENTS.md → docs/AGENTS.md → docs/workflow/AGENTS.md에서 해당 항목만 확인합니다.
- 코드 workspace에 lounge-workflow.json이 있으면 docs_root를 workspace 기준으로 해석합니다. 없고 현재 저장소에 docs/workflow/가 있으면 그 위치를 씁니다. 그 외에는 문서 위치를 먼저 확인하고 임의 경로를 만들지 않습니다.
- 내보낸 복사본의 상대 링크는 찾은 문서 저장소의 `docs/workflow/skills/[스킬 이름]/` 기준으로 해석합니다.

실행 범위는 사용자의 요청과 카드에 따릅니다. 카드 작성이나 리뷰 요청을 자동 구현 권한으로 확대하지 않습니다.

## docs 연결

각 SKILL.md 본문의 “docs 적용”은 읽는 조건·직접 링크·판단에 적용할 항목을 안내합니다. 현재 작업에 해당하는 문서만 선택하고, 적용한 기준과 결과를 카드·명세 또는 검토 결과에 연결합니다. 공통 해석 기준은 [workflow의 docs 활용 기준](../AGENTS.md#docs-기준을-작업에-연결하기)을 따릅니다.

새 기준을 추가하거나 변경할 때 해당 스킬 본문의 연결도 함께 확인합니다. 본문을 복사하지 않고 필요한 문서·항목을 직접 연결하며, 구현·리뷰처럼 같은 영역을 다루는 스킬의 기준이 어긋나지 않게 합니다. 내보낸 복사본의 상대 링크는 문서 저장소의 공용 원본 위치를 기준으로 해석합니다.

## 편집

- name은 폴더명과 일치하고 description은 실제 적용 상황을 설명합니다.
- 공통 본문에 특정 provider·API·전용 Skill tool·명령 접두어를 요구하지 않습니다.
- 문서 위치는 docs/workflow의 계층 안내와 사용자가 지정한 문서 저장소로 찾습니다.
- 기준 원본을 먼저 수정하고 도구별 복사본을 갱신합니다. 복사본만 수정해 기준을 갈라놓지 않습니다.
- 이 저장소에는 도구 전용 복사본을 두지 않습니다. 팀원은 공용 원본을 직접 읽거나 필요한 도구에만 선택적으로 내보냅니다.
- 내보내기·구문·링크·복사본 일치 검사는 [스크립트 안내](../scripts/AGENTS.md)를 확인합니다.
- Claude Code·Codex 등은 이 폴더를 자동으로 찾지 않습니다. 자동 사용이 필요하면 export_skills.py로 내보내거나, 필요한 SKILL.md 경로를 요청에 직접 적습니다.

## 사용

파일을 읽을 수 있는 AI에는 필요한 SKILL.md의 경로를 지정할 수 있습니다. 자체 스킬 기능이 있다면 [도구 연결 안내](../agent-adapters.md)에 따라 같은 원본을 발견 위치로 내보냅니다.

복사 위치와 호출 문법만 도구마다 다릅니다. 작업 카드·Ready·계약·완료·검증 기준은 동일합니다. 여러 도구가 같은 카드를 동시에 수정할 때는 현재 담당을 정하고 최신 상태를 확인합니다.
