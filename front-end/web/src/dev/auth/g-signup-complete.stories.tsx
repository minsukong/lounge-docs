import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AuthStoryFrame } from "./auth-story-frame";

/** Figma 로그인·회원가입 최종본(2026-12-28, 페이지 5029-45347)의 화면 번호 순서. */
const meta = {
  title: "Screens/로그인·회원가입/G 가입 완료",
  component: AuthStoryFrame,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof AuthStoryFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Complete: Story = {
  name: "G-1 가입 완료",
  args: {
    view: {"screen": "signup-complete", "member": "domestic", "name": "[#회원명]"},
  },
  parameters: { ia: ["FO-MEM-B010700"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-22550&m=dev)" } } },
};

export const Linked: Story = {
  name: "G-2 가입 완료-로그인 연결 완료",
  args: {
    view: {"screen": "signup-complete", "member": "domestic", "name": "[#회원명]", "toast": "로그인 연결이 완료되었습니다."},
  },
  parameters: { ia: ["FO-MEM-B010700"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8168-38995&m=dev)" } } },
};

export const PinCreate: Story = {
  name: "G-3 잠금 비밀번호 입력",
  args: {
    view: {"screen": "pin", "mode": "create", "filledSlots": 3},
  },
  parameters: { ia: ["FO-MEM-B010800"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8168-39139&m=dev)" } } },
};

export const PinConfirm: Story = {
  name: "G-4 잠금 비밀번호 재입력",
  args: {
    view: {"screen": "pin", "mode": "confirm", "filledSlots": 3},
  },
  parameters: { ia: ["FO-MEM-B010800"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8168-39353&m=dev)" } } },
};

export const PinLater: Story = {
  name: "G-5 다음에 등록 확인",
  args: {
    view: {"screen": "pin", "mode": "create", "filledSlots": 3, "notice": {"title": "다음에 등록하시겠습니까?", "message": "마이페이지에서 언제든지 설정할 수 있습니다.", "onConfirmAction": "home"}},
  },
  parameters: { ia: ["FO-MEM-B010800"], docs: { description: { story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8168-39745&m=dev)" } } },
};
