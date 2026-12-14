import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AuthStoryFrame } from "./auth-story-frame";

const meta = {
  title: "Screens/로그인·회원가입/05 내국인 가입",
  component: AuthStoryFrame,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof AuthStoryFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const MemberType: Story = {
  name: "회원가입-내국인1-유형",
  args: {
    view: {screen: "member-type"},
  },
  parameters: { ia: ["FO-MEM-B010000"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2077&m=dev)" } } },
};

export const Identity: Story = {
  name: "회원가입-내국인2-본인확인",
  args: {
    view: {screen: "identity"},
    height: 827,
  },
  parameters: { ia: ["FO-MEM-B010100"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2113&m=dev)" } } },
};

export const ExistingAccount: Story = {
  name: "회원가입-내국인3-가입정보존재",
  args: {
    view: {screen: "existing-account", maskedId: "bkd****@naka.co.kr", joinedAt: "2020.00.00"},
  },
  parameters: { ia: ["FO-MEM-B010200"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2155&m=dev)" } } },
};

export const Method: Story = {
  name: "회원가입-내국인4-가입방법",
  args: {
    view: {screen: "signup-method", member: "domestic"},
  },
  parameters: { ia: ["FO-MEM-B010300"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2180&m=dev)" } } },
};

export const Credentials: Story = {
  name: "회원가입-내국인5-ID/PW설정",
  args: {
    view: {screen: "credentials", member: "domestic", accountId: "hongildong@gmail.com"},
  },
  parameters: { ia: ["FO-MEM-B010400"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2220&m=dev)" } } },
};

export const Terms: Story = {
  name: "회원가입-내국인6-약관동의",
  args: {
    view: {screen: "terms", member: "domestic", social: false, accepted: ["service", "privacy", "third-party", "overseas"], highlightedTerm: "overseas", documents: {overseas: "개인정보 해외 제3자 제공 동의\n약관 내용"}},
  },
  parameters: { ia: ["FO-MEM-B010500"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2273&m=dev)" } } },
};

export const TermsDetails: Story = {
  name: "회원가입-내국인7-약관동의-약관상세",
  args: {
    view: {screen: "terms", member: "domestic", social: false, accepted: ["service", "privacy", "third-party", "overseas"], highlightedTerm: "overseas", documents: {overseas: "개인정보 해외 제3자 제공 동의\n약관 내용"}, detail: "overseas"},
  },
  parameters: { ia: ["FO-MEM-B010501"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5397-27085&m=dev)" } } },
};

export const Profile: Story = {
  name: "회원가입-내국인8-추가정보입력",
  args: {
    view: {screen: "profile", member: "domestic", details: {accountId: "thelounge@thelounge.co.kr", name: "홍길동", sex: "여", phone: "010-1234-5678"}},
    height: 893,
  },
  parameters: { ia: ["FO-MEM-B010600"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-22404&m=dev)" } } },
};

export const Complete: Story = {
  name: "회원가입-내국인9-가입완료",
  args: {
    view: {screen: "signup-complete", member: "domestic", name: "[#회원명]"},
  },
  parameters: { ia: ["FO-MEM-B010700"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-22636&m=dev)" } } },
};

export const Pin: Story = {
  name: "회원가입-내국인10-간편비번입력",
  args: {
    view: {screen: "pin", mode: "create", filledSlots: 3},
  },
  parameters: { ia: ["FO-MEM-B010800"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5397-27284&m=dev)" } } },
};

export const PinConfirm: Story = {
  name: "회원가입-내국인11-간편비번재입력",
  args: {
    view: {screen: "pin", mode: "confirm", filledSlots: 3},
  },
  parameters: { ia: ["FO-MEM-B010800"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5397-27469&m=dev)" } } },
};
