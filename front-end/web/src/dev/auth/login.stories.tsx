import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fireEvent, within } from "storybook/test";
import { AuthStoryFrame } from "./auth-story-frame";

const meta = {
  title: "Screens/로그인·회원가입/01 로그인",
  component: AuthStoryFrame,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof AuthStoryFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Domestic: Story = {
  name: "로그인-내국인",
  args: {
    view: {screen: "login", audience: "domestic"},
  },
  parameters: { ia: ["FO-MEM-A010000"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-212&m=dev)" } } },
};

export const Foreign: Story = {
  name: "로그인-외국인",
  args: {
    view: {screen: "login", audience: "foreign"},
  },
  parameters: { ia: ["FO-MEM-A010000"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-359&m=dev)" } } },
};

export const Password: Story = {
  name: "일반로그인",
  args: {
    view: {screen: "password-login"},
  },
  parameters: { ia: ["FO-MEM-A010100"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-3&m=dev)" } } },
};

export const PasswordAlert: Story = {
  name: "일반로그인-알림",
  args: {
    view: {screen: "password-login", accountId: "hongildong@gmail.com", rememberId: true, notice: {message: "아이디를 입력해주세요.", closable: true}},
  },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByLabelText("비밀번호", { selector: "input" });
    await fireEvent.input(input, { target: { value: "Review1!" } });
  },
  parameters: { ia: ["FO-MEM-A010100"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-59&m=dev)" } } },
};

export const Pin: Story = {
  name: "로그인-간편비밀번호 입력",
  args: {
    view: {screen: "pin", mode: "login", filledSlots: 3},
  },
  parameters: { ia: ["FO-MEM-A010400"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-125&m=dev)" } } },
};

export const Recent: Story = {
  name: "로그인-내국인-최근표시",
  args: {
    view: {screen: "login", audience: "domestic", recent: "apple"},
  },
  parameters: { ia: ["FO-MEM-A010000"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-286&m=dev)" } } },
};
