import { NativeSelect } from "./native-select";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Pagination } from "./pagination";
import { useState } from "react";
import { figmaDesign } from "../dev/figma-design";

const meta = {
  title: "Components/P–R/Pagination",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "하나의 목록을 여러 페이지로 나눠 직접 이동할 때 사용합니다.",
      },
    },
  },
} satisfies Meta;
export default meta;
function Example() {
  const [page, setPage] = useState(2);
  return <Pagination page={page} pages={5} onChange={setPage} />;
}
export const Default: StoryObj<typeof meta> = {
  render: () => <Example />,
};

export const IconsOnly: StoryObj<typeof meta> = {
  render: function IconsOnlyExample() {
    const [page,setPage]=useState(1);
    const [perPage,setPerPage]=useState(25);
    const pages=Math.ceil(100/perPage);
    return <div className="flex items-center gap-4"><label className="flex items-center gap-2">페이지당 행 수<NativeSelect value={perPage} onChange={event=> {setPerPage(Number(event.target.value));setPage(1);}}>{[10,25,50].map(size=><option key={size}>{size}</option>)}</NativeSelect></label><output>{page} / {pages}</output><Pagination iconsOnly page={page} pages={pages} onChange={setPage} /></div>;
  },
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-5587", "Pagination content"]) };
IconsOnly.parameters = { ...IconsOnly.parameters, design: figmaDesign(["5851-14952", "아이콘만 표시"]) };
