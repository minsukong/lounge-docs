import { useSyncExternalStore } from "react";
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription, DialogClose } from "./dialog";
import { Field } from "./field";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./button";
import { Drawer, DrawerSheet, DrawerBody, DrawerClose, DrawerDescription, DrawerPanel, DrawerTitle, DrawerTrigger } from "./drawer";
import { DrawerExample } from "../dev/overlay-examples";
import { figmaDesign, figmaFrame } from "../dev/figma-design";
const meta = { title: "Components/D–F/Drawer", component: Drawer, tags: ["autodocs"], args: { swipeDirection: "right", children: <>
  <DrawerTrigger render={<Button variant="outline" />}>Move Goal</DrawerTrigger>
  <DrawerPanel className="w-96 max-w-[90vw] rounded-s-xl border-s shadow-lg">
    <header className="grid gap-0.5 p-4"><DrawerTitle className="font-medium">Move Goal</DrawerTitle><DrawerDescription className="text-sm text-muted-foreground">Set your daily activity goal.</DrawerDescription></header>
    <DrawerBody className="flex-1 space-y-4 overflow-y-auto px-4 text-sm leading-normal">
      <p className="whitespace-pre-line">{"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."}</p>
    </DrawerBody>
    <footer className="grid gap-2 p-4"><DrawerClose render={<Button />}>Submit</DrawerClose><DrawerClose render={<Button variant="secondary" />}>Cancel</DrawerClose></footer>
  </DrawerPanel>
</> },
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-3035", "Drawer · 컴포넌트 가이드") },
} satisfies Meta<typeof Drawer>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
export const Opened: StoryObj<typeof meta> = { tags: ["open-state"], args: { defaultOpen: true } };
export const Bottom: StoryObj<typeof meta> = { render: () => <DrawerExample /> };

export const Top: StoryObj<typeof meta> = { tags: ["open-state"],
  render: () => (
    <Drawer defaultOpen swipeDirection="up"><DrawerTrigger render={<Button variant="outline" />}>활동 목표 변경</DrawerTrigger><DrawerPanel className="mx-auto max-h-[80vh] gap-4 rounded-xl border p-4"><header><DrawerTitle>활동 목표 변경</DrawerTitle><DrawerDescription>하루 활동 목표를 설정합니다.</DrawerDescription></header><DrawerBody className="overflow-y-auto"><p>콘텐츠가 길어져도 패널 안에서 읽을 수 있습니다. 아래 작업 버튼으로 목표를 저장하거나 취소할 수 있습니다.</p></DrawerBody><footer className="grid gap-2"><DrawerClose render={<Button />}>제출</DrawerClose><DrawerClose render={<Button variant="secondary" />}>취소</DrawerClose></footer></DrawerPanel></Drawer>
  ),
};

export const BottomGoal: StoryObj<typeof meta> = { tags: ["open-state"],
  render: () => (
    <Drawer defaultOpen swipeDirection="down"><DrawerTrigger render={<Button variant="outline" />}>활동 목표 변경</DrawerTrigger><DrawerPanel className="mx-auto max-h-[80vh] gap-4 rounded-xl border p-4"><header><DrawerTitle>활동 목표 변경</DrawerTitle><DrawerDescription>하루 활동 목표를 설정합니다.</DrawerDescription></header><DrawerBody className="overflow-y-auto"><p>콘텐츠가 길어져도 패널 안에서 읽을 수 있습니다. 아래 작업 버튼으로 목표를 저장하거나 취소할 수 있습니다.</p></DrawerBody><footer className="grid gap-2"><DrawerClose render={<Button />}>제출</DrawerClose><DrawerClose render={<Button variant="secondary" />}>취소</DrawerClose></footer></DrawerPanel></Drawer>
  ),
};

export const SideDirections: StoryObj<typeof meta> = { tags: ["open-state"],
  render: () => (
    <div className="flex gap-2">{(["right","left"] as const).map(side => <Drawer key={side} defaultOpen={side === "right"} swipeDirection={side}><DrawerTrigger render={<Button variant="outline" />}>{side === "right" ? "오른쪽" : "왼쪽"}</DrawerTrigger><DrawerPanel className="w-80 max-w-full gap-4 p-4"><DrawerTitle>활동 목표 변경</DrawerTitle><DrawerDescription>하루 활동 목표를 설정합니다.</DrawerDescription><DrawerBody>콘텐츠가 길어져도 패널 안에서 읽을 수 있습니다. 아래 작업 버튼으로 목표를 저장하거나 취소할 수 있습니다.</DrawerBody><DrawerClose render={<Button />}>제출</DrawerClose><DrawerClose render={<Button variant="secondary" />}>취소</DrawerClose></DrawerPanel></Drawer>)}</div>
  ),
};

export const ResponsiveDialog: StoryObj<typeof meta> = { tags: ["open-state"],
  render: function ResponsiveShare() {
    const wide=useSyncExternalStore(subscribeToWidth,()=>matchMedia("(min-width: 640px)").matches,()=>false);
    const fields=<><Field label="이메일" placeholder="입력란" /><Field label="사용자 이름" /></>;
    return wide ? <Dialog defaultOpen><DialogTrigger render={<Button />}>링크 공유</DialogTrigger><DialogContent><DialogTitle>링크 공유</DialogTitle><DialogDescription>이 링크가 있는 사람은 누구나 볼 수 있습니다.</DialogDescription>{fields}<DialogClose render={<Button />}>변경 사항 저장</DialogClose></DialogContent></Dialog> : <Drawer defaultOpen swipeDirection="down"><DrawerTrigger render={<Button />}>링크 공유</DrawerTrigger><DrawerPanel className="grid gap-3 rounded-t-xl p-4"><DrawerTitle>링크 공유</DrawerTitle><DrawerDescription>이 링크가 있는 사람은 누구나 볼 수 있습니다.</DrawerDescription>{fields}<DrawerClose render={<Button />}>변경 사항 저장</DrawerClose></DrawerPanel></Drawer>;
  },
};

function subscribeToWidth(notify: () => void) {
  const query = matchMedia("(min-width: 640px)");
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

// 제휴카드·마이페이지·판매채널 화면에서 쓰는 형태
export const Sheet: StoryObj<typeof meta> = { name: "앱 하단 시트", tags: ["open-state"], render: () => <DrawerSheet open onClose={() => {}} title="조회 기간" description="기간을 골라 주세요." footer={<><Button size="lg" variant="secondary">취소</Button><Button size="lg">확인</Button></>}><p className="text-sm">시트 본문</p></DrawerSheet>, parameters: { design: figmaDesign(["8475-563", "앱 하단 시트"]) } };

// Figma 원본 프레임 연결(Storybook Design 탭)
Opened.parameters = { ...Opened.parameters, design: figmaDesign(["5843-3059", "Sheet"]) };
Top.parameters = { ...Top.parameters, design: figmaDesign(["5851-10032", "위쪽"]) };
BottomGoal.parameters = { ...BottomGoal.parameters, design: figmaDesign(["5851-10043", "아래쪽 · 1"]) };
SideDirections.parameters = { ...SideDirections.parameters, design: figmaDesign(["5851-10056", "아래쪽 · 2"]) };
ResponsiveDialog.parameters = { ...ResponsiveDialog.parameters, design: figmaDesign(["5851-10088", "화면 크기에 따른 다이얼로그"]) };
