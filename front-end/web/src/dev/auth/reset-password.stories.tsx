import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AuthStoryFrame } from "./auth-story-frame";

const meta = {
  title: "Screens/로그인·회원가입/04 비밀번호 찾기",
  component: AuthStoryFrame,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof AuthStoryFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PhoneRequest: Story = {
  name: "비밀번호찾기1-휴대폰번호-인증번호발송",
  args: {
    view: {screen: "recovery", kind: "reset-password", channel: "phone", verification: {step: "request"}},
  },
  parameters: { ia: ["FO-MEM-A030100"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1498&m=dev)" } } },
};

export const PhoneVerify: Story = {
  name: "비밀번호찾기2-휴대폰번호-인증번호확인",
  args: {
    view: {screen: "recovery", kind: "reset-password", channel: "phone", verification: {step: "verify", destination: {accountId: "hong@gmail.com", name: "홍길동", contact: "01012345678"}, remainingSeconds: 300}},
  },
  parameters: { ia: ["FO-MEM-A030100"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1569&m=dev)" } } },
};

export const PhoneResend: Story = {
  name: "비밀번호찾기3-휴대폰번호-인증번호재발송",
  args: {
    view: {screen: "recovery", kind: "reset-password", channel: "phone", verification: {step: "expired", destination: {accountId: "hong@gmail.com", name: "홍길동", contact: "01012345678"}, code: "214891", remainingSeconds: 0}},
  },
  parameters: { ia: ["FO-MEM-A030100"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5390-21553&m=dev)" } } },
};

export const PhoneReset: Story = {
  name: "비밀번호찾기4-휴대폰번호-새비번설정",
  args: {
    view: {screen: "recovery", kind: "reset-password", channel: "phone", verification: {step: "reset", accountId: "[#아이디]"}},
  },
  parameters: { ia: ["FO-MEM-A030201"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1733&m=dev)" } } },
};

export const EmailRequest: Story = {
  name: "비밀번호찾기5-이메일주소-인증번호발송",
  args: {
    view: {screen: "recovery", kind: "reset-password", channel: "email", verification: {step: "request"}},
  },
  parameters: { ia: ["FO-MEM-A030200"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1776&m=dev)" } } },
};

export const EmailVerify: Story = {
  name: "비밀번호찾기6-이메일주소-인증번호확인",
  args: {
    view: {screen: "recovery", kind: "reset-password", channel: "email", verification: {step: "verify", destination: {accountId: "gildonghong", name: "홍길동", contact: "hong@gmail.com"}, remainingSeconds: 300}},
  },
  parameters: { ia: ["FO-MEM-A030200"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1847&m=dev)" } } },
};

export const EmailResend: Story = {
  name: "비밀번호찾기7-이메일주소-인증번호재발송",
  args: {
    view: {screen: "recovery", kind: "reset-password", channel: "email", verification: {step: "expired", destination: {accountId: "gildonghong", name: "홍길동", contact: "hong@gmail.com"}, code: "214891", remainingSeconds: 0}},
  },
  parameters: { ia: ["FO-MEM-A030200"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1929&m=dev)" } } },
};

export const EmailReset: Story = {
  name: "비밀번호찾기8-이메일주소-새비번설정",
  args: {
    view: {screen: "recovery", kind: "reset-password", channel: "email", verification: {step: "reset", accountId: "[#아이디]"}},
  },
  parameters: { ia: ["FO-MEM-A030201"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2011&m=dev)" } } },
};

export const Complete: Story = {
  name: "비밀번호찾기9-비밀번호재설정완료",
  args: {
    view: {screen: "recovery", kind: "reset-password", channel: "phone", verification: {step: "complete"}},
  },
  parameters: { ia: ["FO-MEM-A030202"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2054&m=dev)" } } },
};
