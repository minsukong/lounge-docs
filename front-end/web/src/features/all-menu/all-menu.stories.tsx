import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { userEvent, within } from "storybook/test";
import { BottomMenu } from "@lounge/ui/bottom-menu";
import { figmaDesign } from "@lounge/ui/figma-design";
import { Header, HeaderAction } from "@lounge/ui/header";
import { LoungeIcon } from "@lounge/ui/icon";
import { AppLayout } from "../../components/layout/app-layout";
import { AppDeviceFrame } from "../../dev/storybook/app-device-frame";
import { AllMenu } from "./all-menu";

const meta = {
  title: "Screens/공통/전체 메뉴",
  component: AllMenu,
  parameters: {
    ia: ["FO-CMM-D000000"],
    layout: "fullscreen",
    docs: { description: { component: "왼쪽 상위 메뉴를 고르면 오른쪽에 하위 메뉴가 나옵니다. 시안에는 '이용권 구매' 하위 메뉴만 있어 나머지 분류의 하위 메뉴와 이동 경로, SNS 링크는 TBD입니다." } },
  },
  render: () => (
    <AppDeviceFrame>
      <AppLayout
        className="h-full supports-[height:100dvh]:h-full"
        header={<Header title="전체 메뉴" action={<>
          <button type="button" aria-label="설정" className="grid size-6 place-items-center rounded-sm focus-visible:ring-2"><LoungeIcon name="settings" className="size-6" /></button>
          <HeaderAction icon="search" label="검색" />
          <HeaderAction icon="bell" unread label="새 알림" />
        </>} />}
        footer={<BottomMenu items={[
          { label: "홈", href: "#home", kind: "home" },
          { label: "사용처 탐색", href: "#locations", kind: "locations" },
          { label: "이용권 구매", href: "#ticket", kind: "ticket" },
          { label: "마이", href: "#account", kind: "account" },
          { label: "전체 메뉴", href: "#more", kind: "more", current: true },
        ]} />}
      >
        <AllMenu />
      </AppLayout>
    </AppDeviceFrame>
  ),
} satisfies Meta<typeof AllMenu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "기본(이용권 구매)" };
export const OtherCategory: Story = {
  name: "다른 상위 메뉴 선택(하위 메뉴 TBD)",
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("tab", { name: "사용처 탐색" }));
  },
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["6467-35246", "전체 메뉴"]) };
