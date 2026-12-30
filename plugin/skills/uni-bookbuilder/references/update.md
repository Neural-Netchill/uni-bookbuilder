# Update rounds

Starts with the student's keyword (default "update books"), or anything that means the same.

1. **Read** CLAUDE.md, STATUS.md and INDEX.md. Run `folder.py check`: it lists files added by hand, missing files and books edited since the last delivery. "Own notes added" is fine.
   - **Newer skill?** `check` prints the engine version. If the skill's `engine/VERSION` is higher, run the skill's own `folder.py init` on the study folder: it replaces only the engine. A folder from before 1.4: offer the tidy-up in `folder.md`. Then say in one line what is new. If the student never chose about exam preparation or old exams, ask those two questions from `interview.md` now.
2. **Look for new material** (`sources.md`): only what appeared after the last check, for every active course. Include exam info, moved lectures, deadlines and old exams or sample questions.
3. **Look for new courses or a new semester** in the course list. Found one: ask whether to add it (below).
4. **File** everything new and register it. A newer version of a file you have: `folder.py retire` the earlier one, so that every file is there once (`folder.md`).
5. **Show or go on**, as chosen in CLAUDE.md:
   - *Show first:* a table with course, new material, planned change to the books, and open questions as choices. Wait for one OK.
   - *Do everything:* continue, and ask only what truly needs an answer.
6. **Update** the books this course has (CLAUDE.md, `config.js`): main, then slim, then exam info. Change only what the new material touches: add a module, fix a date, resolve a flag. Never rebuild from scratch.
   - Teacher solutions arrived: compare with yours and update the notes.
   - Lecture moved: correct the date; ask before renumbering.
   - Slim book: add to the theme where it belongs, and update the theme map.
   - Old exam or exam announcement: update the exam map and the plan (`teacher.md`). If a lesson is affected, correct it with the same ids (`lessons.md`).
7. **Build, check, deliver** (`build.md`).
8. **Write down** the round in STATUS.md, run `folder.py index`.
9. **Report** in a few lines: new per course, changed exam facts first, upcoming deadlines, days until the next exam and today's step if there is a plan, what you need from the student. If nothing is new, say that in one line.

Interrupted, or the usage limit is near: finish the current lecture, save modules and notes, and write the exact next step in STATUS.md.

## New course in the same semester
Ask only: which books or version, exam form (if not found), extras, and anything that should differ from the usual choices. Then `add-course`, collect, build. No new guide.

## Before an exam
An exam within about six weeks and no plan yet: offer exam preparation in one sentence (`teacher.md`). Once; if they say no, note it in STATUS.md.

## New semester
1. Ask with choices: the course list you found, and "same settings as last semester?".
2. `add-course "S2 Spring 2027" ...` for each.
3. In CLAUDE.md move the old courses to "Finished"; their folders stay as they are and are no longer checked.
4. Cross-course links may point to finished courses.

## Sorting old or messy files
The student wants files from another folder added, or the study folder itself is messy: `reorganize.md`. A few loose files that `check` reports: ask where they belong and use `folder.py file`.

## Changing the rules
When the student wants something different ("shorter solutions", "call them seminars"): confirm it, write it in CLAUDE.md with the date, and ask whether it applies from now on or to finished books too.
