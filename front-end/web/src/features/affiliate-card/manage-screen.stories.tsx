import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { deviceDecorator, screenFill, screenParameters } from "../../dev/storybook/screen-story";
import { AffiliateCardAlert } from "./affiliate-card-alerts";
import { managedJade, managedMarriott } from "./affiliate-card-content";
import { ManageScreen } from "./manage-screen";

const ia = ["FO-MYP-A030100"];
/** 마이페이지 > 내 카드(Figma 8451-56415). 제휴카드 페이지의 J 화면과 같은 구성이라 한 화면을 함께 씁니다. */
const meta = {
  title: "Screens/마이페이지/내 카드",
  decorators: [deviceDecorator],
  parameters: { layout: "fullscreen", ia, docs: { description: { component: "등록한 제휴카드를 관리합니다. 카드를 넘겨 보는 '내 카드' 화면은 제휴카드 > 등록 H, 이용권 I와 같은 화면입니다. 이용권 발급 내역(FO-MYP-A030201)은 시안이 없습니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const primaryMarriott = [{ ...managedMarriott, primary: true }, managedJade];
export const J1: Story = { name: "J-1 제휴카드 관리", render: () => <ManageScreen className={screenFill} cards={primaryMarriott} />, parameters: screenParameters("8463-66079", "J-1", ia) };
export const J2: Story = { name: "J-2 대표카드 변경", render: () => <ManageScreen className={screenFill} cards={[{ ...managedJade, primary: true }, managedMarriott]} message="일반결제 대표카드를 하나카드 JADE Classic으로 변경했어요." />, parameters: screenParameters("8463-66149", "J-2", ia) };
export const J3: Story = { name: "J-3 카드 삭제 확인", render: () => <><ManageScreen className={screenFill} cards={primaryMarriott} /><AffiliateCardAlert open kind="deleteCard" /></>, parameters: screenParameters("8463-66073", "J-3", ia) };
export const J4: Story = { name: "J-4 삭제할 수 없음", render: () => <><ManageScreen className={screenFill} cards={primaryMarriott} /><AffiliateCardAlert open kind="deleteBlocked" /></>, parameters: screenParameters("8463-66076", "J-4", ia) };
export const J5: Story = { name: "J-5 카드 삭제 완료", render: () => <ManageScreen className={screenFill} cards={[{ ...managedJade, primary: true }]} message="카드를 삭제했어요. 대표카드는 하나카드 JADE Classic으로 바뀌었어요." />, parameters: screenParameters("8463-66225", "J-5", ia) };
export const J6: Story = { name: "J-6 등록 카드 없음", render: () => <ManageScreen className={screenFill} cards={[]} />, parameters: screenParameters("8463-66277", "J-6", ia) };
