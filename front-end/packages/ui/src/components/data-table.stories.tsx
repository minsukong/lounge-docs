import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { DataTable } from "./data-table";
import { figmaDesign } from "../dev/figma-design";
const meta = { title: "Components/D–F/Data Table", component: DataTable, tags: ["autodocs"], args: {
  labels: {columns:"Columns",previous:"Previous",next:"Next",selection:(count,total)=>`${count} of ${total} row(s) selected.`}, headers: ["Status", "Email", "Amount"], rows: [
    ["Success", "ken99@yahoo.com", "$316.00"], ["Success", "abe45@gmail.com", "$242.00"], ["Processing", "monserrat44@gmail.com", "$837.00"],
    ["Success", "silas22@gmail.com", "$874.00"], ["Failed", "carmella@hotmail.com", "$721.00"],
  ], filterColumn: 1, filterPlaceholder: "Filter emails...", selectable: true, allowColumnSelection: true,
} } satisfies Meta<typeof DataTable>;
export default meta;
export const Default: StoryObj<typeof meta> = {
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">Examples</h3><Story /></section>],};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-2835", "Frame 2"]) };
