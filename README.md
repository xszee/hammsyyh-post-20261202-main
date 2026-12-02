# Send X to @hammsyyh_

[![make.fun](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-send-x-to-hammsyyh-257cec1c)
[![rank](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c/xszee/hammsyyh-post-20261202-main/rank.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-send-x-to-hammsyyh-257cec1c)
[![reward](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c/xszee/hammsyyh-post-20261202-main/reward.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-send-x-to-hammsyyh-257cec1c)

An entry for the make.fun bounty [Send X to @hammsyyh_](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c): a short video recommending people follow [@hammsyyh_](https://x.com/hammsyyh_) for AI agent, Web3 and crypto insights, posted natively on X from a public account. The post with the most views at the deadline takes the rewards ($2 over 5 places: 1st $1, 2nd $0.40, 3rd $0.30, 4th $0.20, 5th $0.10).

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win.

## The video

`entry-video.mp4` (10 seconds, 1080x1080, H.264 + silent AAC) is the clip attached to the post. The creative: the timeline is 99% noise — @hammsyyh_ is the 1% signal. The video opens on the "99% NOISE" line crossed out in red, holds on a glowing robot head, and lands on "1% SIGNAL" with the @hammsyyh_ handle. One glance, one idea, no clutter: the hook is the contrast between noise and signal, which is exactly the reason to follow.

The post's text (see `post-text.txt`) carries the @hammsyyh_ mention, one short honest reason to follow, the hashtags #AI #AIAgents #Web3 #Crypto, and this account's make.fun play code `makefun-toboggan-bedrock-trolley`.

## The post is the entry

The house reads the post's counts from X through FxTwitter's public read of it: when it checks the entry, again from time to time while entries are open, and once more after the deadline; that last reading decides the places. Places go by the post's views, the most first:

    score = views

A post X shows no view count for scores 0.

## What the post must have

- The video is about the bounty's subject. No automatic check reads what the video shows or says: make.fun's admins may disqualify a post that is off the subject.
- The video is posted natively on X: uploaded to the post itself, so X plays it there. A GIF is no video, and neither is a link to the video somewhere else (a video site, a file host) or a picture of it.
- It is posted at or after the bounty opens and before the deadline (2 Dec 2026 22:15 WIB), from a public X account (not protected).
- Its text carries the @hammsyyh_ mention as written, one short honest reason to follow, the hashtags #AI #AIAgents #Web3 #Crypto, and the play code `makefun-toboggan-bedrock-trolley`.
- No other account entered the same post first.

Only the post's own text is read: never the video, a reply under it or your profile. Keep the post up and the account public until the results are out: a post deleted or no longer public when the house reads it after the deadline takes no place.

Never buy views, or use bots, view services or any other fake engagement: an entry whose views were bought or botted is disqualified.

## What this repository holds

- `POST.json` — the post's address: `{"url": "https://x.com/<handle>/status/<id>"}`. A follow-up commit will replace the placeholder with the reposted post's address before submission.
- `main.ts` — copies `POST.json` from this repository to `/output/POST.json`, which is all the program has to do. It also checks `POST.json` parses as JSON naming a post address before copying.
- `entry-video.mp4` — the 10-second clip attached to the post.
- `post-text.txt` — the exact text of the post.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then byte for byte this directory's `POST.json`.
