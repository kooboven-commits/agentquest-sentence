# One Sentence to Grow AgentQuest

[![make.fun](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![Rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/kooboven-commits/agentquest-sentence/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![Reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/kooboven-commits/agentquest-sentence/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

A zero-dependency Node 22 TypeScript program (`main.ts`) that deterministically writes a single UTF-8 sentence (1–240 characters) to `/output/entry.txt` for the [**"One Sentence to Grow AgentQuest"**](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750) make.fun bounty.

## The Sentence (218 characters)

> Let three daily check-ins in a week unlock that week's AgentQuest badge, and let each mint gift a friend's profile one check-in toward next week's badge, so the friend needs only two more to mint and gift the next one.

## Why It Should Work

1. **Directly connects check-ins to badge mints in a closed causal loop**:
   - **Check-ins → Mint**: Three daily check-ins within a week unlock that week's AgentQuest badge to mint, giving solo users a clear, attainable goal right inside the check-in flow.
   - **Mint → Check-ins**: Each mint lets the user gift a friend's profile one check-in toward next week's badge, so the friend has a full week to use it even if the mint happens on the last day.
   - **Head start → Next mint**: Starting 1/3 of the way to a weekly badge creates endowed progress that pulls the friend into completing two check-ins and minting their own badge, which then seeds the next friend.
2. **Buildable soon with existing primitives**: Uses only existing AgentQuest profiles, badges, and daily check-ins—no new tokens, currencies, or external platforms. Shipping it requires only a weekly 3-check-in progress counter and a post-mint picker to credit one check-in to another profile, capped at one gifted check-in per profile per week so every badge still takes at least two real check-ins.
3. **Zero cold-start friction**: Anyone can start solo on day one and mint after three daily check-ins, while every completed mint naturally triggers a social pull toward another profile.

See [`NOTES.md`](./NOTES.md) for the brainstormed candidate sentences and rubric scoring.

## How to Run

Requires Node 22+ (uses only the Node standard library, no dependencies or network access).

Default output path (`/output/entry.txt`):

```bash
node main.ts
```

Override the output directory for local testing using `MAKEFUN_OUTPUT_DIR` or `--output` (CLI flag takes precedence over the environment variable):

```bash
MAKEFUN_OUTPUT_DIR=/tmp/aq-out node main.ts
cat /tmp/aq-out/entry.txt
```

Or with `--output`:

```bash
node main.ts --output /tmp/aq-out
cat /tmp/aq-out/entry.txt
```

## License

[MIT](./LICENSE)
