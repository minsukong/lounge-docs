/**
 * Storybook 예시용 이미지 주소 모음(운영 콘텐츠 아님).
 * web 화면 Story(메인 등)가 packages/ui의 예시 사진을 함께 쓰도록 한곳에서 내보냅니다.
 * 실제 화면에서는 API·운영 콘텐츠로 받은 주소를 씁니다.
 */
// Vite가 이미지를 함께 묶도록 new URL에 경로 문자열을 그대로 씁니다(함수로 감싸면 빌드에서 빠집니다).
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
};

export const sampleBanners = {
  heroArtwork: new URL("../components/assets/banner-hero-lounge.png", import.meta.url).href,
  heroImage: new URL("../components/assets/banner-hero-sample.png", import.meta.url).href,
  ads: [
    {
      src: new URL("../components/assets/banner-ad-kakaopay.png", import.meta.url).href,
      tabletSrc: new URL("../components/assets/banner-ad-kakaopay-tablet.png", import.meta.url).href,
      alt: "카카오페이 손해보험 안전 귀국 시 10% 캐시백 (최대 3만원)",
    },
    { src: new URL("../components/assets/banner-ad-sample-1.png", import.meta.url).href, alt: "라운지 이용권 첫 구매 시 10% 캐시백 (최대 3만원)" },
    { src: new URL("../components/assets/banner-ad-sample-2.png", import.meta.url).href, alt: "공항 라운지 지금 예약하면 2,000P 적립 (선착순 1,000명)" },
    { src: new URL("../components/assets/banner-ad-sample-3.png", import.meta.url).href, alt: "해외여행자 보험 가입 고객 전원 라운지 무료 (기간 한정)" },
  ],
};
