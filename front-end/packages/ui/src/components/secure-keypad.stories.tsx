import { useState } from "react";
import { PinSlots, SecureKeypad } from "./secure-keypad";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/S/Secure Keypad",
  tags: ["autodocs"],
  parameters: { design: figmaFrame("8327-63046", "Secure Keypad · 사용 화면"), contentWidth: 335, docs: { description: { component: "간편비밀번호 입력 칸과 숫자 키패드입니다. 실제 보안 키패드 연동 방식은 TBD입니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Example({ action, digits }: { action: string; digits?: string[] }) {
  const [pin, setPin] = useState("");
  return (
    <div className="grid justify-items-center gap-8"><PinSlots filled={pin.length} /><SecureKeypad digits={digits} action={{ label: action, onClick: () => setPin("") }} onDigit={(digit) => setPin((current) => (current + digit).slice(0, 6))} onDelete={() => setPin((current) => current.slice(0, -1))} className="w-full" /></div>
  );
}
export const Default: Story = { name: "전체삭제 키패드", render: () => <Example action="전체삭제" />, parameters: { design: figmaDesign(["8471-488", "전체삭제 키패드"]) } };
export const Shuffle: Story = { name: "재배열 키패드", render: () => <Example action="재배열" digits={["7", "2", "9", "4", "0", "1", "8", "3", "6", "5"]} /> };
export const Slots: Story = { name: "입력 칸 상태", render: () => <div className="grid justify-items-center gap-6"><PinSlots filled={0} /><PinSlots filled={3} /><PinSlots filled={6} invalid /></div> };
