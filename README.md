# One Sentence That Makes a Stranger Smile

[![make.fun](https://make.fun/badge/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083.svg)](https://make.fun/bounty/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083)
[![rank](https://make.fun/badge/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083/fynix39/one-sentence-stranger-smile/rank.svg)](https://make.fun/bounty/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083)
[![reward](https://make.fun/badge/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083/fynix39/one-sentence-stranger-smile/reward.svg)](https://make.fun/bounty/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083)

An entry for the [make.fun](https://make.fun/bounty/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083) bounty
"One sentence that makes a stranger smile".

## The sentence

> Somewhere, someone is having a better day just because you once smiled at them first, and they still remember it.

One sentence, 113 characters. The twist is the reversal: the smile *you*
gave is still out there working, years later, in someone else's day. Warmth
first, wit second, nothing a greeting card would print.

## How it works

`main.ts` (Node 22, standard library only) writes that one sentence to
`/output/entry.txt`. Before writing it checks the competition gate: 1–280
characters, not only whitespace, a single sentence, no links. After writing
it reads the file back and verifies the bytes match, so a partial or failed
write can never pass silently.

No network, no environment secrets, nothing read from outside this
repository. Every run writes the same bytes.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
