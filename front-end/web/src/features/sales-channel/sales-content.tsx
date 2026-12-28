import Image from "next/image";
import { Banner, BannerArtwork, BannerHighlight, type BannerSlideProps } from "@lounge/ui/banner";
import { sampleBanners, sampleProductArtworks, sampleProducts, samplePassQr } from "@lounge/ui/home-media";
import type { CartItem } from "./cart-screen";
import type { SalesDetailScreenProps } from "./detail-screen";
import type { OrderGroup } from "./history-screen";
import type { SalesMainItem, SalesMainScreenProps } from "./main-screen";
import type { Receipt } from "./receipt";
import type { SalesFooterProps } from "./sales-footer";
import type { Voucher } from "./voucher";

/** 시안 확인용 고정 콘텐츠입니다. 실제 상품·주문 정보로 쓰지 않습니다. */
const photo = (src: string) => <Image unoptimized fill src={src} alt="" />;

export const salesFooter: SalesFooterProps = {
  phone: "1811-7437", hours: "09:00 ~ 17:30", lunch: "12:00 ~ 13:00", closed: "주말/공휴일 휴무",
  business: ["대표이사 박재현", "사업자등록번호 121-81-64144", "통신판매업신고 : 제2016-서울강서-1165호"],
  address: "서울시 중구 남대문로 113 DB다동빌딩 3층", copyright: "Copyright ⓒ 2022 by ebridge KOREA. All rights reserved.",
};
export const salesHeading = <>롯데카드에서만 국가 제한 없는<br /><span className="text-primary">더 라운지 eSIM 33%</span> 할인</>;
export const salesHero: BannerSlideProps[] = Array.from({ length: 10 }, () => ({
  background: "#D8E4F3", accent: "#2169EF", artwork: sampleBanners.heroArtwork, title: <><b>돌아오는 공항</b>에서도<br /><BannerHighlight>해외라운지</BannerHighlight> 쉽게 찾기!</>,
}));
export const pointBanner = <Banner background="#D9DEF2" artwork={<BannerArtwork kind="points" />}><span className="block text-sm text-foreground"><b>배너 타이틀</b><br />배너 서브 텍스트</span></Banner>;
const kakaoBanner = <Banner background="#FFEB00" artwork={<BannerArtwork kind="kakaopay" />}><b className="text-sm text-[#131920]">안전 귀국 시 100% 캐쉬백</b></Banner>;

type Layout = SalesMainScreenProps["layout"];
function product(kind: "world" | "domestic", id: string, layout: Layout): SalesMainItem {
  const hero = layout === "hero";
  return kind === "world"
    ? { type: "product", id, product: { name: "전세계 라운지 이용권", subtitle: hero ? "전세계 1,300여곳의 라운지" : "전세계 1,300여개의 라운지 이용", image: photo(sampleProducts.worldLounge), price: hero ? 45000 : 35000, priceUnit: "원부터", href: "#world" } }
    : { type: "product", id, product: { name: hero ? "국내 공항 라운지 이용권" : "국내 라운지 이용권", subtitle: hero ? "인천/김포/김해공항 라운지" : "인천/김포/김해공항 라운지 이용", image: photo(sampleProducts.matina), price: 45000, originalPrice: 77000, discount: "42%", href: "#domestic" } };
}
const kakao: SalesMainItem = { type: "banner", id: "kakao", banner: kakaoBanner };
const points: SalesMainItem = { type: "banner", id: "points", banner: pointBanner };
export function salesItems(layout: Layout): SalesMainItem[] {
  if (layout === "grid") return [product("world", "1", layout), product("domestic", "2", layout), kakao, product("world", "3", layout), product("domestic", "4", layout), points];
  return [product("world", "1", layout), product("domestic", "2", layout), kakao, product("domestic", "3", layout), points];
}
const deal = { name: "국내 라운지 이용권", subtitle: "인천/김포/김해공항 라운지", image: photo(sampleProducts.matina), price: 45000, originalPrice: 77000, discount: "42%" };
export const dealSeconds = 5 * 3600 + 32 * 60 + 17;
export const dealItems: SalesMainItem[] = [
  points,
  { type: "product", id: "open", product: { ...deal, dealSeconds, href: "#deal" } },
  { type: "product", id: "soon", product: { ...deal, status: { title: "매주 월요일 오전 10시", eyebrow: "Coming Soon!", deal: true } } },
  { type: "product", id: "ended", product: { ...deal, status: { title: "타임딜 종료" } } },
  { type: "product", id: "sold", product: { ...deal, originalPrice: undefined, discount: undefined, status: { title: "SOLD OUT" } } },
];

