import { Table } from "./table";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useId } from "react";
import { Checkbox } from "./checkbox";
import { Label } from "./label";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  id: "components-checkbox", title: "Components/C/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  render: function Render(args) {
    const prefix = "page-checkbox-" + useId();
    const id = prefix + "-0";
    return (
      <div className="flex min-h-11 items-center gap-2">
        <Checkbox {...args} id={id} />
        <Label htmlFor={id} className={args.disabled ? "min-h-11" : "min-h-11 cursor-pointer"}>{args.disabled ? "알림 켜기" : "Accept terms and conditions"}</Label>
      </div>
    );
  },
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-1998", "Checkbox · 컴포넌트 가이드") },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Checked: Story = { args: { defaultChecked: true } };
export const Invalid: Story = { args: { "aria-invalid": true } };
export const Disabled: Story = { args: { disabled: true, defaultChecked: true } };

export const Description: StoryObj<typeof meta> = {
  render: () => (
    <label className="flex gap-2"><Checkbox defaultChecked /><span>이용약관 동의<small className="block">이 항목을 선택하면 이용약관에 동의합니다.</small></span></label>
  ),
};

export const Group: StoryObj<typeof meta> = {
  render: () => (
    <fieldset className="grid gap-3"><legend>바탕 화면에 다음 항목 표시</legend><p>바탕 화면에 표시할 항목을 선택해 주세요.</p>{["하드 디스크","외장 디스크","CD, DVD 및 iPod","연결된 서버"].map((name,index) => <label key={name} className="flex gap-2"><Checkbox defaultChecked={index === 0} />{name}</label>)}</fieldset>
  ),
};

export const WithTable: StoryObj<typeof meta> = {
  render: () => (
    <Table><thead><tr><th aria-label="선택" /><th>이름</th><th>이메일</th><th>역할</th></tr></thead><tbody>{[["Sarah Chen","sarah.chen@example.com","관리자"],["Marcus Rodriguez","marcus.rodriguez@example.com","사용자"],["Priya Patel","priya.patel@example.com","사용자"],["David Kim","david.kim@example.com","편집기"]].map(([name,email,role]) => <tr key={email}><td><Checkbox aria-label={name+" 선택"} /></td><td>{name}</td><td>{email}</td><td>{role}</td></tr>)}</tbody></Table>
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-2099", "Checkbox"]) };
Disabled.parameters = { ...Disabled.parameters, design: figmaDesign(["5851-6358", "비활성"]) };
Description.parameters = { ...Description.parameters, design: figmaDesign(["5851-6340", "설명"]) };
Group.parameters = { ...Group.parameters, design: figmaDesign(["5851-6373", "그룹"]) };
WithTable.parameters = { ...WithTable.parameters, design: figmaDesign(["5851-6385", "표"]) };
