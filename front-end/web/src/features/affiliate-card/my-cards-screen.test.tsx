import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, test, vi } from "vitest";
import { myCards } from "./affiliate-card-content";
import { MyCardsScreen } from "./my-cards-screen";

// jsdom에는 화면 폭이 없어 카드 폭은 230px로 계산됩니다(간격 212px). 멈추는 움직임은 줄이기 설정으로 건너뜁니다.
beforeEach(() => {
  vi.stubGlobal("matchMedia", (query: string) => ({ matches: query.includes("reduce"), media: query, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }));
  Element.prototype.setPointerCapture = vi.fn();
});
const current = () => screen.getByText(/^\d \/ 3, /).textContent;
const drag = (dx: number) => {
  const deck = screen.getByRole("region", { name: "등록한 카드" });
  const event = (type: string, clientX: number, time: number, target: Element = deck) => {
    const pointer = new MouseEvent(type, { bubbles: true, cancelable: true, clientX, button: 0, buttons: type === "pointerup" ? 0 : 1 });
    Object.defineProperties(pointer, { pointerId: { value: 1 }, isPrimary: { value: true }, timeStamp: { value: time } });
    act(() => { target.dispatchEvent(pointer); });
  };
  event("pointerdown", 200, 0);
  event("pointermove", 200 + dx, 300);
  // 터치: 버튼이 잡고 있던 포인터를 놓는 신호
  event("lostpointercapture", 200 + dx, 310, deck.querySelector("button")!);
  event("pointermove", 200 + dx, 500);
  event("pointerup", 200 + dx, 550);
};

test("가운데 카드를 누르면 뒤집히고, 넘기면 앞면으로 돌아온다", async () => {
  render(<MyCardsScreen cards={myCards()} initialCard={1} />);
  await userEvent.click(screen.getByRole("button", { name: "메리어트 본보이 더 프레스티지 혜택 요약 보기" }));
  expect(screen.getByRole("button", { name: "메리어트 본보이 더 프레스티지 카드 앞면 보기" })).toBeVisible();
  await userEvent.click(screen.getByRole("button", { name: /SKYPASS.* 보기/ }));
  expect(current()).toMatch(/^3 \/ 3/);
  await userEvent.click(screen.getByRole("button", { name: "메리어트 본보이 더 프레스티지 보기" }));
  expect(screen.getByRole("button", { name: "메리어트 본보이 더 프레스티지 혜택 요약 보기" })).toBeVisible();
});

test("카드 간격의 25% 이상 밀면 넘어가고 덜 밀면 제자리로 돌아온다", () => {
  render(<MyCardsScreen cards={myCards()} initialCard={1} />);
  drag(-50);
  expect(current()).toMatch(/^2 \/ 3/);
  drag(-60);
  expect(current()).toMatch(/^3 \/ 3/);
  drag(-200);
  expect(current()).toMatch(/^3 \/ 3/);
});

test("방향키로 넘기면 초점도 옮겨 간다", () => {
  render(<MyCardsScreen cards={myCards()} initialCard={1} />);
  const deck = screen.getByRole("region", { name: "등록한 카드" });
  fireEvent.keyDown(deck, { key: "ArrowLeft" });
  expect(current()).toMatch(/^1 \/ 3/);
  expect(screen.getByRole("button", { name: /다이너스클럽/ })).toHaveFocus();
  fireEvent.keyDown(deck, { key: "End" });
  expect(current()).toMatch(/^3 \/ 3/);
});
