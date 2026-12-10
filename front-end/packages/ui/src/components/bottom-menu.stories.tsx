import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { BottomMenu } from "./bottom-menu";

const meta = {
  title: "Components/B/Bottom Menu",
  component: BottomMenu,
  tags: ["autodocs"],
  args: {
    items: [
      { label: "홈", href: "#home", kind: "home" },
      { label: "사용처 탐색", href: "#locations", kind: "locations" },
      { label: "이용권 구매", href: "#ticket", kind: "ticket" },
      { label: "마이", href: "#account", kind: "account" },
      { label: "전체 메뉴", href: "#more", kind: "more" },
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 375 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof BottomMenu>;
export default meta;
export const Default: StoryObj<typeof meta> = {
  render: function Example({ items }) {
    const [current, setCurrent] = useState("#home");
    return (
      <div
        onClick={(event) => {
          const anchor = (event.target as Element).closest("a");
          if (anchor) {
            event.preventDefault();
            setCurrent(anchor.hash);
          }
        }}
      >
        <BottomMenu
          items={items.map((item) => ({
            ...item,
            current: item.href === current,
          }))}
        />
      </div>
    );
  },
};
