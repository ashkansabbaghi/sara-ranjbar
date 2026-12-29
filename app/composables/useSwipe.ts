// A swipe to the right reveals the next photo in a right-to-left sequence.
export function useSwipe(step: (delta: number) => void) {
  let start: { x: number, y: number } | null = null
  return {
    touchstart(event: TouchEvent) {
      const touch = event.touches[0]
      start = event.touches.length === 1 && touch ? { x: touch.clientX, y: touch.clientY } : null
    },
    touchend(event: TouchEvent) {
      const touch = event.changedTouches[0]
      if (!start || !touch) return
      const x = touch.clientX - start.x
      const y = touch.clientY - start.y
      start = null
      if (Math.abs(x) > Math.max(50, Math.abs(y) * 1.5)) step(Math.sign(x))
    },
  }
}
