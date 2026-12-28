import { useState } from "react";
import { AgreementCheck, AgreementList } from "./agreement-list";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/A/Agreement List",
  tags: ["autodocs"],
  parameters: { design: figmaFrame("7996-54009", "Agreement List · 사용 화면"), contentWidth: 335, docs: { description: { component: "약관 전체 동의와 항목별 동의, 전문 보기를 한 묶음으로 보여 줍니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const items = [{ id: "service", label: "서비스 이용약관" }, { id: "privacy", label: "개인정보 수집·이용" }, { id: "marketing", label: "혜택 알림 받기", required: false }];
function Example({ initial = [] }: { initial?: string[] }) {
  const [value, setValue] = useState<string[]>(initial);
  return <AgreementList items={items} value={value} onChange={setValue} onView={() => {}} />;
}
export const Default: Story = { name: "전체 동의 묶음", render: () => <Example /> };
export const Checked: Story = { name: "모두 동의", render: () => <Example initial={["service", "privacy", "marketing"]} /> };
export const Single: Story = { name: "한 줄 동의", render: function Single() { const [checked, setChecked] = useState(true); return <AgreementCheck label="동의합니다." checked={checked} onChange={setChecked} />; }, parameters: { design: figmaDesign(["8347-52122", "한 줄 동의"]) } };
