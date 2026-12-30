# The interview

Finish this before building. The defaults are a tested standard, so a student in a hurry can accept them all; every one of them can be changed, now or later.

## How to ask
- Up to 4 questions per round, 2–4 options each, recommended option first, one line on what each choice means.
- **Every round, say that they can answer in their own words.** If the answer-box tool has no free-text field, add an option "Something else (I'll type it)".
- First find out what you can yourself (course list, exam forms) and ask them to confirm it. Do not ask what a page already tells you.
- Say where they are ("round 2 of 3"), and keep each question to one line. Long question lists lose people.
- Follow up when an answer is unclear or opens a real choice. Do not add rounds for details that would not change the result: pick a sensible default and say so.

## First: quick or full?
| Choice | What happens |
|---|---|
| **Quick start** (recommended) | One round of four questions, below. Everything else gets the standard setting, and they can change it after the sample lecture |
| **Choose everything** | Rounds 1 to 3 |

**Quick start:**
1. **Courses:** start with one (recommended) / all of this semester's / pick some. School and semester: say what you found.
2. **Files they have:** none, use the course page / copy them in, sorted (originals stay) / reorganize that folder itself.
3. **Old exams** (more than one answer): I have files / on the course page or exam system / older students or an association / please look.
4. **Language:** English with the course's terms / the course's language / another one.

Confirm folder name, sources and downloads in one line instead of asking. Quick start still ends with the table of choices, so that nobody is surprised by a setting they never saw.

## Round 1: what and where
1. **School and semester.** Options from what you know, e.g. "SDU, S1 Autumn 2026".
2. **Courses.** All of this semester's / start with one (recommended for a first try) / pick some.
3. **Folder and old files.** Confirm the name and place of the study folder. Do they already have course files somewhere? Copy them in sorted (originals stay) / reorganize that folder itself / leave them. Details and safety questions: `reorganize.md`.
4. **Sources.** Which of the places in guide.md section 5 they have, and what you may download without asking each time.
5. **Old exams.** Always its own question, more than one answer possible: "Which information about past exams can you get?" I have files / they are on the course page or exam system / older students or a student association / none that I know of, please look. Then follow `sources.md`, "Past exams". Old exams decide what the books stress and what the lessons train, so ask before building.

A round has at most 4 questions: ask number 5 on its own, right after the others.

## Round 2: the books
Start with the first question alone: it decides which of the others to ask.

**Which books?** Main + slim (recommended) / main only / slim only / another version. Read `versions.md` before asking; for "another version" follow up with the two or three that fit. The answer may differ per course.

Then, only for the books they chose:
1. **Level of detail (main book).** Complete, every slide and exercise (default) / complete but shorter explanations / only what the exam covers.
2. **Language.** English with course terms as in the slides (default) / the course's language / another language with the terms kept.
3. **Look.** Red titles, blue text, green links (default) / black and white for printing / larger text / other colours. Ready-made settings are in `build.md`, section 3.
4. **Slim book.** By theme, about a quarter of the main book (default) / even shorter / by lecture.

## Round 3: exams and updates
1. **Exam form per course.** Say what you found and ask only about gaps: calculations, essay, multiple choice, oral, report, mixed.
2. **Preparing for exams.** Full guidance: exam plan, interactive lessons, practice, mock exam (recommended) / only aids and practice exams, when they fit / books only. Explain a lesson in one line: "a page with films, sliders and guided exam questions that checks your answers and remembers your mistakes".
3. **Updates.** Show what is new and wait for one OK (default) / do everything and report afterwards.
4. **Keyword.** "update books" (default) / their own word.

How many days, how much time and what feels hardest are asked later, when the exam comes closer (`teacher.md`).

Ask only if relevant: calendar reminders (off unless wanted; then 1 week and 2 days before exams, 1 hour before lectures), and whether the empty note boxes should stay.

## Close it
Show a table of all choices, defaults included, and ask "Is this right, or do you want to change anything?" After the yes:
1. Files they already have: sort them first (`reorganize.md`). Then set up the folder (`folder.md`) and write every choice into CLAUDE.md.
2. Put colours, font and translated labels in `_system/look.json` (`build.md`).
3. Collect and file the material (`sources.md`).
4. **Sample first:** build lecture 1 of one course, plus one slim theme from it (only the books they chose). Run a coverage check on the sample too (`build.md`). Ask about depth, look and tone, again with choices. Write changes into CLAUDE.md.
5. Only then build the rest, one course at a time.
