import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import HomePage from "../app/page";
import LoadingPage from "../app/loading";
import ErrorPage from "../app/error";
import NotFoundPage from "../app/not-found";

const meta = {
  title: "App/Routes",
  component: HomePage,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof HomePage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Home: Story = { name: "메인 · 여정 등록 후" };
export const Loading: Story = { name: "로딩", render: () => <LoadingPage /> };
export const Error: Story = { name: "오류", render: () => <ErrorPage reset={() => window.location.reload()} /> };
export const NotFound: Story = { name: "404", render: () => <NotFoundPage /> };
