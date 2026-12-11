import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useId } from "react";
import { Popover } from "./popover";
import { Input } from "./input";
import { Label } from "./label";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/P–R/Popover",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-5609", "Popover · 컴포넌트 가이드"), docs: { description: { component: "트리거 가까이에서 보충 정보나 간단한 조작을 제공합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Dimensions({ open, english }: { open?: boolean; english?: boolean }) {
  const id = useId();
  return <div className="flex w-64 max-w-full"><Popover title={english?"Dimensions":"크기"} description={english?"Set the dimensions for the layer.":"레이어의 가로와 세로 크기를 설정합니다."} label={english?"Open Popover":"크기"} align="start" defaultOpen={open} showClose={false}>
    <div className="grid gap-2">{[[english?"Width":"너비","100%"],[english?"Height":"높이","25px"]].map(([label,value]) =>
      <div key={label} className="grid grid-cols-[auto_1fr] items-center gap-3"><Label htmlFor={id + label} className="w-16">{label}</Label><Input id={id + label} defaultValue={value} /></div>
    )}</div>
  </Popover></div>;
}
export const Default: Story = { tags: ["open-state"], render: () => <Dimensions open /> };
export const Open: Story = { tags: ["open-state"],
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">트리거에 붙는 선택 패널</h3><Story /></section>], render: () => <Dimensions open english /> };

export const Align: StoryObj<typeof meta> = { tags: ["open-state"],
  render: () => (
    <div className="flex h-28 w-[512px] max-w-full items-start justify-between">{([["start","시작"],["center","가운데"],["end","끝"]] as const).map(([align,label]) => <Popover defaultOpen showClose={false} popupClassName="w-40" key={align} label={label} align={align}><p>{label} 정렬</p></Popover>)}</div>
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5851-14964", "기본 예시"]) };
Open.parameters = { ...Open.parameters, design: figmaDesign(["5843-5631", "트리거에 붙는 선택 패널"]) };
Align.parameters = { ...Align.parameters, design: figmaDesign(["5851-14972", "정렬"]) };
