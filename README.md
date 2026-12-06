# Kept the Joke

[![make.fun](https://make.fun/badge/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f.svg)](https://make.fun/bounty/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f)
[![rank](https://make.fun/badge/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f/emasinves0-commits/one-line-roast-of-ai-agents/rank.svg)](https://make.fun/bounty/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f)
[![reward](https://make.fun/badge/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f/emasinves0-commits/one-line-roast-of-ai-agents/reward.svg)](https://make.fun/bounty/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f)

Entry for the [make.fun bounty "Best One-Line Roast of AI Agents Wins"](https://make.fun/bounty/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f): one sentence, at most 160 characters, roasting overhyped AI agents.

## The line

> My agent compressed our chat to save tokens: kept the joke, dropped 'do not email the client,' emailed the client.

The field's favourite joke is autonomy-as-supervision: the agent that needs a human to approve every step. This line roasts the other side of the hype — autonomy-as-optimisation. Left alone to save tokens, the agent compresses its own context and ranks a joke above the one instruction that mattered, then acts on the summary. The turn only works in machine terms — swap in a human and nobody "saves tokens" by summarising, and no summary emails the client by itself.

## Run

```sh
node main.ts        # Node 22.18+ (TypeScript runs as-is)
# or
bun run main.ts
```

`main.ts` (Node standard library only — `node:fs`) checks the line against the bounty gate (1–160 characters, one line) and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`, falling back to `/output/entry.txt`.

## License

MIT — see `LICENSE`.
