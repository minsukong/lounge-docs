import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Image from "next/image";
import { useState } from "react";
import examples from "./component-reference/examples.json";

const referenceImages = import.meta.glob<string>("./component-reference/*.png", { eager: true, query: "?url", import: "default" });
const names = [...new Set(examples.map(example => example.component))];

function ReferenceReview() {
  const [key, setKey] = useState(examples.find(example => example.component === "Alert")!.key);
  const current = examples.find(example => example.key === key)!;
  const family = examples.filter(example => example.component === current.component);
  const figureStyle = "grid min-w-0 content-start gap-3";
  return <main className="grid gap-5 p-4">
    <nav aria-label="대조할 예시" className="flex flex-wrap items-center gap-3">
      <label>컴포넌트 <select value={current.component} onChange={event => {
        const first = examples.find(example => example.component === event.target.value);
        if (first) setKey(first.key);
      }}>{names.map(name => <option key={name}>{name}</option>)}</select></label>
      <label>화면 적용 예시 <select value={key} onChange={event => setKey(event.target.value)}>
        {family.map(example => <option key={example.key} value={example.key}>{example.label}</option>)}
      </select></label>
      <a className="underline" href={`https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge?node-id=${key}`} target="_blank" rel="noreferrer">Figma 원본 열기</a>
    </nav>
    <div className="grid gap-4 lg:grid-cols-2">
      <figure className={figureStyle}><figcaption className="font-bold">Figma 원본</figcaption>
        {current.image ? <Image unoptimized src={referenceImages[`./component-reference/${key}.png`]}
          width={current.width} height={current.height} alt={current.component+" "+current.label+" 원본"} className="h-auto max-w-full" />
          : <p>이 예시는 Figma 상위 프레임에 가려져 있어. 위 링크에서 원본 레이어를 확인할 수 있어.</p>}
      </figure>
      <figure className={figureStyle}><figcaption className="font-bold">Storybook 실제 화면</figcaption>
        <iframe key={key} title={current.component+" "+current.label} src={`./iframe.html?id=${current.story}&viewMode=story`}
          className="w-full border" style={{height:Math.max(360,current.height+64)}} />
      </figure>
    </div>
  </main>;
}

const meta = { title: "검수/컴포넌트 원본 대조", component: ReferenceReview, parameters: { layout: "fullscreen" }, id: "component-reference-review" } satisfies Meta<typeof ReferenceReview>;
export default meta;
export const Examples: StoryObj<typeof meta> = { name: "화면 적용 예시" };

