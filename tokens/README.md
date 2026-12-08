# lounge 디자인 토큰

[lounge 운영 토큰](lounge/tokens.json)은 Figma Components에서 실제 연결을 확인한 의미 색상·모서리와 Button·Input 치수를 담습니다. Tokens Studio에 가져올 수 있도록 `shared`, `light`, `dark` 세트를 유지합니다. 자세한 작업 기준은 [lounge 디자인 토큰 기준](../docs/ai/design-tokens.md)을 따릅니다.

`front-end/`에서 `npm run tokens:sync`로 공통 CSS와 Storybook 참조를 생성합니다. `npm run tokens:check`는 최신 여부를 검사하고 `npm run test:tokens`는 생성 규칙을 검증합니다.
