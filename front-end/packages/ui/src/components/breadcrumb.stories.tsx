import { ChevronDown } from "lucide-react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Link from "next/link";
import { DropdownMenu } from "./dropdown-menu";
import { Breadcrumb } from "./breadcrumb";
import { figmaDesign, figmaFrame } from "../dev/figma-design";
const meta = { title: "Components/B/Breadcrumb", component: Breadcrumb, tags: ["autodocs"], args: { items: [{ label: "홈", href: "#home" }, { label: "컴포넌트", href: "#components" }, { label: "경로 탐색", href: "#breadcrumb", current: true }] },
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-1275", "Breadcrumb · 컴포넌트 가이드") },
} satisfies Meta<typeof Breadcrumb>;
export default meta;
export const Default: StoryObj<typeof meta> = { args: { items: [{label:"Home",href:"#home"},{label:"Components",href:"#components"},{label:"Breadcrumb",href:"#breadcrumb",current:true}] } };
export const Dot: StoryObj<typeof meta> = { args: { separator: "dot" } };


export const Collapsed: StoryObj<typeof meta> = { args: { collapse: true, items: [
  { label: "홈", href: "#home" }, { label: "디자인 시스템", href: "#system" },
  { label: "컴포넌트", href: "#components" }, { label: "경로 탐색", href: "#breadcrumb", current: true },
] } };


export const LinkComponent: StoryObj<typeof meta> = { args: { renderLink: item => <Link href={item.href} aria-current={item.current ? "page" : undefined}>{item.label}</Link> } };
export const Dropdown: StoryObj<typeof meta> = { args: { renderLink: item => item.label === "컴포넌트" ? <DropdownMenu label={item.label} trigger={<span className="flex items-center gap-1 rounded-md px-1 hover:text-foreground">{item.label}<ChevronDown aria-hidden className="size-3.5" /></span>} actions={[{ label: "문서" }, { label: "테마" }, { label: "깃허브" }]} /> : <a href={item.href} aria-current={item.current ? "page" : undefined}>{item.label}</a> } };

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-1331", "Breadcrumb"]) };
Dot.parameters = { ...Dot.parameters, design: figmaDesign(["5851-4798", "사용자 지정 구분선"]) };
Collapsed.parameters = { ...Collapsed.parameters, design: figmaDesign(["5851-4816", "접힌 상태"]) };
LinkComponent.parameters = { ...LinkComponent.parameters, design: figmaDesign(["5851-4827", "링크 컴포넌트"]) };
Dropdown.parameters = { ...Dropdown.parameters, design: figmaDesign(["5851-4807", "드롭다운"]) };
