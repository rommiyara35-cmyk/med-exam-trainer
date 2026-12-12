# Wave 4B Handoff Bundle (`feat/wave4b-biochemistry-metabolism`)

This temporary handoff directory contains all **11 Wave 4B Lehninger 8e chapters** (`Ch. 12–19, 21–23`), their extracted textbook source-evidence files, and the reference validation/integration scripts.

> **IMPORTANT**: Remove this entire directory (`git rm -r docs/wave4b_handoff`) before merging `feat/wave4b-biochemistry-metabolism` into `main` so production stays clean.

---

## 1. Current State on This Branch
- **Wave 4A visual/BiDi polish is already committed & verified** (`fix(wave4a)`):
  - `index.html`: hardened `formatRTL` (multi-term equations, `(CH₂O)ₙ/(CH₂O)n`, `20:1`, `P₅₀ = 0.26 kPa`, `~−50 kJ/mol`, `~7.0–7.4`, `ΔG‡`, `C—N`, `[S]₀.₅`), `formatCaption` nowrap citation helper, CSS `svg tspan[direction="ltr"][unicode-bidi="isolate"]`, calibrated `fitTxt` `(0.30, 0.63, 0.70, 0.58)`.
  - `js/sbs_diagrams.js`: `isolateSvgLtr` `hold()` expands nested placeholders (`0` PUA leaks), Wave 4A typos fixed & SVG lines tightened to fit bounds cleanly.
  - `data/sbs_lessons.json`: Wave 4A `diagramCaption` trailing periods removed & wording cleaned.
- **Wave 4B Drafts included here (`11` chapters)**:
  - **Batch 1 + Batch 2 (`Ch. 12–19`, `8` chapters)**: Already passed `verify_wave_hardened.py` and `check_wave_preflight.py` with `0` Hardened Errors, `0` Hardened Warnings, `DOLLARS=0`, `BIDI_BACKTICK=0`, `BAD_OPT_MARKS=0`.
  - **Batch 3 (`Ch. 21, 22, 23`, `3` chapters)**: Complete drafts & source evidence exist, with **known validation cleanup remaining** (`19` Hardened Errors: raw `<`/`>`, odd `**` on `ch23:169`, option length imbalances on `ch21 Q9/11/12`, `ch22 Q4/9/MQ2/MQ3`, `ch23 Q3/MQ2/MQ3`; `4` Hardened Warnings on `ch22 Q2/11/12`, `ch23 Q9`; and `47` Preflight items: `**` bold inside options, Hebrew/`←` in backticks).
  - **All `11` drafts (`Ch. 12–23`)**: Also strip trailing `.` immediately after `(Lehninger 8e ...)` in every `diagramCaption` before integrating.

---

## 2. Strict Syllabus 2027 Exclusions (DO NOT VIOLATE)
Verify across both source evidence and drafts that excluded textbook material never enters `lessons.json`, `questions.json`, `sbs_lessons.json`, or SVGs:
- **`biochemistry-ch-12`**: ONLY `introduction, sec-12-1, sec-12-2, sec-12-4` (**EXCLUDE `12.3, 12.5–12.9`**).
- **`biochemistry-ch-14`**: ONLY `introduction, sec-14-1, sec-14-3..14-6` (**EXCLUDE `14.2`**).
- **`biochemistry-ch-22`**: ONLY `introduction, sec-22-2` intro/biosynthetic families/`PRPP`/allosteric motifs (**STRICTLY EXCLUDE `22.1, 22.3+`, and `Figs. 22-12..22-22`**).
- **`biochemistry-ch-23`**: ONLY `introduction, sec-23-2, sec-23-3` (**EXCLUDE `23.1, 23.4+`**).

---

## 3. Exact Target Counts & Tracked Files (`'medexam-v45'`)
Only these **6 tracked app files** should be modified for the final app commit:
1. `data/lessons.json`: **`40`** lessons total.
2. `data/questions.json`: **`476`** questions total (replacing `165` legacy `Ch. 12–23` Qs with `132` new Qs — `12` per chapter × `11` chapters — mapped across the exact `43` Wave 4B `subtopicId`s).
3. `data/sbs_lessons.json`: **`39`** entries in `"lessons"` and **`39`** entries in `"taughtQuestions"` (all keys prefixed with `lesson_`, e.g., `lesson_biochemistry-ch-12`).
4. `js/sbs_diagrams.js`: Append **`55`** bespoke Wave 4B SVGs (`5` per chapter), obeying strict line char budgets (`w<=96`: `<=25` chars, `w<=150`: `<=40` chars, `w>150`: `<=82` chars), zero raw `<`/`>`, zero PUA leaks.
5. `index.html`: Update `ACTIVE_LEARN_AUDIT` (`readyLessonIds.length === 40`, `telegraphicKeyPointLessonIds: []`).
6. `sw.js`: Bump service worker cache name to `'medexam-v45'`.

**Untouchable files**:
- `data/flashcards_generated.json` (`1,073` cards)
- `data/lessons.original.json` (`39` lessons)

---

## 4. Verification Commands Included Here
```bash
# Clean Ch. 21-23 and re-check all 11 drafts:
python3 docs/wave4b_handoff/verify_wave_hardened.py docs/wave4b_handoff/wave4b_biochem_ch{12..19,21,22,23}_lesson_draft.md
python3 docs/wave4b_handoff/check_wave_preflight.py docs/wave4b_handoff/wave4b_biochem_ch{12..19,21,22,23}_lesson_draft.md

# Syntax & reference E2E checks:
node --check js/sbs_diagrams.js
```
Use `integrate_wave4a_biochemistry.py` as the parser/schema template when writing the Wave 4B integrator (`integrate_wave4b_biochemistry.py`, keeping temporary scripts outside committed files), and adapt `verify_wave4a_e2e.mjs` for full Light+Dark Chrome E2E across all 11 Wave 4B chapters + Wave 1–4A regressions.
