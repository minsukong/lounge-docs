import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AuthStoryFrame } from "./auth-story-frame";

/** Figma 로그인·회원가입 최종본(2026-12-28, 페이지 5029-45347)의 화면 번호 순서. */
const meta = {
  title: "Screens/로그인·회원가입/F 외국인·어린이 가입",
  component: AuthStoryFrame,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof AuthStoryFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ForeignMethod: Story = {
  name: "F-1 외국인-가입 방법 선택",
  args: {
    view: {"screen": "signup-method", "member": "foreign"},
  },
  parameters: { ia: ["FO-MEM-B010300"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-22978&m=dev)" } } },
};

export const ForeignProfile: Story = {
  name: "F-2 외국인-추가 정보 입력",
  args: {
    view: {"screen": "profile", "member": "foreign", "details": {"accountId": "thelounge@thelounge.co.kr"}, "passportName": "Hong Gil Dong", "email": "name@example.com", "codeSent": true, "remainingSeconds": 252},
  },
  parameters: { ia: ["FO-MEM-B010600"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-23406&m=dev)" } } },
};

export const Guardian: Story = {
  name: "F-3 어린이-보호자 정보 입력",
  args: {
    view: {"screen": "guardian", "email": "hong@gmail.com"},
  },
  parameters: { ia: ["FO-MEM-B020100"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-3145&m=dev)" } } },
};

export const GuardianConsent: Story = {
  name: "F-4 어린이-보호자 결제 동의",
  args: {
    view: {"screen": "guardian", "email": "hong@gmail.com", "consentOpen": true, "consentChecked": true},
  },
  parameters: { ia: ["FO-MEM-B020200"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8168-38466&m=dev)" } } },
};

export const GuardianAge: Story = {
  name: "F-5 어린이-보호자 나이 알림",
  args: {
    view: {"screen": "identity", "subject": "guardian", "notice": {"title": "보호자 확인이 필요합니다.", "message": "보호자는 만 19세 이상이어야 합니다."}},
  },
  parameters: { ia: ["FO-MEM-B010100"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8168-38644&m=dev)" } } },
};

export const ChildProfile: Story = {
  name: "F-6 어린이-추가 정보 입력",
  args: {
    view: {"screen": "profile", "member": "child", "details": {"accountId": "thelounge@thelounge.co.kr", "guardian": {"name": "박광남", "phone": "010-0000-0000", "email": "thelounge@thelounge.co.kr"}}, "passportName": "Hong Gil Dong", "email": "name@example.com", "codeSent": true, "remainingSeconds": 252},
    height: 894,
  },
  parameters: { ia: ["FO-MEM-B010600"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8168-38765&m=dev)" } } },
};
