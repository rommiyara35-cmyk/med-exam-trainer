#!/usr/bin/env python3
"""Integrate Wave 4A (Biochemistry ch-01..07: Structure & Enzymes) into repo JSONs."""

import json
import re
from pathlib import Path

DRAFT_DIR = Path("/Users/rommiyara/.gemini/antigravity/brain/57180900-b7c6-46ee-ba20-c738231ed47b")
REPO = Path("/Users/rommiyara/.gemini/antigravity/scratch/med-exam-trainer")

EST_MINUTES = {
    "ch01": 35,
    "ch02": 35,
    "ch03": 40,
    "ch04": 45,
    "ch05": 40,
    "ch06": 45,
    "ch07": 45,
}

BASE_TAGS = {
    "ch01": "Foundations of Biochemistry",
    "ch02": "Water, pH & Buffers",
    "ch03": "Amino Acids, Peptides & Proteins",
    "ch04": "Three-Dimensional Structure of Proteins",
    "ch05": "Protein Function",
    "ch06": "Enzymes",
    "ch07": "Carbohydrates & Glycobiology",
}

NEEDS_VERIFICATION = {ch: [] for ch in EST_MINUTES}

SUPPORTED_LATEX = {
    "alpha", "beta", "gamma", "delta", "epsilon", "zeta", "eta", "theta", "kappa", "lambda",
    "mu", "nu", "xi", "pi", "rho", "sigma", "tau", "phi", "chi", "psi", "omega",
    "Delta", "Gamma", "Lambda", "Omega", "Phi", "Pi", "Sigma", "Theta",
    "times", "cdot", "to", "rightarrow", "leftarrow", "leftrightarrow", "rightleftharpoons",
    "approx", "ge", "le", "pm", "infty", "log", "ln", "left", "right", "text", "mathrm", "frac",
}


def sim_render_latex(tex: str) -> str:
    t = re.sub(r"^\$\$|\$\$$|^\$|\$$", "", tex).strip()
    t = re.sub(r"\\left\s*([()[\]])", r"\1", t)
    t = re.sub(r"\\right\s*([()[\]])", r"\1", t)
    t = re.sub(r"\\text\{([^}]*)\}", r"\1", t)
    t = re.sub(r"\\mathrm\{([^}]*)\}", r"\1", t)
    t = re.sub(r"\\frac\{([^}]*)\}\{([^}]*)\}", r"(\1/\2)", t)
    t = re.sub(r"\\([A-Za-z]+)", lambda m: m.group(1) if m.group(1) in SUPPORTED_LATEX else "\\" + m.group(1), t)
    return t


def check_text(label: str, s: str) -> None:
    assert not re.findall(r"[\u0400-\u04FF\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\u0900-\u097F]", s), f"{label}: stray script char found"
    assert "> [!" not in s, f"{label}: raw callout marker found"
    no_bold = s.replace("**", "")
    assert "*" not in no_bold, f"{label}: stray single asterisk (*) italic marker found in {s[:120]}"
    assert not re.search(r"\d\^\d", s), f"{label}: raw ASCII exponent d^d found in {s[:120]}"
    no_disp = s.replace("$$", "")
    dollars = len(re.findall(r"(?<!\\)\$", no_disp))
    assert dollars == 0, f"{label}: raw $ found ({dollars}) in {s[:120]}"
    outside_math = re.sub(r"\$\$[^$]+\$\$|\$[^$\n]+\$", "", s)
    assert "<" not in outside_math and ">" not in outside_math, f"{label}: raw < or > outside math -> {s[:120]}"


def strip_single_italics(s: str) -> str:
    t = re.sub(r"\*\*\*([^*\n]+?)\*\*\*", r"**\1**", s)
    t = re.sub(r"\*\*\*([^*\n]+?)\*(?!\*)", r"**\1", t)
    t = re.sub(r"(?<!\*)\*([^*\n]+?)\*\*\*", r"\1**", t)
    holders = []
    def _save(m):
        holders.append(m.group(1))
        return f"\uE500{len(holders) - 1}\uE501"
    t = re.sub(r"\*\*(.+?)\*\*", _save, t)
    t = re.sub(r"(?<!\*)\*([^*\n]+?)\*(?!\*)", r"\1", t)
    for idx, inner in enumerate(holders):
        inner_clean = re.sub(r"(?<!\*)\*([^*\n]+?)\*(?!\*)", r"\1", inner)
        t = t.replace(f"\uE500{idx}\uE501", f"**{inner_clean}**")
    return t


