// Lesson 18 — Recap capstone
//
// Build a minimal state container, using closures for private state,
// spread for immutable updates, and array methods to manage listeners.
//
// createStore(initialState) returns { getState, setState, subscribe }:
//   - getState() returns the current state object.
//   - setState(partial) merges `partial` into the current state via
//     spread (like a React state setter merging an update), producing a
//     brand new state object — never mutate the old one — then calls
//     every subscribed listener with the NEW state.
//   - subscribe(listener) registers a function to be called (with the new
//     state) on every future setState. It returns an "unsubscribe"
//     function that removes that listener, so calling it stops further
//     notifications to that listener specifically (others keep working).
//
// const store = createStore({ count: 0 });
// const unsubscribe = store.subscribe((state) => console.log(state));
// store.setState({ count: 1 }); // logs { count: 1 }
// unsubscribe();
// store.setState({ count: 2 }); // does not log — this listener is gone
export function createStore(initialState) {
  throw new Error("not implemented");
}
