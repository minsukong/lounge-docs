import Image from "next/image";
import { Button } from "./button";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogTrigger } from "./dialog";
import { Check, CircleFadingPlus, Clock, Copy, FileCode, FileSearch, FileText, LoaderCircle, RefreshCw, Table, X } from "lucide-react";
import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Attachment, AttachmentGroup } from "./attachment";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const files = [
  ["workspace.png", "PNG · 820 KB", new URL("../dev/assets/forms/workspace.png", import.meta.url).href],
  ["desk-reference.jpg", "JPG · 1.1 MB", new URL("../dev/assets/forms/desk.png", import.meta.url).href],
  ["office-reference.jpg", "JPG · 940 KB", new URL("../dev/assets/forms/office.png", import.meta.url).href],
];
/** 첨부 파일을 다른 작업에 추가하는 보조 동작 버튼입니다. */
const addAction = (name: string) => <Button variant="outline" size="icon-sm" aria-label={name + " 작업에 추가"}><CircleFadingPlus /></Button>;

const removeAction = (name: string, onClick: () => void = () => {}) => <Button variant="ghost" size="icon-xs" aria-label={name + " 삭제"} onClick={onClick}><X className="size-4" /></Button>;

const meta = { title: "Components/A/Attachment", component: Attachment, tags: ["autodocs"], args: { name: files[0][0] },
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-676", "Attachment · 컴포넌트 가이드") },
} satisfies Meta<typeof Attachment>;
export default meta;
export const Default: StoryObj<typeof meta> = {
  render: () => <div className="flex flex-wrap gap-3">{files.map(([name, status, image]) => <Attachment key={name} orientation="vertical" name={name} status={status} media={<Image alt="" src={image} width={104} height={104} unoptimized />} />)}</div>,
};
export const Horizontal: StoryObj<typeof meta> = { args: { name: files[0][0], status: files[0][1], media: <Image alt="" src={files[0][2]} width={40} height={40} unoptimized /> } };

export const States: StoryObj<typeof meta> = {
  render: function AttachmentStates() {
    const all = [
      { name: "selected-file.pdf", status: "업로드 준비 완료", Icon: Clock, state: "pending" },
      { name: "design-system.zip", status: "업로드 중 · 64%", Icon: LoaderCircle },
      { name: "market-research.pdf", status: "문서 처리 중", Icon: FileText },
      { name: "financial-model.xlsx", status: "업로드에 실패했습니다. 다시 시도해 주세요.", Icon: FileText, state: "error" },
      { name: "uploaded-report.pdf", status: "업로드 완료 · 1.8 MB", Icon: Check },
    ] as const;
    const [names, setNames] = useState<string[]>(all.map(file => file.name));
    return <div className="grid gap-2">{all.filter(file => names.includes(file.name)).map(({ name, status, Icon, ...file }) =>
      <Attachment key={name} name={name} status={status} state={"state" in file ? file.state : undefined} media={<Icon aria-hidden />}
        actions={<>{"state" in file && file.state === "error" && <Button variant="ghost" size="icon-xs" aria-label={name + " 다시 올리기"}><RefreshCw className="size-4" /></Button>}
          {removeAction(name, () => setNames(current => current.filter(value => value !== name)))}{addAction(name)}</>} />)}
    </div>;
  },
};

export const Sizes: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid gap-2">{(["default","small","xs"] as const).map((size,index) => <Attachment key={size} size={size} name={["기본 크기 첨부 파일","작은 크기 첨부 파일","가장 작은 크기 첨부 파일"][index]} status={size === "xs" ? undefined : "PDF · 2.4 MB"} media={<FileText aria-hidden />} actions={addAction(["기본 크기 첨부 파일","작은 크기 첨부 파일","가장 작은 크기 첨부 파일"][index])} />)}</div>
  ),
};

/** 폭을 꽉 채우는 묶음입니다. 이 Story에서만 감싸는 폭을 24rem으로 줄여 넘칠 때의 가로 스크롤(끝 흐림, PC 끌기)을 확인합니다. */
export const Group: StoryObj<typeof meta> = {
  decorators: [(Story) => <div className="max-w-[24rem]"><Story /></div>],
  render: () => (
    <AttachmentGroup>{([
      ["briefing-notes.pdf", "PDF · 1.4 MB", <FileText key="i" aria-hidden />],
      ["workspace.png", "PNG · 820 KB", <Image key="i" alt="" src={files[0][2]} width={40} height={40} unoptimized />],
      ["customers.csv", "CSV · 18 KB", <Table key="i" aria-hidden />],
      ["renderer.tsx", "TSX · 12 KB", <FileCode key="i" aria-hidden />],
    ] as const).map(([name, status, media]) => <Attachment key={name} name={name} status={status} media={media} actions={<>{removeAction(name)}{addAction(name)}</>} />)}</AttachmentGroup>
  ),
};

export const Trigger: StoryObj<typeof meta> = {
  render: () => (
    <Dialog>
      <Attachment name="research-summary.pdf" status="미리보기 다이얼로그 열기"
        media={<DialogTrigger render={<button type="button" aria-label="research-summary.pdf 미리보기 열기" className="grid size-full place-items-center" />}><FileSearch aria-hidden /></DialogTrigger>}
        actions={<><Button variant="ghost" size="icon-xs" aria-label="research-summary.pdf 링크 복사"><Copy className="size-4" /></Button>{removeAction("research-summary.pdf")}{addAction("research-summary.pdf")}</>} />
      <DialogContent><DialogTitle>research-summary.pdf</DialogTitle><DialogDescription>미리보기</DialogDescription></DialogContent>
    </Dialog>
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-755", "Attachment group"]) };
States.parameters = { ...States.parameters, design: figmaDesign(["5851-4310", "상태"]) };
Sizes.parameters = { ...Sizes.parameters, design: figmaDesign(["5851-4319", "크기"]) };
Group.parameters = { ...Group.parameters, design: figmaDesign(["5851-4326", "그룹"]) };
Trigger.parameters = { ...Trigger.parameters, design: figmaDesign(["5851-4334", "트리거"]) };
