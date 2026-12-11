import { Textarea } from "./textarea";
import { Combobox } from "./combobox";
import { Separator } from "./separator";
import { RangeSlider } from "./slider";
import { Checkbox } from "./checkbox";
import { RadioGroup } from "./radio-group";
import { Switch } from "./switch";
import { Button } from "./button";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Field } from "./field";
import { figmaDesign, figmaFrame } from "../dev/figma-design";

const meta = {
  title: "Components/D–F/Field",
  tags: ["autodocs"],
  // 모든 Story의 기본 Design 탭은 Figma 컴포넌트 가이드. 예시별 연결은 아래에서 Story마다 덮어씁니다.
  parameters: { design: figmaFrame("5843-3185", "Field · 컴포넌트 가이드"), docs: { description: { component: "라벨, 입력창, 도움말, 오류를 하나의 입력 단위로 묶습니다." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <div className="grid w-full max-w-80 gap-5">
  <Field label="Username" placeholder="Max Leiter" description="Choose a unique username for your account." />
  <Field label="Password" type="password" placeholder="••••••••" description="Must be at least 8 characters long." descriptionPosition="before" />
</div> };
export const Invalid: Story = { render: () => <Field label="이메일" type="email" defaultValue="잘못된 주소" error="이메일 주소를 확인해 주세요." /> };

export const WithTextarea: StoryObj<typeof meta> = {
  render: () => (
    <label className="grid max-w-sm gap-2">의견<small>여러분의 의견이 서비스 개선에 도움이 됩니다.</small><Textarea placeholder="서비스에 대한 의견을 남겨 주세요." /></label>
  ),
};

export const WithSelect: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid w-80 max-w-full gap-2 text-sm"><span className="font-medium">부서</span><Combobox label="부서" placeholder="부서 선택" items={["개발", "디자인", "운영"]} className="w-full" /><p className="text-muted-foreground">부서 또는 업무 분야를 선택해 주세요.</p></div>
  ),
};

export const WithSlider: StoryObj<typeof meta> = {
  render: () => (
    <fieldset className="grid max-w-sm gap-3"><legend>가격 범위</legend><p>예산 범위 설정(200~800달러)</p><RangeSlider min={0} max={1000} defaultValue={[200,800]} thumbLabels={["최저 가격","최고 가격"]} /></fieldset>
  ),
};

export const Fieldset: StoryObj<typeof meta> = {
  render: () => (
    <fieldset className="grid max-w-sm gap-3"><legend>부서</legend><p>주문 상품을 배송할 주소가 필요합니다.</p><Field label="도로명 주소" defaultValue="123 Main St" /><div className="grid grid-cols-2 gap-3"><Field label="도시" defaultValue="뉴욕" /><Field label="우편번호" defaultValue="90502" /></div></fieldset>
  ),
};

export const WithCheckbox: StoryObj<typeof meta> = {
  render: () => (
    <fieldset className="grid max-w-sm gap-2"><legend>바탕 화면에 다음 항목 표시</legend><p>바탕 화면에 표시할 항목을 선택해 주세요.</p>{["하드 디스크","외장 디스크","CD, DVD 및 iPod","연결된 서버"].map(label => <label key={label} className="flex gap-2"><Checkbox />{label}</label>)}<label className="flex gap-2"><Checkbox defaultChecked />바탕 화면과 문서 폴더 동기화</label><small>바탕 화면과 문서 폴더를 iCloud Drive에 동기화하고 있습니다. 다른 기기에서도 열 수 있습니다.</small></fieldset>
  ),
};

export const WithRadio: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid max-w-sm gap-2"><p>연간 및 평생 요금제를 이용하면 비용을 줄일 수 있습니다.</p><RadioGroup label="구독 요금제" defaultValue="월간($9.99/월)" options={["월간($9.99/월)","연간($99.99/년)","평생 이용권($299.99)"]} /></div>
  ),
};

export const WithSwitch: StoryObj<typeof meta> = {
  render: () => (
    <div className="max-w-sm"><Switch label="다단계 인증" /></div>
  ),
};

export const ChoiceCard: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid max-w-sm gap-2 [&_label]:rounded-lg [&_label]:border [&_label]:p-3"><p>클러스터의 실행 환경을 선택해 주세요.</p><RadioGroup label="컴퓨팅 환경" defaultValue="k8s" options={[{value:"k8s",label:"Kubernetes",description:"K8s 클러스터에서 GPU 작업을 실행합니다."},{value:"vm",label:"가상 머신",description:"클러스터에 접속해 GPU 작업을 실행합니다."}]} /></div>
  ),
};

export const FieldGroup: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid w-80 max-w-full gap-5 text-sm">
      <fieldset className="grid gap-4">
        <div className="grid gap-1.5"><legend className="font-medium">응답</legend><p className="text-muted-foreground">조사나 이미지 생성처럼 시간이 걸리는 요청에 ChatGPT가 응답하면 알림을 받습니다.</p></div>
        <label className="flex items-center gap-2 font-medium"><Checkbox defaultChecked disabled />입력 항목 라벨</label>
      </fieldset>
      <Separator />
      <fieldset className="grid gap-4">
        <div className="grid gap-1.5"><legend className="font-medium">작업</legend><p className="text-muted-foreground">생성한 작업에 변경 사항이 생기면 알림을 받습니다. 작업 관리</p></div>
        <div className="grid gap-5">
          <label className="flex items-center gap-2 font-medium"><Checkbox />푸시 알림</label>
          <label className="flex items-center gap-2 font-medium"><Checkbox />이메일 알림</label>
        </div>
      </fieldset>
    </div>
  ),
};

export const ResponsiveLayout: StoryObj<typeof meta> = {
  render: () => (
    <form onSubmit={event => event.preventDefault()} className="grid gap-4 sm:grid-cols-2"><header><h3>프로필</h3><p>프로필 정보를 입력해 주세요.</p></header><Field label="사용자 이름" defaultValue="Evil Rabbit" description="계정에 사용할 고유한 사용자 이름을 입력해 주세요." /><div className="flex gap-2"><Button type="submit">제출</Button><Button type="reset" variant="secondary">취소</Button></div></form>
  ),
};

// Figma 원본 프레임 연결(Storybook Design 탭)
Default.parameters = { ...Default.parameters, design: figmaDesign(["5843-3209", "Field group"]) };
WithTextarea.parameters = { ...WithTextarea.parameters, design: figmaDesign(["5851-11406", "여러 줄 입력창"]) };
WithSelect.parameters = { ...WithSelect.parameters, design: figmaDesign(["5851-11413", "선택창"]) };
WithSlider.parameters = { ...WithSlider.parameters, design: figmaDesign(["5851-11420", "슬라이더"]) };
Fieldset.parameters = { ...Fieldset.parameters, design: figmaDesign(["5851-11430", "입력 필드 묶음"]) };
WithCheckbox.parameters = { ...WithCheckbox.parameters, design: figmaDesign(["5851-11448", "체크박스"]) };
WithRadio.parameters = { ...WithRadio.parameters, design: figmaDesign(["5851-11464", "라디오 버튼"]) };
WithSwitch.parameters = { ...WithSwitch.parameters, design: figmaDesign(["5851-11475", "스위치"]) };
ChoiceCard.parameters = { ...ChoiceCard.parameters, design: figmaDesign(["5851-11481", "선택 카드"]) };
FieldGroup.parameters = { ...FieldGroup.parameters, design: figmaDesign(["5851-11499", "입력 필드 그룹"]) };
ResponsiveLayout.parameters = { ...ResponsiveLayout.parameters, design: figmaDesign(["5851-11517", "반응형 레이아웃"]) };
