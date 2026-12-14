import type { StorybookConfig } from "@storybook/nextjs-vite";
import { fileURLToPath } from "node:url";

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(ts|tsx)", "../../../web/src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-docs", "@storybook/addon-designs", "storybook-addon-pseudo-states"],
  framework: "@storybook/nextjs-vite",
  viteFinal: async (config, { configType }) => {
    const { mergeConfig } = await import("vite");
    if (configType === "DEVELOPMENT") {
      // 화면 요소의 소스 파일 위치 보기(Alt+Shift+마우스 올리기, 클릭하면 VS Code로 열기). 개발 서버에서만 켜고 빌드에는 넣지 않음.
      // JSX가 다른 플러그인에서 먼저 변환되면 경로를 넣지 못하므로 맨 앞에 둠.
      const { codeInspectorPlugin } = await import("code-inspector-plugin");
      config.plugins = [codeInspectorPlugin({ bundler: "vite", dev: true, editor: "code", hideConsole: true }), ...(config.plugins ?? [])];
    }
    // IA 진행률 Story(web/src/dev/ia)가 docs/workflow/ia-inventory.csv를 읽을 수 있게 문서 폴더를 개발 서버에 허용합니다.
    const { searchForWorkspaceRoot } = await import("vite");
    const docsWorkflow = fileURLToPath(new URL("../../../../docs/workflow", import.meta.url));
    return mergeConfig(config, {
      resolve: { alias: { "@": fileURLToPath(new URL("../../../web/src", import.meta.url)) } },
      server: { fs: { allow: [searchForWorkspaceRoot(process.cwd()), docsWorkflow] } },
    });
  },
};

export default config;
