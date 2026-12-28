"use client";

import { useLayerOpen, useRegisterLayer } from "@lounge/ui/layer-state";

/**
 * 앱 전체에서 함께 아는 '지금 열려 있는 화면 층'입니다.
 * 여는 쪽은 useRegisterAppLayer로 자기 층을 알리고, 다른 UI는 useAppLayerOpen으로 열림 여부만 읽어 스스로 숨기거나 멈춥니다.
 * 층을 보여 주는 컴포넌트가 화면에 있는 동안만 열림이라서, 라우트 화면이든 덮는 화면이든 닫힘 처리를 따로 하지 않습니다.
 */
export type AppLayer = "all-menu";

/** 이 컴포넌트가 화면에 있는 동안(open이 false면 제외) 해당 층을 열림으로 알립니다. */
export function useRegisterAppLayer(layer: AppLayer, open = true) {
  useRegisterLayer(layer, open);
}

/** 해당 층이 열려 있는지. 서버 렌더링에서는 항상 닫힘입니다. */
export function useAppLayerOpen(layer: AppLayer) {
  return useLayerOpen(layer);
}
