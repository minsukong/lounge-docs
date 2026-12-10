import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { ReactNode } from "react";
import { ArrowUpRight, Bold } from "lucide-react";
import { Button } from "../components/button";
import { Checkbox } from "../components/checkbox";
import { IconButton } from "../components/icon-button";
import { Input } from "../components/input";
import { InputOTP } from "../components/input-otp";
import { NativeSelect } from "../components/native-select";
import { RadioGroup } from "../components/radio-group";
import { Switch } from "../components/switch";
import { Textarea } from "../components/textarea";
import { Toggle } from "../components/toggle-group";

/**
 * Figma Component Set의 상태 격자(Variant × State)를 그대로 펼쳐 보는 검수용 화면입니다.
 * hover·focus는 storybook-addon-pseudo-states로 칸마다 고정합니다.
 */
const meta = {
  title: "검수/상태 매트릭스",
  tags: ["!autodocs"],
  parameters: { layout: "padded", pseudo: { hover: [".state-hover", ".state-hover *"], focus: [".state-focus", ".state-focus *"], focusVisible: [".state-focus", ".state-focus *"], focusWithin: [".state-focus", ".state-focus *"] } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

type State = "default" | "hover" | "focus" | "disabled" | "invalid";
const stateLabel: Record<State, string> = { default: "Default", hover: "Hover", focus: "Focus", disabled: "Disabled", invalid: "Destructive" };

/** 행은 Variant, 열은 State인 표입니다. cell은 해당 칸에 그릴 요소를 돌려줍니다. */
function Matrix<Row extends string>({ rows, states, cell }: { rows: readonly Row[]; states: readonly State[]; cell: (row: Row, state: State) => ReactNode }) {
  return (
    <table className="border-separate border-spacing-x-6 border-spacing-y-3 text-sm">
      <thead><tr><th className="text-start font-medium text-muted-foreground">Variant</th>{states.map(state => <th key={state} className="text-start font-medium text-muted-foreground">{stateLabel[state]}</th>)}</tr></thead>
      <tbody>{rows.map(row => <tr key={row}><th className="text-start font-medium">{row}</th>{states.map(state => <td key={state}>{cell(row, state)}</td>)}</tr>)}</tbody>
    </table>
  );
}

/** 상태에 맞는 클래스와 속성입니다. hover·focus는 pseudo-states 선택자로 고정됩니다. */
const stateProps = (state: State) => ({
  className: state === "hover" ? "state-hover" : state === "focus" ? "state-focus" : undefined,
  disabled: state === "disabled" || undefined,
  "aria-invalid": state === "invalid" || undefined,
});

const buttonVariants = { Primary: "default", Secondary: "secondary", Third: "outline", Ghost: "ghost", Destructive: "destructive", Link: "link" } as const;
const buttonSizes = { "Extra small": "xs", Small: "sm", Default: "default", Large: "lg" } as const;
const pressStates = ["default", "hover", "focus", "disabled"] as const;

export const Buttons: Story = {
  name: "Button · Variant × State",
  render: () => <Matrix rows={Object.keys(buttonVariants) as (keyof typeof buttonVariants)[]} states={pressStates}
    cell={(row, state) => <Button variant={buttonVariants[row]} {...stateProps(state)}>버튼</Button>} />,
};

export const ButtonSizes: Story = {
  name: "Button · Size × State",
  render: () => <Matrix rows={Object.keys(buttonSizes) as (keyof typeof buttonSizes)[]} states={pressStates}
    cell={(row, state) => <Button size={buttonSizes[row]} {...stateProps(state)}>버튼</Button>} />,
};

export const IconButtons: Story = {
  name: "Icon Button · Variant × State",
  render: () => <Matrix rows={["Primary", "Secondary", "Third", "Ghost", "Destructive"] as const} states={pressStates}
    cell={(row, state) => <IconButton label={row + " 바로가기"} variant={buttonVariants[row]} {...stateProps(state)}><ArrowUpRight aria-hidden /></IconButton>} />,
};

const fieldStates = ["default", "focus", "invalid", "disabled"] as const;

export const Fields: Story = {
  name: "Input · Textarea · Native Select × State",
  render: () => <Matrix rows={["Input 빈 값", "Input 입력됨", "Textarea", "Native Select"] as const} states={fieldStates}
    cell={(row, state) => {
      const props = stateProps(state);
      if (row === "Textarea") return <Textarea aria-label={row} placeholder="내용을 입력해 주세요." {...props} />;
      if (row === "Native Select") return <NativeSelect aria-label={row} {...props}><option>선택</option></NativeSelect>;
      return <Input aria-label={row} placeholder="입력란" defaultValue={row === "Input 입력됨" ? "입력한 값" : undefined} {...props} />;
    }} />,
};

export const Choices: Story = {
  name: "Checkbox · Radio · Switch × State",
  render: () => <Matrix rows={["Checkbox 꺼짐", "Checkbox 켜짐", "Radio", "Switch 꺼짐", "Switch 켜짐"] as const} states={fieldStates}
    cell={(row, state) => {
      const { className, disabled } = stateProps(state);
      const invalid = state === "invalid";
      const name = row + " " + stateLabel[state];
      if (row.startsWith("Checkbox")) return <span className={className}><Checkbox aria-label={name} defaultChecked={row.endsWith("켜짐")} disabled={disabled} aria-invalid={invalid || undefined} /></span>;
      if (row === "Radio") return <span className={className}><RadioGroup label={name} hideLabel defaultValue="선택" disabled={disabled} invalid={invalid} options={[{ label: "선택", value: "선택" }, { label: "선택 안 함", value: "선택 안 함" }]} /></span>;
      return <span className={className}><Switch label="알림" defaultChecked={row.endsWith("켜짐")} disabled={disabled} invalid={invalid} /></span>;
    }} />,
};

export const Toggles: Story = {
  name: "Toggle · Variant × State",
  render: () => <Matrix rows={["Outline 꺼짐", "Outline 켜짐", "Ghost 꺼짐", "Ghost 켜짐"] as const} states={pressStates}
    cell={(row, state) => <Toggle variant={row.startsWith("Ghost") ? "ghost" : "outline"} defaultPressed={row.endsWith("켜짐")} aria-label={"굵게 " + row}
      className={stateProps(state).className} disabled={state === "disabled"}><Bold aria-hidden /></Toggle>} />,
};

export const OtpSlots: Story = {
  name: "Input OTP · PIN Slot × State",
  render: () => <Matrix rows={["Input OTP", "PIN Slot"] as const} states={["default", "focus", "invalid", "disabled"] as const}
    cell={(row, state) => <span className={stateProps(state).className}>
      <InputOTP mask={row === "PIN Slot"} length={4} groupSize={4} label={row + " " + stateLabel[state]} defaultValue={state === "default" ? "" : "12"}
        invalid={state === "invalid"} disabled={state === "disabled"} />
    </span>} />,
};
