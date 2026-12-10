# lounge 디자인 가이드

Figma의 lounge 디자인 가이드를 바탕으로 정리한 공통 UI 참고 문서입니다. 모바일 레이아웃, 버튼과 입력, 컬러, 타이포그래피, 3D 아이콘, 컴포넌트 70종의 사용 기준을 찾을 수 있습니다.

[사람용 HTML](../guides/ui/lounge-design-guide.html) · [Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5003-3)

## 1. 원본과 현재 코드 기준

이 가이드는 Figma 원본 01–81번 프레임의 설계값을 정리합니다. 공통 코드에 반영된 토큰과 원본에서 확인하는 디자인 항목을 함께 보여줍니다.

> Button·Icon Button·Input과 Badge·Checkbox·Textarea의 치수와 상태를 코드 토큰에 연결했습니다. Figma 변수 적용 상태는 토큰 기준에 기록하며, Pretendard 적용은 별도로 확인합니다.

| 항목 | Figma 가이드 | 현재 공통 UI |
| --- | --- | --- |
| 버튼 높이 · XS / Small / Default / Large | 32 / 36 / 40 / 48px | `xs / sm / default / lg`는 32 / 36 / 40 / 48px로 연결합니다. |
| 버튼 색상·종류 | Primary는 채움, Secondary는 브랜드 색 선, Third는 회색 선 | `default`, `secondary`, `outline`을 포함한 Nova 제공 종류를 사용합니다. Figma 이름과 코드 `variant`의 매핑이 필요합니다. |
| 입력 높이·모서리 | Default 40px, Button·Input·Input Group Default에 `radius-sm` 4px | Input과 기본 Button은 40px 높이와 `radius-sm` 4px에 연결합니다. |
| 브랜드 색과 폰트 | Light `primary`는 `indigo/500` `#435CBC`, 공용 폰트는 Pretendard | 공통 테마는 lounge 의미 색상을 사용하며, 폰트는 현재 `font-sans`입니다. |

[현재 Button](../../front-end/packages/ui/src/components/button.tsx) · [현재 Input](../../front-end/packages/ui/src/components/input.tsx) · [공통 토큰 기준](design-tokens.md) · [현재 공통 테마](../../front-end/packages/ui/src/styles.css)

## 2. 모바일 레이아웃과 간격

**모바일 화면의 영역 관계**

Device-header → Wrap〔Header → Container → Bottom〕. 기기 상태바 위계와 Wrap 안의 Header·Container·Bottom을 보여줍니다. Dialog와 Bottom Sheet는 그 위의 별도 레이어입니다.

| 영역 | Figma 가이드의 적용값 | 사용 위치 |
| --- | --- | --- |
| Device-header | 기기 상태바 | 앱 환경에서 상태바가 표시되는 영역입니다. |
| Header | 48px · Header 컴포넌트 기준 | 뒤로 가기, 제목 등 화면 상단 탐색에 씁니다. |
| Container | 상하좌우 20px · `p-5` | 375px 화면 예시에서 본문은 335px입니다. 탭·폼·본문·본문 버튼을 둡니다. |
| 서로 다른 콘텐츠 단락 | 28px · `gap-7` | 제목과 폼 사이, 탭 뒤 본문 등에 씁니다. |
| 같은 입력 묶음·하단 버튼 사이 | 8px · `gap-2` | 라벨·입력·도움말과 나란한 하단 버튼 사이에 씁니다. |
| Bottom | 본문에서 독립된 버튼은 Large 48px | 본문의 좌우 기준선에 맞추고 기기 하단 영역과 구분합니다. |

- 전체 폭 이미지와 배너는 Container의 본문 여백과 구분합니다. 인접한 경계에서 여백과 gap이 중복되지 않도록 확인합니다.
- 시안의 375×812px는 예시 화면입니다. 구현 시 화면 폭과 키보드가 달라질 때 입력 및 하단 버튼을 사용할 수 있는지 확인합니다.
- PC·모바일 배치는 화면 너비, 앱 WebView 전용 헤더·하단 탐색과 Safe Area는 앱 환경 기준을 적용합니다.

