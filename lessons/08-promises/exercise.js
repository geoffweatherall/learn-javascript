// Lesson 08 — Promises
//
// Fill in each function below so its test in exercise.test.js passes.

// 1. Return a promise that resolves with `value` after `ms` milliseconds,
//    using the Promise constructor and setTimeout.
//    delay(10, "done") -> a promise that resolves to "done" after ~10ms
export function delay(ms, value) {
  return new Promise((resolve, reject) => { setTimeout(() => resolve(value), ms);});
}

// 2. Given a promise, return a new promise that resolves with the same
//    value on success, or with `fallback` if the original promise rejects
//    (use .catch — don't let the rejection propagate).
//    withFallback(Promise.resolve(1), 0)                    -> resolves to 1
//    withFallback(Promise.reject(new Error("boom")), 0)     -> resolves to 0
export function withFallback(promise, fallback) {
  return promise.then((result) => result).catch((rejection) => fallback);
}

// 3. Use Promise.all to resolve every promise in the array and return the
//    results as an array, in the same order.
//    allResults([Promise.resolve(1), Promise.resolve(2)]) -> [1, 2]
export function allResults(promises) {
  return Promise.all(promises);
}

// 4. Use Promise.allSettled to split the outcomes into two arrays: the
//    fulfilled values, and the rejection reasons (error messages).
//    summarize([Promise.resolve(1), Promise.reject(new Error("bad"))])
//      -> { fulfilled: [1], rejected: ["bad"] }
export function summarize(promises) {
  return Promise.allSettled(promises).then(
    (results) => 
      results.reduce((summary, result) => {
        if (result.status === "fulfilled") {
          summary.fulfilled.push(result.value);
        } else {
          summary.rejected.push(result.reason?.message);
        }
        return summary;
      },
     {fulfilled: [], rejected: []}));
}

// 5. Use Promise.race to resolve/reject as soon as the first promise in the
//    array settles.
//    firstToSettle([delay(50, "slow"), delay(5, "fast")]) -> resolves to "fast"
export function firstToSettle(promises) {
  return Promise.race(promises);
}
