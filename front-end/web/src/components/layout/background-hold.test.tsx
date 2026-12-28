import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import { AlertDialog } from "@lounge/ui/alert-dialog";
import { AppLayout } from "./app-layout";
import { QuickMenu } from "./quick-menu";

const layout = (
  <AppLayout header={null} floating={<QuickMenu />}>
    <AlertDialog trigger="모달 열기" title="확인" />
  </AppLayout>
);

test("모달이 열려 있는 동안만 본문 스크롤을 잠근다", async () => {
  render(layout);
  const main = screen.getByRole("main");
  await userEvent.click(screen.getByRole("button", { name: "모달 열기" }));
  expect(main.style.overflow).toBe("hidden");
  await userEvent.click(screen.getByRole("button", { name: "취소" }));
  await waitFor(() => expect(main.style.overflow).toBe(""));
});

test("퀵 메뉴는 모달처럼 포커스를 가두고 닫으면 버튼으로 돌려준다", async () => {
  render(layout);
  const main = screen.getByRole("main");
  await userEvent.click(screen.getByRole("button", { name: "퀵 메뉴" }));
  expect(screen.getByRole("dialog", { name: "퀵 메뉴" })).toBeInTheDocument();
  await waitFor(() => expect(screen.getByRole("button", { name: "퀵 메뉴 닫기" })).toHaveFocus());
  expect(main.style.overflow).toBe("hidden");
  for (let count = 0; count < 7; count += 1) {
    await userEvent.tab();
    expect(main).not.toContainElement(document.activeElement as HTMLElement);
  }
  await userEvent.keyboard("{Escape}");
  await waitFor(() => expect(screen.getByRole("button", { name: "퀵 메뉴" })).toHaveFocus());
  expect(main.style.overflow).toBe("");
});
