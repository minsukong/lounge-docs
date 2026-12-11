import { fn } from "storybook/test";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Bluetooth, Trash } from "lucide-react";
import { LoungeIcon } from "./icon";
import { AlertDialog } from "./alert-dialog";
import { figmaDesign, figmaFrame } from "../dev/figma-design";
const meta = { title: "Components/A/Alert Dialog", component: AlertDialog, tags: ["autodocs"], args: { trigger: "확인 창 열기", title: "Are you absolutely sure?", description: "This action cannot be undone. This will permanently delete your account and remove your data from our servers.", cancelLabel: "Cancel", confirmLabel: "Continue", onConfirm: fn() },
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-574", "Alert Dialog · 컴포넌트 가이드") },
} satisfies Meta<typeof AlertDialog>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
export const Opened: StoryObj<typeof meta> = { tags: ["open-state"], args: { defaultOpen: true } };

export const Destructive: StoryObj<typeof meta> = { tags: ["open-state"], args: { width:"small", defaultOpen: true, destructive: true, media: <Trash size={24} />, title: "이 대화를 삭제할까요?", description: "이 대화가 영구 삭제됩니다. 대화에서 저장한 메모리는 설정에서 관리할 수 있습니다.", cancelLabel: "취소", confirmLabel: "삭제" } };

export const Small: StoryObj<typeof meta> = { tags: ["open-state"],
  args: { width:"small", defaultOpen: true, title: "액세서리 연결을 허용할까요?", description: "이 기기에 USB 액세서리 연결을 허용하시겠습니까?", cancelLabel: "허용 안 함", confirmLabel: "허용" },
};
export const Media: StoryObj<typeof meta> = { tags: ["open-state"],
  args: { defaultOpen: true, width: "wide", media: <LoungeIcon name="circle-fading-plus" size={24} />, title: "이 프로젝트를 공유할까요?", description: "이 링크가 있는 사람은 누구나 프로젝트를 보고 편집할 수 있습니다.", cancelLabel: "취소", confirmLabel: "공유" },
};
export const SmallWithMedia: StoryObj<typeof meta> = { tags: ["open-state"],
  args: { ...Small.args, media: <Bluetooth size={24} /> },
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Opened.parameters = { ...Opened.parameters, design: figmaDesign(["5843-598", "Alert Dialog"]) };
Destructive.parameters = { ...Destructive.parameters, design: figmaDesign(["5851-4091", "위험 동작"]) };
Small.parameters = { ...Small.parameters, design: figmaDesign(["5851-4013", "작은 크기"]) };
Media.parameters = { ...Media.parameters, design: figmaDesign(["5851-4037", "미디어"]) };
SmallWithMedia.parameters = { ...SmallWithMedia.parameters, design: figmaDesign(["5851-4064", "미디어가 있는 작은 크기"]) };
