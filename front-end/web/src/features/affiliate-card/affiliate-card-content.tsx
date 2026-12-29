import { BannerHighlight, type BannerSlideProps } from "@lounge/ui/banner";
import { sampleBanners, sampleCards, samplePassQr } from "@lounge/ui/home-media";
import type { MyCard } from "./affiliate-card.types";
import type { ManagedCard } from "./manage-screen";
import type { PassScreenProps } from "./pass-screen";
import type { PlateOption } from "./plate-screen";
import type { SearchCard } from "./search-screen";

/** 시안 확인용 고정 콘텐츠입니다. 실제 카드·회원 정보로 쓰지 않습니다. */
export const marriott = { id: "marriott", name: "메리어트 본보이 더 프레스티지", issuer: "samsung", detail: "삼성카드 · 4321", image: sampleCards.marriott, wideImage: sampleCards.marriottWide } as const;
const jade = { id: "jade", name: "하나카드 JADE Classic", issuer: "hana", detail: "하나카드 · 5521", image: sampleCards.hanaJadePortrait, wideImage: sampleCards.hanaJade } as const;
const skypass = { id: "skypass", name: "신한카드 The BEST-F (SKYPASS)", issuer: "shinhan", detail: "신한카드 · 4321", image: sampleCards.shinhan, wideImage: sampleCards.shinhanBest } as const;

// 시안은 세 장 모두 '삼성카드 · 4321'이지만 카드사와 맞지 않아 카드별 이름으로 넣었습니다(이슈로 보고).
export const plates: PlateOption[] = [marriott, jade, skypass].map((card) => ({ ...card, benefit: "라운지 연 4회" }));

const passes: MyCard["passes"] = [
  { id: "domestic", kind: "lounge", title: "국내 라운지" },
  { id: "world", kind: "world", title: "전세계 라운지" },
  { id: "coffee", kind: "coffee", title: "공항 커피" },
  { id: "esim", kind: "esim", title: "더라운지 이심_전세계" },
  { id: "luxury", kind: "gift", title: "럭셔리 라운지" },
];
const withUses = (pass: MyCard["passes"][number]) => ({ ...pass, description: "통합 연 4회 제공 (본인 +동반 1인)", uses: "사용 4회" });
const marriottCard: MyCard = {
  ...marriott, maskedNumber: "5363 26** **** 4321", simplePay: "ready", primary: true, passes,
  backSummary: ["전세계 라운지 연 2회 무료 (본인)", "전월 이용금액 30만원 이상 시 제공", "동반인은 유료 이용"],
};
// 시안의 옆 카드 뒷면은 자리표시 문구입니다. 카드별 혜택 문구를 받으면 바꿉니다(TBD).
const backPlaceholder = [1, 2, 3].map((order) => `혜택 내용 ${order}(TBD)`);
const sideCards: [MyCard, MyCard] = [
  { id: "diners", name: "우리카드 다이너스클럽 포인트", issuer: "woori", detail: "우리카드 · 7788", image: sampleCards.dinersPortrait, wideImage: sampleCards.diners, maskedNumber: "3600 12** **** 7788", simplePay: "ready", backSummary: backPlaceholder, passes: passes.slice(0, 2) },
  { ...skypass, maskedNumber: "4364 20** **** 4321", simplePay: "ready", backSummary: backPlaceholder, passes: [] },
];
export const myCards = (center: Partial<MyCard> = {}): MyCard[] => [sideCards[0], { ...marriottCard, ...center }, sideCards[1]];
/** 간편결제를 다시 등록해야 하는 카드 */
export const reregisterState = { simplePay: "reregister", paymentIssue: "결제에 사용할 수 없어요." } satisfies Partial<MyCard>;
export const singlePass = [withUses(passes[1])];
export const twoPasses = [withUses(passes[0]), withUses(passes[1])];
export const allPasses = passes;
export const issuedPasses = passes.map((pass) => ({ ...pass, issued: pass.id === "world" || pass.id === "coffee" }));
export const benefitNotices = [
  "서비스 이용 전월 본인카드 일시불·할부 이용금액 30만원 이상 시 무료 제공됩니다.",
  "전월 이용금액 미충족 시 더라운지 앱에서 라운지 입장권을 구매하여 입장하실 수 있습니다.",
  "혜택은 회원 본인에 한하여 이용 가능하며, 대여 및 양도 불가능합니다.",
  "항공권 탑승자 이름과 이용권의 이름이 일치해야만 공항라운지입장이 가능합니다.",
  "발급받은 라운지 이용권은 발급 후 24시간 유효하며, 시간 내 미사용 시 자동 취소됩니다. (자동 취소된 경우 이용 횟수는 자동 복구됩니다.)",
];

