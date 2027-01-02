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
│     ├─ <Course> Slim Book.docx
│     ├─ <Course> Exam Aid.pdf  or the cheat sheet: the aid stands beside the books
│     ├─ Exam/               exam info, exam plan, practice exams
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
   ├─ archive/               out of the way: Earlier versions/, and old things of the student
   ├─ reorganize/            plan and log of moved files (only when needed)
   ├─ register.csv           where each file came from
   └─ look.json              only if the student changed colours, font or labels
```
Semester names: `S<number> <term> <year>`. Schools without terms: use what the school uses.

**Compact by design:** subfolders appear with their first file, every document exists once and in one format (books in Word, because of the notes; aids, practice exams and overviews in PDF, for printing), and only the newest version is in sight. Another format when the student asks: it is in the course's `out` folder.

## Commands
Python 3 is enough. After setup, use the copy in `_system/engine/`, so any AI can work without the skill.
```
python engine/folder.py init "<School folder>"
python _system/engine/folder.py add-course . "S1 Autumn 2026" "Organizational Design"
python _system/engine/folder.py file . "<download>" "S1 Autumn 2026/Organizational Design/Lectures" --no 04a --date 2026-09-25 --source "itslearning, Resources" --move
python _system/engine/folder.py used . "<path of the file>" "Main Book, lecture 4"
python _system/engine/folder.py retire . "<earlier version>" --newer "<newer file>"
python _system/engine/folder.py index .
python _system/engine/folder.py check .
```
`check` tells apart "own notes added" (safe) from other edits, and prints the engine version.
`file` names, copies, verifies and registers. It refuses to overwrite. `--move` removes the download only after a verified copy. If the code cannot run, do the same by hand and keep register.csv up to date.

A folder from before version 1.4: show what would change (one format each, aids beside the books, earlier versions and empty folders out of sight), ask for one yes, then use `retire` and `reorganize.py`. Never move the student's own files without it.

## File names
`<number><letter>_(<DD Mon>) <original title>`
- **Number:** the lecture it belongs to according to the real schedule. Two digits.
- **Letter:** only when a lecture has several files in that folder. Exercises: sheet, template, solutions. Lectures: main slides, handouts.
- **Date:** the day the lecture was actually held, also when it was moved.
- **Original title** stays, so the student recognises the file.
- **Whole-course documents** (syllabus, course plan, old exams, textbook): `00a_`, `00b_` ... without a date.
- **Readings** belong to the lecture they are read for.
- **Newer version of a file:** one version of everything in the course folders. File the new one with the next letter and `--title "Exercise Class 6 (updated 6 Oct)"`. Compare the two: if the new one replaces the old, run `folder.py retire . "<earlier file>" --newer "<new file>"`, which moves it to `_system/archive/Earlier versions/` and notes it. If the old one has something the new one lacks, say so and note it in STATUS.md.
- **New version of a book or aid:** same name, with `deliver`. Never a second file called "(new)" or "v2".
- **General info and special folders:** `--keep-name`.
- Unclear lecture or date: ask, and note the answer in STATUS.md.

## What goes where
| Material | Folder |
|---|---|
| Slides, guest lectures, chapter slides | Lectures |
| Exercise sheets, templates, solutions, cases for exercise classes | Exercises |
| Syllabus, course plan, readings, manuals | Extra material |
| Old exams and solutions, sample questions | Exam/Old exams |
| Exam rules for this course, exam plan, practice exams | Exam |
| Main book, slim book, exam aid or cheat sheet | The course folder itself, side by side |
| Interactive lessons | Exam/Lessons |
| Videos | Videos |
| Rules and calendars for the whole school | General info |
| A big activity with its own set of files | Its own special folder |

## The guide files
`init` copies the templates; fill in every `{{...}}`.
- **CLAUDE.md** changes only when a rule or choice changes. Note the date. At most about 70 lines.
- **STATUS.md** changes every session and stays on one screen: next step, one table, open questions, the last five log lines. Older log lines go to `_system/log.md`.
- **INDEX.md** is generated. Never edit it by hand.
- They link to each other. If two disagree: CLAUDE.md wins on rules, STATUS.md on progress, INDEX.md on what files exist.

## Folders that already exist
The student has course files in other folders, or wants an existing folder sorted: `reorganize.md`.

Books made with this method before the system existed: after the move, register each one once, so that later edits are noticed. The command changes nothing in the file:
```
python _system/engine/folder.py deliver . "<the book>" "<the same book, path inside the study folder>"
```
Their text is not in `_system/books/` yet; `build.md`, section 6, explains how to continue them.
