import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "./sheet";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const details = [
  "프로필 사진과 이름은 다른 회원에게 표시돼요. 원하는 사진을 고른 뒤 화면에 표시할 이름을 입력해 주세요.",
  "자기소개에는 관심 있는 여행지나 즐겨 찾는 라운지를 적을 수 있어요. 연락처나 예약 번호와 같은 개인정보는 입력하지 마세요.",
  "변경 사항을 저장하면 새 프로필이 적용돼요. 수정을 취소하려면 아래의 취소 버튼을 눌러 주세요.",
];
function Example({ defaultOpen, english = false, side = "right" }: { english?: boolean; defaultOpen?: boolean; side?: "bottom" | "right" }) {
  return <Sheet defaultOpen={defaultOpen}>
    <SheetTrigger render={<Button variant="outline" />}>프로필 수정</SheetTrigger>
    <SheetContent side={side} className="max-h-dvh overflow-hidden!">
      <SheetHeader className="shrink-0"><SheetTitle className="flex min-h-8 items-center pe-9">{english ? "Edit profile" : "프로필 수정"}</SheetTitle>
        <SheetDescription>{english ? "Make changes to your profile here. Click save when you\u0027re done." : "여기에서 프로필을 수정할 수 있습니다. 완료하면 저장을 눌러 주세요."}</SheetDescription>
      </SheetHeader>
      <section aria-label="프로필 안내" tabIndex={0} className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 text-sm leading-normal">
        {(english ? ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."] : ["콘텐츠가 길어져도 패널 안에서 읽을 수 있습니다. 아래 작업 버튼으로 목표를 저장하거나 취소할 수 있습니다.", ...details]).map(detail => <p key={detail}>{detail}</p>)}
      </section>
      <SheetFooter className="shrink-0"><SheetClose render={<Button />}>{english ? "Save changes" : "변경 사항 저장"}</SheetClose><SheetClose render={<Button variant="secondary" />}>{english ? "Cancel" : "취소"}</SheetClose></SheetFooter>
    </SheetContent>
  </Sheet>;
}
const meta = {
  title: "Components/S/Sheet",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-6777", "Sheet · 컴포넌트 가이드"), docs: { description: { component: "헤더·독립 스크롤 본문·하단 버튼을 유지하면서 가장자리에서 열고 닫습니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { tags: ["open-state"], render: () => <Example defaultOpen /> };
export const Opened: Story = { tags: ["open-state"], render: () => <Example defaultOpen english /> };
export const FromBottom: Story = { render: () => <Example side="bottom" /> };

export const NoCloseButton: StoryObj<typeof meta> = { tags: ["open-state"],
  render: () => (
    <Sheet defaultOpen><SheetTrigger render={<Button />}>닫기 버튼 없는 구성</SheetTrigger><SheetContent showCloseButton={false}><SheetHeader><SheetTitle>닫기 버튼 없는 구성</SheetTitle><SheetDescription>오른쪽 위에 닫기 버튼이 없는 시트입니다. 바깥 영역을 눌러 닫을 수 있습니다.</SheetDescription></SheetHeader></SheetContent></Sheet>
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5851-16434", "기본 예시"]) };
Opened.parameters = { ...Opened.parameters, design: figmaDesign(["5843-6801", "Sheet"]) };
NoCloseButton.parameters = { ...NoCloseButton.parameters, design: figmaDesign(["5851-16447", "닫기 버튼 없는 구성"]) };
