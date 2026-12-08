import type { ReactNode } from "react";

export function AppFrame({ children }: { children: ReactNode }) {
  return (
    <main
      id="main-content"
      className="flex min-h-screen flex-col px-5 pt-[env(safe-area-inset-top,0rem)] pb-[env(safe-area-inset-bottom,0rem)] supports-[height:100dvh]:min-h-dvh sm:px-8"
    >
      {children}
    </main>
  );
}
