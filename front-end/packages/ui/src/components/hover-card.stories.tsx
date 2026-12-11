import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { HoverCard } from "./hover-card";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/H–I/Hover Card",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-3886", "Hover Card · 컴포넌트 가이드"), docs: { description: { component: "마우스로 항목을 살펴볼 때 추가 정보의 미리보기를 제공합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Example({ open }: { open?: boolean }) {
  return <div className="flex min-h-44 w-[17rem] max-w-full items-end justify-center"><HoverCard label="Hover here" href="https://nextjs.org" defaultOpen={open}>
    <strong>@nextjs</strong><p>The React Framework - created and maintained by @vercel.</p><small className="text-xs text-muted-foreground">Joined December 2021</small>
  </HoverCard></div>;
}
export const Default: Story = { render: () => <Example /> };
export const Open: Story = { tags: ["open-state"], render: () => <Example open /> };

export const Sides: StoryObj<typeof meta> = { tags: ["open-state"],
  render: () => (
    <div className="relative h-[310px] w-[660px] max-w-full">{([["left","왼쪽"],["top","위쪽"],["bottom","아래쪽"],["right","오른쪽"]] as const).map(([side,label]) => <div key={side} className="absolute" style={({left:{left:260,top:17},top:{left:458,top:74},bottom:{left:99,top:158},right:{left:353,top:175}})[side]}><HoverCard defaultOpen href={"#"+side} label={label} side={side} triggerClassName="border border-primary bg-background text-primary" popupClassName="w-64"><strong>호버 카드</strong><p>툴팁 카드가 트리거 {side === "top" ? "위" : side === "bottom" ? "아래" : label}에 표시됩니다.</p></HoverCard></div>)}</div>
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Open.parameters = { ...Open.parameters, design: figmaDesign(["5843-3910", "Hover card"]) };
Sides.parameters = { ...Sides.parameters, design: figmaDesign(["5851-11888", "열리는 방향"]) };