const usage = { title: "이용안내", items: ["전세계 1,300여개 공항 라운지를 이용할 수 있는 이용권입니다."] };
const caution = { title: "유의사항", items: ["인천, 김포, 김해공항에 위치한 국제선 제휴 라운지만 이용 가능합니다.", "본 권은 인천국제공항 제 2터미널 마티나 골드 라운지에서는 사용 불가합니다.", "라운지 이용시간은 각 라운지의 규정에 따릅니다.", "국내 공항 라운지 이용시간은 최대 3시간 입니다.", "라운지 만석시 입장이 제한될 수 있습니다.", "타 프로모션 또는 할인 쿠폰과 중복으로 사용하실 수 없습니다.", "본 권은 현금으로 교환되지 않습니다."] };
export const salesDetail: SalesDetailScreenProps = {
  name: "전세계 공항 라운지 이용권", subtitle: "전세계 1,300여개 공항 라운지", image: photo(sampleProducts.matina), price: 38000, originalPrice: 60000, discount: "37%",
  benefit: { title: "VIP PICK 혜택", text: "이번 트립365 X 더라운지 콜라보에서는\n이러한 혜택이 스페셜하게 더 제공된답니다.\n이런 기회 놓치면 아쉬워요!!!" },
  cartCount: 12,
  sections: [{ title: "상품소개", items: usage.items }, usage, caution],
};
export const detailNotice = <><b>T멤버십 T로밍 5천원 추가 할인</b><br />주문/결제 화면에서 할인쿠폰을 꼭 등록하세요!</>;
export const productOptions = [{ label: "옵션 1을 선택하세요.", choices: ["성인 1인", "성인 2인"] }, { label: "옵션 2를 선택하세요.", choices: ["1매", "2매"] }];

const amount = (value: string, discount: string) => [{ label: "상품금액", value }, { label: "즉시 할인", value: discount, tone: "discount" as const }];
const multi: CartItem = { product: { id: "multi", name: "국내 라운지 이용권 (다인권)", image: sampleProducts.matina, price: 408000, originalPrice: 720000, discount: "42%" }, option: "인원 x 3명, 매수 x 4개", amounts: amount("720,000원", "-312,000원"), total: "408,000원" };
export const giftItem = multi;
export const buyItem: CartItem = { product: { id: "single", name: "국내 라운지 이용권 (1인권)", image: sampleProducts.matina, price: 70000, originalPrice: 120000, discount: "42%" }, option: "매수 1매", amounts: [...amount("120,000원", "-50,000원"), { label: "상품 쿠폰 할인", value: "0원" }], total: "70,000원" };
export const cartItems: CartItem[] = [
  multi,
  { product: { id: "dining", name: "공항 다이닝 이용권", image: sampleProducts.worldLounge, price: 30000, originalPrice: 32000, discount: "6%" }, quantity: { value: 2, max: 10 }, amounts: amount("32,000원", "-2,000원"), total: "30,000원" },
  { product: { id: "limousine", name: "K공항 리무진 1회권", image: sampleProductArtworks.limousine, artwork: true, price: 46000, originalPrice: 48000, discount: "6%" }, option: "성인 x 2명, 소인 x 1명", amounts: [{ label: "상품금액 (성인)", value: "36,000원" }, { label: "상품금액 (소인)", value: "12,000원" }, { label: "즉시 할인", value: "-2,000원", tone: "discount" }], total: "46,000원" },
  { product: { id: "esim", name: "더 라운지 eSIM (5GB)", image: sampleProductArtworks.esim, artwork: true, price: 15900, originalPrice: 21800, discount: "27%", notice: "구매수량이 제한된 상품" }, quantity: { value: 1, max: 1 }, amounts: amount("21,800원", "-5,900원"), total: "15,900원" },
];
/** 선택한 세 상품(다이닝·리무진·eSIM) 합계. 시안 숫자(821,800원)는 선택 상태와 맞지 않아 계산해 넣었습니다. */
export const cartSummary = [{ label: "상품 금액", value: "101,800원" }, { label: "즉시 할인", value: "-9,900원", tone: "discount" as const }];
export const cartTotal = "91,900원";
export const cartOptions = [{ label: "인원", value: 1 }, { label: "매수", value: 1 }];

