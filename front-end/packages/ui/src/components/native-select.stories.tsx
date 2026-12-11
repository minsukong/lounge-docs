import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { NativeSelect } from "./native-select";
import { figmaDesign } from "../dev/figma-design";

const meta = {
  title: "Components/K–N/Native Select",
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "운영체제나 브라우저의 기본 선택 UI가 적합한 목록에 사용합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Departments({ disabled = false }: { disabled?: boolean }) {
  return <NativeSelect aria-label="Select department" disabled={disabled} className="min-w-[11.75rem]" defaultValue="Frontend">
    <option value="" disabled>Select department</option>
    <optgroup label="Engineering">{["Frontend","Backend","DevOps"].map(name => <option key={name}>{name}</option>)}</optgroup>
    <optgroup label="Sales">{["Sales Rep","Account Manager","Sales Director"].map(name => <option key={name}>{name}</option>)}</optgroup>
    <optgroup label="Operations">{["Customer Support","Product Manager","Operations Manager"].map(name => <option key={name}>{name}</option>)}</optgroup>
  </NativeSelect>;
}
export const Default: Story = { render: () => <Departments /> };
export const Disabled: Story = { render: () => <NativeSelect disabled aria-label="비활성"><option>비활성</option></NativeSelect> };

export const Invalid: StoryObj<typeof meta> = {
  render: () => (
    <NativeSelect aria-label="과일" aria-invalid defaultValue=""><option value="">오류 상태</option>{["Apple","바나나","블루베리"].map(label=><option key={label}>{label}</option>)}</NativeSelect>
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-5065", "Native Select"]) };
Disabled.parameters = { ...Disabled.parameters, design: figmaDesign(["5851-14508", "비활성"]) };
Invalid.parameters = { ...Invalid.parameters, design: figmaDesign(["5851-14516", "오류 상태"]) };
