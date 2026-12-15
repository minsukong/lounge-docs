import { Skeleton } from "@lounge/ui/skeleton";

export default function Loading() {
  return (
    <main id="main-content" className="flex min-h-screen flex-col px-5 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] supports-[height:100dvh]:min-h-dvh sm:px-8">
      <div role="status" className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-3 py-12">
        <span className="sr-only">화면을 불러오는 중입니다.</span>
        <Skeleton aria-hidden="true" className="h-8 w-1/2 motion-reduce:animate-none" />
        <Skeleton aria-hidden="true" className="h-4 w-full motion-reduce:animate-none" />
        <Skeleton aria-hidden="true" className="h-4 w-3/4 motion-reduce:animate-none" />
      </div>
    </main>
  );
}
