import type { ReactNode } from "react";
import { HomeIndicator } from "./home-indicator";
import { IosStatusBar } from "./ios-status-bar";

/**
 * 기기 화면을 흉내 내는 Storybook 검수용 틀입니다.
 * 높이와 폭 모두 미리보기 뷰포트를 그대로 따릅니다(작은 모바일 320×640, 모바일 390×844 등).
 * 넓은 화면에서는 앱 화면 틀(AppLayout width="app")과 같은 최대 폭(48rem)에서 멈춥니다.
 * transform으로 position: fixed 요소(딤 등)가 이 틀 안에 머물게 합니다.
 */
export function AppDeviceFrame({ children }: { children: ReactNode }) {
  return (
    <div lang="ko" className="mx-auto flex h-screen w-full supports-[height:100dvh]:h-dvh max-w-3xl flex-col overflow-hidden bg-background [transform:translateZ(0)]">
      <IosStatusBar appearance="dark" />
      <div className="min-h-0 flex-1">{children}</div>
      <HomeIndicator />
    </div>
  );
}
