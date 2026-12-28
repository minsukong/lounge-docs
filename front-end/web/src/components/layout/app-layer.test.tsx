import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { AllMenu } from "../../features/all-menu/all-menu";
import { AppLayout } from "./app-layout";

function Screen({ allMenu }: { allMenu: boolean }) {
  return (
    <>
      <AppLayout header={null} footer={<nav aria-label="하단 탐색" />} floating={<button type="button">퀵 메뉴</button>}>본문</AppLayout>
      {allMenu && <AllMenu />}
    </>
  );
}

test("전체 메뉴가 열려 있는 동안만 다른 화면 틀의 플로팅 버튼과 여유 공간을 뺀다", () => {
  const { container, rerender } = render(<Screen allMenu={false} />);
  const main = screen.getByRole("main");
  main.scrollTop = 100;
  fireEvent.scroll(main);
  const space = () => container.querySelector('[data-slot="floating-space"]');
  expect(screen.getByRole("button", { name: "퀵 메뉴" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "맨 위로" })).toBeInTheDocument();
  expect(space()).not.toBeNull();

  rerender(<Screen allMenu />);
  expect(screen.queryByRole("button", { name: "퀵 메뉴" })).toBeNull();
  expect(screen.queryByRole("button", { name: "맨 위로" })).toBeNull();
  expect(space()).toBeNull();
  expect(screen.getByRole("navigation", { name: "하단 탐색" })).toBeInTheDocument();

  rerender(<Screen allMenu={false} />);
  expect(screen.getByRole("button", { name: "퀵 메뉴" })).toBeInTheDocument();
  expect(space()).not.toBeNull();
});
