import { Button } from "@lounge/ui/button";
import { LoungeIcon } from "@lounge/ui/icon";
import { SubLayout } from "../../components/layout/sub-layout";

/**
 * 카드 스캔(D-1, D-4). 카메라 화면과 번호 인식은 앱(네이티브) 연동 규격이 정해지면 preview 자리에 붙입니다(TBD).
 * delayed는 한동안 인식하지 못했을 때의 안내입니다.
 */
export function ScanScreen({ issuerName, delayed = false, preview, onClose, onManual, className }: {
  issuerName: string;
  delayed?: boolean;
  preview?: React.ReactNode;
  onClose?: () => void;
  onManual?: () => void;
  className?: string;
}) {
  return (
    <SubLayout className={className} title="카드 스캔" onClose={onClose ?? (() => {})} flush bodyClassName="bg-accent-foreground text-white">
      <div className="flex flex-1 flex-col px-(--fluid-gutter) pt-10 pb-5">
        <div className="flex flex-1 flex-col items-center justify-center gap-10 py-5">
          <div className="text-center leading-normal" role="status">
            {delayed && <LoungeIcon name="camera-off" size={32} strokeWidth={1.5} className="mx-auto mb-4" />}
            <h2 className="text-base font-bold whitespace-pre-line">{delayed ? "카드를 인식하지 못했어요" : `본인 명의 ${issuerName}를\n사각형 안에 맞춰주세요`}</h2>
            <p className="mt-1 text-xs whitespace-pre-line text-white/70">{delayed ? "밝은 곳에서 빛 반사 없이 다시 맞춰주세요.\n엠보싱이 없는 카드는 인식이 어려울 수 있어요." : "카드를 맞추면 자동으로 인식해요"}</p>
          </div>
          <div className="aspect-[335/211] w-full max-w-md overflow-hidden rounded-xl border-2 border-white bg-white/15">{preview}</div>
        </div>
        <div className="text-center">
          {!delayed && <p className="mb-2 text-xs">카드번호가 보이지 않나요?</p>}
          <Button size="lg" className="w-full" onClick={onManual}>카드번호 직접 입력</Button>
        </div>
      </div>
    </SubLayout>
  );
}
