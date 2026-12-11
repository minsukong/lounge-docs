import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ScrollArea } from "./scroll-area";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const photos = [
  ["Ornella Binni", new URL("../dev/assets/selection/ornella-binni.png", import.meta.url).href],
  ["Tom Byrom", new URL("../dev/assets/selection/tom-byrom.png", import.meta.url).href],
  ["Vladimir Malyavko", new URL("../dev/assets/selection/vladimir-malyavko.png", import.meta.url).href],
];
const meta = {
  title: "Components/S/Scroll Area",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-6491", "Scroll Area · 컴포넌트 가이드"), docs: { description: { component: "콘텐츠가 넘치는 영역에 가로 또는 세로 스크롤을 제공합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => (
  <ScrollArea aria-label="사진 목록" className="max-h-none w-full max-w-[23.875rem]">
    <div className="flex w-max gap-4">{photos.map(([author, src]) =>
      <figure key={author} className="w-[9.375rem]">
        {/* The preview uses each original Figma photo at its fixed display size. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" width={150} height={200} className="h-[12.5rem] w-full rounded-md object-cover" />
        <figcaption className="whitespace-nowrap pt-2 text-xs leading-normal text-muted-foreground">Photo by <strong className="text-foreground">{author}</strong></figcaption>
      </figure>
    )}</div>
  </ScrollArea>
)};
export const Vertical: Story = { render: () => (
  <ScrollArea className="max-h-40 max-w-72" aria-label="탑승구 목록">
    {Array.from({ length: 30 }, (_, index) => <p className="border-b py-1 text-sm" key={index}>탑승구 {index + 1}</p>)}
  </ScrollArea>
)};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-6515", "Scroll area viewport"]) };
