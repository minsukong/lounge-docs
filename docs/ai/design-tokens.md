# lounge 디자인 토큰 기준

[디자인 토큰 가이드](../guides/ui/design_tokens.html) · [lounge 디자인 가이드](lounge-design-guide.md) · [Figma Components 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=2429-55&m=dev)

## 1. 공통 규격의 근거

- [Figma Components 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=2429-55&m=dev)에서 Button·Input·Header의 높이·모서리·상태를 확인합니다. 메인·로그인 등 실제 화면에서는 조합한 결과를 검수합니다.
- 공통 UI의 토큰은 앞으로도 같은 이름으로 함께 바꿀 값 위주로 선정합니다. 특정 화면의 배치는 해당 화면 가까이에서 관리합니다.
- lounge 공통 UI는 프로젝트가 소유하는 Base UI·Nova 기반 컴포넌트를 사용합니다. 디자인 작업 전 [lounge 디자인 가이드](lounge-design-guide.md)를 읽고, 필요한 Figma 원본과 현재 코드의 공개 Props·variant·size를 대조합니다.

## 2. 이름과 범위

| 종류 | 예시 | 적용 |
| --- | --- | --- |
| 컴포넌트 치수 | `components/button/height/default` | 부품·속성·크기가 이름에서 드러나게 합니다. Button과 Input이 같은 수치여도 각자 변경될 수 있으면 따로 이름을 둡니다. |
| 화면 공통 레이아웃 | `layout/mobile/content-padding-inline` | 같은 규격을 지키는 화면 영역과 환경을 이름에 적습니다. |
| 공통 역할 | `primary`, `border`, `ring`, `radius-sm` | 여러 컴포넌트가 같은 의미로 쓰는 역할은 하나로 공유합니다. Light·Dark에 따라 달라지는 색은 각각 연결합니다. |

같은 Button의 크기가 같으면 Primary·Secondary에서 높이를 공유합니다. 색·테두리·포커스는 각 상태에 맞는 공통 역할을 연결합니다. Hover·Focus·Disabled는 구성과 동작에 맞춰 Storybook에서 확인합니다.

## 3. 단위와 표기

Figma에서는 px로 확인하고, Tokens Studio Dimension과 코드는 글자 크기와 비례하는 높이·간격·글자 크기·모서리를 rem으로 관리합니다. **16px은 환산 기준**이며, 루트 글자 크기는 사용자 설정을 따릅니다. 1px 구분선처럼 고정 두께가 의도된 값에는 px를 사용합니다.

| 이름 | Figma | Tokens Studio·코드 |
| --- | --- | --- |
| `components/button/height/xs` | 32px | `2rem` |
| `components/button/height/small` | 36px | `2.25rem` |
| `components/button/height/default` | 40px | `2.5rem` |
| `components/button/height/large` | 48px | `3rem` |
| `components/input/height/default` | 40px | `2.5rem` |

Figma의 `components/button/height/default`, Tokens Studio의 `components.button.height.default`, CSS의 `--button-height-default`는 같은 결정을 가리킵니다. Figma의 화면 상태 이름은 기존 컴포넌트 공개 API와 실제 동작에 맞춰 연결합니다.

| 컴포넌트 | Tokens Studio | 코드 CSS 변수 | 값 |
| --- | --- | --- | --- |
| Button | `components.button.padding-inline.default` | `--button-padding-inline-default` | 0.625rem (10px) |
| Button | `components.button.gap` | `--button-gap` | 0.25rem (4px) |
| Icon Button | `components.icon-button.icon-size.xs` | `--icon-button-icon-size-xs` | 0.75rem (12px) |
| Input | `components.input.padding-block` | `--input-padding-block` | 0.25rem (4px) |

## 4. Tokens Studio와 코드 연결

1. Figma 컴포넌트 원본의 사용처와 모드별 실제 값을 확인합니다.
2. 선정한 역할과 필요한 참조값을 Tokens Studio 세트로 관리합니다. 공통 치수와 단일 상태 값은 `shared`, Light·Dark에 각각 정의한 색은 `light`·`dark`에 둡니다. 기존 Figma Modes와 플러그인에서 갱신하는 방식은 팀의 플러그인 기능을 확인합니다.
3. 코드에서 사용할 값을 [lounge 토큰 JSON](../../tokens/lounge/tokens.json)에 기록합니다. `front-end/`에서 `npm run tokens:sync`로 공통 CSS와 Storybook 참조를 생성하고 `npm run tokens:check`로 최신 여부를 확인합니다. 생성 파일은 토큰 JSON을 통해 갱신합니다.
4. 버튼·입력의 치수와 포커스·비활성·오류, 모드별 대비를 담당 Story와 화면에서 검수합니다. 공통 적용은 `packages/ui`에 모으고 화면 전용 조합은 `front-end/web`의 해당 기능에 둡니다.

[Tokens Studio Figma 변수 가져오기](https://docs.tokens.studio/figma/import/variables/) · [Tokens Studio Figma 내보내기](https://docs.tokens.studio/figma/export/)

## 다크 모드 지원 범위

다크 모드는 현재 필수 대상이 아니며 추후 별도로 제대로 정비합니다. 지금은 지원 수준으로만 대응합니다.

- 새 색 역할을 추가할 때 Dark 값은 Figma 변수에 있으면 연결하고, 없으면 기존 역할 중 가까운 값을 둡니다. Dark 값 확정을 위해 작업을 멈추지 않습니다.
- Dark 모드에서는 글자·아이콘이 배경과 구분되어 읽을 수 있는지 정도만 확인하고, 시안 수준의 세부 일치는 검수 완료 조건에서 제외합니다.
- 화면 전용 색은 Light 기준으로 기존 토큰 중 가까운 것을 우선 사용합니다.

## 5. 현재 적용과 후속 변경

Button·Icon Button·Input과 Badge·Checkbox·Textarea는 Figma에서 확인한 치수와 상태를 코드에 반영했습니다. Dark `background`는 Figma의 실제 `mode/background` 연결인 `neutral/900`을 기준으로 합니다. Header·화면 여백과 소셜 로그인은 해당 컴포넌트를 작업할 때 사용처를 확인하고 채택합니다.

Button과 Icon Button은 코드의 `default`를 Figma Primary, `secondary`를 Secondary, `outline`을 Third에 연결합니다. Primary Hover는 텍스트 버튼의 배경색과 아이콘 버튼의 불투명도를 각각 관리합니다. Tokens Studio에서 내보낸 뒤 새 세션에서 컬렉션과 값을 재조회하고, 실제 컴포넌트 레이어의 변수 연결을 확인합니다.

Figma 변수의 저장·연결 상태와 검수 범위는 [공통 UI·앱 재구성 카드](../workflow/tasks/phase-0-lounge-ui.md)에 기록합니다.
