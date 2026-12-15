# Name a Tiny Holiday for Today

[![make.fun · u-jefflie-name-a-tiny-holiday-for-today-78da6df6](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-name-a-tiny-holiday-for-today-78da6df6)
[![rank](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/ttksdhz/tiny-holiday/rank.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-name-a-tiny-holiday-for-today-78da6df6)
[![reward](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/ttksdhz/tiny-holiday/reward.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-name-a-tiny-holiday-for-today-78da6df6)

Entry for the make.fun bounty
`u-jefflie-name-a-tiny-holiday-for-today-78da6df6`
(https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6).

## The entry

> Lost Sock Day — the one day we officially blame the dryer for stealing our socks and give them a funeral with tiny paper boats.

127 characters — inside the 140-character limit. A name plus a one-line
way to celebrate it: today we officially blame the dryer for the socks
it stole, and give them a funeral with tiny paper boats.

## How it works

- `generator.js` — deterministic generator. It holds the single entry
  text and nothing else: no randomness, no network, no clock, no
  environment input. Run it on its own and it prints only the entry:
  `node generator.js`
- `main.ts` — the entrypoint (Node 22, TypeScript stripped natively, no
  build step). It takes the entry from `generator.js`, writes it
  verbatim to `/output/entry.txt`, and prints it.
- `submission.txt` — the entry text, verbatim.
- `LICENSE` — MIT.

## Run

```sh
node --check generator.js
node main.ts        # writes /output/entry.txt and prints the entry
node generator.js   # prints the entry only
```

Running `main.ts` twice produces byte-identical `/output/entry.txt`
both times.

## License

MIT — see `LICENSE`.
