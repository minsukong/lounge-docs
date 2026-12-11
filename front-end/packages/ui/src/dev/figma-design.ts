/**
 * Storybook Design 탭(@storybook/addon-designs)에 Figma 원본 프레임을 연결합니다.
 * 노드 키는 Figma 링크의 node-id 값(예: 5843-451)입니다.
 */
const FIGMA_FILE = "https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/lounge";

type FigmaFrame = { type: "figma"; url: string; name?: string };

export function figmaFrame(node: string, name?: string): FigmaFrame {
  return { type: "figma", url: `${FIGMA_FILE}?node-id=${node}`, ...(name ? { name } : {}) };
}

/** 예시가 하나면 Design 탭 하나로, 여러 개면 예시 이름별 탭으로 보여 줍니다. */
export function figmaDesign(...frames: [node: string, name: string][]): FigmaFrame | FigmaFrame[] {
  if (frames.length === 1) return figmaFrame(frames[0][0]);
  return frames.map(([node, name]) => figmaFrame(node, name));
}
