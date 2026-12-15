import type { ReactNode } from "react";

type RouteMessageProps = {
  title: string;
  description: string;
  action?: ReactNode;
  role?: "alert";
};

export function RouteMessage({ title, description, action, role }: RouteMessageProps) {
  return (
    <main id="main-content" className="flex min-h-screen flex-col px-5 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] supports-[height:100dvh]:min-h-dvh sm:px-8">
      <section role={role} className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-4 py-12 text-center">
        <h1 className="text-2xl leading-tight font-bold">{title}</h1>
        <p className="text-sm leading-normal text-muted-foreground">{description}</p>
        {action}
      </section>
    </main>
  );
}