[회원가입 화면의 모바일 치수 표본](../assets/design/lounge-design-guide/mobile-layout.png) · [Figma 5쪽](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-15541)

[화면 구조](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-15460) · [계층별 간격](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-15502) · [Header](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-17015) · [WebView 환경 기준](../../front-end/web/AGENTS.md)

## 3. 버튼·폼·오버레이

| Figma 크기 | 높이 | Pretendard | 주요 사용처 |
| --- | --- | --- | --- |
| XS | 32px | 14px Medium | 공간이 좁은 보조 동작 |
| Small | 36px | 14px Medium | 보조 동작 |
| Default | 40px | 16px Medium | 본문, 로그인·회원가입 Dialog |
| Large | 48px | 16px Bold | 본문과 독립된 하단 동작 |

- Figma의 Primary는 채움, Secondary는 브랜드 색 선, Third는 회색 선으로 구분합니다. 포커스는 `ring`을 확인하고 기본·호버·비활성도 함께 대조합니다.
- 버튼 두 개가 있는 Dialog Footer는 왼쪽에 취소 Secondary, 오른쪽에 확인 Primary를 둡니다. 확인 문구에는 실제 수행될 동작을 드러냅니다.
- Button 계열과 Input·Input Group Default의 모서리는 `radius-sm` 4px입니다. Button Group은 외곽에 4px을 두고 연결부는 0px로 맞춥니다.
- Field는 라벨, 입력, 도움말, 오류를 묶습니다. 한 줄 자유값은 Input, 단위·아이콘·버튼과 붙으면 Input Group, 여러 줄은 Textarea입니다. 입력값에는 `foreground`, 플레이스홀더에는 `muted-foreground`를 사용합니다.
- 짧은 입력·추가 정보는 Dialog, 결과가 큰 결정은 Alert Dialog, 가장자리 옵션과 보조 작업은 Sheet 또는 해당 Drawer·Bottom Sheet 패턴을 봅니다. 배치가 같아도 닫기·스크롤·키보드 동작은 원본 패턴별로 확인합니다.

[Figma의 버튼 높이와 배치](../assets/design/lounge-design-guide/button-scale.png) · [Figma 6쪽](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-15597)

[버튼](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-16295) · [Dialog](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-16815) · [Input](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-17215) · [Sheet](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-18095) · [컴포넌트 조합 기준](ui.md)

## 4. 컬러와 의미 토큰

가이드는 Indigo를 브랜드, Neutral을 기본 무채색으로 사용합니다. 상태 팔레트는 위험 Red, 주의 Orange, 성공 Green, 안내 Blue입니다. 화면에서는 배경·전경·동작·상태에 해당하는 의미 토큰을 사용합니다.

| 의미 역할 | HEX | 원시 값 |
| --- | --- | --- |
| Light primary | #435CBC | indigo/500 |
| Light foreground | #030712 | neutral/950 |
| Light background | #FFFFFF | white |
| Dark background | #131920 | neutral/900 |

- 밝은 모드의 배경은 `white`, 글자는 `neutral/950`이며 어두운 모드 배경은 실제 `mode/background` 바인딩인 `neutral/900`을 사용합니다. 항상 흰색이어야 하는 요소는 `white`를 사용합니다.
- Light와 Dark에서 전경·배경 대비를 확인합니다. 상태 원시 팔레트 단계는 참고용이며, 실제 상태색은 컴포넌트에 연결된 역할을 따릅니다. 가이드에 적히지 않은 모드의 역할 값은 해당 Figma 변수에서 확인합니다.
- 아래 HEX는 가이드의 견본 텍스트 값입니다. 앱 소스에서는 승인된 매핑을 토큰 원본에 반영한 뒤 생성 절차와 Story를 확인합니다.

### Figma 원시 팔레트 6종 · 66개 값

