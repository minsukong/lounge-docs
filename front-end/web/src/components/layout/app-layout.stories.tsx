import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { within } from "storybook/test";
import { BottomMenu } from "@lounge/ui/bottom-menu";
import { Header } from "@lounge/ui/header";
import { LoungeIcon } from "@lounge/ui/icon";
import { figmaDesign } from "@lounge/ui/figma-design";
import { AppDeviceFrame } from "../../dev/storybook/app-device-frame";
import { AppLayout } from "./app-layout";
import { MainHeader } from "./main-header";
import { mainMenuItems } from "./main-menu.data";
import { QuickMenu } from "./quick-menu";

const mainHeader = <MainHeader currentMenu={mainMenuItems[0].href} ticketCount={1} unread />;
const subHeader = (
  <Header title="Title" leading={
    <button type="button" aria-label="뒤로" className="-me-1 grid size-6 place-items-center rounded-sm focus-visible:ring-2">
      <LoungeIcon name="chevron-left" className="size-6" />
    </button>
  } />
);
const bottomMenu = (
  <BottomMenu items={[
    { label: "홈", href: "#home", kind: "home", current: true },
    { label: "사용처 탐색", href: "#locations", kind: "locations" },
    { label: "이용권 구매", href: "#ticket", kind: "ticket" },
    { label: "마이", href: "#account", kind: "account" },
    { label: "전체 메뉴", href: "#more", kind: "more" },
  ]} />
);
/** 본문 자리 표시(Figma Contents Area). 실제 본문은 각 화면에서 채웁니다. */
const contents = (
  <div className="grid h-[59.5rem] place-items-start justify-center bg-border pt-60 text-lg font-bold text-muted-foreground">Contents Area</div>
);

const meta = {
  title: "Features/공통/화면 틀",
  component: AppLayout,
  parameters: {
    layout: "fullscreen",
    docs: { description: { component: "헤더 고정 · 본문 스크롤 · 하단 고정 화면 틀입니다. 본문을 스크롤하면 Top 버튼이 나타납니다(노출 기준 거리 TBD)." } },
  },
  decorators: [(Story) => <AppDeviceFrame><Story /></AppDeviceFrame>],
  args: { header: mainHeader, footer: bottomMenu, floating: <QuickMenu />, children: contents, className: "h-full supports-[height:100dvh]:h-full" },
} satisfies Meta<typeof AppLayout>;
export default meta;
type Story = StoryObj<typeof meta>;

const scrollContent = async ({ canvasElement }: { canvasElement: HTMLElement }) => {
  const main = within(canvasElement).getByRole("main");
  main.scrollTo({ top: 200 });
  main.dispatchEvent(new Event("scroll"));
  await within(canvasElement).findByRole("button", { name: "맨 위로" });
};

export const MainDefault: Story = {
  name: "메인 · 기본",
};
export const MainScroll: Story = {
  name: "메인 · 스크롤",
  play: scrollContent,
};
export const SubScroll: Story = {
  name: "서브 · 스크롤",
  args: { header: subHeader, footer: undefined, floating: undefined },
  play: scrollContent,
};

// Figma 원본 프레임 연결(Storybook Design 탭)
MainDefault.parameters = { ...MainDefault.parameters, design: figmaDesign(["6467-33907", "메인 · 기본"]) };
MainScroll.parameters = { ...MainScroll.parameters, design: figmaDesign(["6467-33919", "메인 · 스크롤"]) };
SubScroll.parameters = { ...SubScroll.parameters, design: figmaDesign(["6467-33941", "서브 · 스크롤"]) };
