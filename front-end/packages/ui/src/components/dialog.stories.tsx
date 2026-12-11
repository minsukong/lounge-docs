import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./button";
import { Input } from "./input";
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription, DialogClose, DialogHeader, DialogFooter } from "./dialog";
import { figmaDesign, figmaFrame } from "../dev/figma-design";
const meta = { title: "Components/D–F/Dialog", component: Dialog, tags: ["autodocs"], args: { children: <>
  <DialogTrigger render={<Button variant="outline" />}>Share link</DialogTrigger>
  <DialogContent className="w-[28rem] max-w-[calc(100%-2rem)] sm:max-w-[28rem]">
    <DialogHeader><DialogTitle className="leading-normal">Share link</DialogTitle><DialogDescription>Anyone who has this link will be able to view this.</DialogDescription></DialogHeader>
    <Input readOnly aria-label="링크 공유" value="https://ui.shadcn.com/docs/installation" />
    <DialogFooter className="items-start sm:justify-start"><DialogClose render={<Button />}>Close</DialogClose></DialogFooter>
  </DialogContent>
</> },
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-2990", "Dialog · 컴포넌트 가이드") },
} satisfies Meta<typeof Dialog>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
export const Opened: StoryObj<typeof meta> = { tags: ["open-state"], args: { defaultOpen: true } };

export const NoCloseButton: StoryObj<typeof meta> = { tags: ["open-state"],
  render: () => (
    <Dialog defaultOpen><DialogTrigger render={<Button variant="outline" />}>닫기 버튼 없는 구성</DialogTrigger>
      <DialogContent showCloseButton={false} className="max-h-[80vh] overflow-hidden"><DialogHeader><DialogTitle>닫기 버튼 없는 구성</DialogTitle><DialogDescription>오른쪽 위에 닫기 버튼이 없는 다이얼로그입니다.</DialogDescription></DialogHeader>
      
      </DialogContent></Dialog>
  ),
};

export const StickyFooter: StoryObj<typeof meta> = { tags: ["open-state"],
  render: () => (
    <Dialog defaultOpen><DialogTrigger render={<Button variant="outline" />}>고정 푸터</DialogTrigger>
      <DialogContent showCloseButton={true} className="max-h-[80vh] overflow-hidden"><DialogHeader><DialogTitle>고정 푸터</DialogTitle><DialogDescription>내용을 스크롤해도 하단 푸터가 고정되어 보입니다.</DialogDescription></DialogHeader>
      <div tabIndex={0} className="max-h-60 overflow-y-auto text-sm"><p>{"콘텐츠가 길어져도 패널 안에서 읽을 수 있습니다. 아래 작업 버튼으로 목표를 저장하거나 취소할 수 있습니다."}</p></div>
      <DialogFooter><DialogClose render={<Button />}>닫기</DialogClose></DialogFooter></DialogContent></Dialog>
  ),
};

export const ScrollableContent: StoryObj<typeof meta> = { tags: ["open-state"],
  render: () => (
    <Dialog defaultOpen><DialogTrigger render={<Button variant="outline" />}>스크롤 가능한 콘텐츠</DialogTrigger>
      <DialogContent showCloseButton={true} className="max-h-[80vh] overflow-hidden"><DialogHeader><DialogTitle>스크롤 가능한 콘텐츠</DialogTitle><DialogDescription>내용을 스크롤할 수 있는 다이얼로그입니다.</DialogDescription></DialogHeader>
      <div tabIndex={0} className="max-h-60 overflow-y-auto text-sm">{Array.from({ length: 8 }, (_, i) => <p key={i} className="mb-3">콘텐츠가 길어져도 패널 안에서 읽을 수 있습니다. 아래 작업 버튼으로 목표를 저장하거나 취소할 수 있습니다.</p>)}</div>
      </DialogContent></Dialog>
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Opened.parameters = { ...Opened.parameters, design: figmaDesign(["5843-3014", "Dialog"]) };
NoCloseButton.parameters = { ...NoCloseButton.parameters, design: figmaDesign(["5851-9974", "닫기 버튼 없는 구성"]) };
StickyFooter.parameters = { ...StickyFooter.parameters, design: figmaDesign(["5851-9979", "고정 푸터"]) };
ScrollableContent.parameters = { ...ScrollableContent.parameters, design: figmaDesign(["5851-10005", "스크롤 가능한 콘텐츠"]) };
