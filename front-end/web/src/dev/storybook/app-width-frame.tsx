import type { ReactNode } from "react";

/**
 * 앱 화면 틀(AppLayout width="app")과 같은 최대 폭(48rem)으로 블록 Story를 감싸는 Storybook 검수용 틀입니다.
 * 헤더처럼 화면 틀 없이 단독으로 보는 블록도 실제 앱에서와 같은 폭으로 늘어나고 줄어듭니다.
 */
export function AppWidthFrame({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full max-w-3xl">{children}</div>;
}
