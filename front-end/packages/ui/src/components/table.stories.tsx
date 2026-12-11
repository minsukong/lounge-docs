import { Ellipsis } from "lucide-react";
import { DropdownMenu } from "./dropdown-menu";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Table } from "./table";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const rows = [
  ["INV001", "Paid", "Credit Card", "$250.00"],
  ["INV002", "Pending", "PayPal", "$150.00"],
  ["INV003", "Unpaid", "Bank Transfer", "$350.00"],
];
const meta = {
  title: "Components/T/Table",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-7478", "Table · 컴포넌트 가이드"), docs: { description: { component: "제목·헤더·행·합계를 표시하며 좁은 곳에서는 가로 스크롤을 지원합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <div className="w-full max-w-[34.875rem]">
  <Table className="[&_tr>:last-child]:text-end">
    <caption>A list of your recent invoices.</caption>
    <colgroup><col className="w-[18%]" /><col className="w-[22%]" /><col className="w-[33%]" /><col className="w-[27%]" /></colgroup>
    <thead><tr>{["Invoice","Status","Method","Amount"].map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
    <tbody>{rows.map(([invoice,status,method,amount]) => <tr key={invoice}><td className="font-medium">{invoice}</td><td>{status}</td><td>{method}</td><td>{amount}</td></tr>)}</tbody>
    <tfoot><tr><td colSpan={3}>Total</td><td>$2,500.00</td></tr></tfoot>
  </Table>
</div> };

export const Actions: StoryObj<typeof meta> = {
  render: () => (
    <Table><thead><tr><th>상품</th><th>가격</th><th>동작 목록</th></tr></thead><tbody>{[["무선 마우스","$29.99"],["기계식 키보드","$129.99"],["USB-C 허브","$49.99"]].map(([product,price]) => <tr key={product}><td>{product}</td><td>{price}</td><td><DropdownMenu label={product + " 동작 목록"} trigger={<span className="grid size-8 place-items-center rounded-md hover:bg-muted"><Ellipsis aria-hidden className="size-4" /></span>} actions={[{label:"편집"},{label:"삭제",destructive:true}]} /></td></tr>)}</tbody></Table>
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-7502", "Table"]) };
Actions.parameters = { ...Actions.parameters, design: figmaDesign(["5851-16914", "동작 목록"]) };
