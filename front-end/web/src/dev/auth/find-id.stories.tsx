import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AuthStoryFrame } from "./auth-story-frame";

const meta = {
  title: "Screens/로그인·회원가입/03 아이디 찾기",
  component: AuthStoryFrame,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof AuthStoryFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PhoneRequest: Story = {
  name: "아이디 찾기1-휴대폰번호-인증번호발송",
  args: {
    view: {screen: "recovery", kind: "find-id", channel: "phone", verification: {step: "request"}},
  },
  parameters: { ia: ["FO-MEM-A020100"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-923&m=dev)" } } },
};

export const PhoneVerify: Story = {
  name: "아이디 찾기2-휴대폰번호-인증번호확인",
  args: {
    view: {screen: "recovery", kind: "find-id", channel: "phone", verification: {step: "verify", destination: {accountId: "", name: "홍길동", contact: "01012345678"}, remainingSeconds: 300}},
  },
  parameters: { ia: ["FO-MEM-A020100"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-990&m=dev)" } } },
};

export const PhoneResend: Story = {
  name: "아이디 찾기3-휴대폰번호-인증번호재발송",
  args: {
    view: {screen: "recovery", kind: "find-id", channel: "phone", verification: {step: "expired", destination: {accountId: "", name: "홍길동", contact: "01012345678"}, code: "214891", remainingSeconds: 0}},
  },
  parameters: { ia: ["FO-MEM-A020100"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5390-20321&m=dev)" } } },
};

export const EmailRequest: Story = {
  name: "아이디 찾기4-이메일-인증번호발송",
  args: {
    view: {screen: "recovery", kind: "find-id", channel: "email", verification: {step: "request"}},
  },
  parameters: { ia: ["FO-MEM-A020200"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1057&m=dev)" } } },
};

export const EmailVerify: Story = {
  name: "아이디 찾기5-이메일-인증번호확인",
  args: {
    view: {screen: "recovery", kind: "find-id", channel: "email", verification: {step: "verify", destination: {accountId: "", name: "홍길동", contact: "hong@gmail.com"}, remainingSeconds: 300}},
  },
  parameters: { ia: ["FO-MEM-A020200"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1135&m=dev)" } } },
};

export const EmailResend: Story = {
  name: "아이디 찾기6-이메일-인증번호재발송",
  args: {
    view: {screen: "recovery", kind: "find-id", channel: "email", verification: {step: "expired", destination: {accountId: "", name: "홍길동", contact: "hong@gmail.com"}, code: "214891", remainingSeconds: 0}},
  },
  parameters: { ia: ["FO-MEM-A020200"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5390-20839&m=dev)" } } },
};

export const Result: Story = {
  name: "아이디 찾기7-결과 확인",
  args: {
    view: {
      screen: "recovery",
      kind: "find-id",
      channel: "phone",
      verification: {
        step: "found",
        accounts: [
          { maskedId: "bobod*****@naver.com", joinedAt: "2026.00.00", method: "pin" },
          { maskedId: "bobod*****@naver.com", joinedAt: "2026.00.00", method: "naver" },
          { maskedId: "bobod*****@gamil.com", joinedAt: "2026.00.00", method: "google" },
        ],
      },
    },
  },
  parameters: { ia: ["FO-MEM-A020201"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5390-20476&m=dev)" } } },
};

export const AlertLayout: Story = {
  name: "아이디 찾기8-알림",
  args: {
    view: {screen: "recovery", kind: "find-id", channel: "phone", verification: {step: "request", stacked: true}},
    title: "페이지 제목",
  },
  parameters: { ia: ["FO-MEM-A020100"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5397-26795&m=dev)" } } },
};
