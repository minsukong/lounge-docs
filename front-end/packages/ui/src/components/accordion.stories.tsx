import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Accordion } from "./accordion";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/A/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  args: {
    items: [
      {title:"How do I reset my password?",content:"Click on 'Forgot Password' on the login page, enter your email address, and we'll send you a link to reset your password. The link will expire in 24 hours."},
      {title:"Can I change my subscription plan?",content:"You can change your plan in your account settings."},
      {title:"What payment methods do you accept?",content:"Check the available payment methods at checkout."},
    ],
    defaultValue:["How do I reset my password?"],
  },
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-371", "Accordion · 컴포넌트 가이드") },
} satisfies Meta<typeof Accordion>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Multiple: Story = { args: {multiple:true,items:[{"title":"알림 설정","content":"알림 수신 방법을 관리합니다. 업데이트 이메일 알림이나 모바일 푸시 알림을 켤 수 있습니다."},{"title":"개인정보 및 보안","content":"개인정보 및 보안 설정을 관리합니다. 2단계 인증, 연결된 기기, 로그인 세션 및 데이터 공유를 설정할 수 있습니다. 데이터를 내려받거나 계정을 삭제할 수도 있습니다."},{"title":"청구 및 구독","content":"현재 요금제와 결제 내역, 예정된 청구서를 확인할 수 있습니다. 결제 수단, 요금제 변경과 구독 해지도 가능합니다."}],defaultValue:["알림 설정","개인정보 및 보안","청구 및 구독"]} };
export const Disabled: Story = { args: {defaultValue:[],items:[{"title":"계정 이용 내역을 확인할 수 있나요?","content":"계정 설정에서 확인할 수 있습니다.","disabled":false},{"title":"프리미엄 기능 안내","content":"프리미엄 기능 안내","disabled":true},{"title":"이메일 주소를 어떻게 변경하나요?","content":"계정 설정에서 변경할 수 있습니다.","disabled":false}]} };
export const Bordered: Story = { args: {appearance:"bordered",items:[{"title":"요금은 어떻게 청구되나요?","content":"월간 및 연간 요금제를 제공합니다. 요금은 결제 주기 시작일에 청구되며 언제든 해지할 수 있습니다. 모든 요금제에 자동 백업과 연중무휴 지원, 무제한 팀원이 포함됩니다."},{"title":"제 데이터가 안전한가요?","content":"보안 설정에서 확인할 수 있습니다."},{"title":"어떤 연동 기능을 지원하나요?","content":"연동 설정에서 확인할 수 있습니다."}],defaultValue:["요금은 어떻게 청구되나요?"]} };
export const Card: Story = { render: () => <section className="grid w-full max-w-96 gap-3 rounded-xl border bg-card p-4">
  <header><h3 className="font-semibold">구독 및 청구</h3><p className="text-sm text-muted-foreground">계정, 요금제, 결제 및 해지에 관한 자주 묻는 질문입니다.</p></header>
  <Accordion items={[{"title":"어떤 구독 요금제가 있나요?","content":"입문형, 전문가형, 기업형 요금제가 있습니다. 요금제에 따라 저장공간, API 접근, 우선 지원 및 협업 기능이 달라집니다."},{"title":"요금은 어떻게 청구되나요?","content":"월간 및 연간 요금제를 제공합니다. 요금은 결제 주기 시작일에 청구되며 언제든 해지할 수 있습니다. 모든 요금제에 자동 백업과 연중무휴 지원, 무제한 팀원이 포함됩니다."},{"title":"구독을 어떻게 해지하나요?","content":"구독 설정에서 확인할 수 있습니다."}]} defaultValue={["어떤 구독 요금제가 있나요?"]} />
</section> };

// 제휴카드·마이페이지·판매채널 화면에서 쓰는 형태
export const Section: Story = { name: "화면 폭 구역", args: { appearance: "section", multiple: true, defaultValue: ["이용안내"], items: [{ title: "이용안내", content: "라운지 이용시간은 각 라운지의 규정에 따릅니다." }, { title: "라운지 위치보기", content: "인천공항 제1여객터미널" }] }, parameters: { design: figmaDesign(["7996-55721", "화면 폭 구역"]) } };

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-451", "Accordion"]) };
Multiple.parameters = { ...Multiple.parameters, design: figmaDesign(["5851-3932", "여러 항목"]) };
Disabled.parameters = { ...Disabled.parameters, design: figmaDesign(["5851-3939", "비활성"]) };
Bordered.parameters = { ...Bordered.parameters, design: figmaDesign(["5851-3946", "테두리"]) };
Card.parameters = { ...Card.parameters, design: figmaDesign(["5851-3953", "카드"]) };
