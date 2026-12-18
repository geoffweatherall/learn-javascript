# Lesson 16 — JSON & shaping data

## `JSON.parse` and `JSON.stringify`

Convert between a JSON string and real JS values, built into the language —
no import, no library:

```js
const json = '{"name":"Ada","tags":["math","computing"]}';
const obj = JSON.parse(json);
// { name: "Ada", tags: ["math", "computing"] }

JSON.stringify(obj);              // '{"name":"Ada","tags":["math","computing"]}'
JSON.stringify(obj, null, 2);     // same, pretty-printed with 2-space indentation
```

`fetch(...).then(res => res.json())` and `req.body` in most Node HTTP
frameworks are doing exactly this under the hood — JSON in, plain JS
objects/arrays/strings/numbers/booleans/`null` out, and back again.

## What doesn't round-trip

`JSON.stringify` silently drops or transforms anything JSON has no
representation for:

```js
JSON.stringify({ a: undefined, b: function () {}, c: 1 }); // '{"c":1}' — a and b vanish
JSON.stringify(undefined);       // undefined (not a string!)
JSON.stringify(new Date());      // a string, via the date's own toJSON() method
JSON.parse(JSON.stringify(new Date())); // a STRING, not a Date — dates don't round-trip
```

This last one is a genuinely common bug: parse a JSON API response with a
date field, and you get a string, not a `Date` object, even though it
started as one on the server. If you need a real `Date` back, you convert
it explicitly (`new Date(parsed.createdAt)`) — `JSON.parse` never does this
for you automatically.

## Reshaping data — this is mostly last week's lessons, applied

There's no special "reshaping" syntax — it's destructuring, spread,
`map`/`filter`/`reduce`, and optional chaining, combined to transform one
shape into another. This is most of what "connecting to an API" actually
looks like day to day:

```js
// A typical API response shape:
const apiResponse = {
  data: {
    users: [
      { id: 1, first_name: "Ada", last_name: "Lovelace", is_active: true },
      { id: 2, first_name: "Grace", last_name: "Hopper", is_active: false },
    ],
  },
};

// Reshaped into what a UI component actually wants:
const activeUserNames = apiResponse.data.users
  .filter((u) => u.is_active)
  .map((u) => `${u.first_name} ${u.last_name}`);
// ["Ada Lovelace"]
```

**Where this shows up in React**: this reshaping step is extremely common
right where a fetch response lands — converting `snake_case` API fields to
whatever your components expect, deriving a lookup `Map`/object keyed by
`id` from an array (`Object.fromEntries(users.map(u => [u.id, u]))`) for
fast repeated lookups, or flattening a nested response into the flat shape
a form or table actually renders from.

<details>
<summary><strong>In depth: how this maps onto Java</strong></summary>

**`JSON.parse`/`stringify` are built into the language; Java needs a
library.** This is the biggest practical difference. Java has no JSON
support in the standard library at all — you reach for Jackson
(`ObjectMapper.readValue`/`writeValueAsString`) or Gson, and typically
define a POJO/record per JSON shape for the mapper to (de)serialize into.
JS needs neither a library nor a target type — `JSON.parse` just gives you
plain objects/arrays/primitives directly, and any object survives
`JSON.stringify` structurally as-is.

**No static shape means no compile-time safety — the trade-off that comes
with the convenience above.** A Jackson-mapped POJO gives you a compiler
error if a field is missing or the wrong type. `JSON.parse`'s result is
just `any`-shaped data — a typo in a property name (`user.frist_name`)
returns `undefined` silently at runtime instead of failing to compile. This
is exactly the gap TypeScript exists to close, and worth keeping in mind
as a real cost of the flexibility, not just a footnote.

**Dates are a mess in both worlds, for related reasons.** Jackson needs
explicit configuration (`JavaTimeModule`, format annotations) to serialize
`java.time` types the way you want; JS's built-in `JSON.stringify` handles
`Date` one specific way (ISO string, via `toJSON()`) with no
configuration, and — like Jackson — never reconstructs the original type on
the way back in without you doing it explicitly.

**Reshaping via streams vs via array methods.** A Java equivalent of the
"reshape an API response" example would typically be a `.stream()` pipeline
into a `List<String>` or a `Collectors.toMap(...)` for the lookup-map case
— same operations conceptually as lesson 05's `filter`/`map`/`reduce`,
just via the Stream API instead of directly on the collection.

</details>

## Your turn

> Run all `npm` commands from the repo root (`learn-javascript/`), not from
> this lesson folder.

Open [`exercise.js`](./exercise.js) and implement each function. Run
`npm run test:watch -- lessons/16-json-and-shaping-data` and work until all tests are green.
