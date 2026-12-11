/// <reference types="vite/client" />
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { composeStories } from "@storybook/react";
import { expect, it, vi } from "vitest";
import { AlertDialog } from "../components/alert-dialog";
import { DataTable } from "../components/data-table";

import * as alertStories from "../components/alert.stories";
import * as buttonStories from "../components/button.stories";

const stories = import.meta.glob("../components/*.stories.tsx", {
  eager: true,
});

const examples = Object.entries(stories).flatMap(([file, module]) => {
  const composed = composeStories(module as Parameters<typeof composeStories>[0]);
  return Object.entries(composed).map(([name, Example]) => ({
    name: file.split("/").at(-1) + " / " + name,
    Example: Example as React.ComponentType,
  }));
});

// Figma 원본이 없는 Story. Lounge Icon은 여러 화면의 아이콘을 우리가 공통으로 모아 둔 것이라 연결 대상이 없습니다(kong 확인).
const designPending = new Set(["icon.stories.tsx"]);
const designTargets = Object.entries(stories).flatMap(([file, module]) => {
  const fileName = file.split("/").at(-1) ?? file;
  if (designPending.has(fileName)) return [];
  const composed = composeStories(module as Parameters<typeof composeStories>[0]);
  return Object.entries(composed).map(([name, Example]) => ({
    name: fileName + " / " + name,
    design: (Example as unknown as { parameters?: { design?: unknown } }).parameters?.design,
  }));
});

// 모든 컴포넌트 Story는 Storybook Design 탭에 Figma 원본이 연결돼 있어야 합니다(meta 기본 연결 또는 Story별 연결).
it.each(designTargets)("links $name to a Figma design", ({ design }) => {
  expect(design).toBeTruthy();
});

it.each(examples)("renders $name", ({ Example }) => {
  const { container, baseElement } = render(<Example />);
  expect(container.childElementCount > 0 || Boolean(baseElement.querySelector("[data-base-ui-portal]"))).toBe(true);
});

it("only confirms the alert dialog after an explicit confirmation", async () => {
  const user = userEvent.setup();
  const confirm = vi.fn();
  render(
    <AlertDialog
      trigger="삭제"
      title="파일 삭제"
      description="파일을 삭제할까?"
      onConfirm={confirm}
    />,
  );
  const trigger = screen.getByRole("button", { name: "삭제" });
  await user.click(trigger);
  await user.click(within(screen.getByRole("alertdialog")).getByText("취소"));
  expect(confirm).not.toHaveBeenCalled();
  await user.click(trigger);
  await user.click(within(screen.getByRole("alertdialog")).getByText("확인"));
  expect(confirm).toHaveBeenCalledTimes(1);
});

it("sorts all rows before paginating", async () => {
  const user = userEvent.setup();
  render(<DataTable headers={["수량"]} rows={[["12"], ["3"]]} pageSize={1} />);
  await user.click(screen.getByRole("button", { name: /수량/ }));
  expect(screen.getByRole("cell")).toHaveTextContent("3");
  await user.click(screen.getByRole("button", { name: "다음" }));
  expect(screen.getByRole("cell")).toHaveTextContent("12");
});

it("renders the four Alert examples and uses the shared compact action", () => {
  const { Examples } = composeStories(alertStories);
  const { Compact } = composeStories(buttonStories);
  const gallery = render(<Examples />);
  for (const title of ["대표 구성", "위험 동작", "동작", "사용자 지정 색상"]) {
    expect(screen.getByRole("heading", { name: title })).toBeVisible();
  }
  expect(screen.getByRole("alert")).toHaveTextContent("결제 실패");
  expect(screen.getByText("Account updated successfully")).toBeVisible();
  expect(screen.getByText("다크 모드를 사용할 수 있습니다.")).toBeVisible();
  expect(screen.getByText("구독이 3일 후에 만료됩니다.")).toBeVisible();
  const action = screen.getByRole("button", { name: "켜기" });
  expect(action).toHaveAttribute("data-slot", "button");
  expect(action).toHaveAttribute("data-size", "compact");
  gallery.unmount();
  render(<Compact />);
  expect(screen.getByRole("button", { name: "켜기" })).toHaveAttribute("data-size", "compact");
});