export const managedMarriott: ManagedCard = { ...marriott, simplePay: true, passSummary: "이용권 5종", usageSummary: "공항 라운지 4회 사용" };
export const managedJade: ManagedCard = { ...jade, simplePay: true, passSummary: "이용권 3종", usageSummary: "전세계 라운지 2회 사용" };

export const passContent: PassScreenProps = {
  cardImage: marriott.image, cardName: "메리어트 본보이 더 프레스티지 삼성카드", holder: "GILDONG HONG",
  passName: "전세계 라운지 이용권", qr: samplePassQr, code: "1234 5678 9876 5432", people: "본인 + 동반 1인 (2 Person)",
  remainingSeconds: 12 * 3600 + 40 * 60 + 22, totalSeconds: 24 * 3600,
  guide: [
    { title: "이용방법", items: ["공항 라운지 이용 전, ‘이용 가능한 라운지’를 확인해주세요.", "라운지 직원에게 이용권 화면과 탑승권을 함께 제시해주세요."] },
    { title: "유의사항", items: ["카드 정보는 안전하게 암호화되어 보호됩니다", "공항 라운지뿐만 아니라, 다양한 혜택도 함께 이용할 수 있습니다"] },
  ],
  locationTitle: "라운지 위치보기", locationItems: ["라운지 위치 정보는 사용처 탐색 화면과 함께 연결합니다(TBD)."],
};

export const searchBanners: BannerSlideProps[] = ["#D8E4F3", "#DDD9ED", "#E4D3D1"].map((background) => ({
  background, accent: "#2169EF", artwork: sampleBanners.heroTraveler, href: "#",
  title: <>
    <span className="mb-2 flex h-6.5 w-fit items-center rounded-full bg-[#2169ef] px-2 text-xs tracking-normal text-white">국가별 eSIM 런칭기념</span>
    <span className="block text-[#2169ef]">최대 <BannerHighlight>30%</BannerHighlight> 할인</span>
    <span className="mt-1 block text-base tracking-normal">해외여행 데이터 무제한</span>
  </>,
}));
export const searchCards: SearchCard[] = [
  { id: "jade", image: sampleCards.hanaJadePortrait, name: "하나카드 JADE Classic", fee: "연회비 120,000원", type: "신용카드 Master", note: "*전월실적 30만원", benefits: [
    "전세계 라운지: 전세계&마티나골드 통합 일 3회/연 10회 (본인+동반2인)", "골프장 커피(4잔): 연 5회, 월 1회 제공", "골프연습장: 연 3회, 월 1회 제공", "호텔 브런치: 연 10회", "호텔 발렛: 연 10회", "eSIM: 총 3회 사용 가능", "공항 직통열차: 1회 사용 가능", "K공항리무진: 1년 2회 제공", "마티나 골드: [통합] 월 1회/연 4회", "국내 라운지: 실물카드 제시 시 연2회(월1회)", "국내 라운지 무료 이용 가능"] },
  { id: "k22", image: sampleCards.ibkK22Portrait, name: "IBK 기업은행 K22 포인트", fee: "연회비 0원", type: "신용카드 Master", benefits: ["전세계 라운지: [통합] 월1회/연4회(본인+동반1인 최대 월2회 가능)", "골프장 커피(4잔): [통합] 월1회/연4회", "공항 커피: [별도] 일 1회/연 6회", "마티나 골드: [통합] 월 1회/연 4회(본인+동반1인 최대 월 2회 가능)"] },
  { id: "mile1", image: sampleCards.hanaMilePortrait, name: "MILE1 하나카드 (유니마일 수하물 전용)", fee: "연회비 0원", type: "신용카드 Local", benefits: ["국내 라운지: 실물카드 제시 시 연2회(월 1회)"] },
  { id: "skypass", image: sampleCards.shinhan, name: "신한카드 The BEST-F (SKYPASS)", fee: "연회비 0원", type: "신용카드 Local", benefits: ["국내 라운지: 실물카드 제시 시 연2회(월 1회)"] },
];
