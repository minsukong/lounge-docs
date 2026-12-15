import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { Button } from "../components/button";
import { FloatingButton } from "../components/floating-button";
import { LoungeIcon } from "../components/icon";
import { Tabs } from "../components/tabs";
import { Toast } from "../components/toast";
import { OverlayExamples } from "./overlay-examples";

/**
 * 디자인 인터랙션 가이드가 없을 때 서비스 전체에 쓰는 공통 모션 검수 화면입니다.
 * 값은 packages/ui/src/motion.css의 --motion-* 변수, 지침은 docs/ai/ui.md '공통 인터랙션과 모션 값'.
 * Storybook 툴바나 OS의 '동작 줄이기'를 켜면 이동·확대 없이 바로 바뀌는지도 함께 확인합니다.
 */
const meta = {
  title: "검수/모션",
  tags: ["!autodocs"],
  parameters: { layout: "padded" },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const tokens = [
  ["--motion-duration-instant", "누름 피드백, 작은 팝업(Menu·Popover)"],
  ["--motion-duration-fast", "색 변화, 토스트, 탭 패널 전환, 닫힘"],
  ["--motion-duration-base", "모달·시트 열림, 탭 인디케이터, 펼침, 화면 진입"],
  ["--motion-duration-slow", "큰 면적 강조 전환(필요할 때만)"],
  ["--motion-easing-standard", "상태 변화(위치·크기·색)"],
  ["--motion-easing-enter", "나타남"],
  ["--motion-easing-exit", "사라짐"],
  ["--motion-press-scale", "pressable 누름 축소 비율"],
  ["--motion-screen-distance", "화면 진입 시 올라오는 거리"],
] as const;

function TokenTable() {
  const [values] = useState<Record<string, string>>(() => {
    if (typeof document === "undefined") return {};
    const style = getComputedStyle(document.documentElement);
    return Object.fromEntries(tokens.map(([name]) => [name, style.getPropertyValue(name).trim()]));
  });
  return (
    <table className="w-full text-sm">
      <thead><tr className="border-b text-start text-muted-foreground"><th className="py-2 text-start font-medium">변수</th><th className="py-2 text-start font-medium">값</th><th className="py-2 text-start font-medium">용도</th></tr></thead>
      <tbody>{tokens.map(([name, use]) => <tr key={name} className="border-b"><td className="py-2 pe-4 font-mono text-xs">{name}</td><td className="py-2 pe-4 font-mono text-xs">{values[name]}</td><td className="py-2">{use}</td></tr>)}</tbody>
    </table>
  );
}

/** 모션 변수와 용도 */
export const Tokens: Story = { name: "모션 값", render: () => <TokenTable /> };

/** Button은 shadcn 기본 눌림(1px 내려감), 그 밖에 누를 수 있는 카드·행·플로팅 버튼은 pressable(살짝 축소). 길게 눌러 확인합니다. */
export const Press: Story = {
  name: "누름 피드백",
  render: () => (
    <div className="grid gap-6">
      <section className="grid gap-2">
        <h2 className="text-sm font-medium text-muted-foreground">Button (shadcn 기본)</h2>
        <div className="flex flex-wrap gap-2"><Button>기본</Button><Button variant="secondary">테두리형</Button><Button variant="outline">보조</Button><Button disabled>비활성</Button></div>
      </section>
      <section className="grid gap-2">
        <h2 className="text-sm font-medium text-muted-foreground">카드 · 목록 행 (pressable)</h2>
        <button type="button" className="pressable grid gap-1 rounded-xl border bg-card p-4 text-start">
          <span className="text-base font-bold">누를 수 있는 카드</span>
          <span className="text-sm text-muted-foreground">카드 전체가 링크·버튼일 때</span>
        </button>
        <ul className="divide-y rounded-xl border">
          {["공지사항", "자주 묻는 질문", "1:1 문의"].map(label => (
            <li key={label}><button type="button" className="pressable flex w-full items-center justify-between px-4 py-3 text-start text-base active:bg-muted">{label}<LoungeIcon name="chevron-right" aria-hidden className="size-4 text-muted-foreground" /></button></li>
          ))}
        </ul>
        <button type="button" disabled className="pressable rounded-xl border p-4 text-start text-muted-foreground disabled:opacity-50">비활성 카드(줄어들지 않음)</button>
      </section>
      <section className="grid gap-2">
        <h2 className="text-sm font-medium text-muted-foreground">FloatingButton (pressable 내장)</h2>
        <div className="flex gap-2"><FloatingButton>퀵</FloatingButton><FloatingButton variant="outline" size="icon" aria-label="맨 위로"><LoungeIcon name="arrow-up-to-line" size={16} /></FloatingButton></div>
      </section>
    </div>
  ),
};

/** 선택 표시가 다음 탭으로 미끄러지고, 패널은 짧게 페이드인합니다. */
export const TabSwitch: Story = {
  name: "탭 이동",
  render: () => (
    <Tabs label="모션 탭 예시" fill items={["전체", "이용권", "라운지"].map(label => ({
      label,
      content: <div className="grid gap-2 rounded-xl border p-4"><p className="font-medium">{label} 패널</p><p className="text-muted-foreground">탭을 바꾸면 이 영역이 짧게 나타납니다.</p></div>,
    }))} />
  ),
};

function ScreenEnterDemo() {
  const [screen, setScreen] = useState(0);
  const titles = ["홈", "라운지 찾기", "이용권"];
  return (
    <div className="grid gap-3">
      <div className="flex gap-2">{titles.map((title, index) => <Button key={title} variant={index === screen ? "default" : "outline"} size="sm" onClick={() => setScreen(index)}>{title}</Button>)}</div>
      <div className="h-80 overflow-hidden rounded-xl border">
        <div className="border-b px-4 py-3 text-center font-bold">헤더(움직이지 않음)</div>
        <div key={screen} data-motion="screen-enter" className="grid gap-3 p-4">
          <p className="text-lg font-bold">{titles[screen]}</p>
          {[1, 2, 3].map(n => <div key={n} className="h-14 rounded-lg bg-muted" />)}
        </div>
      </div>
    </div>
  );
}

/** 링크·메뉴로 화면을 옮기면 본문(main)만 페이드와 함께 살짝 올라옵니다. AppLayout·AuthLayout main에 적용돼 있습니다. */
export const ScreenEnter: Story = { name: "화면 이동", render: () => <ScreenEnterDemo /> };

function ToastDemo() {
  const [message, setMessage] = useState("");
  return (
    <div className="flex gap-2">
      <Button onClick={() => setMessage("저장했습니다.")}>토스트 띄우기</Button>
      <Toast message={message} status="success" onDismiss={() => setMessage("")} duration={3000} />
    </div>
  );
}

/** 모달은 페이드+작은 확대, 시트·드로어는 열린 방향에서 들어오고, 토스트는 아래에서 올라옵니다. 닫힐 때는 더 짧게 빠집니다. */
export const Overlays: Story = {
  name: "모달 · 시트 · 토스트",
  render: () => <div className="grid gap-4"><OverlayExamples /><ToastDemo /></div>,
};
