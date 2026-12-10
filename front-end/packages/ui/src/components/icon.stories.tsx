import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LoungeIcon, loungeIconNames } from "./icon";

const meta = {
  title: "Components/H–I/Lounge Icon",
  component: LoungeIcon,
  args: { name: "search" },
  argTypes: { name: { control: "select", options: loungeIconNames } },
  parameters: { docs: { description: { component: "현재 사용하는 아이콘 초안입니다. 디자인 확정 후 원본을 교체합니다." } } },
  tags: ["autodocs"],
} satisfies Meta<typeof LoungeIcon>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
export const Catalog: StoryObj<typeof meta> = {
  render: () => (
    <ul className="grid grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] gap-3">
      {loungeIconNames.map(name => (
        <li key={name} className="flex flex-col items-center gap-2 rounded-md border p-3 text-sm">
          <LoungeIcon name={name} />
          {name}
        </li>
      ))}
    </ul>
  ),
};
