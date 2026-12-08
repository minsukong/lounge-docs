import type { Metadata } from "next";
import { ComponentPreview } from "@lounge/ui/preview";
import "./preview.dev.css";

export const metadata: Metadata = { title: "공통 UI 검수" };

export default function PreviewPage() {
  return <ComponentPreview />;
}
