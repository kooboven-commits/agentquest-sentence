# Brainstorming Notes: One Sentence to Grow AgentQuest

## Judge Criteria

Each candidate is scored 1-5 on the five pairwise judging dimensions (max 25):

1. **Both Metrics (M)**: Clearly increases *both* AgentQuest badge mints and daily check-ins.
2. **Buildable Soon (B)**: Concrete, small change to the existing check-in or badge flow.
3. **Causal Loop (C)**: Explicit cause-and-effect chain linking check-ins to badge mints (and ideally back again).
4. **Existing Primitives (E)**: Works purely with existing profiles, badges, and daily check-ins (no new currencies, external platforms, or unverified features).
5. **Clarity & Unity (U)**: Lands on one reading, plain language without jargon/hype, one cohesive idea carried through rather than a list.

Gate constraint: UTF-8, 1-240 characters, one sentence, target 160-220 characters.

---

## Candidate Sentences

### 1. Weekly check-in badge + gifted head-start check-in (Selected)
> Let three daily check-ins in a week unlock that week's AgentQuest badge, and let each mint gift a friend's profile one check-in toward next week's badge, so the friend needs only two more to mint and gift the next one.

- **Length**: 218 chars
- **Scores**: M: 5 | B: 5 | C: 5 | E: 5 | U: 5 (**Total: 25/25**)
- **Notes**: Can be started solo on day one (3 daily check-ins -> mint weekly badge), then closes a social causal loop right at the moment of minting: gifting a friend's profile 1/3 progress toward next week's badge creates a head start (endowed progress) that draws the friend into 2 check-ins and another mint, which seeds the next friend. Uses only profiles, badges, and daily check-ins; buildable as a weekly 3-check-in counter plus a post-mint profile picker, capped at one gifted check-in per profile per week.

### 2. Solo weekly progress bar on the check-in screen
> Show a weekly AgentQuest badge progress bar right on the daily check-in screen where five check-ins unlock that week's mint, and have each completed mint open next week's card to sustain the habit.

- **Length**: 197 chars
- **Scores**: M: 4 | B: 5 | C: 4 | E: 5 | U: 5 (**Total: 23/25**)
- **Notes**: Very clean and easy to ship, with a solid retention loop for active users. Loses to #1 because it only retains existing users and does not pull new or dormant profiles into checking in and minting.

### 3. Two-profile buddy streak for a co-signed badge
> Let two AgentQuest profiles pair on a shared five-day check-in streak that unlocks a co-signed badge mint for both, giving partners a daily social reason to return and pick a new partner after minting.

- **Length**: 201 chars
- **Scores**: M: 5 | B: 4 | C: 5 | E: 4 | U: 4 (**Total: 22/25**)
- **Notes**: Strong social accountability and doubles mints per completed streak. However, requires a new pairing/invite-acceptance flow before starting and introduces drop-off frustration if one partner breaks the streak.

### 4. Daily check-in grants a free boost for another profile's badge
> Include one free badge boost with every daily check-in that users can place on another AgentQuest profile so five boosts unlock a mint, motivating daily check-ins to trade boosts that earn badges.

- **Length**: 196 chars
- **Scores**: M: 4 | B: 4 | C: 4 | E: 4 | U: 4 (**Total: 20/25**)
- **Notes**: Clever reciprocity mechanic, but suffers from cold start: a new user with no friends cannot earn mints solely through their own check-ins. Also introduces a new "boost" concept.

### 5. Evolving profile badge upgraded by check-ins
> Let every newly minted AgentQuest badge start at Level 1 on a user's profile and upgrade its appearance after seven daily check-ins, turning each mint into a week-long reason to return every day.

- **Length**: 195 chars
- **Scores**: M: 3 | B: 4 | C: 3 | E: 5 | U: 5 (**Total: 20/25**)
- **Notes**: Strong mint-to-check-in link and very readable, but weaker in the reverse direction (does not explain what drives the initial badge mint) and requires extra artwork/metadata tiers per badge.

### 6. Profile badge showcase with one-click streak join
> Pin each user's newest minted badge at the top of their AgentQuest profile with a button to start the same three-day check-in streak, converting profile visits directly into new daily check-ins and fresh badge mints.

- **Length**: 216 chars
- **Scores**: M: 4 | B: 5 | C: 4 | E: 5 | U: 4 (**Total: 22/25**)
- **Notes**: Easy UI addition and works well with existing profiles, but relies on passive profile traffic rather than an active pull toward another profile.

### 7. Weekday check-ins unlock a weekend mint window
> Open a limited weekend AgentQuest badge mint only to profiles with at least three weekday check-ins, giving users a recurring weekday reason to check in and a clear weekend deadline to mint.

- **Length**: 190 chars
- **Scores**: M: 4 | B: 5 | C: 4 | E: 5 | U: 5 (**Total: 23/25**)
- **Notes**: Crisp urgency and very buildable. Like #2, it improves habit formation for existing users but lacks a mechanism to bring additional profiles into the loop.

### 8. Minting a badge unlocks a shorter streak for the next badge
> Make every minted AgentQuest badge add a permanent bonus slot on the user's profile that tracks a shorter three-day streak for the next badge, so each mint makes future daily check-ins pay off faster.

- **Length**: 200 chars
- **Scores**: M: 4 | B: 4 | C: 4 | E: 4 | U: 4 (**Total: 20/25**)
- **Notes**: Rewards repeat minters well, though "permanent bonus slot" feels slightly abstract on first read and could risk inflation if badge mints become too fast over time.

### 9. Live countdown and one-tap mint on the check-in screen
> Put a live countdown to the next unlockable badge directly on the AgentQuest check-in confirmation screen with a one-tap mint button on day four, removing the gap between checking in and minting.

- **Length**: 195 chars
- **Scores**: M: 4 | B: 5 | C: 4 | E: 5 | U: 5 (**Total: 23/25**)
- **Notes**: High-leverage UX polish that reduces drop-off between checking in and minting, but is purely conversion optimization without a social multiplier.

---

## Decision

**Winner: Candidate #1 (218 characters)**

> Let three daily check-ins in a week unlock that week's AgentQuest badge, and let each mint gift a friend's profile one check-in toward next week's badge, so the friend needs only two more to mint and gift the next one.

### Why it wins pairwise comparisons
- **Tightest closed loop**: Check-ins unlock a weekly badge mint; each mint lets the minter hand a friend's profile 1/3 progress toward next week's badge; that head start motivates the friend to check in twice and mint; their mint repeats the cycle.
- **No cold start**: Unlike buddy streaks (#3) or mutual boosts (#4), a solo user can check in on three days and mint without needing anyone else, while still getting a built-in social growth trigger on every mint.
- **Minimal engineering lift**: Requires only a weekly 3-check-in eligibility counter and a post-mint selector to credit one check-in to another profile—both directly inside existing check-in, badge, and profile flows.
- **Plain, vivid, and single-read**: Zero jargon, zero invented tokens or subsystems, one unified mechanic carried cleanly to its causal outcome in 218 characters.

### Revision from the earlier wording
> Let users mint a weekly AgentQuest badge after three daily check-ins and gift a friend's profile one check-in toward that badge, turning each mint into a head start that pulls them into checking in and minting next.

- **Gift timing**: "toward that badge" meant this week's badge, so a gift sent late in the week could expire before the friend had two days left to check in. "Next week's badge" gives every gift a full week.
- **Gift trigger**: "mint ... and gift" did not clearly say that minting unlocks the gift. "Let each mint gift" does.
- **Concrete payoff**: "a head start that pulls them into checking in" asserted the result with an unclear "them". "The friend needs only two more to mint" shows why it works.
