// Lesson 14 — Testing async code & mocks
//
// Both functions take their dependencies as parameters (dependency
// injection) specifically so the tests can pass in mocks instead of real
// implementations.

// 1. Await fetchUser(id) and return user.name.
export async function getUserName(fetchUser, id) {
  const user = await fetchUser(id);
  return user.name; 
}

// 2. Call save(data). If it succeeds, call notify("success") and return
//    the saved result. If save(data) rejects, call notify("failure") and
//    re-throw the original error (don't swallow it).
export async function saveAndNotify(save, notify, data) {
  return save(data).then( (result) => {
    notify("success");
    return result;
  }).catch((err) => {
    notify("failure");
    throw err;
  });
}
