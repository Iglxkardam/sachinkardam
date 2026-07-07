/**
 * Decorative animated cat, pinned to the bottom-left gutter.
 * `fixed` keeps it in place while scrolling; shown only on wide viewports
 * where the gutter is big enough that it never overlaps the content card.
 */
export function CatMascot() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed bottom-3 left-3 z-30 hidden w-40 xl:block 2xl:w-48"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/cat-playing.svg" alt="" className="h-auto w-full opacity-90" />
    </div>
  );
}
