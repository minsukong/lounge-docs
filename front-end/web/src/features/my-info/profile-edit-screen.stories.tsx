import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { deviceDecorator, screenFill, screenParameters } from "../../dev/storybook/screen-story";
import { foreignProfile, childProfile, sampleProfile } from "./my-info-content";
import { MyInfoAlert } from "./my-info-alerts";
import { MyIdentityScreen } from "./my-identity-screen";
import { PasswordChangeScreen } from "./password-change-screen";
import { ProfileEditScreen } from "./profile-edit-screen";

const meta = {
  title: "Screens/마이페이지/회원정보·비밀번호 변경",
  decorators: [deviceDecorator],
  parameters: { layout: "fullscreen", docs: { description: { component: "회원 유형(내국인·외국인·만 14세 미만)과 인증 상태별 회원정보 변경, 비밀번호 변경입니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const F1: Story = { name: "F-1 회원정보 변경", render: () => <ProfileEditScreen className={screenFill} {...sampleProfile} />, parameters: screenParameters("8475-3027", "F-1", ["FO-MYP-A010200"]) };
export const F2: Story = { name: "F-2 이메일 변경 인증", render: () => <ProfileEditScreen className={screenFill} {...sampleProfile} email="new_mail@naver.com" emailStatus="sent" code="482913" remainingSeconds={271} />, parameters: screenParameters("8475-3241", "F-2", ["FO-MYP-A010200"]) };
export const F3: Story = { name: "F-3 본인확인 수단 선택", render: () => <MyIdentityScreen className={screenFill} />, parameters: screenParameters("8475-3495", "F-3", ["FO-MYP-A010201"]) };
export const F4: Story = { name: "F-4 본인 명의 아님", render: () => <><ProfileEditScreen className={screenFill} {...sampleProfile} /><MyInfoAlert open kind="otherIdentity" /></>, parameters: screenParameters("8475-3601", "F-4", ["FO-MYP-A010200"]) };
export const F5: Story = { name: "F-5 이메일 미인증", render: () => <ProfileEditScreen className={screenFill} {...sampleProfile} email="new_mail@naver.com" emailStatus="unverified" emailError="이메일 인증을 완료해주세요." />, parameters: screenParameters("8475-3751", "F-5", ["FO-MYP-A010200"]) };
export const F6: Story = { name: "F-6 회원정보 변경 (외국인)", render: () => <ProfileEditScreen className={screenFill} {...foreignProfile} />, parameters: screenParameters("8475-3957", "F-6", ["FO-MYP-A010200"]) };
export const F7: Story = { name: "F-7 회원정보 변경 (만 14세 미만)", render: () => <ProfileEditScreen className={screenFill} {...childProfile} />, parameters: screenParameters("8475-4132", "F-7", ["FO-MYP-A010200"]) };
export const G1: Story = { name: "G-1 비밀번호 변경", render: () => <PasswordChangeScreen className={screenFill} defaultCurrent="password" />, parameters: screenParameters("8475-4340", "G-1", ["FO-MYP-A010300"]) };
export const G2: Story = { name: "G-2 현재 비밀번호 불일치", render: () => <PasswordChangeScreen className={screenFill} defaultCurrent="password" currentError="현재 비밀번호가 일치하지 않습니다. (2/5회)" />, parameters: screenParameters("8471-159", "G-2", ["FO-MYP-A010300"]) };
export const G3: Story = { name: "G-3 5회 불일치 로그아웃", render: () => <><PasswordChangeScreen className={screenFill} defaultCurrent="password" currentError="현재 비밀번호가 일치하지 않습니다. (5/5회)" /><MyInfoAlert open kind="passwordLocked" /></>, parameters: screenParameters("8475-4503", "G-3", ["FO-MYP-A010300"]) };
export const G4: Story = { name: "G-4 비밀번호 변경 완료", render: () => <><PasswordChangeScreen className={screenFill} defaultCurrent="password" /><MyInfoAlert open kind="passwordChanged" /></>, parameters: screenParameters("8471-334", "G-4", ["FO-MYP-A010300"]) };
