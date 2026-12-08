import Link from "next/link";
import { Button } from "@lounge/ui/button";
import { RouteMessage } from "./_components/route-message";

export default function NotFound() {
  return (
    <RouteMessage
      title="페이지를 찾을 수 없습니다."
      description="주소를 확인하거나 홈으로 이동해 주세요."
      action={<Button nativeButton={false} render={<Link href="/" />}>홈으로</Button>}
    />
  );
}
