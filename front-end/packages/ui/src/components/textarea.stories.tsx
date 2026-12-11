import { Button } from "./button";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useId } from "react";
import { Textarea } from "./textarea";
import { Label } from "./label";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  id: "components-textarea", title: "Components/T/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  args: { rows: 2, placeholder: "메시지를 입력해 주세요." },
  render: function Render(args) {
    const id = "page-textarea-" + useId() + "-0";
    return (
      <div className="grid w-full max-w-80 gap-2">
        <Label htmlFor={id}>메시지</Label>
        <p id={id + "-help"} className="text-sm text-muted-foreground">아래에 보낼 메시지를 작성해 주세요.</p>
        <Textarea {...args} id={id} aria-describedby={id + "-help"} />
      </div>
    );
  },
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-7544", "Textarea · 컴포넌트 가이드") },
} satisfies Meta<typeof Textarea>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: () => <label className="grid max-w-80 gap-2">Message<small>Enter your message below.</small><Textarea placeholder="Type your message here." /></label> };
export const Invalid: Story = { render: () => <label className="grid max-w-80 gap-2">메시지<Textarea aria-invalid placeholder="메시지를 입력해 주세요." /><small className="text-destructive">올바른 메시지를 입력해 주세요.</small></label> };
export const Disabled: Story = { args: { disabled: true } };

export const WithButton: StoryObj<typeof meta> = {
  render: () => (
    <form onSubmit={event => event.preventDefault()} className="grid max-w-sm gap-2"><Textarea aria-label="메시지" placeholder="메시지를 입력해 주세요." /><Button className="justify-self-end" type="submit">메시지 보내기</Button></form>
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-7625", "Group"]) };
Invalid.parameters = { ...Invalid.parameters, design: figmaDesign(["5851-16963", "오류 상태"]) };
Disabled.parameters = { ...Disabled.parameters, design: figmaDesign(["5851-16957", "비활성"]) };
WithButton.parameters = { ...WithButton.parameters, design: figmaDesign(["5851-16970", "버튼"]) };
