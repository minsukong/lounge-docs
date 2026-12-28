import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { RadioCardGroup, RadioGroup } from "./radio-group";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const options = [
  { value: "default", label: "Default", description: "Standard spacing for most use cases." },
  { value: "comfortable", label: "Comfortable", description: "More space between elements." },
  { value: "compact", label: "Compact", description: "Minimal spacing for dense layouts." },
];
function Example(props: { disabled?: boolean; invalid?: boolean }) {
  return <div className="w-fit max-w-full"><RadioGroup label="항목 간격" hideLabel defaultValue="default" options={options} {...props} /></div>;
}
const meta = {
  title: "Components/P–R/Radio Group",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-6029", "Radio Group · 컴포넌트 가이드"), docs: { description: { component: "연관된 선택지 중 하나를 선택합니다. 항목별 보조 설명과 그룹 오류·비활성을 지원합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <Example /> };
export const Disabled: Story = { render: () => <RadioGroup label="비활성" options={["옵션 1","옵션 2"]} disabled /> };
export const Invalid: Story = { render: () => <div><p>알림을 받을 방법을 선택해 주세요.</p><RadioGroup label="알림 환경 설정" options={["이메일만 받기","문자만 받기","이메일과 문자 모두 받기"]} invalid /></div> };

export const ChoiceCard: StoryObj<typeof meta> = {
  render: () => (
    <div className="max-w-sm [&_label]:rounded-lg [&_label]:border [&_label]:p-3"><RadioGroup hideLabel label="요금제" defaultValue="plus" options={[{value:"plus",label:"플러스",description:"개인과 소규모 팀에 적합합니다."},{value:"pro",label:"프로",description:"성장 중인 기업에 적합합니다."},{value:"enterprise",label:"기업형",description:"대규모 팀과 기업에 적합합니다."}]} /></div>
  ),
};

export const Fieldset: StoryObj<typeof meta> = {
  render: () => (
    <fieldset><legend>구독 요금제</legend><p>연간 및 평생 요금제를 이용하면 비용을 줄일 수 있습니다.</p><RadioGroup hideLabel label="구독 요금제" options={["월간($9.99/월)","연간($99.99/년)","평생 이용권($299.99)"]} /></fieldset>
  ),
};

// 제휴카드·마이페이지·판매채널 화면에서 쓰는 형태
export const Horizontal: Story = { name: "가로 배치", render: () => <RadioGroup orientation="horizontal" label="결제방법" options={["간편결제", "일반결제", "해외결제"]} defaultValue="간편결제" />, parameters: { design: figmaDesign(["8347-52122", "가로 배치"]) } };
export const Cards: Story = { name: "카드형 선택", render: function Cards() { const [value, setValue] = useState("a"); return <RadioCardGroup label="카드 선택" showControl value={value} onChange={setValue} options={[{ value: "a", content: "메리어트 본보이" }, { value: "b", content: "JADE Classic" }]} />; }, parameters: { design: figmaDesign(["8059-3291", "카드형 선택"]) } };

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-6138", "RadioGroup"]) };
Disabled.parameters = { ...Disabled.parameters, design: figmaDesign(["5851-15334", "비활성"]) };
Invalid.parameters = { ...Invalid.parameters, design: figmaDesign(["5851-15341", "오류 상태"]) };
ChoiceCard.parameters = { ...ChoiceCard.parameters, design: figmaDesign(["5851-15311", "선택 카드"]) };
Fieldset.parameters = { ...Fieldset.parameters, design: figmaDesign(["5851-15321", "입력 필드 묶음"]) };
