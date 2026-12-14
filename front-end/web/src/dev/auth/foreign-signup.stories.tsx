import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AuthStoryFrame } from "./auth-story-frame";

const meta = {
  title: "Screens/로그인·회원가입/06 외국인 가입",
  component: AuthStoryFrame,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof AuthStoryFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const MemberType: Story = {
  name: "회원가입-외국인1-유형",
  args: {
    view: {screen: "member-type"},
  },
  parameters: { ia: ["FO-MEM-B010000"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-22722&m=dev)" } } },
};

export const Method: Story = {
  name: "회원가입-외국인2-방식",
  args: {
    view: {screen: "signup-method", member: "foreign"},
  },
  parameters: { ia: ["FO-MEM-B010300"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-22978&m=dev)" } } },
};

export const Credentials: Story = {
  name: "회원가입-외국인3-ID/PW설정",
  args: {
    view: {screen: "credentials", member: "foreign", accountId: "hongildong@gmail.com"},
  },
  parameters: { ia: ["FO-MEM-B010400"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2709&m=dev)" } } },
};

export const Terms: Story = {
  name: "회원가입-외국인4-약관동의",
  args: {
    view: {screen: "terms", member: "foreign", social: false, accepted: ["service", "privacy", "third-party", "overseas"], highlightedTerm: "overseas", documents: {overseas: "개인정보 해외 제3자 제공 동의\n약관 내용"}},
  },
  parameters: { ia: ["FO-MEM-B010500"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-23136&m=dev)" } } },
};

export const TermsDetails: Story = {
  name: "회원가입-외국인5-약관동의-약관상세",
  args: {
    view: {screen: "terms", member: "foreign", social: false, accepted: ["service", "privacy", "third-party", "overseas"], highlightedTerm: "overseas", documents: {overseas: "개인정보 해외 제3자 제공 동의\n약관 내용"}, detail: "overseas"},
  },
  parameters: { ia: ["FO-MEM-B010501"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5403-27953&m=dev)" } } },
};

export const Profile: Story = {
  name: "회원가입-외국인6-추가정보입력",
  args: {
    view: {screen: "profile", member: "foreign", details: {accountId: "thelounge@thelounge.co.kr"}},
  },
  parameters: { ia: ["FO-MEM-B010600"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-23406&m=dev)" } } },
};

export const Complete: Story = {
  name: "회원가입-외국인7-가입완료",
  args: {
    view: {screen: "signup-complete", member: "foreign", name: "[#회원명]"},
  },
  parameters: { ia: ["FO-MEM-B010700"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-23803&m=dev)" } } },
};
