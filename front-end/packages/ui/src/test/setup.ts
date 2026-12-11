import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

if (!window.matchMedia) {
  vi.stubGlobal("matchMedia", (media: string) => Object.assign(new EventTarget(), {
    media,
    matches: false,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
  }));
}

// Embla(Swiper)가 쓰는 관찰자 API는 jsdom에 없어 빈 구현으로 채웁니다.
class NoopObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
if (!("IntersectionObserver" in window)) vi.stubGlobal("IntersectionObserver", NoopObserver);
if (!("ResizeObserver" in window)) vi.stubGlobal("ResizeObserver", NoopObserver);

// Base UI ScrollArea가 쓰는 Web Animations API도 jsdom에 없어 빈 목록을 돌려줍니다.
if (!("getAnimations" in Element.prototype)) {
  Object.defineProperty(Element.prototype, "getAnimations", { value: () => [], configurable: true });
}

afterEach(cleanup);
