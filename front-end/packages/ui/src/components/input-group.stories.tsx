import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Copy, CornerDownLeft, CreditCard, FileCode, Info, Loader, LoaderCircle, Mail, RefreshCw } from "lucide-react";
import { useId, useState } from "react";
import { Button } from "./button";
import { LoungeIcon } from "./icon";
import { InputGroup, InputGroupAddon } from "./input-group";
import { Kbd } from "./kbd";
import { Label } from "./label";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/H–I/Input Group",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-4231", "Input Group · 컴포넌트 가이드"), docs: { description: { component: "입력값과 직접 관련된 단위, 아이콘, 버튼을 하나의 입력창 안에서 배치합니다. 여러 줄 입력창은 `InputGroupAddon`의 `block-start`·`block-end`로 머리글과 바닥글을 둡니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const muted = "text-muted-foreground";
const InfoIcon = () => <Info aria-hidden className={muted} />;

function Example({ label, hint, children }: { label: string; hint: string; children: (id: string, hintId: string) => React.ReactNode }) {
  const id = useId();
  return <div className="grid w-full max-w-96 gap-2">
    <Label htmlFor={id}>{label}</Label>
    {children(id, id + "-hint")}
    <p id={id + "-hint"} className="text-sm text-muted-foreground">{hint}</p>
  </div>;
}

export const Default: Story = {
  render: () => <Example label="Input" hint="Icon positioned at the start.">{(id, hint) =>
    <InputGroup><LoungeIcon name="search" aria-hidden className={muted} /><input id={id} aria-describedby={hint} type="search" placeholder="Search" /></InputGroup>}</Example>,
};

export const InlineEnd: Story = {
  render: () => <Example label="입력창" hint="아이콘이 끝에 배치됩니다.">{(id, hint) =>
    <InputGroup><input id={id} aria-describedby={hint} type="password" placeholder="비밀번호 입력" /><InfoIcon /></InputGroup>}</Example>,
};

export const BlockStart: Story = {
  render: () => <Example label="입력창" hint="헤더가 입력창 위에 배치됩니다.">{(id, hint) =>
    <InputGroup multiline><InputGroupAddon align="block-start">성명</InputGroupAddon><input id={id} aria-describedby={hint} placeholder="이름을 입력해 주세요." /></InputGroup>}</Example>,
};

export const BlockStartTextarea: Story = {
  render: () => <Example label="여러 줄 입력창" hint="헤더가 여러 줄 입력창 위에 배치됩니다.">{(id, hint) =>
    <InputGroup multiline>
      <InputGroupAddon align="block-start"><FileCode aria-hidden /><span className="flex-1">성명</span>
        <Button size="icon-xs" variant="ghost" className={muted} aria-label="복사"><Copy className="size-3" /></Button>
      </InputGroupAddon>
      <textarea id={id} aria-describedby={hint} rows={2} placeholder={"console.log('Hello, world!');"} />
    </InputGroup>}</Example>,
};

export const BlockEnd: Story = {
  render: () => <Example label="입력창" hint="푸터가 입력창 아래에 배치됩니다.">{(id, hint) =>
    <InputGroup multiline><input id={id} aria-describedby={hint} inputMode="decimal" placeholder="금액 입력" /><InputGroupAddon align="block-end">USD</InputGroupAddon></InputGroup>}</Example>,
};

export const BlockEndTextarea: Story = {
  render: function CommentField() {
    const [value, setValue] = useState("");
    return <Example label="여러 줄 입력창" hint="헤더가 여러 줄 입력창 위에 배치됩니다.">{(id, hint) =>
      <InputGroup multiline>
        <textarea id={id} aria-describedby={hint} rows={2} placeholder="댓글을 작성해 주세요…" value={value} maxLength={280} onChange={event => setValue(event.target.value)} />
        <InputGroupAddon align="block-end"><output className="flex-1">{value.length}/280</output><Button onClick={() => setValue("")}>게시</Button></InputGroupAddon>
      </InputGroup>}</Example>;
  },
};

export const Icon: Story = {
  render: () => (
    <div className="grid max-w-96 gap-6">
      <InputGroup><LoungeIcon name="search" aria-hidden className={muted} /><input aria-label="검색" placeholder="검색…" /></InputGroup>
      <InputGroup><Mail aria-hidden className={muted} /><input aria-label="이메일" type="email" placeholder="이메일을 입력해 주세요." /></InputGroup>
      <InputGroup><CreditCard aria-hidden className={muted} /><input aria-label="카드 번호" inputMode="numeric" placeholder="카드 번호" /><InfoIcon /></InputGroup>
      <InputGroup><input aria-label="카드 번호" inputMode="numeric" placeholder="카드 번호" /><InfoIcon /></InputGroup>
    </div>
  ),
};

export const Text: Story = {
  render: () => (
    <div className="grid max-w-96 gap-6">
      <InputGroup><span className={muted}>$</span><input aria-label="금액" inputMode="decimal" placeholder="0.00" /><InfoIcon /></InputGroup>
      <InputGroup><span className={muted}>https://</span><input aria-label="주소" placeholder="example.com" /><InfoIcon /></InputGroup>
      <InputGroup><input aria-label="사용자 이름" placeholder="사용자 이름을 입력해 주세요." /><InfoIcon /></InputGroup>
      <InputGroup multiline><textarea aria-label="메시지" rows={3} placeholder="메시지를 입력해 주세요." maxLength={120} /><InputGroupAddon align="block-end" className="font-normal">120자 남음</InputGroupAddon></InputGroup>
    </div>
  ),
};

export const ButtonAddon: Story = {
  render: () => (
    <div className="grid max-w-96 gap-6">
      <InputGroup><input aria-label="URL" placeholder="https://x.com/shadcn" /><InfoIcon /></InputGroup>
      <InputGroup><Button size="icon-xs" variant="outline" aria-label="정보"><Info /></Button><input aria-label="주소" placeholder="https://" /><InfoIcon /></InputGroup>
      <InputGroup><input aria-label="검색" placeholder="검색어를 입력해 주세요…" /><InfoIcon /></InputGroup>
    </div>
  ),
};

export const KeyboardShortcut: Story = {
  render: () => (
    <InputGroup className="max-w-96"><LoungeIcon name="search" aria-hidden className={muted} /><input aria-label="검색" placeholder="검색…" /><Kbd>⌘ K</Kbd><InfoIcon /></InputGroup>
  ),
};

export const Dropdown: Story = {
  render: () => (
    <div className="grid max-w-96 gap-6">
      <InputGroup><input aria-label="파일 이름" placeholder="파일 이름 입력" /><InfoIcon /></InputGroup>
      <InputGroup round><input aria-label="검색어" placeholder="검색어 입력" /><InfoIcon /></InputGroup>
    </div>
  ),
};

export const WithSpinner: Story = {
  render: () => (
    <div className="grid max-w-96 gap-6">
      <InputGroup><input aria-label="검색 중" placeholder="검색 중…" /><InfoIcon /></InputGroup>
      <InputGroup><LoaderCircle role="status" aria-label="처리 중" className={muted + " motion-safe:animate-spin"} /><input aria-label="처리 중" placeholder="처리 중…" /></InputGroup>
      <InputGroup><input aria-label="변경 사항 저장 중" placeholder="변경 사항 저장 중…" /><InfoIcon /></InputGroup>
      <InputGroup><Loader role="status" aria-label="새로고침 중" className={muted + " motion-safe:animate-spin"} /><input aria-label="데이터 새로고침 중" placeholder="데이터 새로고침 중" /><InfoIcon /></InputGroup>
    </div>
  ),
};

export const Textarea: Story = {
  render: () => (
    <InputGroup multiline className="max-w-[27.875rem]">
      <InputGroupAddon align="block-start" divided><FileCode aria-hidden /><span className="flex-1">script.js</span>
        <Button size="icon-xs" variant="ghost" className={muted} aria-label="새로고침"><RefreshCw /></Button>
        <Button size="icon-xs" variant="ghost" className={muted} aria-label="복사"><Copy /></Button>
      </InputGroupAddon>
      <textarea aria-label="script.js" className="h-[12.5rem]" placeholder={"console.log('Hello, world!');"} />
      <InputGroupAddon align="block-end" divided><span className="flex-1">1행 1열</span><Button>실행<CornerDownLeft aria-hidden /></Button></InputGroupAddon>
    </InputGroup>
  ),
};

export const CustomInput: Story = {
  render: () => (
    <form className="max-w-96" onSubmit={event => { event.preventDefault(); event.currentTarget.reset(); }}>
      <InputGroup multiline>
        <textarea aria-label="메시지" rows={2} placeholder="자동으로 높이가 바뀌는 입력창…" onInput={event => { const el = event.currentTarget; el.style.height = "auto"; el.style.height = el.scrollHeight + "px"; }} />
        <InputGroupAddon align="block-end" className="justify-end"><Button type="submit">제출</Button></InputGroupAddon>
      </InputGroup>
    </form>
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-4313", "Group"]) };
InlineEnd.parameters = { ...InlineEnd.parameters, design: figmaDesign(["5851-12362", "인라인 끝"]) };
BlockStart.parameters = { ...BlockStart.parameters, design: figmaDesign(["5851-12369", "블록 시작 · 1"]) };
BlockStartTextarea.parameters = { ...BlockStartTextarea.parameters, design: figmaDesign(["5851-12378", "블록 시작 · 2"]) };
BlockEnd.parameters = { ...BlockEnd.parameters, design: figmaDesign(["5851-12387", "블록 끝 · 1"]) };
BlockEndTextarea.parameters = { ...BlockEndTextarea.parameters, design: figmaDesign(["5851-12396", "블록 끝 · 2"]) };
Icon.parameters = { ...Icon.parameters, design: figmaDesign(["5851-12405", "아이콘"]) };
Text.parameters = { ...Text.parameters, design: figmaDesign(["5851-12413", "텍스트"]) };
ButtonAddon.parameters = { ...ButtonAddon.parameters, design: figmaDesign(["5851-12423", "버튼"]) };
KeyboardShortcut.parameters = { ...KeyboardShortcut.parameters, design: figmaDesign(["5851-12430", "키보드 단축키"]) };
Dropdown.parameters = { ...Dropdown.parameters, design: figmaDesign(["5851-12461", "드롭다운"]) };
WithSpinner.parameters = { ...WithSpinner.parameters, design: figmaDesign(["5851-12467", "스피너"]) };
Textarea.parameters = { ...Textarea.parameters, design: figmaDesign(["5851-12475", "여러 줄 입력창"]) };
CustomInput.parameters = { ...CustomInput.parameters, design: figmaDesign(["5851-12482", "사용자 지정 입력창"]) };
