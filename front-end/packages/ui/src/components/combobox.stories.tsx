import { Globe } from "lucide-react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn, userEvent, within } from "storybook/test";
import { Combobox } from "./combobox";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];
const meta = {
  title: "Components/C/Combobox", component: Combobox, tags: ["autodocs"],
  args: { label: "프레임워크 선택", items: frameworks },
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-2255", "Combobox · 컴포넌트 가이드") },
} satisfies Meta<typeof Combobox>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Opened: Story = { tags: ["open-state"], args: { label:"Select a framework", defaultOpen: true } };
export const Multiple: Story = { tags: ["open-state"], render: () => <Combobox label="프레임워크 선택" items={frameworks}
  multiple defaultValue={["Next.js", "SvelteKit"]} onChange={fn()} defaultOpen /> };
export const Grouped: Story = { tags: ["open-state"], args: {
  label: "시간대 선택", defaultOpen: true, defaultValue: "(GMT-5) 뉴욕", items: [
    { label: "아메리카", items: ["(GMT-5) 뉴욕", "(GMT-8) 로스앤젤레스", "(GMT-6) 시카고", "(GMT-5) 토론토", "(GMT-8) 밴쿠버"] },
    { label: "유럽", items: ["(GMT+0) 런던","(GMT+1) 파리","(GMT+1) 베를린","(GMT+1) 로마","(GMT+1) 마드리드"] },
    { label: "아시아·태평양", items: ["(GMT+9) 도쿄","(GMT+8) 상하이","(GMT+8) 싱가포르","(GMT+4) 두바이","(GMT+11) 시드니"] },
  ],
} };
export const Invalid: Story = { tags: ["open-state"], args: { label: "프레임워크 선택", invalid: true, defaultOpen: true } };
export const Disabled: Story = { args: { disabled: true } };
export const Clearable: Story = { tags: ["open-state"], args: { clearable: true, defaultOpen: true, defaultValue: "Next.js" } };
export const AutoHighlight: Story = { tags: ["open-state"], args: { autoHighlight: true, defaultOpen: true },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole("combobox");
    await userEvent.click(input);
    await userEvent.keyboard("{ArrowDown}");
  },
};

export const CustomItems: StoryObj<typeof meta> = { tags: ["open-state"],
  render: () => (
    <Combobox defaultOpen label="국가 선택…" items={["아르헨티나","호주","브라질","캐나다","중국"]} renderItem={country => <span className="grid"><strong>{country}</strong><small>{({호주:"오세아니아",아르헨티나:"남아메리카",브라질:"남아메리카",캐나다:"북아메리카",중국:"아시아"})[country]}({country})</small></span>} />
  ),
};

export const Popup: StoryObj<typeof meta> = { tags: ["open-state"],
  render: () => (
    <Combobox searchInPopup label="국가 선택" defaultOpen defaultValue="아르헨티나" items={["아르헨티나","호주","브라질","캐나다","중국","콜롬비아","이집트"]} />
  ),
};

export const InputGroup: StoryObj<typeof meta> = { tags: ["open-state"],
  render: () => (
    <Combobox {...Grouped.args} label="시간대 선택" items={Grouped.args?.items ?? []} leadingIcon={<Globe size={16} />} defaultOpen />
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Opened.parameters = { ...Opened.parameters, design: figmaDesign(["5843-2279", "Combobox"]) };
Multiple.parameters = { ...Multiple.parameters, design: figmaDesign(["5851-7574", "여러 항목"]) };
Grouped.parameters = { ...Grouped.parameters, design: figmaDesign(["5851-7589", "그룹 목록"]) };
Invalid.parameters = { ...Invalid.parameters, design: figmaDesign(["5851-7601", "오류 상태"]) };
Disabled.parameters = { ...Disabled.parameters, design: figmaDesign(["5851-7607", "비활성"]) };
Clearable.parameters = { ...Clearable.parameters, design: figmaDesign(["5851-7583", "초기화 버튼"]) };
AutoHighlight.parameters = { ...AutoHighlight.parameters, design: figmaDesign(["5851-7627", "자동 강조"]) };
CustomItems.parameters = { ...CustomItems.parameters, design: figmaDesign(["5851-7595", "사용자 지정 항목"]) };
Popup.parameters = { ...Popup.parameters, design: figmaDesign(["5851-7633", "팝업"]) };
InputGroup.parameters = { ...InputGroup.parameters, design: figmaDesign(["5851-7639", "입력 그룹"]) };
