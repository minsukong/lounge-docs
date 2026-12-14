import type { ReactNode } from "react";

/** 앱 바깥 틀(안전 영역 여백). main은 각 화면 틀(AppLayout·AuthLayout·RouteMessage)이 하나씩 만듭니다. */
export function AppFrame({ children }: { children: ReactNode }) {
  return (
    <div
      className="flex min-h-screen flex-col px-5 pt-[env(safe-area-inset-top,0rem)] pb-[env(safe-area-inset-bottom,0rem)] supports-[height:100dvh]:min-h-dvh sm:px-8"
    >
      {children}
    </div>
  );
}
