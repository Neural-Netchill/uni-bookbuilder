# Which books: one, both or another version

The student chooses, for all courses together or per course. "Main + slim" is only the recommended choice; never build a book they did not ask for.

## The choice
| Choice | Gets | Good for |
|---|---|---|
| **Main + slim** (recommended) | Both books | A whole semester |
| **Main only** | Everything, by lecture | Learning as you go, open-book exams |
| **Slim only** | Key ideas, by theme, with the course info inside | Late start, revision, less AI usage |
| **Another version** | One of the versions below, or their own idea | Everything else |

## Versions to offer
Ask what the book is for, then suggest the two or three that fit. Mix freely; an idea of their own is as good as these.

| Version | What changes | Built as |
|---|---|---|
| **Short main** | Every topic, but shorter explanations; solutions only as key steps | `main` |
| **Exam-only** | Only topics the exam covers; more practice, no background | `main` or `slim` |
| **Exercise book** | Short theory per method, then all exercises with full solutions | `main` |
| **Slim by lecture** | One theme per lecture, in calendar order | `slim` |
| **Pocket** | Only "In one minute", formulas and typical mistakes | `slim` |
| **All in one** | Main book, with the slim "In one minute" box at the start of each lecture | `main` |
| **Bilingual terms** | Key terms in two languages, in tables and glossary | either |

They can also leave parts out (own-notes boxes, real-world examples, practice questions) or have a third book beside the two; build that one as an extra module (`extras.md`).

## Settings in `config.js`
- `BOOKS`: `'both'`, `'main'` or `'slim'`. The books then stop pointing to a book that does not exist, and a slim book on its own gets the course info.
- `MAIN_NAME` / `SLIM_NAME`: only for a changed version, for example `'Exam Book'`. It becomes the cover line and the file name.
- `LEAVE_OUT`: optional closing parts to drop: `lr_cross`, `lr_practice`, `lr_examples`, `lr_mistakes`. Own-notes boxes are left out by not writing `Manual(...)` in the modules. Do not link to a part that is left out; the check catches it.
- Everything else about a version is a writing choice: describe it in one or two lines in CLAUDE.md, so that every update round keeps to it.

## Always the same, in every version
Sources, AI labels, checked numbers, exam info in the `Exam` folder, and `writing.md`. If something important is left out because of the version, say so once when you deliver ("lecture 3 slides 20–28 are not in this version").

## Slim only
Work straight from the course files: read every slide and exercise as you would for the main book, then write only the themes. Keep short notes per lecture in the course's `notes` folder, so that a main book can be added later.

## Changing later
- **Adding a book:** set `BOOKS`, write the missing modules, build both once so that the pointers appear.
- **Stopping a book:** set `BOOKS` and stop updating it. The old file stays; ask before moving it to `_system/backups/`.
- Write the change in CLAUDE.md with the date.
