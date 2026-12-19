// Lets entrance animations wait until the preloader starts to lift.
let done = false;
const waiting = new Set();

export function finishPreloader() {
  done = true;
  waiting.forEach((fn) => fn());
  waiting.clear();
}

// Runs fn now if the preloader has already left. Returns an unsubscribe.
export function onPreloaderDone(fn) {
  if (done) fn();
  else waiting.add(fn);
  return () => waiting.delete(fn);
}
