/**
 * 제목 수준. 공통 부품은 놓이는 위치(화면 h1 아래 h2, 그 아래 h3 …)에 따라 제목 수준이 달라지므로
 * 수준을 고정하지 않고 headingLevel prop으로 받습니다(docs/ai/accessibility.md '시맨틱 마크업').
 */
import { createElement, type HTMLAttributes } from "react";

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

/**
 * 수준에 맞는 h1~h6을 그립니다. 렌더 중에 태그 이름으로 컴포넌트를 만들지 않도록
 * (react-hooks/static-components) 고정된 컴포넌트 하나로 둡니다.
 */
export function Heading({ level, ...props }: { level: HeadingLevel } & HTMLAttributes<HTMLHeadingElement>) {
  return createElement(`h${level}`, props);
}