| 단계 | Indigo | Neutral | Red | Orange | Green | Blue |
| --- | --- | --- | --- | --- | --- | --- |
| 50 | #ECEFF8 | #F4F5F7 | #FDEFEC | #FFF3DB | #EAF6EC | #E7F4FE |
| 100 | #D9DEF2 | #E7EBEE | #FCDFD9 | #FFE0A3 | #D8EEDD | #D3EBFD |
| 200 | #B4BEE4 | #DCE0E4 | #F7AFA1 | #FFC95C | #A9DAB4 | #9ED2FA |
| 300 | #697CC9 | #C6CCD2 | #F48771 | #FFB114 | #7EC88E | #5FB5F7 |
| 400 | #566CC2 | #B0B8C1 | #F05F42 | #C78500 | #3FA654 | #2098F3 |
| 500 | #435CBC | #8B95A1 | #DE3412 | #9E6A00 | #228738 | #0B78CB |
| 600 | #364996 | #6B7684 | #BD2C0F | #8A5C00 | #267337 | #096AB3 |
| 700 | #283771 | #4E5968 | #8A240F | #614100 | #285D33 | #085691 |
| 800 | #1B254B | #333D4B | #5C180A | #422C00 | #1F4727 | #053961 |
| 900 | #1E1B4B | #131920 | #390D05 | #2E1F00 | #122B18 | #03253F |
| 950 | #0D1226 | #030712 | #260903 | #241800 | #0E2012 | #021A2C |

[브랜드·기본 팔레트](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-15675) · [상태 컬러](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-15703) · [코드의 토큰 생성·검사 기준](design-tokens.md)

[lounge 공통 변수·토큰 운영 기준](design-tokens.md)

## 5. Pretendard와 3D 아이콘

Figma 타이포그래피는 **Pretendard**, 자간 **0px**을 기준으로 합니다. Heading은 행간 130%, Body와 Button은 150%이며 제목·본문·보조 정보의 역할에 맞춰 텍스트 스타일을 선택합니다.

### Pretendard 텍스트 스타일 18개

| 스타일 | 크기 | 굵기 | 행간 | 사용처 |
| --- | --- | --- | --- | --- |
| Text-4xl | 36px | Bold | 130% | 제목 |
| Text-3xl | 30px | Bold | 130% | 제목 |
| Text-2xl | 24px | Bold | 130% | 제목 |
| Text-xl | 20px | Bold | 130% | 제목 |
| Text-xl | 20px | Regular | 130% | 제목 |
| Text-lg | 18px | Bold | 130% | 제목 |
| Text-base | 16px | Bold | 150% | Large 버튼 |
| Text-base | 16px | Medium | 150% | Default 버튼 |
| Text-base | 16px | Regular | 150% | 본문 |
| Text-sm | 14px | Bold | 150% | 로딩 데이터 |
| Text-sm | 14px | Medium | 150% | Small·XS 버튼 |
| Text-sm | 14px | Regular | 150% | 본문 |
| Text-xs | 12px | Bold | 150% | Service Menu |
| Text-xs | 12px | Medium | 150% | Service Menu |
| Text-xs | 12px | Regular | 150% | Bottom Menu |
| Text-11 | 11px | Bold | 150% | Pagination 숫자 |
| Text-11 | 11px | Medium | 150% | Pagination 숫자 |
| Text-11 | 11px | Regular | 150% | 부가 설명·주석 |

3D 아이콘은 56×56px 외곽 안에 48×48px 아이콘을 배치해 사방에 4px 여백을 둡니다. 정면 또는 좌우 45도 시점, 무광 질감, 아이보리를 기본으로 사용합니다. 화면에는 3D 아이콘 원본 인스턴스를 배치하며, 검색처럼 가이드가 lounge 아이콘을 지정한 제어 요소는 해당 아이콘 원본을 확인합니다.

[3D 아이콘 제작 규격](../assets/design/lounge-design-guide/icon-spec.png) · [Figma 11쪽](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=6247-2457)

[행간·입력 색상](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-15636) · [Pretendard 표](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-15730) · [3D 아이콘 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=6247-2457)

## 6. 컴포넌트 찾아보기

