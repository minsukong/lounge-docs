"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";

/** 넘기기 기준(시안 8944:19426): 카드 간격의 25% 이상 밀거나, 더 짧아도 빠르게 튕기면 넘기고 아니면 제자리로 돌아갑니다. */
const RULE = { distance: 0.25, flick: 0.4, flickMin: 10 };
/** 이만큼 움직여야 넘기기로 봅니다(px). 그 전에는 누르기입니다. */
const DRAG_START = 6;
/** 처음·끝 카드에서 더 밀 때 따라오는 비율 */
const EDGE_RESISTANCE = 0.3;
/** 멈추는 빠르기. 튕김 없이 멈춥니다. */
const SETTLE_RATE = 14;

type Gesture = { id: number; x: number; y: number; start: number; log: [time: number, x: number][]; dragging: boolean };

/**
 * 손가락을 그대로 따라오는 카드 넘기기. 카드·이름·이용권이 같은 위치 값 하나로 함께 움직여야 해서 Swiper(Embla) 대신 씁니다.
 * onFrame은 움직이는 동안 매 프레임 불립니다. 렌더링 없이 style만 바꾸세요. position 1.5는 두 번째와 세 번째 카드의 중간입니다.
 */
export function useCardSwipe({ count, initial = 0, step, onFrame }: {
  count: number;
  initial?: number;
  /** 카드 한 장을 넘기는 거리(px) */
  step: () => number;
  onFrame: (position: number) => void;
}) {
  const last = Math.max(0, count - 1);
  const clamp = (value: number) => Math.min(last, Math.max(0, value));
  const [index, setIndex] = useState(() => clamp(initial));
  const position = useRef(index);
  const frame = useRef(0);
  const gesture = useRef<Gesture | null>(null);
  const moved = useRef(false);
  const paint = useRef(onFrame);

  // 렌더링 뒤에도 움직이던 위치를 그대로 다시 칠합니다.
  useLayoutEffect(() => {
    paint.current = onFrame;
    onFrame(position.current);
  });
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const move = useCallback((value: number) => {
    position.current = value;
    paint.current(value);
  }, []);

  /** velocity는 손을 뗀 순간의 속도(카드/초)입니다. */
  function settle(target: number, velocity = 0) {
    cancelAnimationFrame(frame.current);
    const next = clamp(target);
    setIndex(next);
    const offset = position.current - next;
    if ((!offset && !velocity) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return move(next);
    const started = performance.now();
    const tick = (now: number) => {
      const time = Math.max(0, (now - started) / 1000);
      const rest = (offset + (velocity + SETTLE_RATE * offset) * time) * Math.exp(-SETTLE_RATE * time);
      if (time > 0.9 || (time > 0.1 && Math.abs(rest) < 0.0008)) return move(next);
      move(next + rest);
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }

  function onPointerDown(event: PointerEvent<HTMLElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    cancelAnimationFrame(frame.current);
    moved.current = false;
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, start: position.current, log: [[event.timeStamp, event.clientX]], dragging: false };
  }

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    const current = gesture.current;
    if (current?.id !== event.pointerId) return;
    // 넘기기 전에 영역 밖에서 마우스를 뗀 경우
    if (event.buttons === 0) return onPointerEnd(event);
    current.log.push([event.timeStamp, event.clientX]);
    const dx = event.clientX - current.x;
    if (!current.dragging) {
      if (Math.abs(dx) < DRAG_START || Math.abs(dx) < Math.abs(event.clientY - current.y)) return;
      current.dragging = moved.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    const next = current.start - dx / step();
    const edge = clamp(next);
    move(edge + (next - edge) * EDGE_RESISTANCE);
  }

  function onPointerEnd(event: PointerEvent<HTMLElement>) {
    const current = gesture.current;
    if (current?.id !== event.pointerId) return;
    // 터치는 처음 닿은 버튼이 포인터를 잡고 있다가 넘기기 시작할 때 놓습니다. 그 신호는 취소가 아닙니다.
    if (event.type === "lostpointercapture" && event.target !== event.currentTarget) return;
    gesture.current = null;
    if (!current.dragging || event.type !== "pointerup") return settle(index);
    const dx = event.clientX - current.x;
    const recent = current.log.find(([time]) => event.timeStamp - time <= 80);
    const elapsed = recent ? event.timeStamp - recent[0] : 0;
    const speed = recent && elapsed > 0 ? (event.clientX - recent[1]) / elapsed : 0;
    const flicked = Math.abs(speed) >= RULE.flick && Math.abs(dx) >= RULE.flickMin;
    const turn = flicked ? Math.sign(speed) === Math.sign(dx) : Math.abs(dx) >= step() * RULE.distance;
    settle(turn ? index - Math.sign(dx) : index, (-speed * 1000) / step());
  }

  /** 넘기다가 손을 뗀 자리의 버튼이 눌리지 않게 합니다. */
  function onClickCapture(event: MouseEvent<HTMLElement>) {
    if (!moved.current || event.detail === 0) return;
    moved.current = false;
    event.preventDefault();
    event.stopPropagation();
  }

  /** 좌우 화살표, Home, End로 옮긴 카드 순번. 넘기는 키가 아니면 undefined입니다. */
  function selectByKey(event: KeyboardEvent<HTMLElement>) {
    if (gesture.current || event.altKey || event.ctrlKey || event.metaKey) return;
    const next = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    settle(next);
    return clamp(next);
  }

  return {
    index,
    select: (next: number) => settle(next),
    selectByKey,
    handlers: { onPointerDown, onPointerMove, onPointerUp: onPointerEnd, onPointerCancel: onPointerEnd, onLostPointerCapture: onPointerEnd, onClickCapture },
  };
}
