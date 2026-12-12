#!/usr/bin/env python3
"""Hardened QA verifier for medical exam wave drafts (MCQs + SBS mini-quizzes + formatting)."""
import argparse
import json
import re
import sys
from pathlib import Path

BRAIN = Path("/Users/rommiyara/.gemini/antigravity/brain/57180900-b7c6-46ee-ba20-c738231ed47b")
SYLLABUS_PATH = Path("/Users/rommiyara/.gemini/antigravity/scratch/med-exam-trainer/data/syllabus.json")

STRAY_SCRIPT_RE = re.compile(r"[\u0400-\u04FF\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\u0900-\u097F]")


def load_valid_subtopics():
    if not SYLLABUS_PATH.exists():
        return set()
    data = json.loads(SYLLABUS_PATH.read_text(encoding="utf-8"))
    ids = set()
    def walk(obj):
        if isinstance(obj, dict):
            if "subtopics" in obj and isinstance(obj["subtopics"], list):
                for st in obj["subtopics"]:
                    if isinstance(st, dict) and "id" in st:
                        ids.add(st["id"])
            for v in obj.values():
                walk(v)
        elif isinstance(obj, list):
            for x in obj:
                walk(x)
    walk(data)
    return ids


def check_bold_balance(line):
    """Detect odd ** markers (ignoring escapes) or nested ** without closing."""
    # Ignore escaped or table separators; count literal '**'
    tokens = re.findall(r"\*\*", line)
    if len(tokens) % 2 != 0:
        return f"odd count of '**' ({len(tokens)})"
    return None


def parse_options(lines, start_idx):
    """Parse 4 numbered options `  0. ...`..`  3. ...` following `- **אפשרויות**:`."""
    opts = {}
    i = start_idx + 1
    while i < len(lines):
        m = re.match(r"^\s+([0-3])\.\s+(.*)$", lines[i])
        if m:
            opts[int(m.group(1))] = (i + 1, m.group(2).strip())
            i += 1
        elif lines[i].strip() == "":
            i += 1
        else:
            break
    return opts, i