Figma 12–81쪽의 70종을 사용 역할로 묶었습니다. 각 이름을 선택하면 원본의 실제 예시, 사용 조건, 연결 토큰을 확인할 수 있습니다.

### 탐색·화면 전환 · 11종

| 컴포넌트 · Figma 쪽 | 선택 기준 |
| --- | --- |
| [Accordion · 12](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-15855) | FAQ처럼 여러 제목을 각각 펼쳐 확인하는 데 쓴다. 보조 영역 하나는 Collapsible, 콘텐츠 묶음 전환은 Tabs. |
| [Bottom Menu · 20](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-16175) | 앱 주요 목적지의 고정 하단 탐색에 쓴다. 현재 탭만 선택하고 전체 메뉴는 별도 화면으로 연결한다. |
| [Breadcrumb · 21](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-16215) | 상위 페이지에서 현재 위치까지 계층을 보여준다. 단순 이전 이동은 뒤로 가기. |
| [Collapsible · 28](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-16575) | 보조 콘텐츠 한 영역을 접고 펼친다. 여러 독립 제목은 Accordion. |
| [Header · 39](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-17015) | 앱 상단에 로고·제목·탐색을 놓는다. Main·Guest Order Lookup·All Menu·Sub·Sub 2Depth·Login 중 화면 역할에 맞춘다. |
| [Menubar · 51](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-17495) | PC에서 여러 명령 그룹을 한 줄로 제공한다. 단일 메뉴는 Dropdown Menu, 서비스 이동은 Navigation Menu. |
| [Navigation Menu · 55](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-17655) | 서비스나 사이트의 주요 목적지로 이동한다. 화면 안의 내용 전환은 Tabs, 계층 경로는 Breadcrumb. |
| [Pagination · 56](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-17695) | 목록 페이지를 직접 이동한다. 처음·마지막의 이동 가능 여부와 현재 페이지를 표시한다. |
| [Sales Channel Header · 64](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-18615) | 판매채널 웹의 상단 탐색이다. 앱 상단 Header와 용도를 구분하고 모바일·PC에 맞는 형태를 쓴다. |
| [Sidebar · 70](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-18135) | 넓은 화면에서 보조 섹션을 탐색한다. 축약하거나 펼쳐도 목적지와 순서를 유지한다. |
| [Tabs · 77](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-18415) | 같은 화면 안의 내용 묶음을 전환한다. 한 묶음에서 Default 또는 Underline을 일관되게 사용한다. |

### 입력·선택·행동 · 20종

