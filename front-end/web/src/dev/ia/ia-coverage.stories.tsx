import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { IaCoverage } from "./ia-coverage";

const meta = {
  title: "검수/IA 진행률",
  component: IaCoverage,
  parameters: {
    layout: "fullscreen",
    docs: { description: { component: "IA 원본 화면 행과 Screens Story(parameters.ia)의 연결을 자동으로 보여 줍니다. 빠지거나 틀린 ID는 web의 ia-coverage.test.ts가 잡습니다." } },
  },
} satisfies Meta<typeof IaCoverage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FoAppWeb: Story = { name: "FO APP/WEB" };
