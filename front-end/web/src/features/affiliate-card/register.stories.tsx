import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { deviceDecorator, screenFill, screenParameters } from "../../dev/storybook/screen-story";
import { AffiliateCardAlert } from "./affiliate-card-alerts";
import { benefitNotices, marriott, myCards, reregisterState, plates, singlePass, twoPasses } from "./affiliate-card-content";
import { AgreementSheet, cardTerms } from "./agreement-sheet";
import { CardInfoScreen, type CardInfoValues } from "./card-info-screen";
import { IssuerScreen } from "./issuer-screen";
import { KiccScreen } from "./kicc-screen";
import { MethodSheet } from "./method-sheet";
import { MyCardsScreen } from "./my-cards-screen";
import { PlateScreen } from "./plate-screen";
import { ProcessingScreen } from "./processing-screen";
import { ScanScreen } from "./scan-screen";
import { TermsDetailScreen } from "./terms-detail-screen";

/** Figma 제휴카드 등록(페이지 7332-66181)의 화면 번호 순서. 시트·확인 창은 바로 앞 화면 위에 띄웁니다. */
const meta = {
  title: "Screens/제휴카드/등록",
  decorators: [deviceDecorator],
  parameters: { layout: "fullscreen", docs: { description: { component: "카드사 선택 → 입력 방법 → 스캔·직접 입력 → 약관 → 플레이트 선택 → 등록 완료 순서입니다. 카메라 스캔, KICC 결제창, 카드사 확인은 연동 규격이 정해지지 않아 화면만 있습니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const issuerIa = ["FO-PLC-A010000"], scanIa = ["FO-PLC-A010100"], extraIa = ["FO-PLC-A010101"], manualIa = ["FO-PLC-A010200"], plateIa = ["FO-PLC-A010201"], doneIa = ["FO-PLC-A010202"];
const none = () => {};
const issuer = <IssuerScreen className={screenFill} selected="samsung" />;
const manual = (values?: Partial<CardInfoValues>) => <CardInfoScreen className={screenFill} issuerName="삼성카드" defaultValues={values} onScan={none} />;
const filled = { number: ["5363", "2612", "1234", "4321"], expiry: "08/31", cvc: "123", password: "12" };

export const A1: Story = { name: "A-1 카드사 선택", render: () => <IssuerScreen className={screenFill} />, parameters: screenParameters("7996-52386", "A-1", issuerIa) };
export const A2: Story = { name: "A-2 카드사 확인 중", render: () => <IssuerScreen className={screenFill} selected="samsung" status="loading" />, parameters: screenParameters("7996-52550", "A-2", issuerIa) };
export const A3: Story = { name: "A-3 카드사 불러오기 실패", render: () => <IssuerScreen className={screenFill} selected="samsung" status="error" />, parameters: screenParameters("7996-52711", "A-3", issuerIa) };
export const B1: Story = { name: "B-1 KICC 카드 등록", render: () => <KiccScreen className={screenFill} issuerName="삼성카드" />, parameters: screenParameters("7996-52991", "B-1", issuerIa) };
export const B2: Story = { name: "B-2 등록 창 닫음", render: () => <>{issuer}<AffiliateCardAlert open kind="registrationCancelled" /></>, parameters: screenParameters("7996-53002", "B-2", issuerIa) };
export const B3: Story = { name: "B-3 카드 확인 실패", render: () => <>{issuer}<AffiliateCardAlert open kind="registrationFailed" /></>, parameters: screenParameters("7996-53005", "B-3", issuerIa) };
export const C1: Story = { name: "C-1 입력 방법 선택", render: () => <>{issuer}<MethodSheet open issuer="samsung" onClose={none} /></>, parameters: screenParameters("7996-53079", "C-1", issuerIa) };
export const D1: Story = { name: "D-1 카드 스캔", render: () => <ScanScreen className={screenFill} issuerName="삼성카드" />, parameters: screenParameters("7996-53285", "D-1", scanIa) };
export const D2: Story = { name: "D-2 카메라 권한 없음", render: () => <><ScanScreen className={screenFill} issuerName="삼성카드" /><AffiliateCardAlert open kind="cameraPermission" /></>, parameters: screenParameters("7996-53299", "D-2", scanIa) };
export const D3: Story = { name: "D-3 다른 카드사 카드", render: () => <><ScanScreen className={screenFill} issuerName="삼성카드" /><AffiliateCardAlert open kind="issuerMismatch" /></>, parameters: screenParameters("7996-53302", "D-3", scanIa) };
export const D4: Story = { name: "D-4 인식 지연", render: () => <ScanScreen className={screenFill} issuerName="삼성카드" delayed />, parameters: screenParameters("7996-53305", "D-4", scanIa) };
export const E1: Story = { name: "E-1 스캔 정보 확인", render: () => <CardInfoScreen className={screenFill} issuerName="삼성카드" scannedNumber="5363 2612 **** 4321" defaultValues={filled} />, parameters: screenParameters("7996-53434", "E-1", extraIa) };
export const E2: Story = { name: "E-2 직접 입력", render: () => manual({ number: ["5363", "2612", "12", ""], password: "12" }), parameters: screenParameters("7996-53524", "E-2", manualIa) };
export const E3: Story = {
  name: "E-3 입력 오류",
  render: () => <CardInfoScreen className={screenFill} issuerName="삼성카드" defaultValues={{ number: ["5363", "2612", "1234", "56"], expiry: "03/24", cvc: "12", password: "12" }}
    errors={{ number: "카드번호 16자리를 모두 입력해주세요.", expiry: "유효기간이 지난 카드예요.", cvc: "3자리를 입력해주세요." }} />,
  parameters: screenParameters("7996-53459", "E-3", manualIa),
};
export const E4: Story = {
  name: "E-4 카드사 불일치",
  render: () => <CardInfoScreen className={screenFill} issuerName="삼성카드" defaultValues={{ number: ["4450", "9000", "1234", "5678"] }} onChangeIssuer={none}
    errors={{ number: "삼성카드 번호가 아니에요. 카드사를 다시 선택하거나 번호를 확인해주세요." }} />,
  parameters: screenParameters("7996-53494", "E-4", manualIa),
};
export const E5: Story = { name: "E-5 제휴카드 아님", render: () => <>{manual(filled)}<AffiliateCardAlert open kind="notAffiliate" /></>, parameters: screenParameters("7996-53559", "E-5", manualIa) };
export const F1: Story = { name: "F-1 약관 동의 전", render: () => <>{manual(filled)}<AgreementSheet open card={marriott} onClose={none} /></>, parameters: screenParameters("7996-53957", "F-1", plateIa) };
export const F2: Story = { name: "F-2 약관 전체 동의", render: () => <>{manual(filled)}<AgreementSheet open card={marriott} defaultAccepted={cardTerms.map(({ id }) => id)} onClose={none} /></>, parameters: screenParameters("7996-54009", "F-2", plateIa) };
export const F3: Story = { name: "F-3 약관 상세", render: () => <TermsDetailScreen className={screenFill} title="개인정보 제3자 제공 동의" effectiveDate="YYYY.MM.DD"><p className="text-center">약관 본문 (스크롤)</p></TermsDetailScreen>, parameters: screenParameters("7996-54061", "F-3", plateIa) };
export const G1: Story = { name: "G-1 플레이트 여러 장", render: () => <PlateScreen className={screenFill} confirmed="삼성카드 · 5363 26** **** 4321" plates={plates} />, parameters: screenParameters("8059-3291", "G-1", plateIa) };
export const G2: Story = { name: "G-2 플레이트 한 장", render: () => <PlateScreen className={screenFill} confirmed="삼성카드 · 5363 26** **** 4321" plates={plates.slice(0, 1)} />, parameters: screenParameters("8059-3383", "G-2", plateIa) };
export const G3: Story = { name: "G-3 이미 모두 등록됨", render: () => <PlateScreen className={screenFill} confirmed="삼성카드 · 5363 26** **** 4321" plates={[]} />, parameters: screenParameters("8059-3461", "G-3", plateIa) };
export const H1: Story = { name: "H-1 카드사 확인 중", render: () => <ProcessingScreen className={screenFill} title="카드사에서 확인 중이에요" description="화면을 닫지 말고 잠시 기다려주세요." />, parameters: screenParameters("7996-54729", "H-1", plateIa) };
export const H2: Story = { name: "H-2 비밀번호·CVC 오류", render: () => <>{manual(filled)}<AffiliateCardAlert open kind="wrongSecret" /></>, parameters: screenParameters("7996-54591", "H-2", manualIa) };
export const H3: Story = { name: "H-3 등록 완료·이용권 1종", render: () => <MyCardsScreen className={screenFill} cards={myCards({ passes: singlePass, notices: benefitNotices, noticeWarning: "전월실적 등 이용조건은 카드사에서 확인해주세요." })} initialCard={1} message="카드 등록이 완료됐어요. 일반결제 대표카드로 설정됐어요." />, parameters: screenParameters("7996-54594", "H-3", doneIa) };
export const H4: Story = { name: "H-4 등록 완료·이용권 여러 종", render: () => <MyCardsScreen className={screenFill} cards={myCards({ passes: twoPasses, primary: false })} initialCard={1} />, parameters: screenParameters("7996-54668", "H-4", doneIa) };
export const H5: Story = { name: "H-5 간편결제 재등록 필요", render: () => <MyCardsScreen className={screenFill} cards={myCards({ passes: twoPasses.map(({ id, kind, title }) => ({ id, kind, title })), ...reregisterState, primary: false })} initialCard={1} />, parameters: screenParameters("7996-54735", "H-5", doneIa) };
export const H6: Story = { name: "H-6 카드 뒷면 혜택", render: () => <MyCardsScreen className={screenFill} cards={myCards({ passes: twoPasses.map(({ id, kind, title }) => ({ id, kind, title })), ...reregisterState })} initialCard={1} flipped />, parameters: screenParameters("7996-54792", "H-6", doneIa) };
