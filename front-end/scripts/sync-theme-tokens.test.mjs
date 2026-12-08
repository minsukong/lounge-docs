import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, writeFile, copyFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

async function fixture(t) {
  const root = await mkdtemp(path.join(tmpdir(), "lounge-theme-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  for (const dir of ["tokens/lounge", "front-end/scripts", "front-end/packages/ui/src/dev/colors"]) {
    await mkdir(path.join(root, dir), { recursive: true });
  }
  const script = path.join(root, "front-end/scripts/sync-theme-tokens.mjs");
  await copyFile(new URL("./sync-theme-tokens.mjs", import.meta.url), script);
  const source = JSON.parse(await readFile(new URL("../../tokens/lounge/tokens.json", import.meta.url), "utf8"));
  const input = path.join(root, "tokens/lounge/tokens.json");
  await writeFile(input, JSON.stringify(source));
  return {
    css: path.join(root, "front-end/packages/ui/src/theme-tokens.css"),
    stories: path.join(root, "front-end/packages/ui/src/dev/colors/theme-tokens.ts"),
    source,
    save: () => writeFile(input, JSON.stringify(source)),
    run: (...args) => spawnSync(process.execPath, [script, ...args], { encoding: "utf8" }),
  };
}

test("lounge 모드별 색상과 컴포넌트 변수를 생성한다", async (t) => {
  const f = await fixture(t);
  assert.equal(f.run().status, 0);
  const css = await readFile(f.css, "utf8");
  const stories = await readFile(f.stories, "utf8");
  assert.match(css, /:root \{[\s\S]*--background: #FFFFFF;/);
  assert.match(css, /\.dark \{[\s\S]*--background: #131920;/);
  assert.match(css, /--primary: #435CBC;/);
  assert.match(css, /--button-height-default: 2\.5rem;/);
  assert.match(css, /--input-height-default: 2\.5rem;/);
  assert.match(css, /--button-padding-inline-default: 0\.625rem;/);
  assert.match(css, /--button-primary-hover-background: #364996;/);
  assert.match(css, /--icon-button-primary-hover-opacity: 0\.8;/);
  assert.match(css, /--input-disabled-background: #E5E5E580;/);
  assert.match(css, /\.dark \{[^}]*--primary-hover: #4E5968;/);
  assert.match(css, /--radius-sm: var\(--lounge-radius-sm\);/);
  assert.match(stories, /export const radiusTokens/);
  assert.match(stories, /export const componentTokens/);
  assert.match(stories, /components\.textarea\.min-height/);
  assert.doesNotMatch(css, /--chart-|--sidebar-/);
  assert.equal(f.run("--check").status, 0);
});

test("원본 변경 뒤 오래된 생성물을 감지하고 Dark만 갱신한다", async (t) => {
  const f = await fixture(t);
  assert.equal(f.run().status, 0);
  f.source.dark.background.value = "#010203";
  await f.save();
  assert.notEqual(f.run("--check").status, 0);
  assert.equal(f.run().status, 0);
  const css = await readFile(f.css, "utf8");
  assert.match(css, /:root \{[\s\S]*--background: #FFFFFF;/);
  assert.match(css, /\.dark \{[\s\S]*--background: #010203;/);
  assert.equal(f.run("--check").status, 0);
});

test("누락된 모드와 잘못된 토큰 값을 거부하고 생성물을 쓰지 않는다", async (t) => {
  const f = await fixture(t);
  const before = f.source.dark.background;
  delete f.source.dark.background;
  await f.save();
  assert.match(f.run().stderr, /same color roles/);
  f.source.dark.background = { ...before, value: "#xyz" };
  await f.save();
  assert.match(f.run().stderr, /Invalid sRGB color/);
  f.source.dark.background = before;
  f.source.shared.components.button.height.default.value = "invalid";
  await f.save();
  assert.match(f.run().stderr, /Invalid dimension/);
  f.source.shared.components.button.height.default.value = "2.5rem";
  f.source.shared.components.button.disabled.opacity.value = "0.5px";
  await f.save();
  assert.match(f.run().stderr, /Invalid number token/);
  await assert.rejects(readFile(f.css));
});
