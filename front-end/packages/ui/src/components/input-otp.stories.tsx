import { RefreshCw } from "lucide-react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { Button } from "./button";
import { InputOTP } from "./input-otp";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/H–I/Input OTP",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-4333", "Input OTP · 컴포넌트 가이드"), docs: { description: { component: "정해진 자릿수의 일회용 인증 코드를 입력받습니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <InputOTP label="인증번호" defaultValue="1" /> };
export const Disabled: Story = { render: () => <InputOTP label="인증번호" disabled defaultValue="123456" /> };
export const Invalid: Story = { render: () => <InputOTP label="인증번호" invalid defaultValue="0" /> };
export const SingleGroup: Story = { render: () => <InputOTP label="인증번호" length={4} groupSize={4} /> };

export const Controlled: Story = {
  render: function ControlledExample() {
    const [value, setValue] = useState("");
    return <div className="grid gap-2"><InputOTP label="일회용 비밀번호" value={value} onChange={setValue} /><output>{value || "일회용 비밀번호를 입력해 주세요."}</output></div>;
  },
};
export const Alphanumeric: Story = { render: () => <InputOTP label="인증번호" validationType="alphanumeric" defaultValue="abc123" /> };
export const PinSlot: Story = {
  name: "PIN Slot",
  parameters: { docs: { description: { story: "결제 비밀번호처럼 값을 가려야 하는 PIN 입력입니다. 빈 칸, 포커스, 입력됨, 오류 상태를 함께 확인합니다." } } },
  render: () => <div className="grid gap-4">
    {([["빈 칸", {}], ["입력 중", { defaultValue: "12" }], ["입력됨", { defaultValue: "123456" }], ["오류", { defaultValue: "123456", invalid: true }]] as const).map(([title, props]) =>
      <div key={title} className="grid gap-1.5"><span className="text-sm font-medium">{title}</span><InputOTP mask label={"결제 비밀번호 " + title} {...props} /></div>)}
  </div>,
};

export const Form: Story = {
  render: function VerificationForm() {
    const [code, setCode] = useState("456123");
    const [status, setStatus] = useState("이 이메일 주소를 더 이상 사용할 수 없습니다.");
    return <form className="grid w-84 max-w-full gap-4 overflow-hidden rounded-xl border bg-card pt-4 text-sm" onSubmit={event => { event.preventDefault(); setStatus("인증번호가 입력됐습니다."); }}>
      <div className="grid gap-1 px-4"><h3 className="text-base font-medium">로그인 인증</h3><p className="text-muted-foreground">m@example.com으로 보낸 인증번호를 입력해 주세요.</p></div>
      <div className="grid gap-2 px-4">
        <div className="flex items-center justify-between gap-2"><span className="font-medium">인증번호</span><Button type="button" variant="secondary" size="xs" onClick={() => { setCode(""); setStatus("인증번호를 입력해 주세요."); }}><RefreshCw aria-hidden />인증번호 다시 보내기</Button></div>
        <InputOTP label="인증번호" name="code" groupSize={3} value={code} onChange={setCode} required />
        <p role="status" className="text-muted-foreground underline">{status}</p>
      </div>
      <div className="flex items-center gap-2 border-t bg-muted p-4"><Button type="submit" variant="secondary" disabled={code.length !== 6}>인증</Button><small className="text-sm text-muted-foreground">로그인에 문제가 있나요? 고객지원에 문의하세요.</small></div>
    </form>;
  },
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-4357", "Input OTP"]) };
Disabled.parameters = { ...Disabled.parameters, design: figmaDesign(["5851-12490", "비활성"]) };
Invalid.parameters = { ...Invalid.parameters, design: figmaDesign(["5851-12517", "오류 상태"]) };
SingleGroup.parameters = { ...SingleGroup.parameters, design: figmaDesign(["5851-12532", "숫자 네 자리"]) };
Controlled.parameters = { ...Controlled.parameters, design: figmaDesign(["5851-12503", "외부 상태로 제어"]) };
Alphanumeric.parameters = { ...Alphanumeric.parameters, design: figmaDesign(["5851-12540", "영문 및 숫자"]) };
Form.parameters = { ...Form.parameters, design: figmaDesign(["5851-12553", "폼"]) };
