# Writing rules for both books

**Contents:** Language · What is from the course · Flags · Coherence · Reading in chunks · Numbers · Pictures

## Words and tone
- English (or the language from the interview), plain and short. Explain a hard idea first in one simple sentence, then precisely. Use the course's own terms exactly as the slides use them.
- One word for class meetings everywhere: **"lecture"** by default, never "session" or "lesson", even when the slides say "LESSON 4" (mention once in the gaps box that the slides say "lesson").
- Short paragraphs, one idea each. Prefer tables for comparisons and lists of 3+ items, boxes for definitions and frameworks, numbered lists for steps.
- Every H2 starts with one sentence saying which slides it covers and why it matters ("Slides 10–20 use the contribution margin to find the volume where profit is zero."). This gives the reader the thread.
- Big picture first, then details: each lecture opens with an "In this lecture" box (topic, files, big picture in 1–2 sentences, jump links).

## What is from the course and what is not
- Content from slides, exercise files, solution files, readings and teacher announcements: written normally, with the source named (file and slide/page).
- Everything else (your explanations beyond the slides, extra examples, practice questions, answer hints, cross-course links, real-world examples, interpretations): add the marker `⟪AI⟫` at the end of that paragraph, bullet, table caption or box line. It renders as a yellow "AI-generated" label. Never in headings, never inside calculation lines.
- Proposed answers to tasks without official answers: start with "Proposed answer ⟪AI⟫." and say once that no model answers exist.
- Never invent numbers, dates, names, company facts, quotes or definitions. If the slides list a term without explaining it, say so in a box ("Terms the slides list without explaining") instead of inventing a definition.

