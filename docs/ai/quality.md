# Lint, Test와 Storybook 품질 핵심 규칙

앱 초기 구성·라우트·개발 검수·빌드·배포 설정 변경에는 [앱·개발 화면·배포 경계 필수 기준](../guides/architecture/build-boundary.md)을 반드시 적용합니다. 운영 라우트와 최종 결과물의 제외 여부를 확인하고, 실행하지 않은 검사는 완료 근거로 기록하지 않습니다.

> 기준 원본: [Lint 가이드](../guides/lint/index.html), [테스트 가이드](../guides/testing/index.html), [Storybook 구축·운영 가이드](../guides/storybook/index.html)
>
> 이 문서는 AI 코딩용 요약입니다. 충돌하거나 세부 판단이 필요하면 기준 원본을 확인합니다.

## 역할

- TypeScript 검사는 타입과 모듈 경계의 오류를 확인합니다.
- Lint는 코드를 실행하지 않고 정적 패턴, Next.js 규칙과 기본 접근성 오류를 확인합니다.
- Lint가 발견하지 못하는 접근성 항목(스크린 리더 낭독, 포커스 이동, 대비)은 `accessibility.md`에서 수작업 검증 기준을 확인합니다.
- Test는 코드를 실행해 사용자 동작과 실제 결과를 확인합니다.
- Storybook은 Component, Feature와 사용자에게 노출되는 Screen의 실제 렌더링, 공개 API, 주요 상태와 Viewport를 애플리케이션 전체 실행과 분리해 확인합니다.
- Lint가 디자인 의도와 모든 접근성을 판단한다고 가정하지 않습니다.

## 테스트 범위

- 오류 영향이 큰 순수 로직, 조건 분기, 폼 검증과 핵심 사용자 동작을 우선합니다.
- 컴포넌트 테스트는 구현 세부사항보다 사용자가 보는 역할, 이름, 상태와 결과를 검증합니다.
- 단순 표시 컴포넌트, Tailwind 클래스 문자열과 라이브러리 내부 동작을 형식적으로 테스트하지 않습니다.
- 모든 컴포넌트와 Hook에 테스트를 강제하지 않습니다.
- 실제 운영 토큰, 카드정보와 개인정보를 테스트 데이터로 사용하지 않습니다.
- 보안 관련 변경은 `security.md`에서 외부 입력, 권한, 저장소, Secret, 로그와 통합 검증 범위를 추가로 확인합니다.

## 현재 도구와 명령

- 단위·컴포넌트 테스트: Vitest, React Testing Library, user-event, jest-dom
- 기본 확인 순서:

```bash
npm run typecheck
npm run lint
npm run test
```

- Story를 추가하거나 변경했다면 프로젝트에 정의된 Storybook 정적 Build 명령도 실행합니다. 실제 Script 이름은 `package.json`을 기준으로 확인하며 존재하지 않는 명령을 추측하지 않습니다.
- 병합 또는 통합 영향이 있는 변경에서는 `front-end/web`의 실제 package에 정의된 `npm run build`도 실행합니다. 애플리케이션 Build와 배포 Artifact에는 `docs/`를 포함하지 않습니다.
- API, Query, 비동기 UI, 이미지, 폰트 또는 초기 전송에 영향을 주는 변경은 `performance.md`에서 저속 네트워크, 연결 중단과 성능 회귀 검증 기준을 추가로 확인합니다.
- `Screens/` Story를 추가하거나 바꾸면 web `npm run test`에 포함된 IA 대응 검사(`src/dev/ia/ia-coverage.test.ts`)가 IA ID 누락·오타를 잡습니다. 통과하면 `python docs/workflow/scripts/ia_progress.py`로 progress 표를 갱신합니다.
- E2E와 커버리지 기준은 실제 필요가 생길 때 추가합니다.
- 기획과 Backend API 계약이 확정되기 전에는 API Mock, fixture와 handler를 만들지 않습니다. 계약 확정 후 사용할 수 있는 Backend 환경에서 필요한 상태를 재현하기 어렵다면 Front-end 책임자 또는 프로젝트 담당자와 테스트 범위·관리 책임을 정한 뒤 [API Mock 도입 판단 기준](../common-source/api-mocking.md)에 따라 선택합니다.
