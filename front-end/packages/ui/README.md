# @lounge/ui

브라우저와 Flutter 앱 WebView가 함께 사용하는 shadcn/ui Base UI + Nova 공통 패키지입니다. lounge의 Light·Dark 의미 색상과 Figma에서 확인한 공통 치수를 사용합니다.

```tsx
import { Button } from "@lounge/ui/button";
import "@lounge/ui/styles.css";
```

[lounge 토큰 JSON](../../../tokens/lounge/tokens.json)에서 `front-end/`의 `npm run tokens:sync`로 공통 CSS와 Storybook 참조를 생성합니다. 이름·단위·검수는 [디자인 토큰 기준](../../../docs/ai/design-tokens.md)을 확인하고 `npm run tokens:check`로 생성 결과의 최신 여부를 검사합니다.

텍스트 버튼의 시각 높이는 xs 32px·sm 36px·default 40px·lg 48px입니다. 아이콘 버튼은 같은 순서로 24px·32px·40px·48px이며, Input 기본 높이는 40px입니다. px 환산은 기본 글자 크기 16px 기준이고, 실제 터치 영역은 사용 화면에서 확보합니다.

Storybook은 `npm run storybook`으로 실행합니다. `Foundations/Preview`에서 공통 UI의 조합을, `Foundations/Tokens`에서 의미 색상·모서리·컴포넌트 변수를 확인합니다. `Screens/메인/홈`에서 메인을, `App/Routes`에서 로딩·오류·404를 확인합니다. 상단 테마 메뉴는 포털로 열리는 Dialog·Sheet에도 적용됩니다.

공통 UI·Storybook·컴포넌트 동작 테스트는 이 패키지에서, 실제 라우트·페이지·Native 연동은 `web/`에서 관리합니다. `src/dev/`와 `@lounge/ui/preview*`는 개발용이며 운영 제품에서 가져오지 않습니다. 타입·린트·테스트·Storybook 및 웹 운영 빌드를 검증합니다.
