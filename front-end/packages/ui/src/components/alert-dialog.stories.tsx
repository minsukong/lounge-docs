import { fn } from "storybook/test";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Bluetooth, Trash } from "lucide-react";
import { AlertDialog } from "./alert-dialog";
import { figmaDesign, figmaFrame } from "../dev/figma-design";
const meta = { title: "Components/A/Alert Dialog", component: AlertDialog, tags: ["autodocs"], args: { trigger: "확인 창 열기", title: "Are you absolutely sure?", description: "This action cannot be undone. This will permanently delete your account and remove your data from our servers.", cancelLabel: "Cancel", confirmLabel: "Continue", onConfirm: fn() },
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-574", "Dialog · 컴포넌트 가이드") },
} satisfies Meta<typeof AlertDialog>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
/** 대표 구성: 가운데 정렬 제목·설명 + 테두리형/기본 버튼(48px). */
export const Opened: StoryObj<typeof meta> = { tags: ["open-state"],
  args: { defaultOpen: true, title: "액세서리 연결을 허용할까요?", description: "이 기기에 USB 액세서리 연결을 허용하시겠습니까?", cancelLabel: "허용 안 함", confirmLabel: "허용" },
};
/** 아이콘: 40px 회색 상자 안 24px 아이콘. */
export const Media: StoryObj<typeof meta> = { tags: ["open-state"], args: { ...Opened.args, media: <Bluetooth /> } };
/** 위험 동작: 확인 버튼은 빨간 채움, 아이콘 상자는 회색 그대로. */
export const Destructive: StoryObj<typeof meta> = { tags: ["open-state"], args: { defaultOpen: true, destructive: true, media: <Trash />, title: "이 대화를 삭제할까요?", description: "이 대화가 영구 삭제됩니다. 대화에서 저장한 메모리는 설정에서 관리할 수 있습니다.", cancelLabel: "취소", confirmLabel: "삭제" } };
/** 보조 링크: 버튼 두 개 아래 밑줄 링크. */
export const WithLink: StoryObj<typeof meta> = { tags: ["open-state"], args: { ...Opened.args, cancelLabel: "허용안함", link: { label: "1:1 문의", onClick: fn() } } };
/** 버튼 하나: 안내만 하고 닫는 경우(cancelLabel null). */
export const SingleAction: StoryObj<typeof meta> = { tags: ["open-state"], args: { defaultOpen: true, title: "알림", description: "입력하신 정보와 일치하는 회원이 없습니다.", cancelLabel: null, confirmLabel: "확인" } };

// Figma 원본 프레임 연결(Storybook Design 탭)
Opened.parameters = { ...Opened.parameters, design: figmaDesign(["5851-4016", "대표 구성"]) };
Media.parameters = { ...Media.parameters, design: figmaDesign(["5851-4064", "아이콘"]) };
Destructive.parameters = { ...Destructive.parameters, design: figmaDesign(["5851-4091", "위험 동작"]) };
WithLink.parameters = { ...WithLink.parameters, design: figmaDesign(["7556-12893", "보조 링크"]) };
SingleAction.parameters = { ...SingleAction.parameters, design: figmaDesign(["1861-670", "Dialog 원본 컴포넌트"]) };