def clean_app_text(s: str, is_multiline: bool = False) -> str:
    lines = []
    for raw_line in s.splitlines():
        line = raw_line.rstrip()
        if re.match(r"^\s*>\s*\[![A-Z]+\]\s*$", line):
            continue
        if re.match(r"^\s*>\s?", line):
            line = re.sub(r"^\s*>\s?", "", line)
        if is_multiline:
            m_bullet = re.match(r"^\s*([-•]\s+.+|\d+\.\s+.+)$", line)
            if m_bullet and line.lstrip().startswith("- "):
                line = "• " + line.lstrip()[2:]
            elif m_bullet and line.lstrip().startswith("• "):
                line = line.lstrip()
            elif line.lstrip().startswith("$$") and line.rstrip().endswith("$$"):
                line = line.strip()
            else:
                line = re.sub(r"^\s+", "", line) if re.match(r"^\s+[A-Za-zא-ת$*(]", line) else line
        line = line.replace("`", "")
        line = strip_single_italics(line)
        lines.append(line)
    out = "\n".join(lines).strip()
    out = re.sub(r"\n{3,}", "\n\n", out)
    if not is_multiline:
        out = re.sub(r"\s+", " ", out).strip()
    return out


def infer_tags(ch: str, subtopic_id: str) -> list[str]:
    prefix = f"biochemistry-{ch.replace('ch', 'ch-')}-"
    sub_label = subtopic_id.replace(prefix, "").replace("-", " ").title()
    return ["Biochemistry", BASE_TAGS[ch], sub_label]


