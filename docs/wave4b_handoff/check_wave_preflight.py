#!/usr/bin/env python3
"""Accurate pre-flight checker for Wave drafts:
- Zero raw '$' signs anywhere
- Zero reversed '←' inside inline LTR backtick spans (excluding schema field wrappers)
- Zero Hebrew characters inside inline backtick spans
- Zero '*' or '**' inside MCQ/MQ options 0..3
- Zero standalone '*italics*' inside stems, simpleReteach, diagramCaption
- Zero mixed '→' and '←' on same line, or adjacent `A`→`B` / Hebrew→Hebrew
"""
import pathlib, re, sys

ERRORS = []
WRAPPER_PREFIXES = (
    '- **מזהה שיעור', '- **מזהה פרק', '- **תחום', '- **כותרת בעברית',
    '- **כותרת באנגלית', '- **מטא-דאטת מקור', '- **`diagramId`**:',
    '- **`diagramCaption`**:', '- *מיפוי (`original`)*:',
)

for path_str in sys.argv[1:]:
    p = pathlib.Path(path_str)
    lines = p.read_text(encoding='utf-8').splitlines()
    in_options = False
    for ln, line in enumerate(lines, 1):
        s = line.strip()
        if s.startswith('- **אפשרויות**:'):
            in_options = True
            continue
        elif in_options and not re.match(r'^  [0-3]\.\s', line):
            in_options = False

        if '$' in line:
            ERRORS.append(f"{p.name}:{ln}: raw $ -> {s[:100]}")

        is_wrapper = any(s.startswith(pref) for pref in WRAPPER_PREFIXES)
        if not is_wrapper:
            for m in re.finditer(r'`([^`]+)`', line):
                span = m.group(1)
                if '←' in span:
                    ERRORS.append(f"{p.name}:{ln}: reversed '←' inside inline backtick `{span}`")
                if re.search(r'[\u0590-\u05FF]', span):
                    ERRORS.append(f"{p.name}:{ln}: Hebrew inside inline backtick `{span}`")

        if in_options:
            nobt = re.sub(r'`[^`]+`', '', line)
            if '*' in nobt:
                ERRORS.append(f"{p.name}:{ln}: '*' emphasis/bold inside option -> {s[:100]}")

        is_checked_field = any(s.startswith(pref) for pref in (
            '- **שאלה**:', '- **הוראה מתקנת (`simpleReteach`)**:',
            '- **`simpleReteach`**:', '- **`diagramCaption`**:'
        ))
        if is_checked_field:
            rest = line.split(':', 1)[1] if ':' in line else line
            nobt = re.sub(r'`[^`]+`', '', rest)
            nobold = nobt.replace('**', '')
            if re.search(r'\*[^*\s][^*]*\*', nobold):
                ERRORS.append(f"{p.name}:{ln}: standalone *italics* in UI field -> {s[:100]}")

        if not is_wrapper and not re.match(r'^\s*[-*]\s*\*\*מבנה האיור', s):
            if re.search(r'`[^`]+`\s*→\s*`[^`]+`', line):
                ERRORS.append(f"{p.name}:{ln}: RTL bug `A`→`B` across backticks -> {s[:100]}")
            nobt_line = re.sub(r'`[^`]+`', '', line)
            if re.search(r'[\u0590-\u05FF]→[\u0590-\u05FF]', nobt_line):
                ERRORS.append(f"{p.name}:{ln}: RTL bug Hebrew→Hebrew -> {s[:100]}")
            if '→' in nobt_line and '←' in nobt_line:
                ERRORS.append(f"{p.name}:{ln}: mixed → and ← outside backticks -> {s[:100]}")

if ERRORS:
    print(f"PREFLIGHT FAILED ({len(ERRORS)} issues):")
    for e in ERRORS:
        print(" ", e)
    sys.exit(1)
else:
    print(f"PREFLIGHT PASSED: {len(sys.argv)-1} files, DOLLARS=0, BIDI_BACKTICK=0, BAD_OPT_MARKS=0")
