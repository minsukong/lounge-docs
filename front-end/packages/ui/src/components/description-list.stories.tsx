import { DescriptionList } from "./description-list";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/D–F/Description List",
  tags: ["autodocs"],
  parameters: { design: figmaFrame("8475-3027", "Description List · 사용 화면"), contentWidth: 335, docs: { description: { component: "이름과 값을 짝지어 보여 줍니다. 결제정보, 영수증, 회원정보 요약에 씁니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "금액 요약", render: () => <DescriptionList items={[{ label: "상품 금액", value: "120,000원" }, { label: "즉시 할인", value: "-50,000원", tone: "discount" }, { label: "결제 예정 금액", value: "70,000원", tone: "total" }]} />, parameters: { design: figmaDesign(["5736-29628", "금액 요약"]) } };
export const Boxed: Story = { name: "회원정보 상자", render: () => <DescriptionList className="gap-4 rounded-md bg-muted px-4 py-4.5" items={[{ label: "이름", value: "홍*순" }, { label: "휴대폰번호", value: "010-****-0000" }]} /> };
export const Start: Story = { name: "값을 이름 옆에", render: () => <DescriptionList layout="start" items={[{ label: "주문번호", value: "채널코드_123456789" }, { label: "주문상품", value: "국내 라운지 이용권" }]} />, parameters: { design: figmaDesign(["5737-3232", "값을 이름 옆에"]) } };