def parse_chapter_draft(ch: str, valid_subtopics: set[str]):
    path = DRAFT_DIR / f"wave4a_biochem_{ch}_lesson_draft.md"
    raw = path.read_text(encoding="utf-8")
    part_a, part_b = raw.split("## חלק ב")

    meta = {}
    for k in ["id", "chapterId", "areaId", "title", "titleEn", "pages"]:
        m = re.search(rf"- \*\*[^*]+\(`{k}`\)\*\*:\s*`([^`]+)`", part_a)
        assert m, f"{ch}: missing metadata {k}"
        meta[k] = m.group(1).strip()

    sbs_matches = list(re.finditer(
        r"^### שלב מודרך (\d+) מתוך (\d+):\s*(.+)\n([\s\S]*?)(?=\n### שלב מודרך |\n#### שאלת ביניים |\Z)",
        part_b,
        re.M,
    ))
    mqs_matches = list(re.finditer(
        r"^#### שאלת ביניים (\d+) \(`mini_quiz \d+`\s*—\s*([^)]+)\)\n([\s\S]*?)(?=\n### שלב מודרך |\n#### שאלת ביניים |\Z)",
        part_b,
        re.M,
    ))

    caption_by_diagram = {}
    sbs_events = []
    for m in sbs_matches:
        cnum, tot, stitle, body = int(m.group(1)), int(m.group(2)), clean_app_text(m.group(3)), m.group(4)
        did = re.search(r"-\s*\*\*`diagramId`\*\*:\s*`([^`]+)`", body).group(1).strip()
        dcap = clean_app_text(re.search(r"-\s*\*\*`diagramCaption`\*\*:\s*`([^`]+)`", body).group(1))
        check_text(f"{ch} sbs {cnum} caption", dcap)
        caption_by_diagram[did] = dcap
        sents = []
        mappings = []
        sent_matches = re.findall(
            r"^\s*\d+\.\s+(.+?)\n\s*-\s*\*מיפוי(?:\s+למקור)?\s+\(`original`\)\*:\s*`\"(.+?)\"`",
            body,
            re.M,
        )
        assert sent_matches, f"{ch} SBS step {cnum}: failed to parse sentences"
        for sheb, sorg in sent_matches:
            cleaned_heb = clean_app_text(sheb)
            cleaned_simp = clean_app_text(re.sub(r"\*\*([^*]+)\*\*", r"\1", sheb))
            cleaned_org = clean_app_text(sorg)
            assert "->" not in cleaned_org and "<-" not in cleaned_org, f"{ch} sbs {cnum}: ASCII arrow in originalMapping"
            check_text(f"{ch} sbs {cnum} sent", cleaned_heb)
            sents.append(cleaned_heb)
            mappings.append({"original": cleaned_org, "simplified": cleaned_simp})
        sbs_events.append((
            m.start(),
            {
                "type": "concept",
                "conceptNum": cnum,
                "totalConcepts": tot,
                "title": stitle,
                "diagramId": did,
                "diagramCaption": dcap,
                "sentences": sents,
                "originalMapping": mappings,
            },
        ))

    total_quizzes = len(mqs_matches)
    for m in mqs_matches:
        qnum, covers, body = int(m.group(1)), clean_app_text(m.group(2)), m.group(3)
        qtxt = clean_app_text(re.search(r"-\s*\*\*שאלה\*\*:\s*(.+)", body).group(1))
        opts = [
            clean_app_text(om.group(2))
            for om in re.finditer(r"^\s+(\d)\.\s+(.+)$", body, re.M)
        ]
        assert len(opts) == 4, f"{ch} MQ {qnum}: expected 4 opts, got {len(opts)}"
        cidx = int(re.search(r"-\s*\*\*תשובה נכונה \(`correctIndex`\)\*\*:\s*`(\d)`", body).group(1))
        sret = clean_app_text(re.search(r"-\s*\*\*`simpleReteach`\*\*:\s*(.+)", body).group(1))
        cexp = clean_app_text(re.search(r"-\s*\*\*`correctExplanation`\*\*:\s*(.+)", body).group(1))
        for fld, val in [("q", qtxt), ("ret", sret), ("exp", cexp)] + [(f"o{i}", o) for i, o in enumerate(opts)]:
            check_text(f"{ch} MQ {qnum} {fld}", val)
        sbs_events.append((
            m.start(),
            {
                "type": "mini_quiz",
                "quizNum": qnum,
                "totalQuizzes": total_quizzes,
                "coversSteps": covers,
                "question": qtxt,
                "options": opts,
                "correctIndex": cidx,
                "simpleReteach": sret,
                "correctExplanation": cexp,
            },
        ))

    sbs_events.sort(key=lambda x: x[0])
    sbs_steps = [e[1] for e in sbs_events]
    concept_count = sum(1 for s in sbs_steps if s["type"] == "concept")
    for s in sbs_steps:
        if s["type"] == "concept":
            s["totalConcepts"] = concept_count

    cards = []
    unit_pattern = (
        r"^#### יחידה (\d+):\s*(.+?)\n"
        r"\*\*מקור\*\*:\s*(.+?)\n\n"
        r"##### הסבר מחובר לתלמיד \(RTL\)\n"
        r"([\s\S]*?)\n\n"
        r"##### הצעה ויזואלית ליחידה \d+ \(`diagramId:\s*([^`]+)`\)\n"
        r"[\s\S]*?\n\n"
        r"##### נקודות מפתח לתיוג[^\n]*\n"
        r"([\s\S]*?)(?=\n---|\n### |\n#### יחידה )"
    )
    unit_matches = re.findall(unit_pattern, part_a, re.M)
    assert len(unit_matches) == concept_count, f"{ch}: unit count mismatch {len(unit_matches)} vs {concept_count}"
    for uidx, utitle, usource, ubody, did, ukps in unit_matches:
        did = did.strip()
        assert did in caption_by_diagram, f"{ch}: missing caption for {did}"
        content_clean = clean_app_text(ubody, is_multiline=True)
        check_text(f"{ch} card {uidx} content", content_clean)
        kps = [
            clean_app_text(km.group(1))
            for km in re.finditer(r"^\d+\.\s+(.+)$", ukps, re.M)
        ]
        assert len(kps) == 4, f"{ch} card {uidx}: expected 4 KPs, got {len(kps)}"
        for ki, kp in enumerate(kps):
            check_text(f"{ch} card {uidx} kp {ki}", kp)
        cards.append({
            "type": "concept",
            "title": clean_app_text(utitle),
            "diagramId": did,
            "diagramCaption": caption_by_diagram[did],
            "content": content_clean,
            "keyPoints": kps,
        })

    questions = []
    taught_links = []
    q_pattern = r"^#### שאלה (\d+)\s*\((?:[^)]*?,\s*)?`cardIdx:\s*(\d+),\s*kpIdx:\s*(\d+)`\)\n([\s\S]*?)(?=\n#### שאלה |\n---|\Z)"
    q_matches = re.findall(q_pattern, part_a, re.M)
    assert len(q_matches) == 12, f"{ch}: expected 12 Qs, got {len(q_matches)}"
    for qnum, cidx_str, kpidx_str, body in q_matches:
        cidx, kpidx = int(cidx_str), int(kpidx_str)
        assert 0 <= cidx < len(cards), f"{ch} Q{qnum}: cardIdx {cidx} out of range"
        assert 0 <= kpidx < len(cards[cidx]["keyPoints"]), f"{ch} Q{qnum}: kpIdx {kpidx} out of range"
        id_m = re.search(r"-\s*\*\*מזהה\*\*:\s*`([^`]+)`\s*\(`([^`]+)`\)", body)
        assert id_m, f"{ch} Q{qnum}: missing id/subtopicId"
        qid, subid = id_m.group(1).strip(), id_m.group(2).strip()
        assert subid in valid_subtopics, f"{ch} Q{qnum}: unknown subtopicId '{subid}'"
        qtxt = clean_app_text(re.search(r"-\s*\*\*שאלה\*\*:\s*(.+)", body).group(1))
        opts = [clean_app_text(om.group(2)) for om in re.finditer(r"^\s+(\d)\.\s+(.+)$", body, re.M)]
        assert len(opts) == 4, f"{ch} Q{qnum}: expected 4 opts, got {len(opts)}"
        correct_idx = int(re.search(r"-\s*\*\*תשובה נכונה \(`correctIndex`\)\*\*:\s*`(\d)`", body).group(1))
        exp = clean_app_text(re.search(r"-\s*\*\*הסבר מלא וניתוח מסיחים\*\*:\s*(.+)", body).group(1))
        ret = clean_app_text(re.search(r"-\s*\*\*הוראה מתקנת \(`simpleReteach`\)\*\*:\s*(.+)", body).group(1))
        for fld, val in [("q", qtxt), ("exp", exp), ("ret", ret)] + [(f"o{i}", o) for i, o in enumerate(opts)]:
            check_text(f"{ch} Q{qnum} {fld}", val)
        questions.append({
            "id": qid,
            "subtopicId": subid,
            "chapterId": meta["chapterId"],
            "areaId": meta["areaId"],
            "difficulty": 3,
            "question": qtxt,
            "options": opts,
            "correctIndex": correct_idx,
            "explanation": exp,
            "simpleReteach": ret,
            "tags": infer_tags(ch, subid),
        })
        taught_links.append({"qId": qid, "cardIdx": cidx, "kpIdx": kpidx})

    lesson_obj = {
        "id": meta["id"],
        "chapterId": meta["chapterId"],
        "areaId": meta["areaId"],
        "title": clean_app_text(meta["title"]),
        "titleEn": clean_app_text(meta["titleEn"]),
        "estimatedMinutes": EST_MINUTES[ch],
        "cards": cards,
        "followUpQuestionIds": [q["id"] for q in questions],
        "pages": clean_app_text(meta["pages"]),
    }

    sbs_obj = {
        "lessonId": meta["id"],
        "chapterId": meta["chapterId"],
        "title": clean_app_text(meta["title"]),
        "needsVerification": NEEDS_VERIFICATION[ch],
        "steps": sbs_steps,
    }

    return lesson_obj, questions, sbs_obj, taught_links


