"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";

/**
 * 화면 위에 열려 있는 층(전체 메뉴, 모달 등)을 앱 전체에서 함께 아는 공통 상태입니다.
 * 같은 층이 겹쳐 열려도(모달 위 모달 등) 마지막 하나가 닫힐 때 닫힘이 되도록 개수로 셉니다.
 */
const openCounts = new Map<string, number>();
const listeners = new Set<() => void>();

function changeCount(layer: string, step: 1 | -1) {
  openCounts.set(layer, (openCounts.get(layer) ?? 0) + step);
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

/** 이 컴포넌트가 화면에 있는 동안(open이 false면 제외) 해당 층을 열림으로 알립니다. */
export function useRegisterLayer(layer: string, open = true) {
  // 그리기 전에 반영해 숨겨야 할 요소가 한 번 깜빡이지 않게 합니다.
  useLayoutEffect(() => {
    if (!open) return;
    changeCount(layer, 1);
    return () => changeCount(layer, -1);
  }, [layer, open]);
}

/** 해당 층이 열려 있는지. 서버 렌더링에서는 항상 닫힘입니다. */
export function useLayerOpen(layer: string) {
  return useSyncExternalStore(subscribe, () => (openCounts.get(layer) ?? 0) > 0, () => false);
}

const BACKGROUND_HOLD = "background-hold";

/** 열려 있는 동안 뒤 화면(본문 스크롤, 배너 자동 넘김)을 멈춥니다. */
export function useHoldBackground(open = true) {
  useRegisterLayer(BACKGROUND_HOLD, open);
}

/** 모달류의 Portal 안에 두면, 닫힘 모션이 끝나 사라질 때까지 뒤 화면을 멈춥니다. */
export function BackgroundHold() {
  useHoldBackground();
  return null;
}

/** 모달류가 열려 뒤 화면을 멈춰야 하는지 */
export function useBackgroundHeld() {
  return useLayerOpen(BACKGROUND_HOLD);
}
