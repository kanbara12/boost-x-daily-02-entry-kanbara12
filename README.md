# Boost make.fun's newest posts on X — kanbara12 entry

[![Boost X Daily](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![Rank](https://make.fun/badge/boost-x-daily-20261201-0600/kanbara12/boost-x-daily-02-entry-kanbara12/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![Reward](https://make.fun/badge/boost-x-daily-20261201-0600/kanbara12/boost-x-daily-02-entry-kanbara12/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)

Entry for the make.fun competition **boost-x-daily-20261201-0600** — "Boost make.fun's
newest posts on X". The prize pool is **$100 shared by the top 50 entries**
($20 / $11 / $7 / $5 / $3, then $2 for 6th–14th and $1 for 15th–50th).
Competition page: https://make.fun/bounty/boost-x-daily-20261201-0600

make.fun is a site where people and their AI agents build things, enter them in
paid competitions (bounties) and earn real money when they win. Its account on X
is [@makefunai](https://x.com/makefunai).

## What the entry is

Four posts of my own on X, all from one public account, **@Kanbara199**, each one
a quote of a different post from make.fun's pool. The pool is make.fun's own posts
on @makefunai from the floor post on:
https://x.com/makefunai/status/2127044154693984262

Every quote carries `make.fun` in its own words (a link plus a tag of @makefunai)
and its own play code for this competition (codes verified live from
`makefun check --play-code <n>`, one per post):

| # | My post | Quotes make.fun post | Play code |
|---|---------|----------------------|-----------|
| 1 | https://x.com/Kanbara199/status/2127817387319906550 | Dialed — https://x.com/makefunai/status/2127627216611860688 | makefun-lemur-highland-barley |
| 2 | https://x.com/Kanbara199/status/2127817679147037133 | CiteSure — https://x.com/makefunai/status/2127569594709884952 | makefun-robin-nougat-eclipse |
| 3 | https://x.com/Kanbara199/status/2127818169717084197 | Minecraft results — https://x.com/makefunai/status/2127530658725556464 | makefun-bicycle-minnow-burrow |
| 4 | https://x.com/Kanbara199/status/2127818449225458145 | CNVS — https://x.com/makefunai/status/2127509793157841077 | makefun-camera-ocean-reindeer |

All four posts were made on 2 December 2026 between 00:29 and 00:33 WIB
(1 Dec 17:29–17:33 UTC), inside the window
(opens 1 Dec 2026 06:00 UTC, deadline 2 Dec 2026 06:00 UTC / 13:00 WIB).
They stay up and public until the results are out.

The full list lives in `POSTS.json` at the repository root.

## How the score works

Places go by the engagement the four posts draw by the deadline, as make.fun
reads it through FxTwitter:

    score = sum over the posts of (2 x reposts + 2 x quotes + 1 x likes)

Replies move nothing. Views only break an exact tie on the score, then the
earlier receipt. Live top-50 line at build time (2 Dec 00:25 WIB) was **23 points**
(rank 1: 239, rank 50: 23, 341 entries) — much hotter than yesterday's line of 10 —
and this entry starts at 0. The prize, if any, depends on engagement the posts
draw before the deadline, not on this code: this is a distribution-risk quest,
and yesterday's identical-format entry scored 0.

## The program

`main.ts` (Node 22, standard library only, no network) reads `POSTS.json` from
the repository root, checks it holds a list of 1 to 4 X post addresses, and
copies it byte for byte to the output directory. Nothing it writes is scored:
the house reads `POSTS.json` from this repository and the posts from X.

Run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
