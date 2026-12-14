/// <reference types="vite/client" />
/**
 * Storybook Story의 `parameters.ia`를 모아 IA 화면과 연결합니다.
 * Screens/ 아래 Story는 IA 화면 ID나 대응 보류 이유를 반드시 가져야 합니다(ia-coverage.test.ts가 검사).
 */
import type { IaParameter } from "./ia-inventory";

type StoryLike = { name?: string; parameters?: { ia?: IaParameter } };
type StoryModule = { default?: { title?: string; parameters?: { ia?: IaParameter } } } & Record<string, unknown>;

export type IaStoryEntry = {
  file: string;
  title: string;
  story: string;
  ia: IaParameter | undefined;
};

export const SCREEN_PREFIX = "Screens/";

const modules = import.meta.glob<StoryModule>(["../../**/*.stories.tsx", "!./ia-coverage.stories.tsx"], { eager: true });

export const iaStoryEntries: IaStoryEntry[] = Object.entries(modules).flatMap(([file, module]) => {
  const meta = module.default ?? {};
  const title = meta.title ?? file;
  return Object.entries(module)
    .filter(([key, value]) => key !== "default" && key !== "__namedExportsOrder" && value && typeof value === "object")
    .map(([key, value]) => {
      const story = value as StoryLike;
      return { file: file.replace(/^\.\.\/\.\.\//, "src/"), title, story: story.name ?? key, ia: story.parameters?.ia ?? meta.parameters?.ia };
    });
});

export const iaIdsOf = (ia: IaParameter | undefined) => (Array.isArray(ia) ? ia : []);
export const iaPendingOf = (ia: IaParameter | undefined) => (ia && !Array.isArray(ia) ? ia.pending : undefined);
