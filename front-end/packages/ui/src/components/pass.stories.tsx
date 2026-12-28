import { PassArtwork, PassCard, PassCode, PassRemainingTime, PassTicket } from "./pass";
import { samplePassQr } from "./home-media";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/P–R/Pass",
  tags: ["autodocs"],
  parameters: { design: figmaFrame("7996-55060", "Pass · 사용 화면"), contentWidth: 335, docs: { description: { component: "라운지·커피·eSIM 이용권의 그림, 받기 카드, QR 티켓, 남은 시간입니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Cards: Story = { name: "이용권 카드", render: () => <div className="grid gap-2"><PassCard kind="lounge" title="국내 라운지" description="통합 연 4회 제공 (본인 +동반 1인)" uses="사용 4회" /><PassCard kind="world" title="전세계 라운지" issued /><PassCard kind="coffee" title="공항 커피" selected /></div>, parameters: { design: figmaDesign(["7996-55060", "이용권 카드"]) } };
export const Artworks: Story = { name: "이용권 그림", render: () => <div className="flex flex-wrap gap-3">{(["lounge", "world", "coffee", "esim", "gift"] as const).map((kind) => <PassArtwork key={kind} kind={kind} />)}<PassArtwork kind="lounge" boxed /></div> };
export const Ticket: Story = { name: "QR 티켓", render: () => <div className="bg-sidebar p-5"><PassTicket sections={[<p key="name" className="text-center text-lg font-bold">국내 라운지</p>, <PassCode key="qr" src={samplePassQr} code="8570 0178 9899 0386" people="본인 + 동반 1인" />, <PassRemainingTime key="time" seconds={3600} total={7200} onCancel={() => {}} />]} /></div>, parameters: { design: figmaDesign(["7996-55721", "QR 티켓"]) } };
