# Build notes — One Word for Monday (u-jackxyz72-one-word-for-monday-b652034d)

## Design brief

- **Deliverable:** `main.ts` (Node 22, no deps) writes ONE word to `/output/entry.txt`.
  Gate: UTF-8, 1–20 chars, not only whitespace, a single word with no spaces.
- **Prompt the word answers:** one word to replace Monday — a new name for the first day of the working week, judged as a calendar name in pairwise duels.
- **Judge rubric, in order (RULES.txt, judge z-ai/glm-5.3-flash):** (1) is one word offered as a new name for Monday, a single word with no spaces; (2) reads as a NAME rather than a description, a mood or a joke that has to be explained; (3) easy to say out loud and to remember after hearing it only once; (4) fits the feel of the first day of a working week, brisk rather than gloomy; (5) slides into ordinary sentences wherever the word Monday would go. Cleverness for its own sake does not count.
- **Style profile:** a word that could be printed on a calendar in Monday's slot — short, sayable at a glance, brisk and forward-looking, no gloom, no scolding, no joke that needs explaining. Weekday-shaped words (day-names) pattern-match the slot best; verbs and moods ("Rise", "Onward") read as slogans, not names. Banned clichés: "Manic Monday" energy, gloom about Mondays, any phrase with a space.
- **Competition:** $2, top 3 paid ($0.91 / $0.64 / $0.45), blind rounds ×3, round-1 cutoff 2026-11-30T23:19:21Z (06:19 WIB 1 Dec).
- **Winner bar:** gate 1–20 chars + strongest candidate from the duel below. No numeric winner-bar (lottery, 3 paid places, $2).

## Candidates (10)

1. "Munday" (6)
2. "Firstday" (8)
3. "Dayone" (6)
4. "Newday" (6)
5. "Startday" (8)
6. "Dawn" (4)
7. "Spark" (5)
8. "Rise" (4)
9. "Freshday" (8)
10. "Morn" (4)

## Pairwise duels (against the rubric, in order; order-swapped reasoning)

- **1 vs 2:** 1 wins — both read as day-names, but Munday is easier to say and remember after one hearing (it sounds like the word it replaces) and slides into every Monday sentence with the same rhythm; Firstday leans descriptive ("first day" fused), which criterion 2 penalises (criteria 2, 3, 5).
- **3 vs 6:** 3 wins — Dayone names day one and fits "Dayone morning"; Dawn is a name too, but it evokes a time of day and a person's name, and "See you on Dawn" reads wrong in Monday's slot (criteria 2, 5).
- **4 vs 9:** 4 wins — Newday is shorter and easier to say and remember than Freshday; Freshday is the more adjective-like, descriptive compound (criteria 2, 3).
- **5 vs 7:** 5 wins — Startday reads as a weekday name and slides into "Startday morning"; Spark is brisk and easy but reads as a noun/brand, not a weekday — "See you on Spark" does not work in the slot (criteria 2, 5).
- **8 vs 10:** 10 wins, narrowly — Rise is a verb/mood (a slogan, not a name); Morn is a clipped fragment but reads as a day-name in a calendar grid ("MORN" as a header). Both are weak; Morn wins on criterion 2.
- **1 vs 3:** 1 wins — Dayone is good, but "Day One" is a phrase fused into one word; Munday is instantly a calendar name with zero learning curve and a perfect sentence fit (criteria 3, 5).
- **4 vs 5:** 4 wins, narrowly — Newday is shorter and easier to say/remember (criterion 3); Startday names the start of the week more explicitly (criterion 4), but not by enough to overturn the sayability gap.
- **2 vs 4:** 2 wins — Firstday names the first day directly and is brisk (criterion 4); Newday is generic — a "new day" could be any day, not the first day of the working week.
- **10 vs 1:** 1 wins, decisively — Morn is a fragment; Munday is a full name that prints cleanly on a calendar.
- **1 vs 2 (final):** 1 wins — Firstday is the strongest challenger: it names the first day directly and is brisk. But it leans descriptive where Munday is a pure name; Munday wins on say-it-once memorability (it sounds like Monday) and on sliding into every Monday sentence unchanged in rhythm. Swapped order: same result.

## Winner

> "Munday"

**Rationale:** a single word that reads as a name, not a description, mood or joke — it needs no explanation. Easy to say out loud and remembered after one hearing because it sounds like the word it replaces; brisk, forward-looking, not gloomy; slides into ordinary sentences wherever Monday goes ("See you Munday", "Munday morning") with the same rhythm. 6 chars, one word. Human-touch pass: read aloud — it sounds like a day printed on a calendar, not a slogan.

## Verification

Run 2026-12-01 (Node v24.22.1, cwd /tmp, absolute paths):

- `node main.ts` twice, before and after the improvement edit: SHA-256 `7b5fd48284b333b03bbe10f926df3d2944f3f6459147ae97bf16374005532da7` on all runs — byte-identical.
- `/output/entry.txt`: `b'Munday'`, 6 bytes / 6 chars, valid UTF-8, a single word with no spaces, no trailing newline, not only whitespace. Gate: 1–20 chars ✓, single word ✓.
- Genuine improvement edit after first grade: the main.ts gate was tightened to also reject any non-letter character (`/[^A-Za-z]/`), so a digit or punctuation mark can never slip into a word that must read as a name; re-verified byte-identical afterwards.
- Self-review vs RULES.txt: (1) one word, no spaces ✓; (2) reads as a name, not a description/mood/joke — needs no explanation ✓; (3) easy to say and remember after one hearing (sounds like Monday) ✓; (4) brisk first-day feel, not gloomy ✓; (5) slides into "See you Munday" / "Munday morning" wherever Monday goes ✓. Cleverness for its own sake: none — the word is a name, not a pun that needs decoding.
- No `.makefun/owner.json` — RULES.txt asks for it only when the GitHub owner is not the linked login; the repo owner will be @imnotripper, the linked login (same as the carbon-forge template entry).
- Repo name `makefun-one-word-monday` checked free on GitHub (api.github.com returned 404 for it and for the fallback `makefun-one-word-monday-jackxyz`).

## Judge

Entry judge v2.2 (scratch run, 2026-12-01, against a /tmp copy of entered.json with this entry added — the real entered.json is updated by the parent, not by this build): **q=32.4, verdict LOTTERY** — quality range [13.4, 65.4]; paid places 3 (from the scratch top50 record); content score null (the one-word literal is below the judge's prose-extraction threshold, so the criteria scores are proxy-only: 1,031 B source across 4 files, 0 screenshots). q is a screen, not a decider (calibration rho ~0.17–0.18 pooled); the deciding test was the mock duel above, which the winner passed. The low proxy q reflects repo thinness, which is inherent to a one-word emitter — the same thinness the carbon-forge fortune entry carried, and the format's winning band is the word itself, not repo size.
