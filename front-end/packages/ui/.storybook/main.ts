import type { StorybookConfig } from "@storybook/nextjs-vite";
import { fileURLToPath } from "node:url";

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(ts|tsx)", "../../../web/src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-docs", "@storybook/addon-designs", "storybook-addon-pseudo-states"],
  framework: "@storybook/nextjs-vite",
  viteFinal: async (config) => {
    const { mergeConfig } = await import("vite");
    return mergeConfig(config, { resolve: { alias: { "@": fileURLToPath(new URL("../../../web/src", import.meta.url)) } } });
  },
};

export default config;
