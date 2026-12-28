import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fireEvent, within } from "storybook/test";
import { AuthStoryFrame } from "./auth-story-frame";

/** Figma 로그인·회원가입 최종본(2026-12-28, 페이지 5029-45347)의 화면 번호 순서. */
const meta = {
  title: "Screens/로그인·회원가입/E 회원가입",
  component: AuthStoryFrame,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof AuthStoryFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const MemberType: Story = {
  name: "E-1 회원 유형 선택",
  args: {
    view: {"screen": "member-type", "selected": "domestic"},
  },
  parameters: { ia: ["FO-MEM-B010000"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2077&m=dev)" } } },
};

export const Identity: Story = {
  name: "E-2 본인확인",
  args: {
    view: {"screen": "identity"},
  },
  parameters: { ia: ["FO-MEM-B010100"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2113&m=dev)" } } },
};

export const ExistingAccount: Story = {
  name: "E-3 이미 가입한 회원",
  args: {
    view: {"screen": "existing-account", "maskedId": "hong****@naver.com", "joinedAt": "2020.00.00", "provider": "kakao"},
  },
  parameters: { ia: ["FO-MEM-B010200"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2155&m=dev)" } } },
};

export const ChildNotice: Story = {
  name: "E-4 본인확인-어린이 회원 안내",
  args: {
    view: {"screen": "identity", "notice": {"title": "어린이 회원으로 가입해주세요", "message": "만 14세 미만은 어린이 회원으로 가입해주세요.", "confirmLabel": "로그인하러 가기", "onConfirmAction": "back-to-login"}},
  },
  parameters: { ia: ["FO-MEM-B010100"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8134-35347&m=dev)" } } },
};

export const Method: Story = {
  name: "E-5 가입 방법 선택",
  args: {
    view: {"screen": "signup-method", "member": "domestic"},
  },
  parameters: { ia: ["FO-MEM-B010300"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2180&m=dev)" } } },
};

export const Credentials: Story = {
  name: "E-6 아이디·비밀번호 설정",
  args: {
    view: {"screen": "credentials", "member": "domestic", "accountId": "hongildong@gmail.com"},
  },
  parameters: { ia: ["FO-MEM-B010400"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2220&m=dev)" } } },
};

export const CredentialsInvalid: Story = {
  name: "E-6-1 아이디·비밀번호-입력 오류",
  args: {
    view: {"screen": "credentials", "member": "domestic", "accountId": "hongildong@gmail.com", "accountIdError": "이미 사용 중인 아이디입니다."},
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await fireEvent.input(canvas.getByLabelText(/^비밀번호\*?$/, { selector: "input" }), { target: { value: "review123" } });
    await fireEvent.input(canvas.getByLabelText(/^비밀번호 확인\*?$/, { selector: "input" }), { target: { value: "review124" } });
    await fireEvent.click(canvas.getByRole("button", { name: "다음" }));
  },
  parameters: { ia: ["FO-MEM-B010400"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8134-36460&m=dev)" } } },
};

export const Terms: Story = {
  name: "E-7 약관 동의",
  args: {
    view: {"screen": "terms", "member": "domestic", "social": false, "accepted": ["service", "privacy", "third-party", "overseas"], "highlightedTerm": "overseas", "documents": {"overseas": "개인정보 해외 제3자 제공 동의\n약관 내용"}, "effectiveDates": {"overseas": "2026.12.17"}},
  },
  parameters: { ia: ["FO-MEM-B010500"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2273&m=dev)" } } },
};

export const TermsDetail: Story = {
  name: "E-7-1 약관 상세",
  args: {
    view: {"screen": "terms", "member": "domestic", "social": false, "accepted": ["service", "privacy", "third-party", "overseas"], "highlightedTerm": "overseas", "documents": {"overseas": "개인정보 해외 제3자 제공 동의\n약관 내용"}, "effectiveDates": {"overseas": "2026.12.17"}, "detail": "overseas"},
  },
  parameters: { ia: ["FO-MEM-B010501"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5397-27085&m=dev)" } } },
};

export const Profile: Story = {
  name: "E-8 추가 정보 입력",
  args: {
    view: {"screen": "profile", "member": "domestic", "details": {"accountId": "thelounge@thelounge.co.kr", "name": "홍길동", "sex": "여", "phone": "010-1234-5678"}, "passportName": "Hong Gil Dong", "email": "name@example.com", "codeSent": true, "remainingSeconds": 252},
    height: 827,
  },
  parameters: { ia: ["FO-MEM-B010600"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-22404&m=dev)" } } },
};

export const StopSignup: Story = {
  name: "E-9 가입 중단 확인",
  args: {
    view: {"screen": "profile", "member": "domestic", "details": {"accountId": "thelounge@thelounge.co.kr", "name": "홍길동", "sex": "여", "phone": "010-1234-5678"}, "passportName": "Hong Gil Dong", "email": "name@example.com", "codeSent": true, "remainingSeconds": 252, "notice": {"title": "회원가입을 중단하시겠습니까?", "message": "입력하신 정보는 저장되지 않습니다.", "cancelLabel": "취소", "onConfirmAction": "home"}},
    height: 827,
  },
  parameters: { ia: ["FO-MEM-B010600"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8168-37304&m=dev)" } } },
};
