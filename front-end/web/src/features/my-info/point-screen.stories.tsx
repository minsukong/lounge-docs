import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { deviceDecorator, screenFill, screenParameters } from "../../dev/storybook/screen-story";
import { PeriodSheet } from "../../components/period-sheet";
import { reversedPeriod, samplePeriod, samplePoints, sampleToday } from "./my-info-content";
import { PointScreen } from "./point-screen";

const meta = {
  title: "Screens/마이페이지/포인트",
  decorators: [deviceDecorator],
  parameters: { layout: "fullscreen", docs: { description: { component: "포인트 현황과 적립·사용·소멸 내역입니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const C1: Story = { name: "C-1 포인트 현황", render: () => <PointScreen className={screenFill} available="100P" expiring="10P" period="최근 1년" entries={samplePoints} />, parameters: screenParameters("8475-359", "C-1", ["FO-MYP-A060000"]) };
export const C2: Story = { name: "C-2 조회 기간 선택", render: () => <><PointScreen className={screenFill} available="100P" expiring="10P" period="최근 1년" entries={samplePoints} /><PeriodSheet open today={sampleToday} value={samplePeriod} onClose={() => {}} /></>, parameters: screenParameters("8475-563", "C-2", ["FO-MYP-A060000"]) };
export const C3: Story = { name: "C-3 내역 없음", render: () => <PointScreen className={screenFill} initialTab="소멸" available="100P" expiring="10P" period="최근 1년" entries={[]} />, parameters: screenParameters("8475-951", "C-3", ["FO-MYP-A060000"]) };
export const C4: Story = { name: "C-4 조회 기간 오류", render: () => <><PointScreen className={screenFill} available="100P" expiring="10P" period="최근 1년" entries={samplePoints} /><PeriodSheet open today={sampleToday} value={reversedPeriod} onClose={() => {}} /></>, parameters: screenParameters("8475-1084", "C-4", ["FO-MYP-A060000"]) };
