/** 이용권 QR 예시(연동 전 표시용) */
export const samplePassQr = new URL("./assets/sample-qr.png", import.meta.url).href;

export const sampleJourneyPass = new URL("./assets/journey-pass.png", import.meta.url).href;
export const samplePassLogos = [
  { name: "DRAGONPASS", src: new URL("./assets/pass-dragonpass.svg", import.meta.url).href, width: 96 },
  { name: "PLAZA PREMIUM LOUNGE", src: new URL("./assets/pass-plaza-premium.svg", import.meta.url).href, width: 48 },
];

/** 메인 화면과 공통 UI Story에서 공유하는 시안 이미지입니다. */
export const sampleProducts = {
  worldLounge: new URL("./assets/world-lounge.jpg", import.meta.url).href,
  matina: new URL("./assets/matina.jpg", import.meta.url).href,
  expressTrain: new URL("./assets/express-train.jpg", import.meta.url).href,
  esim: new URL("./assets/esim.jpg", import.meta.url).href,
  lounge: new URL("./assets/lounge.jpg", import.meta.url).href,
};

export const sampleCards = {
  shinhan: new URL("./assets/card-sh-best.png", import.meta.url).href,
  marriott: new URL("./assets/card-marriott.png", import.meta.url).href,
  diners: new URL("./assets/card-diners.png", import.meta.url).href,
  hanaJade: new URL("./assets/card-hana-jade.jpg", import.meta.url).href,
  hanaJadePortrait: new URL("./assets/card-hana-jade-portrait.jpg", import.meta.url).href,
  ibkK22Portrait: new URL("./assets/card-ibk-k22-portrait.jpg", import.meta.url).href,
  hanaMilePortrait: new URL("./assets/card-hana-mile1-portrait.jpg", import.meta.url).href,
  shinhanBest: new URL("./assets/card-shinhan-best.jpg", import.meta.url).href,
  marriottWide: new URL("./assets/card-marriott-samsung.jpg", import.meta.url).href,
  ibkK22: new URL("./assets/card-ibk-k22.jpg", import.meta.url).href,
  hanaMile: new URL("./assets/card-hana-mile1.jpg", import.meta.url).href,
  dinersPortrait: new URL("./assets/card-diners-portrait.png", import.meta.url).href,
  shinhanMarriott: new URL("./assets/card-shinhan-marriott.png", import.meta.url).href,
};

/** 배경이 투명한 상품 그림(리무진, eSIM) */
export const sampleProductArtworks = {
  limousine: new URL("./assets/product-limousine.png", import.meta.url).href,
  esim: new URL("./assets/product-esim.png", import.meta.url).href,
};

export const sampleBanners = {
  heroTraveler: new URL("./assets/banner-hero-traveler.png", import.meta.url).href,
  points: new URL("./assets/banner-points.png", import.meta.url).href,
  heroArtwork: new URL("./assets/banner-hero-lounge.png", import.meta.url).href,
  ads: [
    {
      src: new URL("./assets/banner-ad-kakaopay.png", import.meta.url).href,
      tabletSrc: new URL("./assets/banner-ad-kakaopay-tablet.png", import.meta.url).href,
      alt: "카카오페이 손해보험 안전 귀국 시 10% 캐시백 (최대 3만원)",
    },
    { src: new URL("./assets/banner-ad-sample-1.png", import.meta.url).href, alt: "라운지 이용권 첫 구매 시 10% 캐시백 (최대 3만원)" },
    { src: new URL("./assets/banner-ad-sample-2.png", import.meta.url).href, alt: "공항 라운지 지금 예약하면 2,000P 적립 (선착순 1,000명)" },
    { src: new URL("./assets/banner-ad-sample-3.png", import.meta.url).href, alt: "해외여행자 보험 가입 고객 전원 라운지 무료 (기간 한정)" },
  ],
};
