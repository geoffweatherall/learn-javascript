# Original brief

Captured verbatim from the conversation that kicked this repo off, so the intent
behind the structure doesn't get lost over time.

> I want you to help me learn more Javascript that I currently know. I have used
> it a bit, but not recently. I want to particularly focus on JS typically used
> in React apps. I want to work with a combo of you giving me short pieces of
> text to read, and then doing some practical exercises you set up for me. You
> can then mark or comment on my code to verify I seem to now understand what I
> need to know. I want a new private repo, learn-javascript, and you will add
> doco and examples for me in here. I want to keep the doco and examples longer
> term so I can revisit it later. Store the doco and comments on it in markdown
> files. Be best to set up coding examples so I can run them in vscode locally
> if possible. I want this broken down into a number of areas or lessons maybe
> in different directories. For a start store these instructions, and then come
> up with a list of topics or areas that you think should be covered, rather
> than writing all lessons up front. We'll do the first one or two and learn
> what works before doing the rest of the lessons, but I want to see a first
> cut of topics to be covered up front. Don't forget about unit testing.
> Imports, mjs vs cjs? As well as language features, and how they get used in
> react. Does not need to cover react fully yet, but context examples of their
> usage in doco is ok.

## Working model this implies

- Each lesson: short markdown reading, then a hands-on exercise, then review/feedback on the attempt.
- Docs and comments live in markdown files, kept long-term for revisiting.
- Exercises are runnable locally in VS Code (plain Node, no browser/bundler required).
- Lessons live in their own directories so they can be worked through independently.
- Topics list comes first as a full draft; lesson content is written incrementally, starting with the first one or two, adjusting the format based on what works.
- Explicit must-covers: unit testing, imports/modules (ESM vs CJs, `.mjs` vs `.cjs`), core language features, and how those features show up in React code (without trying to teach React itself yet).
