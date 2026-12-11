import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Clock2 } from "lucide-react";
import { useId, useState } from "react";
import { Button } from "./button";
import { Calendar } from "./calendar";
import { InputGroup } from "./input-group";
import { Label } from "./label";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/C/Calendar",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-1621", "Calendar · 컴포넌트 가이드"),
    docs: {
      description: {
        component: "월 단위 날짜 배치와 선택 가능한 날짜를 보여줍니다. 예시는 오늘을 2026-02-23으로 고정해 Figma와 같은 상태로 비교합니다.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const today = "2026-02-23";

export const Default: Story = {
  render: function Example() {
    const [date, setDate] = useState("2026-02-10");
    return <Calendar today={today} value={date} onChange={setDate} />;
  },
};

export const Range: Story = {
  render: function RangeExample() {
    const [range, setRange] = useState<{ from: string; to?: string }>({ from: "2026-02-09", to: "2026-02-13" });
    function select(date: string) {
      if (range.to || date < range.from) setRange({ from: date });
      else setRange({ from: range.from, to: date });
    }
    return <Calendar today={today} range={range} onChange={select} months={2} minimumWeeks={4} defaultMonth="2026-01-01" />;
  },
};

export const MonthAndYear: Story = {
  render: function MonthAndYearExample() {
    const [date, setDate] = useState("2026-02-10");
    return <Calendar today={today} value={date} onChange={setDate} captionLayout="dropdown" />;
  },
};

const presets = [["오늘", "2026-02-10"], ["내일", "2026-02-11"], ["3일 후", "2026-02-13"], ["1주 후", "2026-02-17"], ["2주 후", "2026-02-24"]] as const;

export const Presets: Story = {
  render: function PresetsExample() {
    const [value, setValue] = useState("2026-02-10");
    return <Calendar today={today} value={value} onChange={setValue} footer={
      <div className="-m-3 flex flex-wrap gap-2 rounded-b-lg bg-muted p-3">{presets.map(([label, date]) =>
        <Button key={label} size="xs" variant="secondary" className="min-w-[30%] flex-1" aria-pressed={value === date} onClick={() => setValue(date)}>{label}</Button>)}</div>
    } />;
  },
};

function TimeField({ label, defaultValue }: { label: string; defaultValue: string }) {
  const id = useId();
  return <div className="grid gap-2"><Label htmlFor={id}>{label}</Label>
    <InputGroup><Clock2 aria-hidden className="text-muted-foreground" /><input id={id} type="time" step={1} defaultValue={defaultValue} className="[&::-webkit-calendar-picker-indicator]:hidden" /></InputGroup></div>;
}

export const DateAndTime: Story = {
  render: function DateAndTimeExample() {
    const [value, setValue] = useState("2026-02-23");
    return <Calendar today={today} value={value} onChange={setValue} footer={<>
      <TimeField label="시작 시간" defaultValue="10:30:00" />
      <TimeField label="종료 시간" defaultValue="12:30:00" />
    </>} />;
  },
};

export const Booked: Story = {
  render: function BookedExample() {
    const [date, setDate] = useState("2026-02-09");
    const booked = Array.from({ length: 15 }, (_, i) => `2026-02-${String(12 + i).padStart(2, "0")}`);
    return <Calendar today={today} value={date} onChange={setDate} bookedDates={booked} minimumWeeks={4} />;
  },
};

export const CustomCellSize: Story = {
  render: function CustomCellExample() {
    const [range, setRange] = useState<{ from: string; to?: string }>({ from: "2026-02-07", to: "2026-02-17" });
    return <Calendar today={today} range={range} onChange={date => setRange(range.to || date < range.from ? { from: date } : { from: range.from, to: date })}
      captionLayout="dropdown" cellSize="large" dayNote={() => "$100"} minimumWeeks={4} />;
  },
};

export const WeekNumbers: Story = {
  render: function WeekNumbersExample() {
    const [value, setValue] = useState("2026-02-26");
    return <Calendar today={today} value={value} onChange={setValue} weekNumbers minimumWeeks={4} />;
  },
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5851-5764", "기본"]) };
Range.parameters = { ...Range.parameters, design: figmaDesign(["5851-5826", "날짜 범위 달력"]) };
MonthAndYear.parameters = { ...MonthAndYear.parameters, design: figmaDesign(["5851-5941", "월과 연도 선택"]) };
Presets.parameters = { ...Presets.parameters, design: figmaDesign(["5851-6003", "사전 설정"]) };
DateAndTime.parameters = { ...DateAndTime.parameters, design: figmaDesign(["5851-6065", "날짜와 시간 선택"]) };
Booked.parameters = { ...Booked.parameters, design: figmaDesign(["5851-6121", "예약된 날짜"]) };
CustomCellSize.parameters = { ...CustomCellSize.parameters, design: figmaDesign(["5851-6168", "사용자 지정 셀 크기"]) };
WeekNumbers.parameters = { ...WeekNumbers.parameters, design: figmaDesign(["5851-6221", "주차 표시"]) };
