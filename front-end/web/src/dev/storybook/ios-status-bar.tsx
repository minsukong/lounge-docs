import Image from "next/image";
import statusIos from "./status-ios.svg";
import statusIosMuted from "./status-ios-muted.svg";

/** Simulated native status bar for Storybook visual review. */
export function IosStatusBar({ appearance = "muted" }: {
  appearance?: "dark" | "muted";
}) {
  return (
    <div data-storybook-ios-status-bar className="flex h-11 shrink-0 items-center justify-between px-3.5" aria-hidden>
      <span className="w-[3.375rem] text-center font-medium">9:41</span>
      <Image src={appearance === "dark" ? statusIos : statusIosMuted} width={77} height={13} alt="" unoptimized />
    </div>
  );
}
