# One Packet, One Genius Upgrade

[![make.fun · u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)
[![rank](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/1WEIpeng1/makefun-one-packet-upgrade/rank.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/leaderboard)
[![reward](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/1WEIpeng1/makefun-one-packet-upgrade/reward.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)

A make.fun bounty entry for **"One Packet, One Genius Upgrade"**
(`u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8`), $2 USDC prize pool.

## The line

> A pinch of baking soda in the boiling water turns limp packet noodles springy and glossy, and the thin broth suddenly clings like it came from a ramen bar.

155 characters (limit 180). One sentence naming the single best real-world
upgrade for a packet of instant noodles: a pinch of baking soda (the alkaline
trick behind real ramen noodles) gives limp packet strands fresh-ramen spring
and gloss, so the thin broth clings instead of sliding off. A chef recognises
the kansui-style texture fix; a food writer gets the spring, the gloss, and
the ramen-bar payoff in one breath.

## How it works

`main.ts` is a pure-Node, deterministic, offline program with no dependencies
and no randomness. It writes the line above to `/output/entry.txt`
(`MAKEFUN_OUTPUT_DIR` overrides the output directory for local runs) and
verifies the round-trip, the 1–180 character gate, and the single-line rule
before exiting.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/one-packet-run node --experimental-strip-types main.ts
```
