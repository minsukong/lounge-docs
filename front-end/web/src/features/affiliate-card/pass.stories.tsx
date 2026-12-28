import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { PinLayout } from "../../components/layout/pin-layout";
import { deviceDecorator, screenFill, screenParameters } from "../../dev/storybook/screen-story";
import { journeyHome } from "../home/home-content";
import { AffiliateCardAlert } from "./affiliate-card-alerts";
import { allPasses, issuedPasses, marriott, myCards, passContent } from "./affiliate-card-content";
import { MyCardsScreen } from "./my-cards-screen";
import { PassIssueSheet } from "./pass-issue-sheet";
import { PassScreen } from "./pass-screen";
import { ProcessingScreen } from "./processing-screen";

const ia = ["FO-MYP-A030200"], passIa = ["FO-MYP-A020202"];
const meta = {
  title: "Screens/제휴카드/이용권",
  decorators: [deviceDecorator],
  parameters: { layout: "fullscreen", ia, docs: { description: { component: "등록한 카드의 혜택 이용권을 받고 QR로 여는 흐름입니다. 결제·승인·QR 발급은 연동 전이라 표시만 합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const none = () => {};
const background = <MyCardsScreen className={screenFill} cards={myCards({ passes: allPasses })} initialCard={1} selectedPassId="world" />;
const sheet = { open: true, kind: "world", title: "전세계 라운지 이용권 받기", cardName: marriott.name, uses: "사용 2회", freePeople: "본인 1명", freeDescription: "이 카드는 본인만 무료로 이용할 수 있어요", onClose: none } as const;
const options = ["옵션 1", "옵션 2"];

export const I1: Story = { name: "I-1 혜택 이용권 선택", render: () => <MyCardsScreen className={screenFill} cards={myCards({ passes: allPasses })} initialCard={1} selectedPassId="world" message="카드 등록이 완료됐어요. 아래 혜택을 선택해 받아 보세요." />, parameters: screenParameters("7996-55060", "I-1", ia) };
export const I2: Story = { name: "I-2 무료 이용권 받기", render: () => <>{background}<PassIssueSheet {...sheet} /></>, parameters: screenParameters("7996-55029", "I-2", ia) };
export const I3: Story = { name: "I-3 상품옵션 선택", render: () => <>{background}<PassIssueSheet {...sheet} options={options} /></>, parameters: screenParameters("7996-55156", "I-3", ia) };
export const I31: Story = { name: "I-3-1 동반인 유료 추가", render: () => <>{background}<PassIssueSheet {...sheet} options={options} companion={{ options, quantity: 1, unitPriceLabel: "00,000원", priceLabel: "00,000원", payCard: `${marriott.name} (4321)` }} /></>, parameters: screenParameters("7996-55188", "I-3-1", ia) };
export const SimplePay: Story = { name: "I-3-1 간편결제 비밀번호", render: () => <PinLayout className={screenFill} title="간편비밀번호" heading="간편결제 비밀번호 입력" description={<>{marriott.name} (4321) · <b className="text-foreground">00,000원</b></>} filledSlots={3} shuffle onClose={none} link={{ label: "비밀번호를 잊으셨나요?" }} />, parameters: screenParameters("8327-63046", "간편결제 비밀번호", ia) };
export const Approving: Story = { name: "I-3-2 카드사 승인 요청 중", render: () => <ProcessingScreen className={screenFill} title={"이용권 발급을 위해\n카드사에 승인 요청 중입니다."} />, parameters: screenParameters("7985-40425", "I-3-2", ia) };
export const PaymentFailed: Story = { name: "I-3-3 결제 실패", render: () => <>{background}<AffiliateCardAlert open kind="paymentFailed" /></>, parameters: screenParameters("7963-15277", "I-3-3", ia) };
export const LimitExceeded: Story = { name: "I-4 이용 횟수 초과", render: () => <>{background}<AffiliateCardAlert open kind="limitExceeded" /></>, parameters: screenParameters("7963-15328", "I-4", ia) };
export const TemporaryError: Story = { name: "I-5 일시 오류", render: () => <>{background}<AffiliateCardAlert open kind="temporaryError" /></>, parameters: screenParameters("7963-15356", "I-5", ia) };
export const Pass: Story = { name: "I-6 이용권 QR", render: () => <PassScreen {...passContent} className={screenFill} />, parameters: screenParameters("7996-55721", "I-6", passIa) };
export const PassWithJourney: Story = { name: "I-6-1 이용권 QR·항공편 등록됨", render: () => <PassScreen {...passContent} className={screenFill} journey={journeyHome.personalization.journey} defaultOpen={["이용안내"]} />, parameters: screenParameters("7996-55841", "I-6-1", passIa) };
export const Issued: Story = { name: "I-7 받은 뒤 내 카드", render: () => <MyCardsScreen className={screenFill} cards={myCards({ passes: issuedPasses })} initialCard={1} />, parameters: screenParameters("7996-61853", "I-7", ia) };
