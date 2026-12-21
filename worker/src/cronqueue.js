// Avoid keeping large import payloads from every cron task alive at the same time.
// Per invocation: other scheduled invocations and fetch requests retain their own lifecycle.
export function createTaskQueue(concurrency = 2) {
  if (!Number.isInteger(concurrency) || concurrency < 1) throw new RangeError("invalid concurrency");
  const pending = [];
  let running = 0;
  const drain = () => {
    while (running < concurrency && pending.length) {
      const { fn, resolve, reject } = pending.shift();
      running++;
      Promise.resolve().then(fn).then(resolve, reject).finally(() => { running--; drain(); });
    }
  };
  return (fn) => new Promise((resolve, reject) => { pending.push({ fn, resolve, reject }); drain(); });
}
