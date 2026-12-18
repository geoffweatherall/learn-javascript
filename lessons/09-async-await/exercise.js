// Lesson 09 — Async/await
//
// Each function below is handed a "fetcher" — a function that returns a
// promise — instead of doing real network calls, so the tests can control
// exactly when things resolve/reject.

// 1. Await fetchUser(id) and return user.name. If it rejects, catch the
//    error and return "Unknown" instead of letting it propagate.
//    await getUserNameSafe(() => Promise.resolve({ name: "Ada" }), 1) -> "Ada"
//    await getUserNameSafe(() => Promise.reject(new Error("down")), 1) -> "Unknown"
export async function getUserNameSafe(fetchUser, id) {
  try {
    const user = await fetchUser(id);
    return user.name;
  } catch (error) {
    return "Unknown"
  }
}

// 2. Call fetchUser(id) AND fetchPosts(id) so they start in parallel
//    (call both before awaiting either one), then await both and return
//    { user, posts }.
export async function loadDashboard(fetchUser, fetchPosts, id) {
  const userPromise = fetchUser(id);
  const postsPromise = fetchPosts(id);
  return { user: await userPromise, posts: await postsPromise};
  ;
}

// 3. Call `steps` (an array of functions, each returning a promise) one at
//    a time, IN ORDER, only starting the next one after the previous one
//    resolves. Return an array of their resolved values, in order.
//    This one genuinely needs to be sequential — imagine each step depends
//    on the previous one's result in a real scenario.
export async function runSequentially(steps) {
  const results = [];
  for(const step of steps) {
    const value = await step(); 
    results.push(value);
  }
  return results;
}
