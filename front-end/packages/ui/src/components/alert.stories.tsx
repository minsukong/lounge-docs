import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Alert } from "./alert";
import { Button } from "./button";
import { LoungeIcon } from "./icon";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/A/Alert",
  component: Alert,
  tags: ["autodocs"],
  args: {
    heading: "Account updated successfully",
    icon: <LoungeIcon name="circle-check" />,
    children: "Your profile information has been saved. Changes will be reflected immediately.",
  },
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-471", "Alert · 컴포넌트 가이드") },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "대표 구성" };

export const Destructive: Story = {
  name: "위험 동작",
  args: {
    variant: "destructive",
    icon: <LoungeIcon name="circle-alert" />,
    heading: "결제 실패",
    children: "결제를 처리하지 못했습니다. 결제 수단을 확인한 뒤 다시 시도해 주세요.",
  },
};

export const WithAction: Story = {
  name: "동작",
  args: {
    icon: null,
    className: "max-w-[28rem]",
    heading: "다크 모드를 사용할 수 있습니다.",
    children: "프로필 설정에서 활성화해 주세요.",
    action: <Button size="compact" className="self-start">켜기</Button>,
  },
};

export const CustomColors: Story = {
  name: "사용자 지정 색상",
  args: {
    className: "border-[#fde68a] bg-[#fffbeb] text-[#78350f]",
    icon: <LoungeIcon name="triangle-alert" />,
    heading: "구독이 3일 후에 만료됩니다.",
    children: <span className="text-[#8b95a1]">서비스 중단을 방지하려면 갱신하거나 유료 요금제로 변경해 주세요.</span>,
  },
};

export const Examples: Story = {
  name: "화면 적용 예시",
  render: () => (
    <div className="grid justify-items-start bg-[#e7ebee] px-6 py-5">
      {[Default, Destructive, WithAction, CustomColors].map((story) => (
        <section key={story.name} className="grid w-full gap-3 first:mb-[59px] nth-[2]:mb-[57px] nth-[3]:mb-9">
          <h3 className="text-lg leading-[23px] font-bold">{story.name}</h3>
          <Alert {...meta.args} {...story.args} />
        </section>
      ))}
    </div>
  ),
};

// 제휴카드·마이페이지·판매채널 화면에서 쓰는 형태
export const InfoBox: Story = { name: "파란 안내 상자", render: () => <Alert variant="info" title="안내">등록한 카드는 마이페이지에서 관리할 수 있어요.</Alert>, parameters: { design: figmaDesign(["7996-54009", "파란 안내 상자"]) } };

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-546", "Alert"]) };
Destructive.parameters = { ...Destructive.parameters, design: figmaDesign(["5851-3964", "위험 동작"]) };
WithAction.parameters = { ...WithAction.parameters, design: figmaDesign(["5851-3979", "동작"]) };
CustomColors.parameters = { ...CustomColors.parameters, design: figmaDesign(["5851-3996", "사용자 지정 색상"]) };
