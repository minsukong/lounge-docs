import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { Button } from "./button";
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription, DialogClose } from "./dialog";
import { NativeSelect } from "./native-select";
import { Questionnaire } from "./questionnaire";
import { userEvent, within } from "storybook/test";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

function Example() {
  const [answer, setAnswer] = useState("");
  return <div className="w-full max-w-[27.875rem]">
    <Questionnaire multiple shortcuts submitLabel="Share context" questions={[{
      id: "context", label: "What context should the agent inspect?",
      description: "Select every source that may affect the implementation.",
      choices: ["Relevant source files", "Existing tests", "Architecture documentation", "Recent commit history"],
      defaultSelected: ["Existing tests"], required: true,
    }]} onSubmit={answers => setAnswer(answers.context.join(", "))} />
    <output className="text-sm">{answer}</output>
  </div>;
}
const meta = {
  title: "Components/P–R/Questionnaire",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-5928", "Questionnaire · 컴포넌트 가이드"), docs: { description: { component: "질문에 대한 선택지와 응답 제출을 묶습니다. 포커스가 문항 안에 있으면 표시한 문자로 옵션을 선택할 수 있습니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <Example /> };

export const FreeformAnswer: Story = {
  name: "자유 서술형 답변",
  render: function FreeformAnswerExample() {
    const [answer, setAnswer] = useState("");
    return <div className="grid w-full max-w-[27.875rem] gap-3">
      <Questionnaire shortcuts submitLabel="이 방법 사용" questions={[{
        id: "strategy",
        label: "에이전트가 이 작업을 어떻게 진행해야 하나요?",
        description: "전략을 고르거나 더 구체적인 지시를 입력해 주세요.",
        choices: ["안전한 최소 범위의 변경을 적용합니다.", "한 번에 한 모듈씩 개선합니다.", "구현 전체 교체"],
        defaultSelected: ["안전한 최소 범위의 변경을 적용합니다."],
        required: true,
        freeform: { label: "다른 방법", placeholder: "다른 방법을 설명해 주세요…" },
      }]} onSubmit={answers => setAnswer(String(answers.strategy))} />
      {answer && <output className="text-sm">선택한 방법 · {answer}</output>}
    </div>;
  },
};

const examples = {
  ExplicitSkip: {"label":"어떤 종류의 변경인가요?","description":"작업에 가장 알맞은 분류를 선택해 주세요.","choices":["새 기능","오류 수정","리팩터링"]},
  Shortcuts: {"label":"에이전트가 다음으로 무엇을 해야 하나요?","description":"표시된 단축키를 사용하거나 키보드로 탐색할 수 있습니다.","choices":["구현 확인","관련 테스트 실행","수정안 준비"]},
  CustomValidation: {"label":"답변에 어느 정도의 상세 정보가 필요한가요?","description":"답변의 상세 수준을 선택해 주세요.","choices":["간단한 요약","전체 답변"]},
  Controlled: {"label":"에이전트가 무엇을 변경할 수 있나요?","description":"Questionnaire가 이동하는 동안 상위 화면이 현재 체크포인트를 저장합니다.","choices":["대상 컴포넌트만","컴포넌트와 관련 테스트","전체 기능 영역"]},
  Resume: {"label":"마이그레이션 결과를 어떻게 검증하나요?","description":"이 항목들은 이전 세션에서 선택했습니다.","choices":["마이그레이션 테스트 실행","타입 검사 실행","주요 동작을 수동으로 확인합니다."]},
  ConditionalItems: {"label":"에이전트를 어디에서 실행할까요?","description":"클라우드에서 실행할 때는 실행 환경 질문이 추가됩니다.","choices":["로컬 작업 공간","클라우드 작업 공간"]},
  NavigationState: {"label":"에이전트가 무엇을 수정할 수 있나요?","description":"답변을 선택하면 다음 단계로 이동할 수 있습니다.","choices":["프로젝트 파일","프로젝트 파일 및 테스트","파일, 테스트 및 설정"]},
  CustomProgress: {"label":"변경 범위가 얼마나 큰가요?","choices":["작은 수정","기능 단위 변경","여러 패키지에 걸친 변경"]},
  AnimatedItems: {"label":"에이전트가 무엇을 해야 하나요?","description":"이번에 실행할 작업을 선택해 주세요.","choices":["요청한 변경 구현","현재 동작 디버깅","구현 검토"]},
  Card: {"label":"에이전트가 어떤 작업을 해야 하나요?","description":"다음에 진행할 작업을 선택해 주세요.","choices":["실패한 테스트 수정","데이터 계층 개선","연동 가이드 업데이트"]},
  Dialog: {"label":"어떤 파일이 작업 범위에 있나요?","description":"에이전트가 작업 공간에서 변경할 수 있는 범위를 선택해 주세요.","choices":["컴포넌트만","전체 기능 디렉터리","관련 작업 공간 파일"]},
} as const;