| 컴포넌트 · Figma 쪽 | 선택 기준 |
| --- | --- |
| [Attachment · 16](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-16015) | 선택한 파일의 이름·형식과 열기·삭제를 표시한다. 파일을 고르는 입력과 첨부 결과를 구분한다. |
| [Button · 22](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-16295) | 실행·제출에 쓴다. 본문·로그인군 Dialog는 Default, 본문과 독립된 하단 동작은 Large를 선택한다. |
| [Button Group · 23](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-16335) | 한 작업에 속하는 버튼을 연결한다. 그룹 안에서 높이와 유형을 맞추고 외곽과 연결부 모서리를 구분한다. |
| [Calendar · 24](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-16375) | 월 단위 날짜와 선택 가능 범위를 탐색한다. 폼 값으로 날짜를 확정할 때는 Date Picker. |
| [Checkbox · 27](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-16535) | 복수 독립 선택이나 동의에 쓴다. 단일 선택은 Radio Group, 곧바로 반영하는 설정은 Switch. |
| [Combobox · 29](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-16615) | 검색으로 긴 목록을 좁혀 한 항목을 선택한다. 짧은 목록은 Select, 자유 입력은 Input. |
| [Date Picker · 33](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-16775) | 날짜를 선택해 폼 값으로 확정한다. 형식과 선택 가능 범위를 안내한다. |
| [Field · 38](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-16975) | 라벨·컨트롤·도움말·오류를 입력 단위로 묶는다. 입력창 안에 부가 요소가 있으면 Field 안에서 Input Group을 쓴다. |
| [Icon Button · 41](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-17095) | 닫기·검색·더보기처럼 익숙한 아이콘 동작에 쓴다. 접근 가능한 이름을 제공하고 의미가 모호하면 텍스트를 쓴다. |
| [Input · 44](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-17215) | 한 줄 자유 입력에 쓴다. 라벨은 위, 안내와 오류는 아래에 둔다. 여러 줄은 Textarea, 정해진 옵션은 Select. |
| [Input Group · 45](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-17255) | 단위·아이콘·버튼을 입력과 한 구조로 묶는다. 입력 높이와 연결부를 맞추고 각 실행 동작을 구별한다. |
| [Input OTP · 46](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-17295) | 정해진 자리의 인증 코드나 PIN을 입력한다. 자리 수와 상태를 표시하며 PIN Slot은 숫자를 가리고 36×36px을 쓴다. |
| [Label · 49](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-17415) | 입력·선택 대상에 이름을 붙인다. 도움말과 오류가 있으면 Field에서 함께 묶는다. |
| [Native Select · 54](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-17615) | OS·브라우저 기본 선택 UI가 적합할 때 사용한다. lounge 목록은 Select, 검색이 필요하면 Combobox. |
| [Radio Group · 63](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-17895) | 서로 배타적인 선택지 중 하나를 고른다. 독립 복수 선택은 Checkbox, 공간이 좁거나 목록이 길면 Select. |
| [Select · 66](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-17975) | 검색 없이 정해진 옵션 하나를 고른다. 검색 목록은 Combobox, 명령 목록은 Dropdown Menu. |
| [Slider · 72](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-18215) | 연속 범위나 단계 값을 조정한다. 범위·간격·현재 값을 안내하고 정밀 입력이 필요하면 숫자 Input. |
| [Switch · 75](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-18335) | 즉시 반영되는 설정 하나를 켜거나 끈다. 저장·제출 때 확정하는 동의에는 Checkbox. |
| [Textarea · 78](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-18455) | 여러 줄 자유 입력에 쓴다. 한 줄은 Input이며 긴 입력의 스크롤과 오류 표시를 확인한다. |
| [Toggle & Toggle Group · 80](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-18535) | 보기·서식 같은 선택 상태를 유지하거나 전환한다. 그룹의 단일·복수 선택 규칙을 먼저 정한다. |

### 팝업·보조 작업 · 10종

| 컴포넌트 · Figma 쪽 | 선택 기준 |
| --- | --- |
| [Alert Dialog · 14](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-15935) | 삭제·취소처럼 결과가 큰 동작을 확인한다. 일반 입력은 Dialog. 계속하기 버튼에는 실제 결과가 드러나는 문구를 쓴다. |
| [Command · 30](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-16655) | 검색해서 실행할 명령이나 바로가기를 찾는다. 폼 값 선택은 Combobox 또는 Select. |
| [Context Menu · 31](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-16695) | 행·객체에 종속된 동작을 제공한다. 쉽게 발견해야 하는 동작은 화면의 Button이나 Dropdown Menu에서도 접근하게 한다. |
| [Dialog · 34](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-16815) | 현재 화면 위에서 짧은 입력이나 결정을 처리한다. 두 버튼은 왼쪽 취소, 오른쪽 확인 순서다. |
| [Drawer · 35](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-16855) | 화면 가장자리의 보조 작업 영역이다. 짧은 확인은 Dialog, 모바일 하단 옵션은 해당 Bottom Sheet 패턴을 확인한다. |
| [Dropdown Menu · 36](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-16895) | 더보기처럼 한 트리거의 짧은 명령 목록에 쓴다. 폼 선택은 Select, 상위 목적지 이동은 Navigation Menu. |
| [Hover Card · 40](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-17055) | 포인터로 살펴볼 때 상세 정보를 미리 보여준다. 터치에서도 접근 경로를 마련한다. 조작이 필요하면 Popover. |
| [Popover · 58](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-17735) | 트리거 근처에서 보충 정보나 간단한 조작을 제공한다. 짧은 설명은 Tooltip, 집중 작업은 Dialog. |
| [Sheet · 69](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-18095) | 화면 가장자리에서 추가 옵션이나 보조 작업을 제공한다. 본문 스크롤과 하단 고정 동작을 구분한다. |
| [Tooltip · 81](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-18575) | 아이콘의 이름이나 보충 설명을 일시적으로 보여준다. 필수 안내는 라벨이나 도움말로 화면에 표시한다. |

