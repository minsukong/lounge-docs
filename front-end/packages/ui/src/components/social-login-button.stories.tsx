import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";
import { SocialLoginButton } from "./social-login-button";
import { figmaDesign } from "../dev/figma-design";

const meta = {
  title: "Components/S/Social Login Button",
  component: SocialLoginButton,
  tags: ["autodocs"],
  args: { provider: "kakao", size: "lg", onClick: fn() },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 295 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SocialLoginButton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">제공자별 로그인</h3><Story /></section>],
  render: (args) => (
    <div className="grid gap-2">
      {["kakao", "naver", "google", "apple"].map((provider) => (
        <SocialLoginButton {...args} provider={provider} key={provider} />
      ))}
    </div>
  ),
};
export const Medium: Story = { ...Default, args: { size: "default" } };
export const Recent: Story = {
  render: args => <div className="grid gap-2">
    {["kakao", "naver", "google", "apple"].map(provider => (
      <SocialLoginButton {...args} key={provider} provider={provider} recent />
    ))}
  </div>,
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-7042", "제공자별 로그인"]) };
Recent.parameters = { ...Recent.parameters, design: figmaDesign(["5851-16559", "소셜 로그인 버튼 · 최근 로그인 검토"]) };
