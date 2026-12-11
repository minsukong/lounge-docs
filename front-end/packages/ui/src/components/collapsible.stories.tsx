import { useId } from "react";
import { Collapsible as Primitive } from "@base-ui/react/collapsible";
import { Tabs } from "@base-ui/react/tabs";
import { ChevronRight, File, Maximize } from "lucide-react";
import { Input } from "./input";
import { cn } from "../lib/utils";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Collapsible } from "./collapsible";
import { Button } from "./button";
import { figmaDesign, figmaFrame } from "../dev/figma-design";
const meta = { title: "Components/C/Collapsible", component: Collapsible, args: { label: "Product details", children: <><p>This panel can be expanded or collapsed to reveal additional content.</p><Button className="w-fit" size="xs">Learn More</Button></> }, tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-2203", "Collapsible · 컴포넌트 가이드") },
} satisfies Meta<typeof Collapsible>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
export const Expanded: StoryObj<typeof meta> = { args: { defaultOpen: true } };

function RadiusPanel({ defaultOpen }: { defaultOpen?: boolean }) {
  const titleId = useId();
  const field = (label: string) => <Input key={label} aria-label={label} defaultValue="0" inputMode="numeric" />;
  return (
    <Primitive.Root defaultOpen={defaultOpen} className="group grid w-80 gap-3 rounded-xl border bg-card p-3 text-card-foreground" aria-labelledby={titleId}>
      <div className="grid gap-1"><h3 id={titleId} className="text-base font-medium">모서리 반경</h3><p className="text-sm text-muted-foreground">요소의 모서리 반경을 설정합니다.</p></div>
      <div className="grid grid-cols-[1fr_1fr_auto] gap-2">
        {field("왼쪽 위")}{field("오른쪽 위")}
        <Primitive.Trigger render={<Button variant="secondary" size="icon" aria-label="모서리별로 설정" />}><Maximize aria-hidden /></Primitive.Trigger>
        <Primitive.Panel className="col-span-2 grid grid-cols-2 gap-2">{field("왼쪽 아래")}{field("오른쪽 아래")}</Primitive.Panel>
      </div>
    </Primitive.Root>
  );
}

export const SettingsPanel: StoryObj<typeof meta> = {
  render: () => <div className="flex flex-wrap items-start gap-4"><RadiusPanel /><RadiusPanel defaultOpen /></div>,
};

const folders = ["컴포넌트", "lib", "hooks", "types", "public"];
const files = ["app.tsx", "layout.tsx", "globals.css", "package.json", "tsconfig.json", "README.json", ".gitignore"];
const row = "flex h-10 w-full items-center gap-2 rounded-md px-2.5 text-start text-sm hover:bg-muted [&_svg]:size-4 [&_svg]:shrink-0";

function Tree({ bordered }: { bordered?: boolean }) {
  return (
    <ul className={cn("grid", bordered && "ms-2.5 border-s border-border ps-1")}>
      {folders.map(folder => <li key={folder}>
        <Primitive.Root className="group">
          <Primitive.Trigger className={row}><ChevronRight aria-hidden className="text-muted-foreground transition-transform group-data-open:rotate-90" />{folder}</Primitive.Trigger>
          <Primitive.Panel data-motion="disclosure"><ul className="ms-5 grid border-s border-border ps-1"><li className={row}><File aria-hidden />index.ts</li></ul></Primitive.Panel>
        </Primitive.Root>
      </li>)}
      {files.map(file => <li key={file} className={row}><File aria-hidden />{file}</li>)}
    </ul>
  );
}

export const FileTree: StoryObj<typeof meta> = {
  render: () => (
    <Tabs.Root defaultValue="explorer" className="grid w-44 gap-3 rounded-xl border bg-card p-2 text-card-foreground">
      <Tabs.List aria-label="파일 보기 방식" className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
        {[["explorer", "탐색기"], ["bordered", "테두리형"]].map(([value, label]) =>
          <Tabs.Tab key={value} value={value} className="h-8 rounded-md text-sm text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring data-active:bg-primary data-active:text-primary-foreground">{label}</Tabs.Tab>)}
      </Tabs.List>
      <Tabs.Panel value="explorer"><Tree /></Tabs.Panel>
      <Tabs.Panel value="bordered"><Tree bordered /></Tabs.Panel>
    </Tabs.Root>
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Expanded.parameters = { ...Expanded.parameters, design: figmaDesign(["5843-2227", "Basic"]) };
SettingsPanel.parameters = { ...SettingsPanel.parameters, design: figmaDesign(["5851-7529", "설정 패널"]) };
FileTree.parameters = { ...FileTree.parameters, design: figmaDesign(["5851-7551", "파일 구조"]) };