## Flags (inconsistencies, typos, gaps)
Each lecture has one box near the top: **"Gaps and differences in the course files (read this once)"** with short bullets:
- slide numbering used (printed number vs PDF page, cover page or not);
- typos and errors in slides (keep the slide's idea, state the correction and that it is your check);
- conflicts between slides, solution files, the exam info, the syllabus, announcements (state both);
- files that are scanned without text, not in the folder, or not read;
- dates that differ from the plan, "lesson" wording, missing solutions ("no solution file yet; my solutions are marked AI-generated").
When the missing thing arrives later (e.g. the teacher's solutions), update the flag: "The teacher's solution file agrees with my solutions" or show the difference.

## Coherence and interconnection (what makes the book feel like one book)
- Same term = same word everywhere. Defined once per lecture in its glossary; later lectures link back instead of redefining.
- Link the **first** use of a term in each H2 to its glossary entry; not every use.
- Each lecture links back to the earlier lectures it builds on ("the same faults as in [lecture 9](#s9_fix)") and forward to where a topic continues, only to anchors that exist.
- Exercises link to the theory they use; solutions link back to the problem and the exercise list; formulary entries link back to their explanation; glossary entries link back to their section.
- Extra sections (cases, exercise sets) include a "How it connects to the rest of the programme" table: part of the course → how the case connects → link.
- Living Resources cross-course connections tie the course to the student's other courses (e.g. "the agency problem here is the same as in Finance, lecture 10"), only where a real link exists.
- Fluency check before delivery: read the lecture from top to bottom once; every section must follow from the previous one; no orphan facts; no repeated paragraphs.

## Reading in chunks
Large inputs read in one go lose detail. Always:

1. **Inventory first.** For a new lecture list all its sources: slide deck (pages), exercise sheet, templates, solution files, readings, announcements. Count pages and slides. Write the list into a scratch notes file (`notes/lec<N>.md` in the book data folder, so an interrupted session can continue).
2. **Read in chunks.** Slides: 3–6 slides per chunk (`pdftotext -layout -f A -l B file.pdf -`). Readings: one section of the article per chunk. Spreadsheets: one sheet per chunk (openpyxl, once with formulas and once with values). Word files: python-docx or pandoc. PowerPoint: convert to PDF with LibreOffice and read like slides (also read speaker notes with python-pptx). Scans without text: render pages to images and look at them.
3. **Look at the pictures.** For every slide whose content is a figure, table, chart or diagram, render the page (`pdftoppm -r 80`) and look at it. Text extraction misses tables in images.
4. **Notes per chunk.** After each chunk write notes: topics, definitions (exact wording), lists, numbers, examples, questions asked to the audience, figures to copy (slide number), flags. One chunk at a time, never from memory of a previous chunk.
5. **Plan the lecture.** From the notes, group the slides into 4–8 topics (H2 sections) that follow the slide order. Write the plan (H2 titles with slide ranges and anchors) into the notes.
6. **Write one H2 at a time,** from its notes, then go to the next. Long exercises: one exercise at a time (problem, note, solution, check).
7. **Coverage check** after writing: run `book.py coverage` (it lists slides the module never mentions), then extract the slide text again and check that every slide topic, definition, formula, listed term, learning objective, example, question and figure appears in the module. Fix gaps. For exercise files: every question part is answered.
8. **Number check:** recompute every number.
9. **Fluency pass** (see Coherence).

Helpers or sub-agents only if the student agrees: they use much more of their AI usage. Give each one this file and the approved sample lecture.

## Numbers
- **Recompute everything** that has a number: slide examples, exercise solutions, practice answers. Use Python, print the results, and only then write them. Never copy a result without recomputing it.
- **Compare with teacher solution files** (xlsx: read formulas and values; PDF: read text) figure by figure. Report PASS/DIFF per question in your notes. Differences go in a box in the solution: both values and the reason (rounding, different base, error in the file). Ask the student which to follow when it matters.
- **When teacher solutions arrive later,** compare again and replace every "no solution file yet" statement in that lecture (search the module for it).
- **Formulas** are native Word equations: `Box('formula', 'Title (slide n)', [{eq: parts}])` with parts built from strings, `fr(num, den)`, `{br:[...]}`, `{sq:[...]}`, `{sub:[base, sub]}`, `{sup:[base, sup]}`. Use readable names ("CM per unit"), not single letters, unless the slides use letters.
- **Worked calculations** are black calculation lines: `...calc('line 1', 'line 2')`. Plain text only (no `**`, no links, no ⟪AI⟫ inside).
- After a worked example add a "Check:" sentence (e.g. totals add up, both methods allocate the same total).
- **T-accounts** for accounting courses: `TAccounts([{name, left, right, bal}])`.
- **Graphs** from data: matplotlib, labelled ⟪AI⟫ if your own, data also in the text.
- The PDF may show equations on one line (a / b) where LibreOffice has no Math part; the Word file has the real ones. An empty formula box in the PDF is an error: never hand over that PDF.

## Pictures
1. **What to copy:** figures, charts, diagrams, models, tables shown as pictures, worked examples shown as pictures. **Skip:** logos, title banners, stock photos, decorative pictures, photos of people.
2. **Find them:** `pdfimages -list file.pdf` shows embedded images per page. Embedded image: `pdfimages -png -f P -l P file.pdf img/tmp`. Vector drawing or slide with mixed content: render the page at 150 dpi (`pdftoppm -r 150 -f P -l P -png file.pdf tmp`) and crop the figure with PIL (remove title bars, logos, page numbers and blank margins). PowerPoint: convert to PDF first (`soffice --headless --convert-to pdf file.pptx`).
3. **Look at every crop** before using it (open the PNG). It must be sharp, complete, without cut-off labels and without half of another object.
4. **Size:** at least 150 dpi; width between 420 and 600 px in the book (`Img(..., maxWidth)`); keep files small: max 1100 px wide, quantise when possible (`im.convert('RGB').quantize(256)` then save PNG) so a book stays under about 25 MB.
5. **Name:** `img/l<N>_<short_name>.png` (lecture N), `img/<extraId>_<name>.png` for extra sections.
6. **Caption:** what it shows + "Source: <real file name>, slide n." (or "page n"). If you cropped part of a slide: "(diagram cropped from the slide)". Alt text: one sentence describing the content.
7. **Text with the image:** right after it, 1–2 sentences on how to read it, and if the picture contains a table, rebuild the table as text when the reader needs the numbers.
8. **Own charts** (matplotlib, to illustrate an example): caption ends with ⟪AI⟫.
9. **Textbook and article figures:** do not copy; describe them in words or rebuild a simple table, naming the page.
