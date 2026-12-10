import "./auth-story-frame.css";
import { AuthScreen } from "../../features/auth/auth-screen";
import type { AuthView } from "../../features/auth/auth.types";
import { IosStatusBar } from "../storybook/ios-status-bar";

export function AuthStoryFrame({ view, height = 812, title }: {
  view: AuthView;
  height?: number;
  title?: string;
}) {
  const login = view.screen === "login" || view.screen === "password-login" || view.screen === "pin";
  return (
    <main data-auth-review lang="ko" className="mx-auto flex w-full max-w-[23.4375rem] flex-col bg-background" style={{ minHeight: height }}>
      <IosStatusBar appearance={login ? "dark" : "muted"} />
      <AuthScreen view={view} title={title} onAction={() => { /* Route and service actions are supplied by the host. */ }} />
      {view.screen !== "pin" && <div aria-hidden className="auth-story-home-indicator" />}
    </main>
  );
}
