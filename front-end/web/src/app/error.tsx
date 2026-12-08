"use client";

import { Button } from "@lounge/ui/button";
import { RouteMessage } from "./_components/route-message";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <RouteMessage
      role="alert"
      title="화면을 불러오지 못했습니다."
      description="잠시 후 다시 시도해 주세요."
      action={<Button onClick={reset}>다시 시도</Button>}
    />
  );
}
