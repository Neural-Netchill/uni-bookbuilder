# The study folder

You manage this folder completely: names, places and the index. That only works if every change goes through the same rules.

## Structure
```
<School>/
├─ CLAUDE.md     rules, the student's choices, keyword (master)
├─ AGENTS.md     pointer to CLAUDE.md for other AI tools
├─ STATUS.md     what is done, what is open, log of changes
├─ INDEX.md      every file, its lecture and source (made by folder.py)
├─ General info/             school-wide documents: exam rules, calendars
├─ S1 Autumn 2026/           one folder per semester
│  └─ <Course>/
│     ├─ <Course> Main Book.docx
│     ├─ <Course> Slim Book.docx and .pdf
│     ├─ Exam/               exam info, exam plan, exam aid, practice exams
│     │  ├─ Old exams/       earlier papers, solutions, sample questions
│     │  └─ Lessons/         interactive lessons, one file each
│     ├─ Lectures/           slides and handouts
│     ├─ Exercises/          sheets, templates, solutions, case texts
│     ├─ Extra material/     syllabus, course plan, readings
│     └─ <Special folder>/   only when needed: case camp, simulation, project
└─ _system/
   ├─ engine/                the code, copied from the skill
   ├─ books/<semester> - <course>/   the text of each book and lesson, pictures, notes
   ├─ inbox/                 new book files waiting to be saved
   ├─ backups/               the last three versions of each book, copies from before a move
   ├─ archive/               old things the student wants out of the way (only when needed)
   ├─ reorganize/            plan and log of moved files (only when needed)
   ├─ register.csv           where each file came from
   └─ look.json              only if the student changed colours, font or labels
```
Semester names: `S<number> <term> <year>`. Schools without terms: use what the school uses.

## Commands
Python 3 is enough. After setup, use the copy in `_system/engine/`, so any AI can work without the skill.
```
python engine/folder.py init "<School folder>"
python _system/engine/folder.py add-course . "S1 Autumn 2026" "Organizational Design"
python _system/engine/folder.py file . "<download>" "S1 Autumn 2026/Organizational Design/Lectures" --no 04a --date 2026-09-25 --source "itslearning, Resources" --move
python _system/engine/folder.py used . "<path of the file>" "Main Book, lecture 4"
python _system/engine/folder.py index .
python _system/engine/folder.py check .
```
`check` tells apart "own notes added" (safe) from other edits, and prints the engine version.
`file` names, copies, verifies and registers. It refuses to overwrite. `--move` removes the download only after a verified copy. If the code cannot run, do the same by hand and keep register.csv up to date.

A course from before version 1.3: run `add-course` again with the same names. It adds the two new folders under `Exam` and touches nothing else. Old exams that already lie in `Exam` can stay, or move with `reorganize.py` after a yes.

## File names
`<number><letter>_(<DD Mon>) <original title>`
- **Number:** the lecture it belongs to according to the real schedule. Two digits.
- **Letter:** only when a lecture has several files in that folder. Exercises: sheet, template, solutions. Lectures: main slides, handouts.
- **Date:** the day the lecture was actually held, also when it was moved.
- **Original title** stays, so the student recognises the file.
- **Whole-course documents** (syllabus, course plan, old exams, textbook): `00a_`, `00b_` ... without a date.
- **Readings** belong to the lecture they are read for.
- **Newer version of a file:** keep both. Next letter, and `--title "Exercise Class 6 (updated 6 Oct)"`.
- **General info and special folders:** `--keep-name`.
- Unclear lecture or date: ask, and note the answer in STATUS.md.

## What goes where
| Material | Folder |
|---|---|
| Slides, guest lectures, chapter slides | Lectures |
| Exercise sheets, templates, solutions, cases for exercise classes | Exercises |
| Syllabus, course plan, readings, manuals | Extra material |
| Old exams and solutions, sample questions | Exam/Old exams |
| Exam rules for this course, exam plan, exam aid, practice exams | Exam |
| Interactive lessons | Exam/Lessons |
| Rules and calendars for the whole school | General info |
| A big activity with its own set of files | Its own special folder |

## The guide files
`init` copies the templates; fill in every `{{...}}`.
- **CLAUDE.md** changes only when a rule or choice changes. Note the date.
- **STATUS.md** changes every session. Keep "Now" short; move old entries to the log.
- **INDEX.md** is generated. Never edit it by hand.
- They link to each other. If two disagree: CLAUDE.md wins on rules, STATUS.md on progress, INDEX.md on what files exist.

## Folders that already exist
The student has course files in other folders, or wants an existing folder sorted: `reorganize.md`.

Books made with this method before the system existed: after the move, register each one once, so that later edits are noticed. The command changes nothing in the file:
```
python _system/engine/folder.py deliver . "<the book>" "<the same book, path inside the study folder>"
```
Their text is not in `_system/books/` yet; `build.md`, section 6, explains how to continue them.
