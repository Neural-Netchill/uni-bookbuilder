# Building, checking and saving books

A book is a set of small text modules in `_system/books/<semester> - <course>/`. The code in `_system/engine/` turns them into Word. The modules are the real book: keep them in the study folder, never only in a temporary workspace that is wiped.

## 1. Workspace
- **Tools:** `python _system/engine/book.py doctor`. Needed: Node.js 18+ and nothing else (the Word library is included). LibreOffice and poppler give the PDF and page pictures.
- **AI runs on the student's computer:** work in the study folder directly.
- **AI runs in the cloud with folder access (Claude):** copy `_system/engine`, `_system/look.json` and the course's data folder to the workspace with the same relative places. After building, copy the changed modules, pictures and notes back, and put the finished files in `_system/inbox/`.
- **Upload mode:** build in the workspace, send the books and a ZIP of `_system`.

If the folder has no working engine, run `init` again from the skill: it updates the engine and keeps everything else.

## 2. Write the modules
`add-course` puts a starter `config.js` and `info.js` in the data folder; fill in both. For the rest, start from a template:
```
python _system/engine/book.py new "_system/books/S1 Autumn 2026 - <Course>" lec 3
```
The kinds are `lec` and `theme` (with a number), `slim_map`, `aid`, `cheat` and `practice`. A template has every block in the right order, with `{{...}}` where your content goes. Fill in every field, repeat a block as often as the source needs, and delete blocks that do not fit. The build stops at a field that is still empty and says where. It never overwrites a file. `assets/example/` shows finished ones.

| File | For |
|---|---|
| `config.js`, `info.js` | Settings; exam and course info |
| `lec1.js`, `lec2.js` ... | One per lecture, main book |
| `case1.js` or any name listed in `EXTRAS` | Extra sections, main book |
| `theme1.js` ..., `slim_map.js` | Slim book |
| `config.js`: `BOOKS`, `MAIN_NAME`, `SLIM_NAME` | Which books and versions this course has (`versions.md`) |
| `practice.js`, `aid.js` ... | Extras |
| `lesson-1/`, `lesson-2/` ... | Interactive lessons, built with `lesson.py` (`lessons.md`) |
| `video-1/`, `video-2/` ... | Videos, built with `video.py` (`videos.md`) |

Text marks: `**bold**`, `[text](#anchor)`, `[text](https://...)`, `⟪AI⟫` label, `⟦x⟧` black formula text.
Blocks: `P B N H1 H2 H3 T Box Manual calc Img TAccounts ExNote Rule Ex Sub gap back`; the comments in `blib.js` explain each.
- Table widths add up to at most 9638, and every row has as many cells as widths.
- One line per paragraph: never a line break inside a text.
- `...Img(...)` and `...calc(...)` return lists, so spread them.
- Text in single quotes needs `’` or `\'` for apostrophes.

## 3. Look and language
`_system/look.json`, only if the student changed something:
```json
{ "font": "Calibri", "size": 11, "lang": "en-GB",
  "colors": { "title": "7A0C0C", "text": "1F3A6E", "link": "1E6B2E" },
  "labels": { "Index": "Indeks", "Glossary": "Ordliste", "AI-generated": "AI-genereret" } }
```
`size` is the text size in points (9 to 16); `lang` is the spelling language in Word, for example `da-DK`. Colour names are in `blib.js`.

Ready-made looks:
- **Printing in black and white:** `"colors": { "title": "000000", "h1": "000000", "h2": "333333", "text": "000000", "link": "000000", "label": "F2F2F2", "hdr": "E6E6E6", "formula": "F7F7F7", "key": "F2F2F2", "keyline": "888888", "ai": "E6E6E6", "aitext": "333333", "rule": "F2F2F2", "ex": "F7F7F7" }`. Links stay underlined.
- **Easier to read:** `"font": "Verdana", "size": 12`. Look at tables afterwards; wide ones may need fewer words.

For another language, translate every text inside `tr('...')` in the engine; the English text is the key. Never edit the engine for one course.

## 4. Build and look
```
python _system/engine/book.py coverage "_system/books/S1 Autumn 2026 - <Course>" lec3 "<slides>.pdf"
python _system/engine/book.py build "_system/books/S1 Autumn 2026 - <Course>" all
python _system/engine/book.py pages "<data>/out/<Course> Slim Book.pdf" 1 8
```
`coverage` lists the slides a lecture module never mentions: read each one and add what is missing. `all` builds the books this course has plus the exam info; use `main`, `slim` or `info` for one.
The build stops on dead links, double anchors, leftover marks and facts still marked "Not checked yet". Then open the page picture and check: headings not alone at the bottom, sharp pictures, boxes under half a page, tables inside the page, labels where they belong. Where LibreOffice has no Math part, the PDF shows equations on one line (a / b); the Word file has the real ones.

## 5. Save
```
python _system/engine/folder.py deliver . "<built file>" "S1 Autumn 2026/<Course>/<Course> Main Book.docx"
```
Exam info goes to `<Course>/Exam/<Course> Exam Info.docx`. Books are delivered in Word; aids, cheat sheets and practice exams in PDF, one file each. The other format stays in the course's `out` folder, for when the student asks.
The command keeps the last three versions, compares checksums, and stops if the book is open in Word.
- **Own notes are safe:** what the student wrote in the dashed boxes is copied into the new version. It stops, without saving, if a box holds a picture or table, or if its lecture no longer exists; then ask.
- **Other edits** (text, highlights, comments) also stop it. Ask whether to carry the changes into the modules or save the new version under another name.

Then note where each source was used (`folder.py used`), run `folder.py index`, and update STATUS.md.

## 6. Continuing a book that has no modules
For a book made before this system, or when `_system/books/` was lost. The finished Word file is then the only source, so never rebuild it from memory.
- **Small change** (a date, a typo, exam info): edit a copy of the Word file, change only that text, check it (links, page pictures), and save it with `folder.py deliver`.
- **New lecture or theme, or a bigger change:** first turn the book back into modules. Read the text, tables and pictures out of the .docx, one lecture or theme per module, copy the wording exactly, and build. Compare the text of the old and the new file paragraph by paragraph. Deliver only when the differences are the ones you meant to make.
- Keep the student's own notes: copy whatever they wrote in the empty boxes.
- Write in STATUS.md which books have modules and which do not.

## Final check before you say it is done
- [ ] Every new source read completely, in chunks, with notes; every slide topic is in the book
- [ ] Every number recomputed; differences from teacher solutions shown
- [ ] Everything not from the course has the AI label; nothing invented
- [ ] Build clean, pages looked at, own-notes boxes untouched
- [ ] Delivered and verified; index and status updated
- [ ] Short report: what is new per course, what changed, what you need from the student
