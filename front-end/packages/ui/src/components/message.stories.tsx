import { Button } from "./button";
import { Attachment } from "./attachment";
import Image from "next/image";
import { Copy, Download, FileText, RefreshCw, ThumbsDown, ThumbsUp } from "lucide-react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Message } from "./message";
import "../dev/message-avatars.css";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/K–N/Message",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-4875", "Message · 컴포넌트 가이드"), docs: { description: { component: "발화 본문을 작성 정보나 첨부 요소와 함께 대화 한 건으로 표시합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Portrait({ outgoing = false }: { outgoing?: boolean }) {
  return <span aria-hidden className={outgoing ? "lounge-example-avatar outgoing" : "lounge-example-avatar"} />;
}
export const Default: Story = { render: () => <div className="grid max-w-[51.375rem] gap-6">
  <Message sender="도우미" showSender={false} avatar={<Portrait />}>The build failed during dependency<br />installation.</Message>
  <Message sender="사용자" showSender={false} outgoing avatar={<Portrait outgoing />}>Can you share the exact error?</Message>
  <div className="grid gap-2">
    <div className="pl-14"><Message sender="도우미" showSender={false}>{"Here's the error from the logs"}</Message></div>
    <Message sender="도우미" showSender={false} avatar={<Portrait />}>Something went wrong with the build.<br />The libraries are not installed correctly.<br />Try running the build again.</Message>
  </div>
</div> };
export const HeaderAndFooter: Story = { render: () => <div className="grid gap-2"><Message sender="Olivia" avatar={<Portrait />}>로그는 이미 확인했어요.</Message><Message sender="사용자" showSender={false} outgoing footer="어제 읽음">팀에 보고서를 보내 주세요. 도움이 필요하면 @shadcn에게 알려주세요.</Message></div> };

export const Group: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid gap-2"><Message sender="도우미" showSender={false}>레지스트리 주소를 확인했습니다.</Message><Message sender="도우미" showSender={false} avatar={<Portrait />}>컴포넌트와 예시 JSON을 UI 레지스트리에 넣었습니다.</Message></div>
  ),
};

const workspace = new URL("../dev/assets/forms/workspace.png", import.meta.url).href;

export const Actions: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid max-w-[22rem] gap-4">
      <Message sender="도우미" showSender={false} footer={<div className="flex gap-1 text-muted-foreground">
        <Button variant="ghost" size="icon-xs" aria-label="복사"><Copy /></Button>
        <Button variant="ghost" size="icon-xs" aria-label="좋아요"><ThumbsUp /></Button>
        <Button variant="ghost" size="icon-xs" aria-label="싫어요"><ThumbsDown /></Button>
      </div>}>작업 공간 패키지에서 설치 오류가 발생했습니다.</Message>
      <Message sender="사용자" showSender={false} outgoing footer={<span className="flex items-center gap-1 text-destructive">전송 실패
        <Button variant="ghost" size="icon-xs" aria-label="다시 보내기" className="text-muted-foreground"><RefreshCw /></Button></span>}>링크를 보내 주세요. 확인해 볼게요.</Message>
    </div>
  ),
};

export const WithAttachment: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid max-w-[22rem] gap-4">
      <div className="grid justify-items-end gap-1">
        <Attachment orientation="vertical" name="workspace.png" media={<Image alt="첨부한 사무실 사진" src={workspace} width={104} height={104} unoptimized />} />
        <Message sender="사용자" showSender={false} outgoing>이 이미지를 PDF 표지에 넣어 주세요.</Message>
      </div>
      <Message sender="도우미" showSender={false} footer={<div className="w-60 [&>div]:w-full"><Attachment name="sales-dashboard.pdf" status="PDF · 2.4 MB" media={<FileText aria-hidden />}
        actions={<Button variant="outline" size="icon-sm" aria-label="sales-dashboard.pdf 내려받기"><Download /></Button>} /></div>}>이미지를 표지로 넣은 PDF입니다.</Message>
      <Message sender="사용자" showSender={false} outgoing>고마워요. 좋아 보입니다.</Message>
    </div>
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-4899", "Frame 25"]) };
HeaderAndFooter.parameters = { ...HeaderAndFooter.parameters, design: figmaDesign(["5851-13866", "헤더와 푸터"]) };
Group.parameters = { ...Group.parameters, design: figmaDesign(["5851-13858", "그룹"]) };
Actions.parameters = { ...Actions.parameters, design: figmaDesign(["5851-13876", "동작 목록"]) };
WithAttachment.parameters = { ...WithAttachment.parameters, design: figmaDesign(["5851-13886", "첨부 파일"]) };
