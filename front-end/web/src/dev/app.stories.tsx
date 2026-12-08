import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AppFrame } from "../app/_components/app-frame";
import HomePage from "../app/page";
import LoadingPage from "../app/loading";
import ErrorPage from "../app/error";
import NotFoundPage from "../app/not-found";

const meta = {
  title: "App/Routes",
  component: HomePage,
  decorators: [(Story) => <AppFrame><Story /></AppFrame>],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof HomePage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Home: Story = { name: "진입 화면" };
export const Loading: Story = { name: "로딩", render: () => <LoadingPage /> };
export const Error: Story = { name: "오류", render: () => <ErrorPage reset={() => window.location.reload()} /> };
export const NotFound: Story = { name: "404", render: () => <NotFoundPage /> };
