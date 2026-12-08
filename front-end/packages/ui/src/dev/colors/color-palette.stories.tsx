import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { componentTokens, radiusTokens, themeTokens } from "./theme-tokens";

function ThemeColors({ mode = "light" }: { mode?: "light" | "dark" }) {
  return (
    <main className="min-h-screen space-y-8 bg-background p-6 text-foreground">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold">lounge 색상 토큰</h1>
        <p className="text-sm text-muted-foreground">base-nova · 의미 토큰 · {mode}</p>
        <p className="text-sm text-muted-foreground">Figma에서 연결된 의미 색과 모서리 값입니다. 상단 테마 메뉴로 light·dark를 비교하세요.</p>
      </header>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {themeTokens.map((token) => (
          <li key={token.name} className="overflow-hidden rounded-xl border bg-card text-card-foreground">
            <div className="h-20 border-b" style={{ backgroundColor: `var(${token.variable})` }} aria-hidden="true" />
            <div className="space-y-1 p-4">
              <h2 className="text-sm font-medium">{token.name}</h2>
              <p className="break-all text-xs text-muted-foreground">{token[mode]}</p>
              <code className="text-xs text-muted-foreground">{token.variable}</code>
            </div>
          </li>
        ))}
      </ul>
      <section className="space-y-3" aria-label="라운드 단계">
        <h2 className="text-lg font-medium">모서리 토큰</h2>
        <div className="flex flex-wrap gap-4">
          {radiusTokens.map(({ name, variable, value }) => (
            <div key={name} className="grid size-20 place-items-center border bg-muted text-sm" style={{ borderRadius: `var(${variable})` }}>{name} · {value}</div>
          ))}
        </div>
      </section>
    </main>
  );
}

const meta = {
  title: "Foundations/Tokens",
  component: ThemeColors,
  render: (args, context) => <ThemeColors {...args} mode={context.globals.theme === "dark" ? "dark" : "light"} />,
  parameters: { layout: "fullscreen", controls: { disable: true } },
} satisfies Meta<typeof ThemeColors>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Lounge: Story = { name: "색상과 모서리" };

export const Components: Story = {
  name: "컴포넌트 변수",
  render: () => (
    <main className="mx-auto min-h-screen max-w-5xl space-y-4 bg-background px-5 py-8 text-foreground">
      <h1 className="text-2xl font-semibold">lounge 컴포넌트 토큰</h1>
      <p className="text-sm text-muted-foreground">치수는 Figma의 16px을 1rem으로 환산한 값이에요.</p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b">
              <th scope="col" className="py-2 pr-4">Tokens Studio</th>
              <th scope="col" className="py-2 pr-4">CSS 변수</th>
              <th scope="col" className="py-2">값</th>
            </tr>
          </thead>
          <tbody>
            {componentTokens.map(({ name, variable, value }) => (
              <tr key={name} className="border-b">
                <th scope="row" className="py-2 pr-4 font-normal"><code>{name}</code></th>
                <td className="py-2 pr-4"><code>{variable}</code></td>
                <td className="py-2 whitespace-nowrap">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  ),
};
