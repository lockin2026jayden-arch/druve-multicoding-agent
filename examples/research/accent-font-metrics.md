# How big should a script accent word be next to a display heading?

**Answer:** it depends on the font. The script faces differ by up to 3.5× in x-height, so a fixed
size like the 1.75em used on the watch page is wrong for most pairs. Size each accent so its
x-height is about 0.62 of the display face's cap height, capped so its ascenders stay within 1.45
caps, and keep both on one baseline.

**Asked by:** frontend, after your feedback that the watch page's font placement felt unnatural.

## Evidence (measured)

Method: Chromium canvas `measureText` at 1000px, with each Google Font loaded and confirmed via
`document.fonts.check`. Ascent of "H" gives cap height, of "x" the x-height, and of "bdfhklt" the
ascender. Values are fractions of the em.

| Face | Cap height | x-height | Ascender |
|---|---|---|---|
| Syncopate (display) | 0.671 | | |
| Cinzel Decorative (display) | 0.831 | | |
| Fraunces (display) | 0.700 | | |
| Monsieur La Doulaise (accent) | | 0.172 | 0.590 |
| Oooh Baby (accent) | | 0.381 | 0.783 |
| Shadows Into Light (accent) | | 0.604 | 0.899 |
| Gloria Hallelujah (accent) | | 0.525 | 0.893 |

## Inferred

- **Watch page:** at 1.75em, Monsieur La Doulaise's x-height came out at 0.30em against
  Syncopate's 0.671 caps, under half the cap height. The page then nudged it with
  `vertical-align: -0.12em`, off the shared baseline. Both are visible as "unnatural".
- **Formula:** scale = min(0.62 × cap / x, 1.45 × cap / ascender), clamped to 0.8–1.9. For
  Syncopate with Monsieur La Doulaise that gives 1.65. For Syncopate with Shadows Into Light it
  gives 0.8, the floor.

## Not verified

- The 0.62 and 1.45 targets are design judgement, confirmed on one page (Keyform: "Plans you can
  touch"). They need your eye on more pairs.
- The metrics come from Chromium; Safari's text rasterising may differ slightly.

## What we did with it

`FONT_METRICS` and `accentScale()` in `index.mjs` emit `--accent-scale` per font pair.
`[data-accent]` uses it with `line-height: 0` and no offset. The quality pass strips any size or
offset a section adds to an accent. Tests assert every pair stays within the readable range.

## Update, round 2: size is not the whole story

You said the calligraphy font "doesn't fit well with the futuristic font". The metrics explain
why sizing alone cannot fix it: Syncopate is a wide geometric sans, and Monsieur La Doulaise is a
formal copperplate script with a cap height of 1.006em and an x-height of 0.172em. Their stroke
contrast and construction share nothing. Pairing rule adopted:

- wide geometric display (Syncopate) with a casual hand (Shadows Into Light, Gloria Hallelujah),
  which reads as an engineer's handwritten note on a blueprint;
- serif display (Cinzel Decorative, Instrument Serif, Fraunces) with a formal script (Monsieur La
  Doulaise, Oooh Baby).

Not verified: this is design judgement from one page and your reaction to it, not a measurement.
