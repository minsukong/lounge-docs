import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Switch } from "./switch";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

function Example(props: Partial<React.ComponentProps<typeof Switch>>) {
  return <div className="w-full max-w-96"><Switch label="Share across devices" description="Focus is shared across devices, and turns off when you leave the app." {...props} /></div>;
}
const meta = {
  title: "Components/S/Switch",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-7153", "Switch · 컴포넌트 가이드"), docs: { description: { component: "레이블과 보조 설명에 연결된 스위치로 설정을 전환합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <Example /> };
export const Small: Story = { render: () => <Example size="small" defaultChecked /> };
export const Disabled: Story = { render: () => <Example disabled label="비활성" description="" /> };
export const Invalid: Story = { render: () => <Example invalid label="이용약관 동의" description="계속하려면 이용약관에 동의해 주세요." /> };

export const ChoiceCard: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid max-w-sm gap-2 [&>div]:rounded-lg [&>div]:border [&>div]:p-3"><Switch label="기기 간 공유" description="집중 모드는 기기 간에 공유되고 앱을 나가면 해제됩니다." /><Switch label="알림 켜기" description="집중 모드가 켜지거나 꺼지면 알림을 받습니다." /></div>
  ),
};

export const InvalidSizes: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid max-w-xs gap-2"><Switch invalid size="small" label="작은 크기" /><Switch invalid label="기본" /></div>
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-7215", "Group"]) };
Disabled.parameters = { ...Disabled.parameters, design: figmaDesign(["5851-16764", "비활성"]) };
Invalid.parameters = { ...Invalid.parameters, design: figmaDesign(["5851-16771", "오류 상태 · 1"]) };
ChoiceCard.parameters = { ...ChoiceCard.parameters, design: figmaDesign(["5851-16750", "선택 카드"]) };
InvalidSizes.parameters = { ...InvalidSizes.parameters, design: figmaDesign(["5851-16779", "오류 상태 · 2"]) };
