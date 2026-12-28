import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useCallback, useState } from "react";
import { Button } from "./button";
import { Snackbar, Toast } from "./toast";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

function Example({status}: {status?: "success" | "error" | "info" | "warning"}) {
  const text = status ? { success: "이벤트가 생성됐습니다.", info: "행사 시작 10분 전까지 도착해 주세요.", warning: "이벤트 시작 시간은 오전 8시 이후로 설정해 주세요.", error: "이벤트를 만들지 못했습니다." }[status] : "Event has been created";
  const [message, setMessage] = useState(text);
  const close = useCallback(() => setMessage(""), []);
  return <>
    <Button variant="outline" onClick={() => setMessage(text)}>토스트 띄우기</Button>
    <Toast message={message} duration={0} onDismiss={close} status={status} />
  </>;
}
const meta = {
  title: "Components/T/Toast",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-7645", "Toast · 컴포넌트 가이드"), docs: { description: { component: "상태 메시지를 안내하고 닫을 때 종료 애니메이션 뒤에 화면에서 제거합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <Example /> };
export const Success: Story = { render: () => <Example status="success" /> };
export const ErrorStatus: Story = { render: () => <Example status="error" /> };

export const Info: Story = { render: () => <Example status="info" /> };
export const Warning: Story = { render: () => <Example status="warning" /> };
export const PromiseResult: Story = {
  name: "Promise",
  render: function PromiseExample() {
    const [status, setStatus] = useState<"pending" | "success" | null>("pending");
    const close = useCallback(() => setStatus(null), []);
    return <><Button disabled={status === "pending"} onClick={async () => {
      setStatus("pending");
      await new Promise<void>(resolve => window.setTimeout(resolve, 1200));
      setStatus(current => current === "pending" ? "success" : current);
    }}>이벤트 생성</Button>
    <Toast status={status ?? undefined} message={status === "pending" ? "이벤트 생성 중…" : status === "success" ? "이벤트가 생성됐습니다." : ""} onDismiss={close} /></>;
  },
};

// 제휴카드·마이페이지·판매채널 화면에서 쓰는 형태
export const SnackbarStatus: Story = { name: "스낵바 (화면 아래 알림)", render: () => <div className="grid gap-3"><Snackbar status="success">카드를 삭제했어요.</Snackbar><Snackbar status="error">잠시 후 다시 시도해 주세요.</Snackbar></div>, parameters: { design: figmaDesign(["8903-5057", "스낵바 (화면 아래 알림)"]) } };

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-7669", "Toast"]) };
Success.parameters = { ...Success.parameters, design: figmaDesign(["5851-16978", "성공"]) };
ErrorStatus.parameters = { ...ErrorStatus.parameters, design: figmaDesign(["5851-17020", "오류"]) };
Info.parameters = { ...Info.parameters, design: figmaDesign(["5851-16992", "안내"]) };
Warning.parameters = { ...Warning.parameters, design: figmaDesign(["5851-17006", "경고"]) };
PromiseResult.parameters = { ...PromiseResult.parameters, design: figmaDesign(["5851-17034", "비동기 처리"]) };
