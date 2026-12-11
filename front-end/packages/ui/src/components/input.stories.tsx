import { Info } from "lucide-react";
import { Field } from "./field";
import { Badge } from "./badge";
import { Button } from "./button";
import { InputGroup } from "./input-group";
import { ButtonGroup } from "./button-group";
import { NativeSelect } from "./native-select";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useId, useState, type ComponentProps } from "react";
import { Input } from "./input";
import { Label } from "./label";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

function InputExample({ error, ...args }: ComponentProps<typeof Input> & { error?: string }) {
  const id = "page-input-" + useId() + "-0";
  const errorId = id + "-error";
  const description = [args["aria-describedby"], error ? errorId : undefined].filter(Boolean).join(" ");

  return (
    <div className="max-w-sm space-y-2">
      <Label htmlFor={id}>{error?"잘못된 입력":"이메일"}</Label>
      <Input {...args} id={id} aria-describedby={description || undefined} />
      {args.disabled && <small>현재 이 입력 필드를 사용할 수 없습니다.</small>}{error && <p id={errorId} className="text-sm text-destructive">{error}</p>}
    </div>
  );
}

const meta = {
  id: "components-input", title: "Components/H–I/Input", component: Input, tags: ["autodocs"],
  args: { type: "email", placeholder: "name@example.com" },
  render: (args) => <InputExample {...args} />,
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5836-12861", "Input · 컴포넌트 가이드") },
} satisfies Meta<typeof Input>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">Field에 배치</h3><p className="text-sm text-muted-foreground">라벨은 입력 대상을 설명하고, 하단 안내는 입력 형식이나 오류를 전달합니다.</p><Story /></section>],
  render: function PhoneNumber(args) {
    const id = useId();
    return <div className="grid w-full max-w-80 gap-2"><Label htmlFor={id}>휴대폰 번호</Label><Input {...args} type="tel" id={id} placeholder="휴대폰 번호를 입력해 주세요." aria-describedby={id + "-hint"} /><p id={id + "-hint"} className="text-sm text-muted-foreground">숫자만 입력해 주세요.</p></div>;
  },
};
export const Rounded: Story = { args: { round: true, controlSize: "large" } };
export const Disabled: Story = { args: { disabled: true, defaultValue: "review@example.com" } };
export const Invalid: Story = {
  args: { "aria-invalid": true },
  render: (args) => <InputExample {...args} defaultValue="오류" error="입력값에 오류가 있습니다." />,
};

export const Basic: StoryObj<typeof meta> = {
  render: () => (
    <Input aria-label="텍스트 입력" placeholder="텍스트 입력" className="max-w-sm" />
  ),
};

export const FieldGroup: StoryObj<typeof meta> = {
  render: () => (
    <form onSubmit={event => event.preventDefault()} className="grid max-w-sm gap-4"><Field label="이름" defaultValue="Jordan Lee" /><Field label="이메일" type="email" placeholder="name@example.com" description="이 이메일 주소로 소식을 보내드리겠습니다." /><div className="flex gap-2"><Button type="reset" variant="secondary">초기화</Button><Button type="submit">제출</Button></div></form>
  ),
};

export const File: StoryObj<typeof meta> = {
  render: function PhotoFile() {
    const id = useId();
    const [name, setName] = useState("");
    return <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor={id}>사진</Label>
      <div className="relative flex h-10 items-center gap-3 rounded-sm border px-3 text-sm focus-within:ring-2">
        <span className="font-medium">파일 선택</span><span>{name || "선택한 파일 없음"}</span>
        <Input id={id} type="file" accept="image/*" aria-describedby={id+"-hint"} className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          onChange={event=>setName(event.currentTarget.files?.[0]?.name ?? "")} />
      </div>
      <small id={id+"-hint"} className="text-muted-foreground">업로드할 이미지를 선택해 주세요.</small>
    </div>;
  },
};

export const Inline: StoryObj<typeof meta> = {
  render: () => (
    <form onSubmit={event => event.preventDefault()} className="flex max-w-sm gap-2"><Input type="search" aria-label="검색" /><Button type="submit">검색</Button></form>
  ),
};

export const Grid: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid max-w-sm grid-cols-2 gap-4"><Field label="이름" defaultValue="Jordan" /><Field label="성" defaultValue="Lee" /></div>
  ),
};

export const Required: StoryObj<typeof meta> = {
  render: () => (
    <Field label="필수 입력" required description="필수 입력 항목입니다." />
  ),
};

export const WithBadge: StoryObj<typeof meta> = {
  render: () => (
    <label className="grid max-w-sm gap-2"><span>웹훅 URL <Badge variant="secondary">베타</Badge></span><Input type="url" defaultValue="https://api.example.com/webhook" /></label>
  ),
};

export const WithInputGroup: StoryObj<typeof meta> = {
  render: () => (
    <label className="grid max-w-sm gap-2">웹사이트 URL<InputGroup><span>https://</span><input aria-label="웹사이트 URL" placeholder="입력란" /><Info aria-hidden className="text-muted-foreground" /></InputGroup></label>
  ),
};

export const WithButtonGroup: StoryObj<typeof meta> = {
  render: () => (
    <ButtonGroup><Input type="search" aria-label="검색어" placeholder="검색어를 입력해 주세요…" /><Button variant="outline">검색</Button></ButtonGroup>
  ),
};

export const Form: StoryObj<typeof meta> = {
  render: () => (
    <form onSubmit={event => event.preventDefault()} className="grid max-w-sm gap-4"><Field label="이름" defaultValue="Evil Rabbit" /><Field label="이메일" type="email" defaultValue="john@example.com" description="이메일 주소를 다른 사람과 공유하지 않습니다." /><Field label="휴대폰 번호" type="tel" placeholder="+1 (555) 123-4567" /><label>국가<NativeSelect defaultValue="미국"><option>미국</option></NativeSelect></label><Field label="주소" defaultValue="123 Main st" /><div className="flex gap-2"><Button type="reset" variant="secondary">취소</Button><Button type="submit">제출</Button></div></form>
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5836-13052", "Field에 배치"]) };
Disabled.parameters = { ...Disabled.parameters, design: figmaDesign(["5851-12272", "비활성"]) };
Invalid.parameters = { ...Invalid.parameters, design: figmaDesign(["5851-12279", "오류 상태"]) };
Basic.parameters = { ...Basic.parameters, design: figmaDesign(["5851-12248", "기본"]) };
FieldGroup.parameters = { ...FieldGroup.parameters, design: figmaDesign(["5851-12258", "입력 필드 그룹"]) };
File.parameters = { ...File.parameters, design: figmaDesign(["5851-12286", "파일"]) };
Inline.parameters = { ...Inline.parameters, design: figmaDesign(["5851-12293", "인라인 배치"]) };
Grid.parameters = { ...Grid.parameters, design: figmaDesign(["5851-12299", "그리드"]) };
Required.parameters = { ...Required.parameters, design: figmaDesign(["5851-12309", "필수"]) };
WithBadge.parameters = { ...WithBadge.parameters, design: figmaDesign(["5851-12316", "배지"]) };
WithInputGroup.parameters = { ...WithInputGroup.parameters, design: figmaDesign(["5851-12322", "입력 그룹"]) };
WithButtonGroup.parameters = { ...WithButtonGroup.parameters, design: figmaDesign(["5851-12328", "버튼 그룹"]) };
Form.parameters = { ...Form.parameters, design: figmaDesign(["5851-12336", "폼"]) };
