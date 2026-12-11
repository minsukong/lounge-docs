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

afterEach(cleanup);
