import { readFile, writeFile } from "node:fs/promises";

const root = new URL("../../", import.meta.url);
const sourcePath = "tokens/lounge/tokens.json";
const { shared, light, dark } = JSON.parse(await readFile(new URL(sourcePath, root), "utf8"));
const colors = Object.keys(light);
const cssName = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

if (!colors.length || colors.length !== Object.keys(dark).length || colors.some((name) => !(name in dark))) {
  throw new Error("Light and dark must define the same color roles");
}

function color(token, name) {
  if (token?.type !== "color" || typeof token.value !== "string" || !/^#(?:[\da-f]{6}|[\da-f]{8})$/i.test(token.value)) {
    throw new Error(`Invalid sRGB color: ${name}`);
  }
  return token.value;
}

function sharedValue({ type, value }, name) {
  switch (type) {
    case "dimension":
      if (typeof value === "string" && /^(?:0|(?:\d+(?:\.\d+)?|\.\d+)(?:rem|px))$/.test(value)
        && Number.isFinite(Number.parseFloat(value))) return value;
      break;
    case "number":
      if (Number.isFinite(value)) return value;
      break;
    case "color":
      return color({ type, value }, name);
  }
  throw new Error(`Invalid ${type} token: ${name}`);
}

const sharedTokens = [];
function collectSharedTokens(group, path = []) {
  if (!group || typeof group !== "object" || Array.isArray(group)) {
    throw new Error(`Invalid shared token group: ${path.join(".")}`);
  }
  for (const [name, token] of Object.entries(group)) {
    if (!cssName.test(name)) throw new Error(`Invalid token name: ${name}`);
    const parts = [...path, name];
    if (token && typeof token === "object" && "value" in token) {
      const value = sharedValue(token, parts.join("."));
      const property = parts[0] === "components" ? parts.slice(1).join("-") : parts.join("-");
      if (sharedTokens.some((entry) => entry.property === property)) {
        throw new Error(`Duplicate CSS property: ${property}`);
      }
      sharedTokens.push({ name: parts.join("."), property, value, radius: parts[0] === "radius" });
    } else {
      collectSharedTokens(token, parts);
    }
  }
}
collectSharedTokens(shared);

const rows = colors.map((name) => {
  if (!cssName.test(name)) throw new Error(`Invalid color role: ${name}`);
  return { name, variable: `--${name}`, light: color(light[name], `light.${name}`), dark: color(dark[name], `dark.${name}`) };
});
const declaration = (mode) => rows.map((row) => `  ${row.variable}: ${row[mode]};`).join("\n");
const sharedRules = sharedTokens.map(({ property, radius, value }) => `  --${radius ? "lounge-" : ""}${property}: ${value};`);
const themeRules = [
  ...rows.map(({ name, variable }) => `  --color-${name}: var(${variable});`),
  ...sharedTokens.filter(({ radius }) => radius).map(({ property }) => `  --${property}: var(--lounge-${property});`),
];

const css = `/* Generated from ${sourcePath}. Run npm run tokens:sync. */
:root {
  color-scheme: light;
${declaration("light")}
${sharedRules.join("\n")}
}
.dark {
  color-scheme: dark;
${declaration("dark")}
}
@theme inline {
${themeRules.join("\n")}
}
`;

const radiusTokens = sharedTokens.filter(({ radius }) => radius).map(({ property, value }) => ({
  name: property.replace("radius-", ""),
  variable: `--lounge-${property}`,
  value,
}));
const componentTokens = sharedTokens
  .filter(({ name }) => name.startsWith("components."))
  .map(({ name, property, value }) => ({ name, variable: `--${property}`, value }));
const data = `// Generated from ${sourcePath}; development reference only.
export const themeTokens = ${JSON.stringify(rows, null, 2)} as const;
export const radiusTokens = ${JSON.stringify(radiusTokens, null, 2)} as const;
export const componentTokens = ${JSON.stringify(componentTokens, null, 2)} as const;
`;

const outputs = [
  ["front-end/packages/ui/src/theme-tokens.css", css],
  ["front-end/packages/ui/src/dev/colors/theme-tokens.ts", data],
];
for (const [path, content] of outputs) {
  const target = new URL(path, root);
  if (process.argv.includes("--check")) {
    if ((await readFile(target, "utf8")).replace(/\r\n/g, "\n") !== content) throw new Error(`Generated file out of date: ${path}`);
  } else {
    await writeFile(target, content, "utf8");
  }
}
console.log(`${process.argv.includes("--check") ? "Checked" : "Generated"} ${rows.length} lounge color roles and ${sharedTokens.length} shared tokens`);
