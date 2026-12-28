import { Button } from "./button";
import { Avatar, AvatarGroup } from "./avatar";
import Image from "next/image";
import { ShieldAlert, ChevronRight, ExternalLink } from "lucide-react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LoungeIcon } from "./icon";
import { Switch } from "./switch";
import { Item, ItemContent, ItemList, ItemRow } from "./item";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const avatars = [
  new URL("../dev/assets/forms/avatar.svg", import.meta.url).href,
  new URL("../dev/assets/forms/avatar-2.svg", import.meta.url).href,
  new URL("../dev/assets/forms/avatar-3.svg", import.meta.url).href,
];
const imageFiles = import.meta.glob<string>("../dev/assets/item-*.png", { eager: true, query: "?url", import: "default" });

const meta = {
  title: "Components/H–I/Item",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-4385", "Item · 컴포넌트 가이드"), docs: { description: { component: "아이콘·제목·보조 정보·우측 액션을 한 줄 목록 항목으로 묶습니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const samples = [
  ["default", "Default Variant", "Transparent background with no border."],
  ["outline", "Outline Variant", "Outlined style with a visible border."],
  ["muted", "Muted Variant", "Muted background for secondary content."],
] as const;
export const Default: Story = { render: () => <div className="grid w-full max-w-[31.9375rem] gap-6">{samples.map(([variant, title, description]) =>
  <Item key={variant} variant={variant}><LoungeIcon name="inbox" aria-hidden className="size-5 shrink-0" /><ItemContent title={title}>{description}</ItemContent></Item>)}</div> };

export const Sizes: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid max-w-md gap-2">{(["default","sm","xs"] as const).map((size,i) => <Item key={size} size={size}><LoungeIcon name="inbox" /><ItemContent title={["기본 크기","작은 크기","가장 작은 크기"][i]}>{["대부분의 화면에 적용하는 기본 크기입니다.","촘촘한 레이아웃에 적합한 작은 크기입니다.","가장 작은 크기입니다."][i]}</ItemContent></Item>)}</div>
  ),
};

export const Icon: StoryObj<typeof meta> = {
  render: () => (
    <Item className="max-w-[32rem]"><ShieldAlert aria-hidden className="size-5 shrink-0" /><ItemContent title="보안 알림">알 수 없는 기기에서 새 로그인이 감지됐습니다.</ItemContent><Button size="sm" variant="secondary" className="self-center">검토</Button></Item>
  ),
};

export const WithAvatar: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid max-w-[32rem] gap-4"><Item className="items-center"><Avatar name="Evil Rabbit" src={avatars[2]} /><ItemContent title="Evil Rabbit">5개월 전에 접속함</ItemContent><Button size="icon-sm" variant="secondary" aria-label="Evil Rabbit 추가"><LoungeIcon name="plus" /></Button></Item><Item className="items-center"><AvatarGroup label="팀원">{avatars.map((src, i) => <Avatar key={src} size="group" name={`팀원 ${i + 1}`} src={src} imageClassName="grayscale" />)}</AvatarGroup><ItemContent title="팀원이 없습니다">팀원을 프로젝트에 초대해 협업해 보세요.</ItemContent><Button size="sm" variant="secondary">초대</Button></Item></div>
  ),
};

export const ImageMedia: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid max-w-md gap-2">{[["미드나이트 시티 라이츠 · 일렉트릭 나이츠","네온 드림스","3:45"],["카페에서 나눈 이야기","모닝 브루","4:05"],["디지털 레인 · 바이너리 비츠","사이버 심포니","3:30"]].map(([song,artist,time],index) => <Item key={song} className="items-center"><Image src={imageFiles[`../dev/assets/item-album-${index + 1}.png`]} unoptimized width={40} height={40} alt="" className="size-10 shrink-0 rounded-sm object-cover" /><ItemContent title={song}>{artist}</ItemContent><span className="text-muted-foreground">{time}</span></Item>)}</div>
  ),
};

export const Group: StoryObj<typeof meta> = {
  render: () => (
    <div role="group" className="grid max-w-sm gap-4">{["shadcn","maxleiter","evilrabbit"].map((name, i) => <Item key={name} className="items-center"><Avatar name={name} src={avatars[i]} imageClassName={i < 2 ? "grayscale" : undefined} /><ItemContent title={name}>{name}@vercel.com</ItemContent><Button size="icon-sm" variant="ghost" aria-label={name+" 추가"}><LoungeIcon name="plus" /></Button></Item>)}</div>
  ),
};

export const Header: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid max-w-[560px] grid-cols-3 gap-4">{[["v0-1.5-sm","일상 작업과 UI 생성에 사용합니다."],["v0-1.5-lg","심층 사고 및 추론"],["v0-2.0-mini","누구나 사용할 수 있는 오픈소스 모델입니다."]].map(([title,desc], index) => <Item key={title} className="flex-col"><Image unoptimized src={imageFiles[`../dev/assets/item-model-${index + 1}.png`]} width={149} height={149} alt="" className="aspect-square w-full rounded" /><ItemContent title={title}>{desc}</ItemContent></Item>)}</div>
  ),
};

export const Link: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid max-w-md gap-2"><a href="#docs"><Item><ItemContent title="문서 보기">컴포넌트 사용을 시작하는 방법을 알아보세요.</ItemContent><ChevronRight aria-hidden className="size-5 self-center" /></Item></a><a href="https://ui.shadcn.com/" target="_blank" rel="noopener noreferrer"><Item><ItemContent title="외부 리소스">보안 속성을 적용해 새 탭에서 엽니다.</ItemContent><ExternalLink aria-hidden className="size-5 self-center" /></Item></a></div>
  ),
};

// 제휴카드·마이페이지·판매채널 화면에서 쓰는 형태
export const SettingRows: Story = { name: "설정 목록", render: () => <ItemList title="개인설정" className="w-full max-w-96"><ItemRow label="회원정보 변경" onClick={() => {}} /><ItemRow label="앱 버전" value="1.0.0" /><ItemRow label="문자" trailing={<Switch label="문자" hideLabel defaultChecked />} /></ItemList>, parameters: { design: figmaDesign(["8471-30", "설정 목록"]) } };
export const SettingRowsDivided: Story = { name: "설정 목록 · 구분선", render: () => <ItemList divided className="w-full max-w-96"><ItemRow label="이용약관" onClick={() => {}} /><ItemRow label="개인정보처리방침" onClick={() => {}} /></ItemList>, parameters: { design: figmaDesign(["8471-30", "설정 목록 · 구분선"]) } };

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-4487", "Flex"]) };
Sizes.parameters = { ...Sizes.parameters, design: figmaDesign(["5851-12576", "크기"]) };
Icon.parameters = { ...Icon.parameters, design: figmaDesign(["5851-12583", "아이콘"]) };
WithAvatar.parameters = { ...WithAvatar.parameters, design: figmaDesign(["5851-12605", "아바타"]) };
ImageMedia.parameters = { ...ImageMedia.parameters, design: figmaDesign(["5851-12611", "이미지"]) };
Group.parameters = { ...Group.parameters, design: figmaDesign(["5851-12618", "그룹"]) };
Header.parameters = { ...Header.parameters, design: figmaDesign(["5851-12625", "헤더"]) };
Link.parameters = { ...Link.parameters, design: figmaDesign(["5851-12632", "링크"]) };
