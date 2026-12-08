# lounge 공통 변수·토큰 운영 초안

**상태 · 검토용 초안**

기존에 만든 변수와 토큰은 초기 테스트에 사용했습니다. 정식 운영 목록은 Figma 컴포넌트 원본에서 실제로 쓸 규격을 고르고, 역할이 읽히는 이름으로 새로 정합니다. 테스트 값은 전환할 때 비교 자료로 사용합니다.

[lounge Components 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=2429-55&m=dev) · [lounge 디자인 가이드](../../ai/lounge-design-guide.md) · [현재 코드의 토큰 기준](../../ai/design-tokens.md)

## 1. 컴포넌트 원본에서 규격을 고릅니다

- Button·Input·Header의 원본을 보고 컴포넌트가 책임지는 높이, 모서리, 상태색을 확인합니다. 메인·로그인처럼 실제 화면에서는 여러 부품을 조합했을 때의 간격, 정렬과 동작을 검수합니다.
- Figma의 원시 숫자와 팔레트는 값의 재료입니다. 예를 들어 Button Default가 연결된 `h-10`은 40px이고, 운영 이름은 `components/button/height/default`입니다. 디자이너는 작업 중 기존처럼 40px을 기준으로 확인할 수 있습니다.
- 같은 컴포넌트 안에서는 높이를 크기별로 한 번 정의합니다. Primary와 Secondary가 모두 Default이면 같은 높이를 쓰고 표면·전경·테두리는 역할에 따라 연결합니다.
- 앱과 웹에서 같은 이름으로 계속 조정할 값부터 토큰화합니다. 시안 한 곳에만 필요한 배치는 그 화면의 레이아웃에서 관리합니다.

[Button 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=1872-3230&m=dev) · [Input 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=1928-3990&m=dev) · [Header 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5096-12776&m=dev)

## 2. 이름에서 사용하는 곳이 보여야 합니다

| 종류 | 예시 | 관리 기준 |
| --- | --- | --- |
| 컴포넌트 치수 | `components/button/height/default` | 실제 컴포넌트명·속성·크기를 적습니다. 높이 변경이 어느 컴포넌트에 적용되는지 이름에서 알 수 있어야 합니다. |
| 화면 공통 레이아웃 | `layout/mobile/content-padding-inline` | 적용 환경과 화면 영역을 드러냅니다. 모바일 본문 좌우 여백처럼 여러 화면이 함께 지키는 값에 사용합니다. |
| 공통 역할 | `primary`, `border`, `ring`, `radius-sm` | 이미 여러 컴포넌트에서 같은 역할로 사용하면 기존 이름을 공유합니다. 모드마다 달라지는 색은 Light·Dark 값을 각각 연결합니다. |

Button과 Input의 기본 높이는 현재 모두 40px이지만 각각의 규격으로 관리합니다. 두 부품이 앞으로 같은 이유로 함께 바뀌어야 한다는 합의가 생기면 그때 공통 기준을 정합니다. 모바일 Header와 Large 버튼도 48px이라는 원시값을 공유할 수 있고, 높이를 변경하는 목적에 맞춰 각각의 토큰을 사용합니다.

## 3. Figma에서는 px, Tokens Studio와 코드에서는 rem

치수를 옮길 때는 **16px을 1rem으로 환산**합니다. 디자이너는 Figma에서 px로 확인하고, Tokens Studio의 Dimension 토큰과 코드는 UI 높이·간격·글자 크기처럼 기본 글자 크기와 비례할 값을 rem으로 관리합니다. 브라우저의 루트 글자 크기는 사용자 설정을 따릅니다. 1px 구분선처럼 고정 두께가 의도된 항목은 px를 사용합니다.

| 토큰 후보 | Figma에서 확인한 값 | Tokens Studio·코드 |
| --- | --- | --- |
| `components/button/height/xs` | 32px | `2rem` |
| `components/button/height/small` | 36px | `2.25rem` |
| `components/button/height/default` | 40px | `2.5rem` |
| `components/button/height/large` | 48px | `3rem` |
| `components/input/height/default` | 40px | `2.5rem` |
| `components/header/height/default` | 48px | `3rem` |
| `layout/mobile/content-padding-inline` | 20px | `1.25rem` |

Figma의 예시 이름은 `components/button/height/default`, Tokens Studio의 토큰 이름은 `components.button.height.default`, CSS 변수는 `--button-height-default`로 연결합니다. 각 표기에서 가리키는 부품과 속성은 같습니다. [Tokens Studio의 Figma 변수 가져오기와 단위 변환](https://docs.tokens.studio/figma/import/variables/)

## 4. 새 토큰 세트로 전환하는 순서

1. **선정** · 컴포넌트 원본에서 필요한 규격과 모드별 색을 확인합니다. 첫 검수 범위는 Button·Input의 높이와 공통 색·모서리입니다. Header와 화면 여백은 이 이름 체계를 적용할 다음 후보로 두고, 소셜 로그인은 실제 적용 화면에서 따로 확인합니다.
2. **연결** · 선정된 역할과 그 역할이 참조하는 원시값만 Tokens Studio의 새 운영 세트에 담습니다. Figma 원본에 의미 변수를 연결하고, 해당 컴포넌트에서 기존과 같은 px로 표시되는지 확인합니다. Light·Dark를 Tokens Studio에서 Figma로 다시 갱신하는 방식은 팀에서 사용할 플러그인 기능을 확인해 정합니다.
3. **코드 반영** · 검증한 운영용 JSON을 저장소의 토큰 입력으로 관리합니다. 여기서 공통 CSS와 Storybook 참조를 생성하고, 앱은 공통 UI와 같은 토큰을 사용합니다. 현재 생성기는 기준 radius에 배율을 적용하므로, 개별 radius 값을 도입하면 생성 방식을 실제 토큰 구조에 맞춥니다.
4. **검수와 교체** · Button·Input의 크기·포커스·비활성·오류와 Light·Dark를 Storybook에서 확인합니다. 실제 로그인 화면에서 배치와 입력 동작까지 확인한 뒤, 참조가 남아 있는지 확인하고 테스트 세트와 그 연결을 새 운영 세트로 교체합니다.

[현재 토큰 생성기](../../../front-end/scripts/sync-theme-tokens.mjs) · [Tokens Studio의 Figma 내보내기 방식](https://docs.tokens.studio/figma/export/)

## 5. 적용 전에 확인할 값

- **버튼 종류** · Figma의 Secondary는 브랜드색 테두리이고, 현재 코드의 `secondary`는 보조색 배경을 채웁니다. 새 규격에서 이름과 모양을 어떻게 연결할지 Button 표본에서 확인합니다.
- **Dark 배경** · Figma 변수의 `background`는 Dark에서 `neutral/900`을 참조하고 디자인 가이드에는 `neutral/950`으로 적혀 있습니다. 어느 값이 운영 기준인지 확정한 뒤 반영합니다.
- **기존 참조** · 전환 대상이 된 컴포넌트에서 이전 테스트 변수와 토큰을 사용하는 곳을 찾습니다. 새 값이 적용된 컴포넌트·화면·Storybook을 대조한 뒤 이전 기준의 정리 범위를 결정합니다.

[현재 Button 구현](../../../front-end/packages/ui/src/components/button.tsx) · [Figma 컬러 변수](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5072-23208&view=variables)
