/** Types for scene.js, the three.js bass. Only this small surface is used from React. */
export type BassScene = {
  /** Pluck string i (0 = low E) at a point along it, 0 to 1, with an amplitude. */
  pluck: (i: number, anchor?: number, amp?: number) => void
  dispose: () => void
}
export type BassOptions = {
  leaders: SVGSVGElement
  getRows: () => HTMLElement[]
  onHover?: (i: number) => void
  /** A string was pulled and released: choose its page. */
  onPick?: (i: number) => void
  /** Any pluck or strum, for sound. `chosen` is true for a pluck that picks a page. */
  onPluck?: (i: number, force: number, chosen: boolean) => void
  reduced?: boolean
}
export function createBassScene(container: HTMLElement, opts: BassOptions): Promise<BassScene>
