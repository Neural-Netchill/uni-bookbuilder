# The main book

The complete book: one file per course, `<Course> Main Book.docx`, updated in place all semester. Read `writing.md` first (language, honesty labels, reading in chunks, numbers, pictures); this file covers structure.

**Contents:** Overall structure · Exam info · Anatomy of a lecture · Links and anchors · Data files

Lecture = whatever the school calls a class meeting. If the student chose another word, use it everywhere.

## Overall structure
A4, 2 cm margins, Calibri 11, white page (defaults; `_system/look.json` can change font and colours).

In this order:
1. **Cover:** course name (title), "Main book · S1 · Autumn 2026", "Lectures covered so far: Lectures 1–N" plus one short sentence for special cases (cancelled lecture, extra sections), a "How to use this book" box (colours, links, AI label, own boxes), "Last updated <date>".
2. **Index** (new page): clickable, two levels: every lecture and extra section with its sub-entries, then Living Resources with its 8 parts. A small "↑ Index" link sits in the page header of every page; the footer shows "<book name> · page n".
3. **Course info** (new page): full copy of the exam info.
4. **Lectures** in order, each starting on a new page: "Lecture N · D Mon YYYY".
5. **Extra sections** (each on a new page): cases, exercise sets that are not tied to one lecture, simulations, reading packs, exam support material. Same anatomy as a lecture where it fits.
6. **Living Resources** (new page), these 8 parts (`LEAVE_OUT` in `config.js` drops the optional ones):
   1. Cross-course connections (links to the student's other courses this semester, all AI-generated)
   2. Concept glossary (alphabetical, every entry with a back link to where it is explained)
   3. Formulary (calculation courses: "Formulary and T-account ledger"; conceptual courses: "Frameworks and formulas")
   4. Edge cases and traps
   5. Exam practice exercises (AI-generated, per lecture)
   6. Exercise solutions (links to the class exercise solutions, then a table with the solutions of the practice exercises)
   7. Real-world examples (AI-generated)
   8. Personal mistakes (empty box for the student)

Colours (exact hex values in `blib.js`): main titles darkest red, sub-titles red, normal text dark blue, every link and link label dark green and underlined, formulas and worked calculations black. Boxes have light fills: definitions light blue-grey, formulas light grey, key notes light yellow, manual boxes white with a dashed red border.

Page layout rules (all handled by the helpers): headings stay with the next paragraph; paragraphs never split across pages; table rows never split; boxes stay whole (so keep a box under half a page; split long lists into two boxes); short paragraphs (1–3 sentences).

## Exam info
`info.js` is the single source. It is built twice: as `Exam/<Course> Exam Info.docx` (the master the student opens) and as the "Course info" section of the main book. So change `info.js`, then rebuild both.

Sections and anchors: Exam (`info_exam`), Requirements and deadlines (`info_req`), People and logistics (`info_people`), Learning goals (`info_goals`), Literature (`info_lit`).
- Exam comes first and is complete: form, date and time, place, duration, what is examined, aids, AI rules, grading, hand-in rules, re-exam, and links to old exams by file name.
- Short facts, no content. No weekly schedule.
- Missing: "not announced yet". May change: "subject to change". Conflict: both values with sources.
- Put the date of the check in `updated`.

## Anatomy of a lecture
### Order of blocks in every lecture
`book.py new <data> lec 3` gives a template with all of these blocks, in this order.

| # | Block | Anchor | Content |
|---|---|---|---|
| 1 | H1 "Lecture N · D Mon YYYY" (new page) | `sN` | Date = day the lecture is actually held. |
| 2 | Box "In this lecture" | – | Topic (course's own title), files used (real names, slide count), big picture (1–2 sentences), "Jump to:" links to every H2. |
| 3 | Box "Course context" (optional) | – | What the syllabus or course plan says about this lecture, readings named there. |
| 4 | Box "Gaps and differences in the course files (read this once)" | – | Flags (see writing.md, Flags). |
| 5 | Topic sections, H2 each | `sN_<topic>` | 4–8 topics in slide order (see A topic section). |
| 6 | Exercise class (if any) | `sN_ex` | See Exercise class. |
| 7 | "Questions raised in the lecture" | `sN_questions` | See Questions raised. |
| 8 | Readings (if any) | `sN_read_<author>` | See Readings. |
| 9 | Box "Preparation for lecture N+1" (if the slides say) | – | Read / bring / write. |
| 10 | "Lecture N takeaways" | `sN_take` | Box "Remember", at most 10 bullets, only content of this lecture. |
| 11 | Line "Go to the Living Resources: Glossary · Formulary · Edge cases · Exam practice · Examples" | – | Links. |
| 12 | "Your own notes (Lecture N)" | `sN_manual` | Sentence "These boxes are yours…", then empty boxes **Active recall** and **Knowledge gaps**. |

The module's `index` lists the H2s (at most 10 entries per lecture), always ending with takeaways and own notes.

### A topic section (H2)
- First line: which slides, and why it matters.
- H3 per slide group, title ending with the slides, e.g. "The five configurations (slides 15–19)".
- Each definition: in a table or `Box('def', ...)`, close to the slide's wording but in your words; the term links to its glossary entry the first time.
- Each list or framework from a slide: complete, as a table or box (all items, none dropped).
- Each worked example on the slides: the real figures, step by step as calculation lines, then a "Check" line (see writing.md, Numbers).
- Each figure, chart or diagram that carries content: copied (see writing.md, Pictures), followed by one or two sentences that say how to read it.
- Comparisons ("A vs B"): a table with the slide's criteria as rows.
- "Typical confusion" box where two ideas are easy to mix up (from the slides; your own additions marked ⟪AI⟫).
- After formulas or frameworks: a back link line "← Quick reference: [name](#f_lN_name)".

### Exercise class
- H2 "Exercise Class N · <problem numbers>" (`sN_ex`), one sentence naming the sheet file and whether teacher solutions exist.
- A list table: Problem | Topic | [Open](#ex_...) | [Open](#sol_...).
- Per problem: H3 "Problem 4-28 · Title" (`ex_lN_4_28`): the problem in short form with all numbers and all question parts. Then the AI note box `ExNote` ("Logic of this exercise": what it tests, logic in steps, watch out, links to theory). Then H3 "Solution 4-28" (`sol_lN_4_28`): first a line on the status ("The teacher's solution file agrees with my solution" / "No solution file yet; my own solution ⟪AI⟫" / "The teacher's file gives X; I get Y because …"), then every step as calculation lines or tables, the final answers clearly, then the back line "← Back to [problem 4-28](#ex_lN_4_28) · [Exercise list](#sN_ex)".
- Exercise classes are placed in the lecture with the same number (Exercise Class 3 in lecture 3) even if they practise an earlier chapter; each problem then links back to the chapter section that teaches its topic.
- Case or worksheet exercises without numbers (conceptual courses): an extra section with the case in short (table), the tasks (table), a proposed answer per task ⟪AI⟫ using the lecture concepts with links, a "given / assumed / recommended" split when the task asks for it, and a connections table.

### Questions raised in the lecture
Every question, poll, group task or discussion prompt on the slides, in slide order, one key box each:
- **Question on the slide:** the question (short).
- **Hint on the slides:** what the slides give, or "none".
- **Answer hint:** 2–4 sentences applying the lecture's concepts, ending with ⟪AI⟫. No invented facts about companies.
Icebreakers and "who is your teacher" slides: one short box, nothing more.

### Readings
- Reading in the folder: own H2 (`sN_read_<author><year>`): a faithful summary in your own words, structured by the reading's own sections (H3 per section with page range), key terms and frameworks as tables, the author's argument, 5–8 "Exam-useful points", and "How it connects to the slides" with links to the topic H2s. Read it completely in chunks and verify the summary against the text. Do not copy its figures.
- Reading not in the folder: list it as printed on the slide with its role ("required, chapters 4 and 9") in a table under "Reading list", with a box "Not in the folder, not read". Never summarise a text you have not read.
- Scanned reading without text layer: render pages and read them; if impossible, say so in the gaps box.

### Module data for Living Resources
Each lecture module also provides:
- `glossary`: 12–35 terms, all key terms the slides and readings name, definitions in one or two sentences in the course's sense; key `lN_<term>`; back anchor = the H2 where it is explained.
- `formulary()`: one H3 (`f_lN_<name>`) per formula group, framework, typology or list, compact (box or table), with a back link.
- `edge`: traps and confusions ("**Short bold lead.** explanation"), from slides/exercises; own ones ⟪AI⟫.
- `practice`: AI-generated exam practice by exam form (from the interview):

| Exam form | Practice per lecture | Format of `sol` |
|---|---|---|
| Written with calculations | 4–6 problems in the style of the exercise classes, numbers computed in Python before writing | calculation steps, final answer |
| Multiple choice | 6–8 MCQs, options A–D, mix of classify / meaning / apply | `['Correct answer: B', 'Why: …', 'Typical mistake: …']` |
| Written essay | 4 short essay questions + 2 MCQs | `['Answer outline:', 'Define: …', 'Argue: …', 'Apply: …', 'Common mistake: …']` |
| Oral exam or project report | 4 oral-exam style questions + 2 MCQs | answer outline as above |

  Ids `lNp1`…, titles `"LN practice k · Topic"`. Answers follow the course's definitions exactly.
- `examples`: about 4 short real-world illustrations ⟪AI⟫, generic, no invented company data; prefer companies from the course.
- `cross`: 2–3 links to the student's other courses this semester ⟪AI⟫, only where a real link exists; refer to the other book by lecture number in plain text (anchors of another book do not exist in this one).
- Exercise courses: `exClassName` and `solLinks` (links to all `sol_` anchors of the lecture).

## Links and anchors
### Anchor scheme (bookmark names)
| What | Anchor | Example |
|---|---|---|
| Index | `index` | |
| Course info and its parts | `info`, `info_exam`, `info_req`, `info_people`, `info_goals`, `info_lit` | |
| Lecture H1 | `s<N>` | `s7` |
| Lecture topic / any H2 inside a lecture | `s<N>_<topic>` | `s7_recruit` |
| Exercise problem / solution | `ex_l<N>_<problem>` / `sol_l<N>_<problem>` | `ex_l11_17_34` |
| Formulary entry | `f_l<N>_<name>` | `f_l12_measures` |
| Glossary entry | key `l<N>_<term>` → bookmark `g_l<N>_<term>` | `g_l4_figurehead` |
| Practice question | `l<N>p<k>` | `l9p3` |
| Extra section and its parts | `<id>`, `<id>_<part>` | `gb`, `gb_t1` |
| Living Resources | `lr`, `lr_cross`, `lr_glossary`, `lr_formulary`, `lr_edge`, `lr_practice`, `lr_solutions`, `lr_sol_s<N>`, `lr_sol_practice`, `lr_examples`, `lr_mistakes` | |

Rules:
- Only lowercase letters, digits and `_`; start with a letter; at most 40 characters (Word limit).
- Every anchor exists once in the book. Every link points to an existing anchor. `check.py` enforces both: the build is not finished until it prints `duplicates [] | missing []` and no raw markup.
- Link inside the text with `[visible text](#anchor)`; external links `[text](https://...)`.
- A lecture may link to another lecture only through anchors that certainly exist: its H1 `sN`, its topic H2s if you wrote them in this session or verified them, anchors you have checked in the module. When unsure, link the H1.

### Link duties (what must be linked)
- Index → every lecture, its H2s, every extra section, every Living Resources part.
- First use of a term per H2 → glossary. Glossary → back to the H2.
- Formula and framework in a lecture → its formulary entry ("← Quick reference"); formulary → back to the lecture.
- Exercise list → problem and solution; solution → back to problem and list; ExNote → theory sections, formulary and glossary.
- Practice question → solution table row (via Exercise solutions); solution table row → question.
- "In this lecture" box → every H2 of the lecture.
- Takeaways → Living Resources line.

## Data files
In `_system/books/<semester> - <course>/`: `config.js`, `info.js`, `lec1.js`, `lec2.js` ..., extra sections named in `EXTRAS`, `img/`, `notes/`. Copy the shape from `assets/example/`, never its content. To build, see `build.md`.
