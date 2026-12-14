import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { figmaDesign } from "@lounge/ui/figma-design";
import { AppWidthFrame } from "../../dev/storybook/app-width-frame";
import { MainHeader } from "./main-header";
import { mainMenuItems } from "./main-menu.data";

const meta = {
  title: "Features/공통/메인 헤더",
  component: MainHeader,
  parameters: { docs: { description: { component: "메인 화면 상단에 고정되는 브랜드 헤더와 메뉴 탭입니다. 메뉴 탭은 공통 Navigation Menu와 간격·색이 달라 메인 전용으로 둡니다." } } },
  decorators: [(Story) => <AppWidthFrame><Story /></AppWidthFrame>],
  args: { currentMenu: mainMenuItems[0].href, ticketCount: 1, unread: true },
  argTypes: { currentMenu: { control: "select", options: mainMenuItems.map((item) => item.href) } },
} satisfies Meta<typeof MainHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "기본(라운지 선택)" };
export const OtherMenu: Story = { name: "다른 메뉴 선택", args: { currentMenu: mainMenuItems[2].href } };
/** 비로그인: 주문조회·검색·장바구니. 태블릿(md) 이상에서는 알림·로그인 아이콘이 더 나옵니다. */
export const Guest: Story = { name: "비로그인", args: { signedIn: false, ticketCount: 0, unread: true } };
/** 가로 스크롤·끌기·오른쪽 흐림 검수용. 추가한 메뉴 이름은 예시입니다. */
export const ManyMenus: Story = {
  name: "메뉴가 많을 때(스크롤 검수)",
  args: {
    menuItems: [
      ...mainMenuItems,
      ...["렌터카", "공항주차", "여행자보험", "면세점", "환전", "공항철도 할인", "라운지 예약", "기프트샵"]
        .map((label, index) => ({ label, href: `#example-menu-${index + 1}` })),
    ],
  },
};

/** 메뉴가 화면 안에 다 들어가면 스크롤·흐림 없이 고정됩니다. */
export const FewMenus: Story = {
  name: "메뉴가 적을 때(스크롤 없음)",
  args: { menuItems: mainMenuItems.slice(0, 4) },
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["6467-33908", "메인 헤더"]) };
Guest.parameters = { ...Guest.parameters, design: figmaDesign(["6151-20457", "비로그인 헤더"], ["7213-26783", "태블릿 헤더"]) };
