import { Check, ChevronDown, Copy, Share, Trash, TriangleAlert, UserRoundX, VolumeOff } from "lucide-react";
import { Input } from "./input";
import { InputGroup } from "./input-group";
import { DropdownMenu } from "./dropdown-menu";
import { NativeSelect } from "./native-select";
import { Popover } from "./popover";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LoungeIcon } from "./icon";
import { useState } from "react";
import { Button } from "./button";
import { ButtonGroup } from "./button-group";
import { figmaDesign, figmaFrame } from "../dev/figma-design";
const meta = { title: "Components/B/Button Group", component: ButtonGroup, tags: ["autodocs"], args: { orientation: "vertical" },
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-1456", "Button Group · 컴포넌트 가이드") },
} satisfies Meta<typeof ButtonGroup>;
export default meta;
export const Default: StoryObj<typeof meta> = {
  render: function Example(args) {
    const [zoom, setZoom] = useState(100);
    return <><ButtonGroup {...args} aria-label="확대·축소">
      <Button variant="secondary" size="icon" aria-label="확대" disabled={zoom >= 200} onClick={() => setZoom(zoom + 10)}><LoungeIcon name="plus" /></Button>
      <Button variant="secondary" size="icon" aria-label="축소" disabled={zoom <= 50} onClick={() => setZoom(zoom - 10)}><LoungeIcon name="minus" /></Button>
    </ButtonGroup><output className="sr-only">{zoom}%</output></>;
  },
};
export const Horizontal: StoryObj<typeof meta> = { ...Default, args: { orientation: "horizontal" } };

export const Sizes: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid justify-items-start gap-4">{(["sm","default","lg"] as const).map((size,index) => <ButtonGroup key={size}><Button size={size} variant="outline">{["작은 크기","기본","큰 크기"][index]}</Button><Button size={size} variant="outline">버튼</Button><Button size={size} variant="outline">그룹</Button><Button size={({ sm: "icon-sm", default: "icon", lg: "icon-lg" } as const)[size]} variant="outline" aria-label="추가"><LoungeIcon name="plus" /></Button></ButtonGroup>)}</div>
  ),
};

export const Nested: StoryObj<typeof meta> = {
  render: () => (
    <ButtonGroup><Button variant="outline" aria-label="추가"><LoungeIcon name="plus" /></Button><ButtonGroup><Button variant="outline">메시지 보내기</Button><Button variant="outline" aria-label="정보"><LoungeIcon name="info" /></Button></ButtonGroup></ButtonGroup>
  ),
};

export const Separator: StoryObj<typeof meta> = {
  render: () => (
    <ButtonGroup className="divide-x"><Button variant="secondary" size="xs">복사</Button><Button variant="secondary" size="xs">붙여넣기</Button></ButtonGroup>
  ),
};

export const Split: StoryObj<typeof meta> = {
  render: () => (
    <ButtonGroup><Button>버튼</Button><Button aria-label="추가"><LoungeIcon name="plus" /></Button></ButtonGroup>
  ),
};

export const WithInput: StoryObj<typeof meta> = {
  render: () => (
    <ButtonGroup><Input type="search" aria-label="검색" placeholder="검색…" /><Button variant="outline" aria-label="검색"><LoungeIcon name="search" /></Button></ButtonGroup>
  ),
};

export const WithInputGroup: StoryObj<typeof meta> = {
  render: () => (
    <ButtonGroup><Button variant="outline" aria-label="추가"><LoungeIcon name="plus" /></Button><InputGroup><input aria-label="메시지" placeholder="메시지 보내기" /><LoungeIcon name="info" /></InputGroup></ButtonGroup>
  ),
};

export const Dropdown: StoryObj<typeof meta> = { tags: ["open-state"],
  render: () => (
    <ButtonGroup><Button variant="outline">팔로우</Button><DropdownMenu defaultOpen label="더보기" icon={<ChevronDown />} actions={[
      {label:"대화 알림 끄기",icon:<VolumeOff />},{label:"읽음으로 표시",icon:<Check />},{label:"대화 신고",icon:<TriangleAlert />},{label:"사용자 차단",icon:<UserRoundX />},
      {label:"대화 공유",icon:<Share />,separatorBefore:true},{label:"대화 복사",icon:<Copy />},
      {label:"대화 삭제",icon:<Trash />,destructive:true,separatorBefore:true}]} /></ButtonGroup>
  ),
};

export const Select: StoryObj<typeof meta> = {
  render: () => (
    <ButtonGroup><NativeSelect aria-label="통화"><option>$</option><option>₩</option></NativeSelect><Input aria-label="금액" type="number" defaultValue="10.00" /><Button aria-label="계속"><LoungeIcon name="arrow-right" /></Button></ButtonGroup>
  ),
};

export const WithPopover: StoryObj<typeof meta> = { tags: ["open-state"],
  render: () => (
    <ButtonGroup><Button variant="outline"><LoungeIcon name="bot" />Copilot</Button><Popover defaultOpen label="더보기" icon={<ChevronDown />} title="Copilot으로 새 작업 시작" description="자연어로 작업을 설명해 주세요."><textarea aria-label="작업" placeholder="다음 작업이 필요해요…" /><p>Copilot이 검토할 수 있도록 풀 리퀘스트를 엽니다.</p></Popover></ButtonGroup>
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-1530", "Frame 29"]) };
Sizes.parameters = { ...Sizes.parameters, design: figmaDesign(["5851-5243", "크기"]) };
Nested.parameters = { ...Nested.parameters, design: figmaDesign(["5851-5262", "중첩 구성"]) };
Separator.parameters = { ...Separator.parameters, design: figmaDesign(["5851-5268", "구분선"]) };
Split.parameters = { ...Split.parameters, design: figmaDesign(["5851-5275", "분할"]) };
WithInput.parameters = { ...WithInput.parameters, design: figmaDesign(["5851-5282", "입력창"]) };
WithInputGroup.parameters = { ...WithInputGroup.parameters, design: figmaDesign(["5851-5288", "입력 그룹"]) };
Dropdown.parameters = { ...Dropdown.parameters, design: figmaDesign(["5851-5294", "드롭다운 메뉴"]) };
Select.parameters = { ...Select.parameters, design: figmaDesign(["5851-5312", "선택창"]) };
WithPopover.parameters = { ...WithPopover.parameters, design: figmaDesign(["5851-5320", "팝오버"]) };
