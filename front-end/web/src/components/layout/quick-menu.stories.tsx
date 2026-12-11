import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { userEvent, within } from "storybook/test";
import { BottomMenu } from "@lounge/ui/bottom-menu";
import { figmaDesign } from "@lounge/ui/figma-design";
import { AppDeviceFrame } from "../../dev/storybook/app-device-frame";
import { AppLayout } from "./app-layout";
import { MainHeader } from "./main-header";
import { mainMenuItems } from "./main-menu.data";
import { QuickMenu } from "./quick-menu";

const meta = {
  title: "Features/공통/퀵 메뉴",
  component: QuickMenu,
  parameters: {
    layout: "fullscreen",
    docs: { description: { component: "메인 화면 하단의 퀵 메뉴입니다. 열면 화면 전체에 딤을 깔고 바로가기 목록과 닫기 버튼을 보여 줍니다. 딤을 누르거나 Esc로도 닫습니다. 항목별 이동 경로는 TBD입니다." } },
  },
  render: () => (
    <AppDeviceFrame>
      <AppLayout
        className="h-full supports-[height:100dvh]:h-full"
        header={<MainHeader currentMenu={mainMenuItems[0].href} ticketCount={1} unread />}
        footer={<BottomMenu items={[
          { label: "홈", href: "#home", kind: "home", current: true },
          { label: "사용처 탐색", href: "#locations", kind: "locations" },
          { label: "이용권 구매", href: "#ticket", kind: "ticket" },
          { label: "마이", href: "#account", kind: "account" },
          { label: "전체 메뉴", href: "#more", kind: "more" },
        ]} />}
        floating={<QuickMenu />}
      >
        {/* 홈 본문은 홈 화면 작업 때 채웁니다(Figma 메인 본문 자리 표시). */}
        <div className="grid h-[59.5rem] place-items-start justify-center bg-border pt-60 text-lg font-bold text-muted-foreground">Contents Area</div>
      </AppLayout>
    </AppDeviceFrame>
  ),
} satisfies Meta<typeof QuickMenu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = { name: "닫힘" };
export const Open: Story = {
  name: "열림",
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "퀵 메뉴" }));
  },
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Closed.parameters = { ...Closed.parameters, design: figmaDesign(["6467-36110", "퀵 메뉴 · 닫힘"]) };
Open.parameters = { ...Open.parameters, design: figmaDesign(["6467-35444", "퀵 메뉴 · 열림"]) };
