# Boost make.fun's newest posts on X — boost-x-daily-20261207-2000

[![make.fun · boost-x-daily-20261207-2000](https://make.fun/badge/boost-x-daily-20261207-2000.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261207-2000/lpy214/boost-x-daily-20261207-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261207-2000/lpy214/boost-x-daily-20261207-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)

An entry for make.fun's bounty "Boost make.fun's newest posts on X"
($100 in USDC, shared by the top 50). The entry is four posts of your own
on X, all from one public account, each one a quote of a different one of
make.fun's newest posts on x.com/makefunai, each in words of its own
carrying make.fun and @makefunai plus your make.fun play code. You also
like each make.fun post you answer, from that same account, before
submitting, and keep the like until the results are out.

Your score is 2 points for each repost and each quote and 1 point for each
like all your posts draw by the deadline, added up, highest first; your own
like of make.fun's post scores nothing, but an entry without it is refused.
The full rules are in the kit's `RULES.txt` and on the bounty page:
https://make.fun/bounty/boost-x-daily-20261207-2000

## The pool

The pool is make.fun's own posts on x.com/makefunai from the floor post
on, plus any post make.fun makes while entries are open. This entry
answers the four newest pool posts verified on 2026-12-08 ~01:45 UTC:

1. Aura — Meng To vibe coded a landing-page builder with Claude; $50K MRR,
   bootstrapped. https://x.com/makefunai/status/2130014842547511737
2. Comnyang — Simon Jo's $3.90 desktop pixel cat; $4,551.99 in its launch
   month. https://x.com/makefunai/status/2129952913284055408
3. Rakazo — Elie Steinbock's open-source app for AI bots; passed $5K MRR
   within a month of charging. https://x.com/makefunai/status/2129903139817922825
4. Orion AI — Colton Holland, an ex-insurance agency owner who couldn't
   code, vibe coded a CRM for insurance agents; $112K month, then sold.
   https://x.com/makefunai/status/2129860733827477742

Floor post of the pool:
https://x.com/makefunai/status/2129538928789303646

Note: @makefunai's post 2130055310001701155 (2026-12-07 21:42 UTC) is a
reply to another account, so it is NOT in the pool and is not answered
here. If @makefunai posts anything newer before you post, any of its own
posts with an id at or above the floor post is also in the pool — you may
swap a newer one in, one quote per post.

## The posts

Each post is a quote (X's Repost button, then Quote) of one pool post
above, posted from one public X account (@PyPomelo), at or after the
bounty opens (2026-12-07 20:00 UTC / 2026-12-08 04:00 CST) and before
the deadline (2026-12-08 20:00 UTC / 2026-12-09 04:00 CST). Each draft
is in the drafts file next to this repository
(`boost-x-daily-20261207-2000-drafts.md`); after posting, the four post
links replace the placeholder in `POSTS.json`.

Play code (verified via the make.fun API): `makefun-rainbow-cascade-galleon`

## What this program does

`main.ts` (Node 22, standard library only) copies `POSTS.json` from the
repository root to the output directory and exits 0. Nothing it writes
is scored: the house reads `POSTS.json` from the repository and the posts
themselves from X.

Run it locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`,
and the command exits 0.

## Before you submit

`POSTS.json` still holds the placeholder address, so the house refuses
this repository as it stands, before grading — that is on purpose, since
a starter that passed would need no post at all. Replace the placeholder
with your four posts' addresses first:

    {"posts": ["https://x.com/<handle>/status/<id>", "..."]}

Then check and submit from the kit's directory, as the kit's `RULES.txt`
gives it. Keep the posts up, the account public and the likes in place
until the results are out: a post deleted or no longer public when the
house reads it at the deadline adds 0.