### 안내·상태 · 9종

| 컴포넌트 · Figma 쪽 | 선택 기준 |
| --- | --- |
| [Alert · 13](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-15895) | 계속 보여줘야 하는 안내나 오류를 본문에 둔다. 잠깐 보여줄 결과는 Toast, 사용자 결정이 필요하면 Alert Dialog. |
| [Badge · 18](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-16095) | 짧은 상태나 분류를 표시한다. 선택에는 Toggle, 실행에는 Button, 설명이 길면 Alert. |
| [Empty · 37](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-16935) | 데이터 없음이나 검색 결과 없음을 안내한다. 최초 로딩과 조회 오류에는 각각의 상태 표현을 쓴다. |
| [Indicator · 42](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-17135) | 캐러셀의 현재 위치를 점이나 현재/전체 숫자로 표시한다. 직접 페이지를 이동할 때는 Pagination. |
| [Marker · 50](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-17455) | 특정 텍스트나 영역의 주목 지점을 표시한다. 항목 상태는 Badge, 설명이 필요하면 Alert. |
| [Progress · 60](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-17815) | 완료량을 알 수 있는 작업의 진행률을 보여준다. 수치를 모르면 Spinner, 배치 예고는 Skeleton. |
| [Skeleton · 71](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-18175) | 구조를 알고 있는 최초 로딩의 자리를 보여준다. 짧은 처리에는 Spinner, 수치 진행에는 Progress. |
| [Spinner · 74](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-18295) | 진행량을 수치로 알기 어려운 짧은 처리에 쓴다. 사용자가 어느 영역을 기다리는지 표시한다. |
| [Toast · 79](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-18495) | 저장 완료 같은 결과를 잠깐 알린다. 계속 봐야 하는 오류는 Alert, 선택이 필요하면 Dialog. |

### 콘텐츠·표시 구조 · 10종

| 컴포넌트 · Figma 쪽 | 선택 기준 |
| --- | --- |
| [Aspect Ratio · 15](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-15975) | 이미지·영상의 비율을 유지한다. 같은 목록에서 비율을 통일하고 중요한 피사체는 크롭 위치로 보존한다. |
| [Avatar · 17](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-16055) | 계정·작성자·참여자를 표시한다. 같은 목록에서는 크기를 맞추고 이미지가 없으면 대체 문자를 쓴다. |
| [Card · 25](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-16415) | Thumbnail Card는 이미지·제목·가격·동작을 묶는다. 목록의 이미지 비율과 정보 순서를 통일한다. |
| [Carousel · 26](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-16455) | 같은 유형의 카드나 배너를 좌우로 탐색한다. 한눈에 비교해야 하는 항목은 목록이나 그리드에 둔다. |
| [Data Table · 32](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-16735) | 정렬·필터·검색·행 선택이 필요한 데이터를 보여준다. 읽고 비교하는 용도는 Table. |
| [Item · 47](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-17335) | 아이콘·제목·보조 정보·우측 동작을 한 줄로 묶는다. 행 전체와 우측 버튼의 동작을 구분한다. |
| [Kbd · 48](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-17375) | 실제로 지원하는 키보드 단축키를 표시한다. 눌러서 실행하는 요소는 Button. |
| [Scroll Area · 65](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-17935) | 패널 등 일부 영역에 독립 스크롤을 둔다. 일반 본문은 페이지 스크롤을 사용하고 같은 방향의 중첩을 줄인다. |
| [Separator · 67](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-18015) | 영역이나 그룹 경계를 선으로 표시한다. 간격만 필요한 곳은 레이아웃의 gap으로 표현한다. |
| [Table · 76](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-18375) | 행과 열의 값을 읽고 비교한다. 정렬·필터 등 조작이 필요하면 Data Table. |

