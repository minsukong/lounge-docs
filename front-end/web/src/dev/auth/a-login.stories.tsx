import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fireEvent, within } from "storybook/test";
import { AuthStoryFrame } from "./auth-story-frame";

/** Figma 로그인·회원가입 최종본(2026-12-28, 페이지 5029-45347)의 화면 번호 순서. */
const meta = {
  title: "Screens/로그인·회원가입/A 로그인",
  component: AuthStoryFrame,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof AuthStoryFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Domestic: Story = {
  name: "A-1 로그인-내국인",
  args: {
    view: {"screen": "login", "audience": "domestic"},
  },
  parameters: { ia: ["FO-MEM-A010000"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-212&m=dev)" } } },
};

export const Foreign: Story = {
  name: "A-2 로그인-외국인",
  args: {
    view: {"screen": "login", "audience": "foreign"},
  },
  parameters: { ia: ["FO-MEM-A010000"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-359&m=dev)" } } },
};

export const Recent: Story = {
  name: "A-3 로그인-최근 로그인 표시",
  args: {
    view: {"screen": "login", "audience": "domestic", "recent": "google"},
  },
  parameters: { ia: ["FO-MEM-A010000"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=7641-80875&m=dev)" } } },
};

export const Password: Story = {
  name: "A-4 일반로그인",
  args: {
    view: {"screen": "password-login", "accountId": "hongildong@gmail.com", "rememberId": false},
  },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByLabelText("비밀번호", { selector: "input" });
    await fireEvent.input(input, { target: { value: "Review1!" } });
  },
  parameters: { ia: ["FO-MEM-A010100"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-3&m=dev)" } } },
};

export const PasswordMismatch: Story = {
  name: "A-5 일반로그인-불일치 알림",
  args: {
    view: {"screen": "password-login", "accountId": "hongildong@gmail.com", "rememberId": false, "notice": {"title": "알림", "message": "아이디 또는 비밀번호가 일치하지 않습니다. (2/5회)"}},
  },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByLabelText("비밀번호", { selector: "input" });
    await fireEvent.input(input, { target: { value: "Review1!" } });
  },
  parameters: { ia: ["FO-MEM-A010100"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=7641-80504&m=dev)" } } },
};

export const PasswordLocked: Story = {
  name: "A-6 일반로그인-5회 실패 제한",
  args: {
    view: {"screen": "password-login", "accountId": "hongildong@gmail.com", "rememberId": false, "notice": {"title": "로그인이 제한되었어요", "message": "로그인 5회 실패로 5분간 로그인이 제한됩니다."}},
  },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByLabelText("비밀번호", { selector: "input" });
    await fireEvent.input(input, { target: { value: "Review1!" } });
  },
  parameters: { ia: ["FO-MEM-A010100"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=7641-81403&m=dev)" } } },
};

export const Pin: Story = {
  name: "A-7 간편 비밀번호 입력",
  args: {
    view: {"screen": "pin", "mode": "login", "filledSlots": 3},
  },
  parameters: { ia: ["FO-MEM-A010400"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=7641-80670&m=dev)" } } },
};

export const BiometricFailed: Story = {
  name: "A-8 생체인증 실패 알림",
  args: {
    view: {"screen": "login", "audience": "domestic", "recent": "google", "notice": {"title": "알림", "message": "생체인증에 실패했습니다.\n아이디/비밀번호로 로그인주세요."}},
  },
  parameters: { ia: ["FO-MEM-A010000"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8168-37956&m=dev)" } } },
};

export const Restricted: Story = {
  name: "A-9 이용 제한 계정 알림",
  args: {
    view: {"screen": "password-login", "accountId": "hongildong@gmail.com", "rememberId": false, "notice": {"title": "이용이 제한된 계정입니다", "message": "고객센터로 문의해주세요."}},
  },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByLabelText("비밀번호", { selector: "input" });
    await fireEvent.input(input, { target: { value: "Review1!" } });
  },
  parameters: { ia: ["FO-MEM-A010100"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=7641-81702&m=dev)" } } },
};
