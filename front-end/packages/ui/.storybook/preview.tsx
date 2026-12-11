import { useEffect, useState } from "react";
import type { Preview } from "@storybook/nextjs-vite";
import "../src/styles.css";
import "./preview.css";

function ThemeRoot({ theme, children }: { theme: string; children: React.ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    return () => document.documentElement.classList.remove("dark");
  }, [theme]);
  return <div className={theme === "dark" ? "dark" : ""}>{children}</div>;
}

/** 모바일 뷰포트로 볼 때는 Storybook 기본 여백(sb-main-padded)을 없애 기기 화면처럼 꽉 차게 봅니다. */
const mobileViewports = new Set(["mobile", "narrow"]);
function ViewportRoot({ viewport, children }: { viewport: string | undefined; children: React.ReactNode }) {
  const mobile = viewport !== undefined && mobileViewports.has(viewport);
  useEffect(() => {
    document.body.toggleAttribute("data-storybook-mobile-viewport", mobile);
    return () => document.body.removeAttribute("data-storybook-mobile-viewport");
  }, [mobile]);
  return <>{children}</>;
}

function OpenStateExample({ docs, children }: { docs: boolean; children: React.ReactNode }) {
  const [requested, setRequested] = useState(false);
  if (requested) return <>{children}</>;
  return <div className="grid justify-items-start gap-2 text-sm">
    <p>열린 상태로 시작하는 구성도 있습니다.</p>
    {docs ? <span className="text-muted-foreground">개별 스토리에서 열린 상태를 확인할 수 있습니다.</span> :
      <button type="button" className="rounded-sm border px-3 py-1.5" onClick={() => setRequested(true)}>열린 상태 예시 보기</button>}
  </div>;
}

type StoryOrder = (first: { title: string }, second: { title: string }) => number;

const preview: Preview & { parameters: { options: { storySort: StoryOrder } } } = {
  parameters: {
    nextjs: { appDirectory: true },
    layout: "padded",
    options: {
      // The Storybook index generator evaluates this function as JavaScript.
      storySort: (first, second) => {
        const firstComponent = first.title.startsWith("Components/");
        const secondComponent = second.title.startsWith("Components/");
        if (firstComponent !== secondComponent) return firstComponent ? -1 : 1;
        if (firstComponent) return first.title.localeCompare(second.title, "en", { numeric: true });
        const authPrefix = "Screens/로그인·회원가입/";
        const firstIsAuth = first.title.startsWith(authPrefix);
        const secondIsAuth = second.title.startsWith(authPrefix);
        if (firstIsAuth !== secondIsAuth) return Number(firstIsAuth) - Number(secondIsAuth);
        return firstIsAuth ? first.title.localeCompare(second.title, "ko", { numeric: true }) : 0;
      },
    },
    viewport: {
      options: {
        mobile: { name: "모바일 390", styles: { width: "390px", height: "844px" } },
        narrow: { name: "작은 모바일 320", styles: { width: "320px", height: "640px" } },
        desktop: { name: "데스크톱", styles: { width: "1280px", height: "800px" } },
      },
    },
  },
  globalTypes: {
    theme: {
      description: "색상 모드",
      toolbar: { icon: "circlehollow", items: ["light", "dark"] },
    },
  },
  initialGlobals: { theme: "light" },
  decorators: [(Story, context) => (
    <ViewportRoot viewport={(context.globals.viewport as { value?: string } | undefined)?.value}>
      <ThemeRoot theme={context.globals.theme === "dark" ? "dark" : "light"}>
        {context.tags.includes("open-state") ? <OpenStateExample key={context.id} docs={context.viewMode === "docs"}><Story /></OpenStateExample> : <Story />}
      </ThemeRoot>
    </ViewportRoot>
  )],
};

export default preview;
