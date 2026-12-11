/** Simulated iOS home indicator for Storybook visual review. */
export function HomeIndicator() {
  return (
    <div data-storybook-home-indicator aria-hidden className="flex h-[34px] shrink-0 items-end justify-center bg-background pb-2">
      <span className="h-[5px] w-[134px] rounded-full bg-foreground" />
    </div>
  );
}
