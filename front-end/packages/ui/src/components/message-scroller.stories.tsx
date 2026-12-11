import { MessageCircleDashed, Plus, RotateCw } from "lucide-react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { LoungeIcon } from "./icon";
import { Button } from "./button";
import { DropdownMenu } from "./dropdown-menu";
import { Marker } from "./marker";
import { MessageScroller } from "./message-scroller";
import { Select } from "./select";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/K–N/Message Scroller",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-4928", "Message Scroller · 컴포넌트 가이드"), docs: { description: { component: "길어지는 메시지 목록을 독립적으로 스크롤하는 영역에 사용합니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

/** 피그마 예시 공통 틀: 머리글(구분선) · 스크롤 영역 · 바닥글(구분선) */
function Frame({ title, description, action, footer, children, width = 384, height }: {
  title: string; description: string; action?: ReactNode; footer?: ReactNode; children: ReactNode; width?: number; height: number;
}) {
  return <section className="relative flex max-w-full flex-col overflow-hidden rounded-xl border bg-card text-card-foreground" style={{ width, height }}>
    <header className="flex items-start justify-between gap-3 border-b p-5">
      <div className="grid gap-0.5"><h3 className="text-base font-medium">{title}</h3><p className="text-sm text-muted-foreground">{description}</p></div>
      {action}
    </header>
    {children}
    {footer}
  </section>;
}
function ResetButton({ onClick }: { onClick: () => void }) {
  return <Button variant="secondary" size="icon" aria-label="대화 초기화" onClick={onClick}><RotateCw /></Button>;
}
function UserBubble({ children }: { children: ReactNode }) {
  return <p className="ms-auto w-fit max-w-[85%] rounded-2xl bg-muted px-3 py-2 text-sm whitespace-pre-line">{children}</p>;
}
function AssistantText({ name, children }: { name?: string; children: ReactNode }) {
  return <div className="grid gap-1 text-sm">{name && <span className="text-xs text-muted-foreground">{name}</span>}<p className="whitespace-pre-line">{children}</p></div>;
}
function EmptyState({ title, description }: { title: string; description: ReactNode }) {
  return <div className="m-auto grid justify-items-center gap-2 text-center">
    <span className="mb-2 grid size-10 place-items-center rounded-lg bg-muted"><MessageCircleDashed aria-hidden className="size-4" /></span>
    <strong className="text-lg font-medium">{title}</strong>
    <p className="text-sm text-muted-foreground">{description}</p>
  </div>;
}

function Conversation() {
  const [role, setRole] = useState("User");
  const [messages, setMessages] = useState<{ role: string; text: string }[]>([]);
  return <Frame title="Anchoring Turns" description="Choose which role settles near the top edge." height={566} action={<ResetButton onClick={() => setMessages([])} />}
    footer={<footer className="flex items-center justify-between gap-2 p-5">
      <div role="group" aria-label="메시지 작성자" className="flex gap-1">{["User","Assistant"].map(r => <Button key={r} variant={r===role?"outline":"ghost"} aria-pressed={r===role} onClick={() => setRole(r)}>{r}</Button>)}</div>
      <Button size="icon" aria-label="예제 메시지 추가" onClick={() => setMessages(items => [...items, { role, text: role === "User" ? "오류 메시지를 보여 주시겠어요?" : "빌드를 다시 실행해 주세요." }])}><LoungeIcon name="arrow-up" /></Button>
    </footer>}>
    <MessageScroller aria-label="상담 내역" className="max-h-none flex-1 px-5">
      {messages.length ? messages.map((m,i) => m.role === "User" ? <UserBubble key={i}>{m.text}</UserBubble> : <AssistantText key={i}>{m.text}</AssistantText>) :
        <EmptyState title="No anchored messages yet" description={<>Send the first message to<br />see the selected role anchor.</>} />}
    </MessageScroller>
  </Frame>;
}
export const Default: Story = { render: () => <Conversation /> };

const scrollerExamples = {
  GroupChat: {"title":"그룹 채팅","description":"여러 참여자와 어시스턴트가 있는 그룹 채팅입니다. 마커로 대화 차례를 표시합니다.","messages":["@mary, 애스트로파지의 곡선이 금성의 에너지 출력과 계속 일치해요. 제 계산을 확인해 줄래요?","Mary(에이전트)","확인했습니다. 이 곡선은 별의 에너지를 흡수하고 이산화탄소 근처에서 번식하는 미생물을 가리킵니다. @rocky의 의견이 같다면 중요한 단서입니다."],"height":535,"width":384},
  KeepReading: {"title":"읽던 내용 유지","description":"새 대화를 시작해도 앞선 응답의 일부가 화면에 남습니다.","messages":["앱에 채팅을 만들고 있는데 스크롤이 불안정해요. AI가 답변을 스트리밍할 때마다 대화 전체가 움직입니다.","스트리밍 중 스크롤이 이동하는 문제입니다. 메시지 목록을 MessageScroller로 감싸고 autoScroll을 켜면 응답이 들어올 때 화면이 하단에 고정됩니다.","새 메시지가 오면 대화가 처음부터 다시 불러와지는 것처럼 갑자기 화면이 바뀌어요."],"height":592,"width":384},
  Streaming: {"title":"메시지 스트리밍 중","description":"자동 스크롤이 대화의 최신 메시지를 따라갑니다.","messages":["스트리밍 준비 완료","전송을 누르면 출시 요약을 순차적으로 표시합니다.","앱에 채팅을 만들고 있는데 스크롤이 불안정해요. AI가 답변을 스트리밍할 때마다 대화 전체가 움직입니다."],"height":573,"width":384},
  OpenPosition: {"title":"열리는 위치","description":"저장한 대화가 열릴 위치를 선택해 주세요.","messages":["사용자가 대화에서 보낸 첫 메시지입니다.","작업 공간 생성은 8% 증가했지만 첫 초대 완료는 2%만 증가했습니다.","사용자가 대화에서 보낸 마지막 메시지입니다.","초대 단계부터 살펴보세요. 팀이 작업 공간을 만든 뒤 구성원 초대를 미루고 있습니다. 계정 규모별 초대 이탈과, 초대를 건너뛴 사용자가 이후 돌아오는지 확인해 보세요."],"height":485,"width":384},
  LoadHistory: {"title":"이전 내역 불러오기","description":"이전 메시지를 추가해도 읽던 위치가 유지됩니다.","messages":["내보내기 대기열 워커만 변경됐습니다. 큰 CSV 작업에 공통 재시도 정책을 적용하면서 실패한 시도마다 워커를 더 오래 점유하게 됐습니다. 결제에 변경 사항은 없었습니다.","이전 배포로 되돌려야 할까요?","아직은 아닙니다. 동시 재시도 수를 줄인 뒤 대기열이 줄고 있고, 가장 오래 대기한 작업도 5분 이내입니다. 다시 대기열이 늘어나면 되돌릴 수 있도록 준비해 두겠습니다.","고객이 체감하는 문제가 있는지 계속 확인합니다.","15분 더 대기열과 지원 태그를 모니터링하겠습니다. 내보내기 실패, 다운로드 지연, 보고서 누락 문의를 확인하고 있습니다. 추가 문제가 생기면 공유하겠습니다."],"height":505,"width":384},
  Animation: {"title":"애니메이션","description":"대화에 사용자 메시지가 추가될 때 적용할 애니메이션을 선택해 주세요.","messages":["메시지가 없습니다","아래 버튼으로 첫 메시지를 보내세요."],"height":511,"width":384},
  Commands: {"title":"명령","description":"외부에서 대화 내역을 제어합니다.","messages":["작업 공간 생성 후 활성화율이 떨어지고 있습니다. 어느 단계에서 이탈하는지 찾아줄 수 있나요?","작업 공간을 만든 뒤 첫 팀원을 초대하는 구간에서 이탈이 가장 큽니다. 작업 공간 생성은 정상적이지만 초대 단계에서 사용자가 멈춥니다.","온보딩 흐름을 바꾸기 전에 무엇을 비교해야 하나요?","다음 세 그룹을 비교해 보세요. 템플릿을 선택한 뒤 팀원을 초대한 사용자, 빈 작업 공간에서 시작한 사용자, 초대를 건너뛰고 24시간 안에 돌아온 사용자입니다.\n\n템플릿을 선택한 사용자가 더 빨리 초대한다면 첫 사용 안내를 개선하는 방향을 검토하세요.","이 내용을 실험으로 만들어 줄 수 있나요?","작업 공간을 만든 뒤 짧은 목록을 보여주는 유형을 추가해 주세요. 템플릿을 고르고 프로젝트 세부정보를 입력한 뒤, 작업의 맥락이 잡히면 팀원을 초대하도록 안내합니다.","초대 안내를 미루면 어떤 문제가 생길까요?","팀원을 초대할 준비가 된 계정에서 팀 생성이 줄어들 수 있습니다. 헤더의 초대 버튼은 계속 제공하고 빈 상태의 주요 안내만 변경해 주세요."],"height":428,"width":384},
  TableOfContents: {"title":"대화 내역 목차","description":"현재 기준 대화 차례를 추적합니다.","messages":["장애 인계 내용을 검토하고 무엇부터 읽으면 좋을지 알려주세요.","요약과 영향 범위부터 읽어 주세요. 업로드 대기열에 문제가 있었지만 모든 대기 작업이 복구됐습니다.","고객에게 어떤 영향이 있었나요?","처리 지연이 발생했습니다. 데이터 손실은 없었고 정산 작업이 모든 재시도 배치를 확인했습니다. 고객 두 명이 문의했으며 결제나 청구 오류는 없었습니다.","어떤 동작을 선택할 수 있나요?","다음 배포까지 재시도 시간을 유지한 뒤, 대기열이 지속해서 증가할 때 알림이 울리도록 설정합니다.","후속 작업 목록을 알려주세요.","대기열 복구 그래프와 배포 일정을 대조해 처리 속도가 언제 정상으로 돌아왔는지 인계 문서에 남겨 주세요. 후속 작업마다 담당자를 지정하면 지원팀과 개발팀이 같은 기준으로 대응할 수 있습니다.\n\n다음 배포까지 재시도 시간을 유지하고, 장기적으로는 대기열이 지속해서 증가할 때 알림이 울리도록 설정해 주세요."],"height":428,"width":428},
  ScrollState: {"title":"스크롤 상태","description":"현재 위치에서 이동할 수 있는 스크롤 방향을 표시합니다.","messages":["스크롤 체크포인트 1 확인","체크포인트 2의 동기화가 완료됐습니다. 화면을 이동하면 스크롤 상태가 갱신됩니다.\n\n첫 메시지에서는 아래로, 대화 중간에서는 위아래로 이동할 수 있습니다. 마지막 메시지에서는 위로만 이동할 수 있습니다.","스크롤 체크포인트 3 확인","체크포인트 4의 동기화가 완료됐습니다. 화면을 이동하면 스크롤 상태가 갱신됩니다.\n\n첫 메시지에서는 아래로, 대화 중간에서는 위아래로 이동할 수 있습니다. 마지막 메시지에서는 위로만 이동할 수 있습니다.","스크롤 체크포인트 5 확인","체크포인트 6의 동기화가 완료됐습니다. 화면을 이동하면 스크롤 상태가 갱신됩니다.\n\n첫 메시지에서는 아래로, 대화 중간에서는 위아래로 이동할 수 있습니다. 마지막 메시지에서는 위로만 이동할 수 있습니다.","스크롤 체크포인트 7 확인","체크포인트 8의 동기화가 완료됐습니다. 화면을 이동하면 스크롤 상태가 갱신됩니다.\n\n첫 메시지에서는 아래로, 대화 중간에서는 위아래로 이동할 수 있습니다. 마지막 메시지에서는 위로만 이동할 수 있습니다.","스크롤 체크포인트 9 확인","체크포인트 10의 동기화가 완료됐습니다. 화면을 이동하면 스크롤 상태가 갱신됩니다.\n\n첫 메시지에서는 아래로, 대화 중간에서는 위아래로 이동할 수 있습니다. 마지막 메시지에서는 위로만 이동할 수 있습니다.","스크롤 체크포인트 11 확인","체크포인트 12의 동기화가 완료됐습니다. 화면을 이동하면 스크롤 상태가 갱신됩니다.\n\n첫 메시지에서는 아래로, 대화 중간에서는 위아래로 이동할 수 있습니다. 마지막 메시지에서는 위로만 이동할 수 있습니다."],"height":490,"width":384},
};
function Composer({ value, onChange, onSend, disabled, children }: { value: string; onChange: (value: string) => void; onSend: () => void; disabled?: boolean; children?: ReactNode }) {
  return <form className="m-5 mt-0 grid gap-3 rounded-2xl bg-muted p-3" onSubmit={e => { e.preventDefault(); onSend(); }}>
    <textarea aria-label="메시지" rows={2} value={value} onChange={e => onChange(e.target.value)} className="resize-none bg-transparent text-sm outline-none placeholder:text-muted-foreground" placeholder="메시지를 입력해 주세요." />
    <div className="flex items-center gap-3">
      <Button type="button" variant="secondary" size="icon" aria-label="파일 첨부"><Plus /></Button>
      {children}
      <Button size="icon" type="submit" disabled={disabled} aria-label="전송" className="ms-auto"><LoungeIcon name="arrow-up" /></Button>
    </div>
  </form>;
}
function ScrollerExample({ mode }: { mode: keyof typeof scrollerExamples }) {
  const example = scrollerExamples[mode];
  const viewport = useRef<HTMLDivElement>(null);
  const initial = (): string[] => mode==="Streaming" || mode==="Animation" ? [] : mode==="KeepReading" ? example.messages.slice(0,2) : mode==="GroupChat" ? [...example.messages,"@rocky에게 알리기"] : example.messages;
  const [messages,setMessages]=useState<string[]>(initial);
  const [input,setInput]=useState(mode === "Streaming" ? example.messages[2] : mode === "KeepReading" ? example.messages[2] : "");
  const [keepOffset,setKeepOffset] = useState(64);
  const [position,setPosition]=useState("시작");
  const [animation,setAnimation]=useState("서서히 나타나기");
  const [edges,setEdges]=useState({up:false,down:false});
  const [stream,setStream]=useState(false);
  const sequence=useRef(0);
  useEffect(() => {
    if(!stream) return;
    const reply = scrollerExamples.KeepReading.messages[1];
    let end = 0;
    const timer=window.setInterval(()=>{
      end=Math.min(end+4,reply.length);
      setMessages(items=>[...items.slice(0,-1),reply.slice(0,end)]);
      if(end===reply.length) setStream(false);
    },35);
    return ()=>window.clearInterval(timer);
  },[stream]);
  useEffect(() => {
    if (mode === "OpenPosition") go(0);
    // 처음 열 때 한 번만 위치를 맞춥니다.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  function go(index:number) {
    const el=viewport.current;
    if(el && el.children[index]) el.scrollTop = el.children[index].getBoundingClientRect().top-el.getBoundingClientRect().top+el.scrollTop-16;
  }
  function send() {
    if(mode==="Streaming"){
      setMessages([input.trim() || example.messages[2], ""]);setStream(true);
    } else {setMessages(items=>[...items,input.trim() || example.title]);}
    setInput("");
  }
  function inspectScroll(el:HTMLDivElement) {
    setEdges({up:el.scrollTop>1,down:el.scrollTop+el.clientHeight<el.scrollHeight-1});
  }
  const reset = () => { setStream(false); setMessages(initial()); };
  const animationClass: Record<string,string>={"서서히 나타나기":"motion-safe:fade-in","위로 이동":"motion-safe:slide-in-from-bottom-3","옆으로 이동":"motion-safe:slide-in-from-left-3","팝":"motion-safe:zoom-in-75","반동 효과":"motion-safe:zoom-in-50","흐려지며 사라짐":"motion-safe:blur-in","크기 변경과 페이드":"motion-safe:zoom-in-95 motion-safe:fade-in"};
  const questions = messages.map((text,i)=>({text,i})).filter(({i})=>i%2===0);
  const commandLabels = ["활성화율이 떨어지고 있습니다…","무엇부터 비교할까요?","이 내용을 실험으로…","초대를 미루면 어떤 문제가…"];
  const tocLabels = ["장애 인계 내용을 검토하고…","고객에게 어떤 영향이 있었나요?","어떤 동작을 선택할 수 있나요?","후속 작업 목록을 알려주세요."];
  const action = mode==="Commands"
    ? <DropdownMenu label="이동…" heading="대화" defaultOpen trigger={<span className="inline-flex h-10 items-center rounded-sm border px-2.5 text-base font-medium">이동…</span>}
        actions={questions.map(({i},n)=>({ label: commandLabels[n] ?? messages[i].slice(0,20)+"…", run: () => go(i) }))} />
    : ["OpenPosition","ScrollState","TableOfContents"].includes(mode) ? undefined : <ResetButton onClick={reset} />;
  const full = (label: string, onClick: () => void, caption: string) => <footer className="grid gap-2 border-t p-5 text-center">
    <Button variant="outline" className="w-full" onClick={onClick}>{label}</Button>
    <p className="text-xs text-muted-foreground">{caption}</p>
  </footer>;
  let footer: ReactNode = null;
  if (mode==="GroupChat") footer = full("Rocky 추가", ()=>setMessages(items=>[...items,"@rocky, 대화에 참여해 주세요."]), "마커를 만들고 기준점으로 지정합니다.");
  if (mode==="LoadHistory") footer = full("이전 내역 불러오기", ()=>{sequence.current++;setMessages(items=>["이전 대화 "+sequence.current,...items]);}, "읽던 위치를 유지하면서 이전 메시지를 불러옵니다.");
  if (mode==="KeepReading") footer = <Composer value={input} onChange={setInput} onSend={send}>
    <label className="flex items-center gap-2 text-xs text-muted-foreground"><output>{keepOffset}px</output><input aria-label="이전 응답 표시 높이" className="w-20 accent-primary" type="range" min="0" max="160" step="8" value={keepOffset} onChange={e=>{const value=Number(e.target.value);setKeepOffset(value);if(viewport.current)viewport.current.style.scrollPaddingTop=value+"px";}} /></label>
  </Composer>;
  if (mode==="Streaming") footer = <Composer value={input} onChange={setInput} onSend={send} disabled={stream} />;
  if (mode==="OpenPosition") footer = <footer className="border-t p-5"><div role="radiogroup" aria-label="열리는 위치" className="grid grid-cols-3 rounded-full bg-muted p-1">
    {["시작","끝","last-anchor"].map(x=><button key={x} type="button" role="radio" aria-checked={position===x} onClick={()=>{setPosition(x);go(x==="시작"?0:x==="끝"?messages.length-1:Math.max(0,messages.length-2));}}
      className="h-9 rounded-full text-sm text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring aria-checked:bg-primary aria-checked:text-primary-foreground">{x}</button>)}
  </div></footer>;
  if (mode==="ScrollState") footer = <footer className="border-t p-5 text-center text-sm text-muted-foreground"><output aria-live="polite">{edges.up ? edges.down ? "위아래로 이동할 수 있습니다." : "맨 아래입니다. 위로만 스크롤할 수 있습니다." : "아래로 이동할 수 있습니다."}</output></footer>;
  if (mode==="Animation") footer = <footer className="flex items-center justify-between gap-2 border-t p-5">
    <div className="w-44"><Select label="애니메이션" value={animation} onChange={value=>value && setAnimation(value)} options={Object.keys(animationClass)} /></div>
    <Button size="icon-xs" aria-label="메시지 보내기" onClick={()=>setMessages(items=>[...items,"새 메시지 "+(items.length+1)])}><LoungeIcon name="arrow-up" /></Button>
  </footer>;
  return <Frame title={example.title} description={example.description} width={example.width} height={example.height} action={action} footer={footer}>
    <MessageScroller ref={viewport} preserveOnPrepend={mode==="LoadHistory"} className="max-h-none flex-1 gap-6 px-5" onScroll={e=>inspectScroll(e.currentTarget)}>
      {messages.map((text,i)=>{
        if (mode==="GroupChat" && i===1) return null;
        const name = mode==="GroupChat" && i===2 ? messages[1] : undefined;
        const user = mode==="GroupChat" ? i!==2 : i%2===0;
        const content = user ? <UserBubble>{text}</UserBubble> : <AssistantText name={name}>{text}</AssistantText>;
        return <div key={mode==="LoadHistory"?text:i} className={mode==="Animation"?"motion-safe:animate-in "+animationClass[animation]:undefined}>{content}</div>;
      })}
      {mode==="LoadHistory" && <Marker variant="separator">대화가 끝났습니다</Marker>}
      {!messages.length && (mode==="Streaming"
        ? <EmptyState title="스트리밍 준비 완료" description="전송을 누르면 출시 요약을 순차적으로 표시합니다." />
        : <EmptyState title="메시지가 없습니다" description="아래 버튼으로 첫 메시지를 보내세요." />)}
    </MessageScroller>
    {mode==="TableOfContents" && <nav aria-label="대화 내역 목차" className="absolute top-1/3 right-0 grid w-63 gap-0.5 rounded-lg border bg-popover p-1 text-sm text-popover-foreground shadow-md">
      {questions.map(({i},n)=><button key={i} type="button" onClick={()=>go(i)} className="rounded-md px-2 py-1 text-start outline-none hover:bg-accent focus-visible:bg-accent">{tocLabels[n] ?? messages[i].slice(0,20)+"…"}</button>)}
    </nav>}
  </Frame>;
}
export const GroupChat: Story = { render: () => <ScrollerExample mode="GroupChat" /> };
export const KeepReading: Story = { render: () => <ScrollerExample mode="KeepReading" /> };
export const Streaming: Story = { render: () => <ScrollerExample mode="Streaming" /> };
export const OpenPosition: Story = { render: () => <ScrollerExample mode="OpenPosition" /> };
export const LoadHistory: Story = { render: () => <ScrollerExample mode="LoadHistory" /> };
export const Animation: Story = { render: () => <ScrollerExample mode="Animation" /> };
export const Commands: Story = { tags: ["open-state"], render: () => <ScrollerExample mode="Commands" /> };
export const TableOfContents: Story = { render: () => <ScrollerExample mode="TableOfContents" /> };
export const ScrollState: Story = { render: () => <ScrollerExample mode="ScrollState" /> };

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-4952", "Card"]) };
GroupChat.parameters = { ...GroupChat.parameters, design: figmaDesign(["5851-14258", "기본 예시 · 1"]) };
KeepReading.parameters = { ...KeepReading.parameters, design: figmaDesign(["5851-14278", "기본 예시 · 2"]) };
Streaming.parameters = { ...Streaming.parameters, design: figmaDesign(["5851-14305", "기본 예시 · 3"]) };
OpenPosition.parameters = { ...OpenPosition.parameters, design: figmaDesign(["5851-14330", "기본 예시 · 4"]) };
LoadHistory.parameters = { ...LoadHistory.parameters, design: figmaDesign(["5851-14353", "기본 예시 · 5"]) };
Animation.parameters = { ...Animation.parameters, design: figmaDesign(["5851-14377", "기본 예시 · 6"]) };
Commands.parameters = { ...Commands.parameters, design: figmaDesign(["5851-14406", "기본 예시 · 7"]) };
TableOfContents.parameters = { ...TableOfContents.parameters, design: figmaDesign(["5851-14435", "기본 예시 · 8"]) };
ScrollState.parameters = { ...ScrollState.parameters, design: figmaDesign(["5851-14470", "기본 예시 · 9"]) };
