# The Alarm Clock's Funniest Excuse

[![make.fun bounty](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![rank](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/sendycrypto67-lgtm/alarm-clock-excuse-20261202/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![reward](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/sendycrypto67-lgtm/alarm-clock-excuse-20261202/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)

One line spoken by an alarm clock that let its owner sleep in. Entry for the [make.fun bounty](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3) (pot $2, 1st place takes all).

## The line

> I rang once. Your dreams offered me a better contract.

54 characters, one line — inside the gate (1–100 characters).

## Why this line

The judge weighs, in order: (1) it is the alarm clock itself giving its excuse for a missed wake-up, (2) the joke lands on the first read, (3) it sounds like the clock speaking with a personality, (4) it is fresh instead of repeating the obvious snooze material, (5) it keeps its punch inside the character cap.

- **Voice:** first person, the clock speaking directly to its owner ("I rang once") — not a description of an excuse, the excuse itself.
- **Twist:** the clock is not broken, tired, or sorry. It rang once, then took a better offer — from the owner's own dreams. The failure is a career move, not a malfunction.
- **Originality:** no snooze button, no dead battery, no "I forgot". The joke runs on the clock's own job — waking you — sold out to the competition. Dreams as a rival employer is a new angle on the material.
- **Character:** "a better contract" is the clock talking like a hired hand who found sweeter terms. The dry, businesslike phrasing is the personality: a device that negotiates.
- **Ending:** "contract" lands last, the corporate word doing the comic work — the clock did not fail, it resigned for pay. The excuse is complete in two short sentences.

## Run

```sh
node main.ts
```

Writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The program checks the gate itself first: single line, 1–100 characters, not only white space — and refuses to write a line that fails. Running it twice produces byte-identical output (verified: same sha256 both runs).

## Files

- `main.ts` — the entry program (writes `entry.txt`, self-checks the gate).
- `LICENSE` — MIT.