function SurveyExample({ mode }: { mode: keyof typeof examples }) {
  const [numeric, setNumeric] = useState(false);
  const initialStep = mode === "Resume" ? 1 : 0;
  const [step, setStep] = useState(initialStep);
  const [answers, setAnswers] = useState<Record<number, string[]>>(mode === "Resume" ? {1: examples.Resume.choices.slice(0,2)} : {});
  const [error, setError] = useState("");
  const [reset, setReset] = useState(0);
  const [selected, setSelected] = useState(false);
  const steps: (keyof typeof examples)[] = mode === "Resume" ? ["Controlled","Resume","Card"] : [mode];
  if (mode !== "Resume" && mode !== "Shortcuts") {
    if (mode === "ConditionalItems" && answers[0]?.includes("클라우드 작업 공간")) steps.push("Dialog");
    steps.push("NavigationState");
    if (["ExplicitSkip","Controlled","AnimatedItems","CustomProgress"].includes(mode)) steps.push("Card");
    if (mode === "CustomProgress") steps.push("CustomValidation");
  }
  function move(next: number) {
    setStep(next); setError(""); setSelected(Boolean(answers[next]?.length));
  }
  if (step >= steps.length) return <div className="grid gap-3"><output>{Object.values(answers).flat().join(" · ") || "응답 완료"}</output><Button variant="outline" onClick={() => { setAnswers({}); move(0); }}>다시 시작</Button></div>;
  const current = examples[steps[step]];
  const question = {id:"answer", label:current.label, description:"description" in current ? current.description : undefined, choices:[...current.choices], defaultSelected:answers[step], required:mode !== "ExplicitSkip"};
  const progress = mode === "CustomProgress" ? "체크포인트" : "질문";
  function submit(values: string[]) {
    if (mode === "CustomValidation" && values.length < 2) { setError("두 항목을 선택해 주세요."); return; }
    setAnswers(previous => ({...previous,[step]:values})); move(step+1);
  }
  const body=<div className={`grid w-full max-w-[27.875rem] gap-3 ${mode === "Card" ? "rounded-xl border p-4" : ""}`} onChange={() => setSelected(true)}>
    {mode === "Shortcuts" && <span className="justify-self-end"><NativeSelect aria-label="단축키 형식" className="w-28" value={numeric ? "numeric" : "letters"} onChange={e => setNumeric(e.target.value === "numeric")}><option value="letters">영문</option><option value="numeric">숫자</option></NativeSelect></span>}
    {mode === "Controlled" && <p>현재 체크포인트 · {step === 0 ? "변경 범위" : current.label}</p>}
    {mode !== "Shortcuts" && <small>{progress} {step+1} / {steps.length}</small>}
    {mode === "CustomProgress" && <progress value={step+1} max={steps.length} />}
    <div key={step+"-"+reset} className={mode === "AnimatedItems" ? "motion-safe:animate-in motion-safe:fade-in" : undefined}>
      {mode === "Resume" || mode === "CustomValidation" ?
        <Questionnaire multiple submitLabel="다음" questions={[question]} onSubmit={value => submit(value.answer)} /> :
        <Questionnaire submitDisabled={mode === "NavigationState" && !selected} shortcuts={mode === "Card" || (mode === "Shortcuts" && numeric) ? "numeric" : mode === "Shortcuts"} submitLabel={mode === "Shortcuts" ? "동작 확인" : "다음"} questions={[question]} onSubmit={value => submit(value.answer ? [String(value.answer)] : [])} />}
    </div>
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    <div className="flex gap-2">
      {step > 0 && <Button variant="outline" onClick={()=>move(step-1)}>이전</Button>}
      {mode === "ExplicitSkip" && <Button variant="ghost" onClick={()=>submit([])}>건너뛰기</Button>}
      {mode === "Resume" && <Button variant="ghost" onClick={()=>{setAnswers({});setReset(value=>value+1);}}>변경 사항 초기화</Button>}
      {mode === "Dialog" && <DialogClose render={<Button variant="secondary" />}>취소</DialogClose>}
    </div>
  </div>;
  if (mode === "Dialog") return <Dialog defaultOpen><DialogTrigger render={<Button />}>작업 범위</DialogTrigger><DialogContent><DialogTitle className="sr-only">{current.label}</DialogTitle><DialogDescription className="sr-only">작업 범위 선택</DialogDescription>{body}</DialogContent></Dialog>;
  return body;
}
export const ExplicitSkip: Story = { render: () => <SurveyExample mode="ExplicitSkip" /> };
export const Shortcuts: Story = {
  render: () => <SurveyExample mode="Shortcuts" />,
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("radio", { name: /수정안 준비/ }));
  },
};
export const CustomValidation: Story = { render: () => <SurveyExample mode="CustomValidation" /> };
export const Controlled: Story = { render: () => <SurveyExample mode="Controlled" /> };
export const Resume: Story = { render: () => <SurveyExample mode="Resume" /> };
export const ConditionalItems: Story = { render: () => <SurveyExample mode="ConditionalItems" /> };
export const NavigationState: Story = { render: () => <SurveyExample mode="NavigationState" /> };
export const CustomProgress: Story = { render: () => <SurveyExample mode="CustomProgress" /> };
export const AnimatedItems: Story = { render: () => <SurveyExample mode="AnimatedItems" /> };
export const Card: Story = { render: () => <SurveyExample mode="Card" /> };
export const WithDialog: Story = { tags: ["open-state"], render: () => <SurveyExample mode="Dialog" /> };

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-5999", "Questionnaire"]) };
FreeformAnswer.parameters = { ...FreeformAnswer.parameters, design: figmaDesign(["5851-15077", "자유 서술형 답변"]) };
ExplicitSkip.parameters = { ...ExplicitSkip.parameters, design: figmaDesign(["5851-15094", "명시적 건너뛰기"]) };
Shortcuts.parameters = { ...Shortcuts.parameters, design: figmaDesign(["5851-15112", "단축키"]) };
CustomValidation.parameters = { ...CustomValidation.parameters, design: figmaDesign(["5851-15130", "사용자 지정 검증"]) };
Controlled.parameters = { ...Controlled.parameters, design: figmaDesign(["5851-15150", "외부 상태로 제어"]) };
Resume.parameters = { ...Resume.parameters, design: figmaDesign(["5851-15171", "다시 시작"]) };
ConditionalItems.parameters = { ...ConditionalItems.parameters, design: figmaDesign(["5851-15192", "조건부 항목"]) };
NavigationState.parameters = { ...NavigationState.parameters, design: figmaDesign(["5851-15209", "탐색 상태"]) };
CustomProgress.parameters = { ...CustomProgress.parameters, design: figmaDesign(["5851-15227", "사용자 지정 진행률"]) };
AnimatedItems.parameters = { ...AnimatedItems.parameters, design: figmaDesign(["5851-15248", "항목 애니메이션"]) };
Card.parameters = { ...Card.parameters, design: figmaDesign(["5851-15266", "카드"]) };
WithDialog.parameters = { ...WithDialog.parameters, design: figmaDesign(["5851-15287", "다이얼로그"]) };
