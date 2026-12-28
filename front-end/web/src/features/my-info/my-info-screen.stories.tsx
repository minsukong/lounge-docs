import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { deviceDecorator, screenFill, screenParameters } from "../../dev/storybook/screen-story";
import { PinLayout } from "../../components/layout/pin-layout";
import { TermsSheet } from "../../components/layout/terms-sheet";
import { AppLockScreen } from "./app-lock-screen";
import { LoginMethodsScreen } from "./login-methods-screen";
import { MyInfoAlert } from "./my-info-alerts";
import { MyInfoScreen } from "./my-info-screen";
import { NotificationScreen } from "./notification-screen";
import { WithdrawScreen } from "./withdraw-screen";

const meta = {
  title: "Screens/마이페이지/내 정보",
  decorators: [deviceDecorator],
  parameters: { layout: "fullscreen", docs: { description: { component: "내정보 관리와 그 아래 설정 화면입니다. 회원 유형별 차이와 확인 창까지 상태별로 모았습니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const D1: Story = { name: "D-1 내정보 관리", render: () => <MyInfoScreen className={screenFill} />, parameters: screenParameters("8471-30", "D-1", ["FO-MYP-A010101"]) };
export const D2: Story = { name: "D-2 내정보 관리 (SNS 가입)", render: () => <MyInfoScreen className={screenFill} socialOnly />, parameters: screenParameters("8475-1421", "D-2", ["FO-MYP-A010101"]) };
export const D3: Story = { name: "D-3 내정보 관리 (만 14세 미만)", render: () => <MyInfoScreen className={screenFill} />, parameters: screenParameters("8475-1537", "D-3", ["FO-MYP-A010101"]) };
export const E1: Story = { name: "E-1 간편 로그인 연결", render: () => <LoginMethodsScreen className={screenFill} linked={["naver"]} linkedDates={{ naver: "2026.00.00" }} />, parameters: screenParameters("8475-1657", "E-1", ["FO-MYP-A010101"]) };
export const E2: Story = { name: "E-2 연결 해제 확인", render: () => <><LoginMethodsScreen className={screenFill} linked={["naver"]} linkedDates={{ naver: "2026.00.00" }} /><MyInfoAlert open kind="unlink" /></>, parameters: screenParameters("8475-1801", "E-2", ["FO-MYP-A010101"]) };
export const E3: Story = { name: "E-3 마지막 로그인 수단", render: () => <><LoginMethodsScreen className={screenFill} linked={["naver"]} linkedDates={{ naver: "2026.00.00" }} /><MyInfoAlert open kind="lastMethod" /></>, parameters: screenParameters("8475-2031", "E-3", ["FO-MYP-A010101"]) };
export const E4: Story = { name: "E-4 생체인증 미지원 기기", render: () => <LoginMethodsScreen className={screenFill} linked={["naver"]} linkedDates={{ naver: "2026.00.00" }} biometricSupported={false} />, parameters: screenParameters("8475-2219", "E-4", ["FO-MYP-A010101"]) };
export const E5: Story = { name: "E-5 간편 비밀번호 입력", render: () => <PinLayout className={screenFill} hideTitle title="간편 비밀번호 설정" heading="간편 비밀번호 입력" filledSlots={3} onClose={() => {}} />, parameters: screenParameters("8471-488", "E-5", ["FO-MYP-A010102"]) };
export const E6: Story = { name: "E-6 간편 비밀번호 재입력", render: () => <PinLayout className={screenFill} hideTitle title="간편 비밀번호 설정" heading="간편 비밀번호 재입력" filledSlots={3} onClose={() => {}} />, parameters: screenParameters("8475-2364", "E-6", ["FO-MYP-A010102"]) };
export const E7: Story = { name: "E-7 간편 비밀번호 불일치", render: () => <><PinLayout className={screenFill} hideTitle title="간편 비밀번호 설정" heading="간편 비밀번호 재입력" filledSlots={3} onClose={() => {}} /><MyInfoAlert open kind="pinMismatch" /></>, parameters: screenParameters("8475-2680", "E-7", ["FO-MYP-A010102"]) };
export const H1: Story = { name: "H-1 정보 수신 설정", render: () => <NotificationScreen className={screenFill} enabled={["sms", "push"]} />, parameters: screenParameters("8475-4690", "H-1", ["FO-MYP-A010400"]) };
export const H2: Story = { name: "H-2 수신 해지 확인", render: () => <><NotificationScreen className={screenFill} enabled={["sms", "push"]} /><MyInfoAlert open kind="smsOff" /></>, parameters: screenParameters("8475-4809", "H-2", ["FO-MYP-A010400"]) };
export const H3: Story = { name: "H-3 처리 결과 안내", render: () => <><NotificationScreen className={screenFill} enabled={["sms", "push"]} /><MyInfoAlert open kind="emailOn" /></>, parameters: screenParameters("8475-4972", "H-3", ["FO-MYP-A010400"]) };
export const H4: Story = { name: "H-4 위치정보 약관 보기", render: () => <><NotificationScreen className={screenFill} enabled={["sms", "push"]} /><TermsSheet open title="위치 정보 서비스 이용약관" effectiveDate="YYYY.MM.DD" onClose={() => {}}>약관 본문 (스크롤)</TermsSheet></>, parameters: screenParameters("8475-5135", "H-4", ["FO-MYP-A010400"]) };
export const J1: Story = { name: "J-1 앱 잠금 (OFF)", render: () => <AppLockScreen className={screenFill} />, parameters: screenParameters("8475-5280", "J-1", { pending: "앱 잠금 설정은 IA에 화면 ID가 없습니다(시안 J)." }) };
export const J2: Story = { name: "J-2 앱 잠금 (ON)", render: () => <AppLockScreen className={screenFill} defaultLocked />, parameters: screenParameters("8475-5364", "J-2", { pending: "앱 잠금 설정은 IA에 화면 ID가 없습니다(시안 J)." }) };
export const J3: Story = { name: "J-3 앱 잠금 OFF에서 생체ID 선택", render: () => <AppLockScreen className={screenFill} />, parameters: screenParameters("8475-5448", "J-3", { pending: "앱 잠금 설정은 IA에 화면 ID가 없습니다(시안 J)." }) };
export const J4: Story = { name: "J-4 현재 잠금 비밀번호 입력", render: () => <PinLayout className={screenFill} hideTitle title="앱 잠금 비밀번호" heading="현재 비밀번호 입력" filledSlots={3} onClose={() => {}} />, parameters: screenParameters("8475-5576", "J-4", { pending: "앱 잠금 설정은 IA에 화면 ID가 없습니다(시안 J)." }) };
export const J5: Story = { name: "J-5 잠금 비밀번호 입력", render: () => <PinLayout className={screenFill} hideTitle title="앱 잠금 비밀번호" heading="잠금 비밀번호 입력" filledSlots={3} onClose={() => {}} />, parameters: screenParameters("8475-5879", "J-5", { pending: "앱 잠금 설정은 IA에 화면 ID가 없습니다(시안 J)." }) };
export const J6: Story = { name: "J-6 생체인식 사용 확인", render: () => <><PinLayout className={screenFill} hideTitle title="앱 잠금 비밀번호" heading="잠금 비밀번호 재입력" filledSlots={3} onClose={() => {}} /><MyInfoAlert open kind="useBiometric" /></>, parameters: screenParameters("8475-6182", "J-6", { pending: "앱 잠금 설정은 IA에 화면 ID가 없습니다(시안 J)." }) };
export const K1: Story = { name: "K-1 회원탈퇴", render: () => <WithdrawScreen className={screenFill} />, parameters: screenParameters("8475-6529", "K-1", ["FO-MYP-A011100"]) };
export const K2: Story = { name: "K-2 탈퇴 확인", render: () => <><WithdrawScreen className={screenFill} defaultReason="서비스를 자주 이용하지 않아요." /><MyInfoAlert open kind="withdraw" /></>, parameters: screenParameters("8475-6639", "K-2", ["FO-MYP-A011100"]) };
export const K3: Story = { name: "K-3 진행 중 주문 있음", render: () => <><WithdrawScreen className={screenFill} defaultReason="서비스를 자주 이용하지 않아요." /><MyInfoAlert open kind="withdrawBlocked" /></>, parameters: screenParameters("8475-6801", "K-3", ["FO-MYP-A011100"]) };
export const K4: Story = { name: "K-4 미사용 이용권·선물 있음", render: () => <><WithdrawScreen className={screenFill} defaultReason="서비스를 자주 이용하지 않아요." /><MyInfoAlert open kind="withdrawLoss" /></>, parameters: screenParameters("8475-6963", "K-4", ["FO-MYP-A011100"]) };
export const K5: Story = { name: "K-5 탈퇴 완료", render: () => <><WithdrawScreen className={screenFill} defaultReason="서비스를 자주 이용하지 않아요." /><MyInfoAlert open kind="withdrawn" /></>, parameters: screenParameters("8475-7125", "K-5", ["FO-MYP-A011100"]) };
export const L1: Story = { name: "L-1 약관 레이어", render: () => <><MyInfoScreen className={screenFill} /><TermsSheet open title="이용약관" effectiveDate="YYYY.MM.DD" onClose={() => {}}>약관 본문 (스크롤)</TermsSheet></>, parameters: screenParameters("8475-7287", "L-1", ["FO-MYP-A010700"]) };