def main():
    syl = json.loads((REPO / "data/syllabus.json").read_text(encoding="utf-8"))
    valid_subtopics = {st["id"] for area in syl["areas"] for ch in area["chapters"] for st in ch["subtopics"]}

    target_chapters = ["ch01", "ch02", "ch03", "ch04", "ch05", "ch06", "ch07"]
    target_ch_ids = {f"biochemistry-{c.replace('ch', 'ch-')}" for c in target_chapters}

    wave4a_subtopics = {
        st["id"]
        for area in syl["areas"]
        if area["id"] == "biochemistry"
        for ch in area["chapters"]
        if ch["id"] in target_ch_ids
        for st in ch["subtopics"]
    }

    lessons_path = REPO / "data/lessons.json"
    questions_path = REPO / "data/questions.json"
    sbs_path = REPO / "data/sbs_lessons.json"
    fc_path = REPO / "data/flashcards_generated.json"
    orig_path = REPO / "data/lessons.original.json"

    lessons = json.loads(lessons_path.read_text(encoding="utf-8"))
    questions = json.loads(questions_path.read_text(encoding="utf-8"))
    sbs_existing = json.loads(sbs_path.read_text(encoding="utf-8"))
    fc = json.loads(fc_path.read_text(encoding="utf-8"))
    orig_lessons = json.loads(orig_path.read_text(encoding="utf-8"))

    new_lessons_by_ch = {}
    new_questions = []
    sbs_lessons = dict(sbs_existing["lessons"])
    taught_questions = dict(sbs_existing["taughtQuestions"])
    all_diagrams = []

    for ch in target_chapters:
        lesson_obj, ch_qs, sbs_obj, ch_taught = parse_chapter_draft(ch, valid_subtopics)
        new_lessons_by_ch[lesson_obj["chapterId"]] = lesson_obj
        new_questions.extend(ch_qs)
        sbs_lessons[lesson_obj["id"]] = sbs_obj
        taught_questions[lesson_obj["id"]] = ch_taught
        for card in lesson_obj["cards"]:
            all_diagrams.append(card["diagramId"])

        dist = {str(i): sum(1 for q in ch_qs if q["correctIndex"] == i) for i in range(4)}
        assert all(v == 3 for v in dist.values()), f"{ch} imbalanced Q dist: {dist}"
        mq_idx = [s["correctIndex"] for s in sbs_obj["steps"] if s["type"] == "mini_quiz"]
        assert len(set(mq_idx)) > 1, f"{ch} MQ lacks diversity: {mq_idx}"
        print(f"PARSED {lesson_obj['chapterId']}: cards={len(lesson_obj['cards'])}, KPs={sum(len(c['keyPoints']) for c in lesson_obj['cards'])}, Qs={len(ch_qs)} {dist}, SBS={len(sbs_obj['steps'])} MQ={mq_idx}")

    covered_subs = {q["subtopicId"] for q in new_questions}
    assert covered_subs == wave4a_subtopics, f"Wave 4A subtopic coverage mismatch: missing={wave4a_subtopics - covered_subs}, extra={covered_subs - wave4a_subtopics}"

    updated_lessons = [new_lessons_by_ch.get(l["chapterId"], l) for l in lessons]
    assert set(new_lessons_by_ch.keys()).issubset({l["chapterId"] for l in updated_lessons}), "Some target chapter not in lessons.json"

    preserved_questions = [q for q in questions if q.get("chapterId") not in target_ch_ids]
    removed_count = len(questions) - len(preserved_questions)
    assert removed_count in (110, 84), f"Expected 110 (fresh) or 84 (idempotent rerun) Qs replaced, got {removed_count}"
    updated_questions = preserved_questions + new_questions

    assert len(updated_lessons) == 40, f"Expected 40 lessons, got {len(updated_lessons)}"
    assert len(updated_questions) == 509, f"Expected 509 questions, got {len(updated_questions)}"
    assert len(fc["cards"]) == 1073, f"Flashcards count altered: {len(fc['cards'])}"
    assert len(orig_lessons) == 39, f"lessons.original.json altered: {len(orig_lessons)}"
    assert len(sbs_lessons) == 28, f"Expected 28 SBS lessons (21 prev + 7 Wave 4A), got {len(sbs_lessons)}"
    assert len(taught_questions) == 28, f"Expected 28 taughtQuestions entries, got {len(taught_questions)}"
    assert len(set(all_diagrams)) == 35, f"Expected 35 unique Wave 4A diagrams, got {len(set(all_diagrams))}"

    q_ids = {q["id"] for q in updated_questions}
    assert len(q_ids) == len(updated_questions), "Duplicate question IDs!"
    for ch_id, lobj in new_lessons_by_ch.items():
        for qid in lobj["followUpQuestionIds"]:
            assert qid in q_ids, f"Missing followUpQuestionId {qid}"
    for lid, links in taught_questions.items():
        for link in links:
            assert link["qId"] in q_ids, f"Missing taughtQuestion {link['qId']}"

    lessons_path.write_text(json.dumps(updated_lessons, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    questions_path.write_text(json.dumps(updated_questions, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    sbs_path.write_text(
        json.dumps({"lessons": sbs_lessons, "taughtQuestions": taught_questions}, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    print(f"SUCCESS: lessons={len(updated_lessons)}, questions={len(updated_questions)}, sbs_lessons={len(sbs_lessons)}, flashcards={len(fc['cards'])}, diagrams={len(all_diagrams)}, subtopics={len(covered_subs)}")
    print("DIAGRAMS:", json.dumps(all_diagrams))


if __name__ == "__main__":
    main()
