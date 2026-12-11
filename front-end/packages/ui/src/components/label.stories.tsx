import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useId } from "react";
import { Input } from "./input";
import { Textarea } from "./textarea";
import { Checkbox } from "./checkbox";
import { Button } from "./button";
import { NativeSelect } from "./native-select";
import { Label } from "./label";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/K–N/Label",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-4662", "Label · 컴포넌트 가이드"), docs: { description: { component: "입력창이나 선택 컨트롤이 어떤 정보를 받는지 표시합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function PaymentForm() {
  const id = useId();
  return <form onSubmit={event => event.preventDefault()} className="grid w-full max-w-md gap-5">
    <div><h3 className="font-semibold">Payment Method</h3><p className="text-sm text-muted-foreground">All transactions are secure and encrypted</p></div>
    <div className="grid gap-2"><Label htmlFor={id+"name"}>Name on Card</Label><Input id={id+"name"} placeholder="Evil Rabbit" autoComplete="off" /></div>
    <div className="grid gap-2"><Label htmlFor={id+"card"}>Card Number</Label><Input id={id+"card"} placeholder="1234 5678 9012 3456" inputMode="numeric" aria-describedby={id+"help"} /><p id={id+"help"} className="text-sm text-muted-foreground">Enter your 16-digit card number</p></div>
    <div className="grid grid-cols-3 gap-2">{["Month","Year"].map((label,i) => <div key={label} className="grid gap-2"><Label htmlFor={id+label}>{label}</Label><NativeSelect id={id+label} defaultValue=""><option value="">{i ? "YYYY" : "MM"}</option>{Array.from({length:i?5:12},(_,j)=><option key={j}>{i?2030+j:String(j+1).padStart(2,"0")}</option>)}</NativeSelect></div>)}<div className="grid gap-2"><Label htmlFor={id+"cvv"}>CVV</Label><Input id={id+"cvv"} placeholder="123" inputMode="numeric" /></div></div>
    <hr /><div><h3 className="font-semibold">Billing Address</h3><p className="text-sm text-muted-foreground">The billing address associated with your payment method</p></div>
    <Label htmlFor={id+"same"}><Checkbox id={id+"same"} defaultChecked />Same as shipping address</Label>
    <div className="grid gap-2"><Label htmlFor={id+"notes"}>Comments</Label><Textarea id={id+"notes"} placeholder="Add any additional comments" /></div><div className="flex gap-2"><Button type="submit">Submit</Button><Button type="reset" variant="secondary">Cancel</Button></div>
  </form>;
}
export const Default: Story = { render: () => <PaymentForm /> };

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-4729", "Field set"]) };