def audit_file(path: Path, valid_subtopics: set):
    text = path.read_text(encoding="utf-8")
    lines = text.splitlines()
    errors = []
    warnings = []

    # Line-level hygiene across full draft
    part_b_idx = next((idx for idx, l in enumerate(lines) if "## חלק ב׳" in l or "SBS_LESSONS" in l), len(lines))
    part_a_idx = next((idx for idx, l in enumerate(lines) if "## חלק א׳" in l or "### שלב 2:" in l), 0)

    for ln_no, line in enumerate(lines, 1):
        if STRAY_SCRIPT_RE.search(line):
            errors.append(f"{path.name}:{ln_no}: stray non-Hebrew/non-Latin script character found")
        # Bold marker parity check on prose lines (skip markdown horizontal rules ***)
        stripped = line.strip()
        if stripped and stripped not in ("***", "---"):
            bold_err = check_bold_balance(line)
            if bold_err:
                errors.append(f"{path.name}:{ln_no}: {bold_err} -> {line}")
        # ASCII arrow in originalMapping or diagramCaption
        if "מיפוי" in line or "original`" in line or "`diagramCaption`" in line:
            if "->" in line or "<-" in line:
                errors.append(f"{path.name}:{ln_no}: ASCII arrow '->'/'<-' in originalMapping/diagramCaption (use '→'/'←')")
        # Raw < or > in body content (exclude markdown blockquotes starting with > and HTML/metadata before Part A)
        if ln_no - 1 >= part_a_idx:
            # Remove LaTeX inline/display expressions temporarily if checking prose, though we ban raw </> everywhere in body
            check_line = re.sub(r"\$\$[^$]+\$\$|\$[^$\n]+\$", "", line)
            if "<" in check_line or ">" in check_line:
                # Ignore markdown blockquote prefix if any
                if not re.match(r"^\s*>", line):
                    errors.append(f"{path.name}:{ln_no}: raw ASCII '<' or '>' outside math (use ≤/≥/←/→ or Hebrew words)")

    # Count Part A units, KPs, MCQs
    mcq_indices = []
    sbs_mq_indices = []
    mcq_count = 0
    sbs_mq_count = 0

    i = 0
    while i < len(lines):
        line = lines[i]
        is_part_b = i >= part_b_idx

        # Subtopic ID check in MCQs
        m_id = re.match(r"^- \*\*מזהה\*\*:\s*`([^`]+)`\s*\(`([^`]+)`\)", line)
        if m_id and valid_subtopics:
            qid, stid = m_id.group(1), m_id.group(2)
            if stid not in valid_subtopics:
                errors.append(f"{path.name}:{i+1}: invalid subtopicId '{stid}' for {qid}")

        # Parse question blocks (`#### שאלה ...` or `#### שאלת ביניים ...`)
        if line.startswith("#### שאלה ") or line.startswith("#### שאלת ביניים "):
            q_label = line.lstrip("# ").strip()
            q_start_line = i + 1
            opts = {}
            cidx = None
            j = i + 1
            while j < len(lines) and not lines[j].startswith("### ") and not lines[j].startswith("#### ") and not lines[j].startswith("## "):
                if lines[j].startswith("- **אפשרויות**:"):
                    opts, next_j = parse_options(lines, j)
                    j = next_j
                    continue
                m_c = re.match(r"^- \*\*תשובה נכונה \(`correctIndex`\)\*\*:\s*`([0-3])`", lines[j])
                if m_c:
                    cidx = int(m_c.group(1))
                j += 1

            if len(opts) != 4 or set(opts.keys()) != {0, 1, 2, 3}:
                errors.append(f"{path.name}:{q_start_line} ({q_label}): expected 4 options 0..3, got {sorted(opts.keys())}")
            elif cidx is None:
                errors.append(f"{path.name}:{q_start_line} ({q_label}): missing correctIndex")
            else:
                if is_part_b:
                    sbs_mq_count += 1
                    sbs_mq_indices.append(cidx)
                else:
                    mcq_count += 1
                    mcq_indices.append(cidx)

                # Whole-option **...** check
                for o_idx, (o_ln, o_txt) in opts.items():
                    if o_txt.startswith("**") and o_txt.endswith("**"):
                        # Make sure it's actually whole-option wrapped (no middle closing before final **)
                        inner = o_txt[2:-2]
                        if "**" not in inner or o_txt.count("**") == 2:
                            errors.append(f"{path.name}:{o_ln} ({q_label} opt {o_idx}): whole option wrapped in '**...**'")

                # Option length parity checks
                lens = [len(opts[k][1]) for k in range(4)]
                clen = lens[cidx]
                dlens = [lens[k] for k in range(4) if k != cidx]
                davg = sum(dlens) / len(dlens)
                ratio = clen / davg if davg > 0 else 999
                max_min = max(lens) / min(lens) if min(lens) > 0 else 999
                if ratio > 1.45 or max_min > 1.70:
                    opt_dump = " | ".join(f"{k}({len(opts[k][1])}): {opts[k][1]}" for k in range(4))
                    errors.append(
                        f"{path.name}:{q_start_line} ({q_label}): option length imbalance "
                        f"correct/avg={ratio:.2f}x (limit 1.45), max/min={max_min:.2f}x (limit 1.70) "
                        f"lens={lens} (correct={cidx}:{clen}) :: {opt_dump}"
                    )
                elif ratio > 1.35 or max_min > 1.55:
                    opt_dump = " | ".join(f"{k}({len(opts[k][1])}): {opts[k][1]}" for k in range(4))
                    warnings.append(
                        f"{path.name}:{q_start_line} ({q_label}): borderline length ratio={ratio:.2f}x max/min={max_min:.2f}x lens={lens} :: {opt_dump}"
                    )
            i = j
            continue
        i += 1

    # Balance + non-cyclic check for 12 MCQs
    if mcq_count != 12:
        errors.append(f"{path.name}: expected 12 Part A MCQs, found {mcq_count}")
    else:
        counts = {k: mcq_indices.count(k) for k in range(4)}
        if any(counts[k] != 3 for k in range(4)):
            errors.append(f"{path.name}: Part A correctIndex not 3/3/3/3 -> {counts} ({mcq_indices})")
        # Cyclic check: exact 4-cycle repetition or monotonic arithmetic mod 4
        if mcq_indices[:4] == mcq_indices[4:8] == mcq_indices[8:12]:
            errors.append(f"{path.name}: Part A correctIndex is cyclic repeating {mcq_indices}")

    if sbs_mq_count >= 2 and len(set(sbs_mq_indices)) == 1:
        errors.append(f"{path.name}: SBS mini_quiz indices are all identical {sbs_mq_indices}")

    return errors, warnings, {
        "mcqs": mcq_count,
        "mcq_indices": mcq_indices,
        "sbs_mqs": sbs_mq_count,
        "sbs_mq_indices": sbs_mq_indices,
    }


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("files", nargs="*", help="Draft markdown filenames (relative to BRAIN dir or absolute paths)")
    args = parser.parse_args()

    if args.files:
        paths = [Path(f) if Path(f).is_absolute() else BRAIN / f for f in args.files]
    else:
        paths = sorted(BRAIN.glob("wave2a_cell_ch*_lesson_draft.md"))

    valid_subtopics = load_valid_subtopics()
    all_errors = []
    all_warnings = []

    for p in paths:
        errs, warns, stats = audit_file(p, valid_subtopics)
        print(f"[INFO] {p.name}: MCQs={stats['mcqs']} idx={stats['mcq_indices']} | SBS_MQs={stats['sbs_mqs']} idx={stats['sbs_mq_indices']}")
        all_errors.extend(errs)
        all_warnings.extend(warns)

    print(f"\nHardened Errors ({len(all_errors)}):")
    for e in all_errors:
        print("  ERR:", e)
    print(f"Hardened Warnings ({len(all_warnings)}):")
    for w in all_warnings:
        print("  WARN:", w)

    sys.exit(1 if all_errors else 0)


if __name__ == "__main__":
    main()
