import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FloatingButton } from "./floating-button";
import { LoungeIcon } from "./icon";
import { figmaDesign } from "../dev/figma-design";

const meta = {
  title: "Components/F–G/Floating Button",
  component: FloatingButton,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "화면 하단 오른쪽에 떠 있는 퀵 메뉴·Top·닫기 버튼입니다. 위치와 노출 조건은 화면 틀에서 정합니다." } } },
} satisfies Meta<typeof FloatingButton>;
export default meta;
type Story = StoryObj<typeof meta>;

const quick = <FloatingButton aria-haspopup="menu"><LoungeIcon name="plus" size={18} />퀵 메뉴</FloatingButton>;
const top = <FloatingButton variant="outline" aria-label="맨 위로"><LoungeIcon name="arrow-up-to-line" size={16} /></FloatingButton>;
const close = <FloatingButton variant="surface" size="icon" aria-label="퀵 메뉴 닫기"><LoungeIcon name="x" size={16} /></FloatingButton>;

export const QuickMenu: Story = { name: "퀵 메뉴", render: () => quick };
export const Top: Story = { name: "Top", render: () => top };
export const Close: Story = { name: "닫기", render: () => close };
export const Stack: Story = {
  name: "스크롤 시 함께 노출",
  render: () => <div className="grid justify-items-end gap-2">{quick}{top}</div>,
};

// Figma 원본 프레임 연결(Storybook Design 탭)
QuickMenu.parameters = { ...QuickMenu.parameters, design: figmaDesign(["6467-33930", "퀵 메뉴 버튼"]) };
Top.parameters = { ...Top.parameters, design: figmaDesign(["6467-33935", "Top 버튼"]) };
Close.parameters = { ...Close.parameters, design: figmaDesign(["6467-35471", "퀵 메뉴 닫기"]) };
Stack.parameters = { ...Stack.parameters, design: figmaDesign(["6467-33929", "퀵 메뉴 + Top"]) };
