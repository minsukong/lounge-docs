import type { ReactNode } from "react";
import { figmaDesign } from "@lounge/ui/figma-design";
import { AppDeviceFrame } from "./app-device-frame";

/** 기기 틀 안에서 화면이 틀 높이를 채우게 하는 클래스(화면 컴포넌트 className에 넣습니다). */
export const screenFill = "h-full supports-[height:100dvh]:h-full";

/** Screens Story 공통 설정: 전체 화면 + IA 화면 ID(또는 보류 이유) + Figma 원본 프레임 */
export function screenParameters(node: string, name: string, ia: string[] | { pending: string }) {
  return { layout: "fullscreen", ia, design: figmaDesign([node, name]) };
}

export const deviceDecorator = (Story: () => ReactNode) => <AppDeviceFrame>{Story()}</AppDeviceFrame>;