### 라운지 서비스 패턴 · 10종

| 컴포넌트 · Figma 쪽 | 선택 기준 |
| --- | --- |
| [Banner · 19](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-16135) | 혜택·안내·이동을 강조한다. 가격과 구매 동작을 상품 이미지와 함께 보여줄 때는 Thumbnail Card. |
| [Info Menu · 43](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-17175) | 공지·제휴·고객지원처럼 정보성 링크를 모은다. 주요 서비스 시작점은 Service Menu. |
| [Message · 52](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-17535) | 발화 하나에 본문·작성 정보·첨부를 묶는다. 발화 모양만 필요하면 Bubble, 여러 메시지 영역은 Message Scroller. |
| [Message Scroller · 53](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-17575) | 대화 목록에 전용 스크롤을 제공한다. 신규·과거 메시지를 탐색할 때 읽던 위치를 유지한다. |
| [Personalization · 57](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-16255) | 홈에서 카드·eSIM·여정 정보를 보여준다. 카드와 여정 상태는 독립이며 등록한 eSIM은 두 항목 사이에 둔다. |
| [Product Display · 59](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-17775) | 판매채널에서 가격·혜택·구매 동작을 상품 단위로 보여준다. 일반 콘텐츠는 Card, 전면 소개는 Banner. |
| [Promotion · 61](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-16495) | 이벤트·혜택 등 프로모션 상세를 유형별로 구성한다. 목록 대표 이미지는 Banner, 일반 상품 목록은 Product Display. |
| [Questionnaire · 62](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-17855) | 여러 문항을 설문이나 확인 흐름으로 구성한다. 일반 입력 한두 개는 Field, 하나를 고르는 문항은 Radio Group. |
| [Service Menu · 68](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-18055) | 공항라운지·다이닝 등 주요 서비스의 시작점이다. 정보 링크는 Info Menu, 고정 탐색은 Bottom Menu. |
| [Social Login Button · 73](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=5831-18255) | Kakao·Naver·Google·Apple 계정 인증의 시작점이다. 제공자 로고와 이름을 짝지어 표시한다. |

> 컴포넌트 목록은 Figma 카탈로그의 범위입니다. Store·API·Bridge·인증 흐름과 코드에서 사용할 수 있는 공개 컴포넌트는 실제 저장소의 구현과 승인된 계약을 확인합니다.

## 7. 라운지에서 구현하고 검수하는 순서

1. 먼저 인계된 Figma 화면의 원본 컴포넌트·상태·변수 역할을 확인하고, 이 가이드의 해당 원본 프레임을 찾습니다.
2. 기존 `@lounge/ui/*`의 공개 컴포넌트와 Props·variant·size를 대조합니다. 공통 UI의 확장은 패키지에서 관리하고 화면 전용 조합과 상태는 `front-end/web`의 기능 가까이에 둡니다.
3. 가이드와 코드가 다른 크기·폰트·토큰·variant는 적용 범위를 먼저 정합니다. 스타일 값을 적용할 때는 기존 공동 토큰 원본과 생성 절차를 따릅니다.
4. 확정된 화면 상태는 Story의 표시용 데이터로 확인합니다. UI는 필요한 값과 사용자 이벤트를 기준으로 만들고 API·인증·Native 동작은 계약이 확정된 실제 연동 작업에서 연결합니다.
5. Story와 앱 화면을 대조합니다. 모바일 너비, 긴 문구, 키보드, 오류·포커스 및 닫기·스크롤처럼 화면에 필요한 상태를 검수하고 Safari 15와 실제 WebView의 확인 여부를 기록합니다.

[Figma 구현 흐름](figma.md) · [UI 구현 규칙](ui.md) · [Storybook 기준](storybook.md) · [접근성 기준](accessibility.md)
