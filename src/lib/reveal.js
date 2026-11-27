// Tiny gate so page intros wait for the preloader / page transition to finish.
let ready = false
let queue = []

export function setRevealReady(v) {
  ready = v
  if (v) {
    const q = queue
    queue = []
    q.forEach((fn) => fn())
  }
}

export function onRevealReady(fn) {
  if (ready) {
    fn()
    return () => {}
  }
  queue.push(fn)
  return () => {
    queue = queue.filter((f) => f !== fn)
  }
}