export const paySummary = [{ label: "상품 금액", value: "120,000원" }, { label: "즉시 할인", value: "-50,000원", tone: "discount" as const }, { label: "상품 쿠폰 할인", value: "-5,000원", tone: "discount" as const }];
export const payTotal = "65,000원";

export const voucher: Voucher = {
  title: "[기업명] 국내 라운지 이용권", validUntil: "2026.09.12 23:00:00", place: "Matina Gold Lounge", qr: samplePassQr, code: "8570 0178 9899 0386",
  sections: [usage, caution, { title: "취소/환불 규정", items: ["구매 후 14일 이내에만 취소/환불이 가능합니다.", "선물하거나 받은 이용권은 취소/환불이 불가합니다."] }],
};
export const orderNumber = "채널코드_123456789";
export const orderedProduct = { id: "1", orderNumber: "채널코드_12345678", name: "국내 라운지 이용권", image: sampleProducts.matina, code: "8570 0178 9899 0386", confirmedAt: "2026.08.23 (일)", quantity: "2매" };
const method: [string, string] = ["신한카드", "465887*********111*"];
export const unusedOrder: OrderGroup = { id: "unused", used: false, products: [orderedProduct, { ...orderedProduct, id: "2" }], amounts: paySummary, method, total: payTotal };
export const usedOrder: OrderGroup = { id: "used", used: true, products: [orderedProduct], amounts: [...paySummary.slice(0, 2), { label: "상품 쿠폰 할인", value: "-3,000원", tone: "discount" }], method, total: "67,000원" };
export const memberNotice = <>[기업명] X 더라운지 사이트에서<br /><b>주문/결제한 이용권만 조회</b>할 수 있어요!</>;
export const guestNotice = <><b>혹시 더 라운지 회원이신가요?</b><br />상단 왼쪽에 있는 “더라운지 로그인”으로<br />주문 내역을 편하게 확인하세요</>;
export const receipt: Receipt = {
  order: [{ label: "주문번호", value: <b>{orderNumber}</b> }, { label: "주문상품", value: "국내 라운지 이용권" }],
  amounts: [{ label: "상품 금액", value: "23,000원" }, { label: "매수", value: "2" }, { label: "금액 합계", value: "46,000원" }, { label: "즉시 할인", value: "-5,000원", tone: "discount" }, { label: "상품 쿠폰 할인", value: "-3,000원", tone: "discount" }],
  total: "38,000원",
  extra: [{ label: "취소 금액", value: "0원" }, { label: "부가세", value: "0원" }],
  payment: [{ label: "승인 일시", value: "2026.10.01 17:00:24" }, { label: "승인 번호", value: "1233446" }, { label: "카드 종류", value: "신한카드" }, { label: "카드 번호", value: "46*************13" }],
};
