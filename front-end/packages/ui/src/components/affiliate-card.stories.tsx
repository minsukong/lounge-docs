import { useState } from "react";
import { AffiliateCardBadge, AffiliateCardInfo, AffiliateCardIssuerPicker, AffiliateCardLogo, AffiliateCardPlate, affiliateCardIssuers, type AffiliateCardIssuer } from "./affiliate-card";
import { sampleCards } from "./home-media";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/A/Affiliate Card",
  tags: ["autodocs"],
  parameters: { design: figmaFrame("7996-52386", "Affiliate Card · 사용 화면"), contentWidth: 335, docs: { description: { component: "제휴카드 카드사 선택, 카드 그림, 상태 배지, 카드 한 줄 정보입니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Issuers: Story = { name: "카드사 선택", render: function Issuers() { const [value, setValue] = useState<AffiliateCardIssuer>("samsung"); return <AffiliateCardIssuerPicker value={value} onChange={setValue} />; }, parameters: { design: figmaDesign(["7996-52386", "카드사 선택"]) } };
export const Logos: Story = { name: "카드사 로고", render: () => <div className="flex flex-wrap gap-2">{affiliateCardIssuers.map(({ id }) => <AffiliateCardLogo key={id} issuer={id} boxed />)}</div> };
export const Plates: Story = { name: "카드 그림", render: () => <div className="flex items-end gap-3"><AffiliateCardPlate src={sampleCards.marriott} className="w-16" /><AffiliateCardPlate src={sampleCards.marriottWide} orientation="landscape" className="w-40" /></div>, parameters: { design: figmaDesign(["8059-3291", "카드 그림"]) } };
export const Badges: Story = { name: "상태 배지", render: () => <div className="flex flex-wrap gap-2"><AffiliateCardBadge kind="simple-pay" /><AffiliateCardBadge kind="primary" /><AffiliateCardBadge kind="reregister" /></div> };
export const Info: Story = { name: "카드 정보 한 줄", render: () => <AffiliateCardInfo image={sampleCards.marriott} name="메리어트 본보이 더 프레스티지" detail="삼성카드 · 4321"><AffiliateCardBadge kind="primary" /></AffiliateCardInfo>, parameters: { design: figmaDesign(["8463-66079", "카드 정보 한 줄"]) } };
