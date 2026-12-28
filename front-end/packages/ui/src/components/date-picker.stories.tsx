import { useId, useState, type ReactNode } from "react";
import { Popover } from "@base-ui/react/popover";
import { CalendarDays, Info } from "lucide-react";
import { Button } from "./button";
import { Calendar } from "./calendar";
import { InputGroup } from "./input-group";
import { Label } from "./label";
import { cn } from "../lib/utils";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";
import { DatePicker } from "./date-picker";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/D–F/Date Picker", component: DatePicker, tags: ["autodocs"],
  args: { label: "날짜", placeholder: "날짜 선택", defaultMonth: "2026-02-10", locale: "ko-KR" },
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-2902", "Date Picker · 컴포넌트 가이드") },
} satisfies Meta<typeof DatePicker>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Opened: Story = { tags: ["open-state"], args: { defaultOpen: true, locale:"en-US", label:"Date", placeholder:"Pick a date" } };
export const Range: Story = { tags: ["open-state"], args: {
  mode: "range", label: "날짜 범위 선택", placeholder: "기간 선택", locale: "ko-KR",
  defaultRange: { from: "2026-01-20", to: "2026-02-09" }, name: "from", endName: "to",
  defaultOpen: true, onRangeChange: fn(),
} };
export const DateAndTime: Story = { tags: ["open-state"], args: {
  mode: "date-time", label: "날짜", placeholder: "날짜 선택", defaultTime: "10:30:00",
  locale: "ko-KR", timeName: "time", defaultOpen: true, onTimeChange: fn(),
} };
export const Birthday: Story = { tags: ["open-state"], args: {
  captionLayout: "dropdown", label: "날짜", placeholder: "날짜 선택", defaultMonth:"2026-05-01", locale: "ko-KR",
  min: "1900-01-01", defaultOpen: true,
} };

const formatKo = (date: string) => new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(new Date(date + "T00:00:00Z"));

/** 입력창 끝의 아이콘 버튼으로 달력을 여는 조합 예시. */
function CalendarField({ label, text, onText, icon, iconLabel, date, onDate, hint, className, dropdown }: {
  label: string; text: string; onText: (text: string) => void; icon: ReactNode; iconLabel: string;
  date: string; onDate: (date: string) => void; hint?: ReactNode; className?: string; dropdown?: boolean;
}) {
  const id = useId();
  const hintId = useId();
  const [open, setOpen] = useState(true);
  return <div className={cn("grid gap-2", className)}>
    <Label htmlFor={id}>{label}</Label>
    <InputGroup>
      <input id={id} value={text} aria-describedby={hint ? hintId : undefined} onChange={event => onText(event.currentTarget.value)} />
      <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Trigger render={<Button type="button" variant="ghost" size="icon-xs" aria-label={iconLabel} className="text-muted-foreground data-popup-open:bg-transparent" />}>{icon}</Popover.Trigger>
        <Popover.Portal><Popover.Positioner align="end" sideOffset={8} alignOffset={-10} className="z-50">
          <Popover.Popup className="tlds-popup block! min-w-0! border-0! bg-transparent! p-0! shadow-none!">
            <Calendar today="2026-02-23" value={date} defaultMonth={date.slice(0, 8) + "01"} minimumWeeks={5} captionLayout={dropdown ? "dropdown" : "label"} onChange={next => { onDate(next); setOpen(false); }} />
          </Popover.Popup>
        </Popover.Positioner></Popover.Portal>
      </Popover.Root>
    </InputGroup>
    {hint && <p id={hintId} className="text-sm text-muted-foreground">{hint}</p>}
  </div>;
}

export const InputDate: StoryObj<typeof meta> = { tags: ["open-state"],
  render: function InputDateExample() {
    const [date, setDate] = useState("2026-02-01");
    const [text, setText] = useState(formatKo("2026-02-01"));
    return <CalendarField className="w-52" label="구독 날짜" text={text} onText={setText} date={date}
      onDate={next => { setDate(next); setText(formatKo(next)); }} icon={<Info aria-hidden />} iconLabel="달력 열기" />;
  },
};

export const NaturalLanguagePicker: StoryObj<typeof meta> = { tags: ["open-state"],
  render: function RelativeDateExample() {
    const [phrase, setPhrase] = useState("2일 후");
    const [date, setDate] = useState("2026-05-15");
    return <CalendarField dropdown className="max-w-xs" label="일정 날짜" text={phrase} date={date}
      onText={next => {
        setPhrase(next);
        const days = /^(\d{1,3})일 후$/.exec(next);
        if (days) setDate(new Date(Date.UTC(2026, 4, 13 + Number(days[1]))).toISOString().slice(0, 10));
      }}
      onDate={next => { setDate(next); setPhrase(formatKo(next)); }}
      icon={<CalendarDays aria-hidden />} iconLabel="달력에서 선택" hint={<>게시물이 {formatKo(date)}에 공개됩니다.</>} />;
  },
};

// 제휴카드·마이페이지·판매채널 화면에서 쓰는 형태
export const FieldAppearance: Story = { name: "입력칸 모양", args: { appearance: "field", defaultValue: "2026-12-16", "aria-label": "시작일" }, parameters: { design: figmaDesign(["8475-563", "입력칸 모양"]) } };

// Figma 원본 프레임 연결(Storybook Design 탭)
Opened.parameters = { ...Opened.parameters, design: figmaDesign(["5843-2926", "Group"]) };
Range.parameters = { ...Range.parameters, design: figmaDesign(["5851-9618", "범위 선택"]) };
DateAndTime.parameters = { ...DateAndTime.parameters, design: figmaDesign(["5851-9833", "시간 선택"]) };
Birthday.parameters = { ...Birthday.parameters, design: figmaDesign(["5851-9723", "생년월일"]) };
InputDate.parameters = { ...InputDate.parameters, design: figmaDesign(["5851-9774", "입력창"]) };
NaturalLanguagePicker.parameters = { ...NaturalLanguagePicker.parameters, design: figmaDesign(["5851-9904", "자연어 날짜 입력"]) };
