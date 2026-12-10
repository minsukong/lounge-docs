import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { InfoMenu } from "./info-menu";
const meta = {
  title: "Components/H–I/Info Menu",
  component: InfoMenu,
  tags: ["autodocs"],
  args: {
    items: [
      { label: "공지사항", href: "#notice", kind: "notice" },
      { label: "제휴문의", href: "#partner", kind: "partner" },
      { label: "고객센터", href: "#support", kind: "support" },
      { label: "이용안내", href: "#guide", kind: "guide" },
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 335 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof InfoMenu>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
