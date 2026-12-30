# Collecting material and exam info

## Before you start
- The student logs in. If a login page appears, stop and ask.
- Course material may be downloaded without asking each time once they agreed in the interview. Ask before anything unusual: other areas, very large or odd files, other people's folders, third-party sites.
- Opening a quiz, test or module can start or register it. Do not open those; read only their description and deadline.
- In Downloads, touch only the files you just fetched. Never list or read the rest.

## Any course platform
For every course:
1. **Announcements**, newest first, with attachments.
2. **Files and folders**, all levels.
3. **Plan or calendar:** topics, dates, readings, cancelled or moved lectures.
4. **Assignments:** deadlines and form.
5. Compare with INDEX.md by title, date and content. New → fetch. Same title but a newer edit date → fetch and compare.
6. File each item (`folder.md`), with its source.

Record in STATUS.md the date and time of the check, per course, so the next round only looks at what came after.

## itslearning (SDU and others)
- Course page: `https://<school>.itslearning.com/Course/Course.aspx?CourseId=<id>`; SDU uses `sdu.itslearning.com`. Take the ids from the student's own course list and save them in CLAUDE.md.
- Look at Overview (announcements), Resources (every folder), Plans, and the calendar.
- Several files at once: tick the boxes on the folder page, press Download, then click "Your file is ready" to get a ZIP. One file: open it and use its Download link.
- Downloads started by automation are sometimes blocked. If nothing arrives, ask the student to click the download themselves, and continue with other work.
- Unzip in a temporary folder, never in Downloads.
- The calendar can be wrong when a teacher announces a change. The newest announcement wins; ask if it is unclear.

## No browser
Give the student a short click list per course, ask them to upload or drop everything in one go, and sort it yourself.

## Exam info
Collect for every course and write it in `info.js` (see `main-book.md`, Exam info):

| Find | Usually in |
|---|---|
| Form, duration, aids, grading, ECTS | Official course description |
| Exact date, time, room, hand-in rules | Exam plan or exam system |
| What is examined, number of questions, sample questions | Exam announcement, exam slides, last lectures |
| Old exams and solutions | See "Past exams" below; always ask the student too |
| Mandatory work that must be passed first | Syllabus, announcements |
| Re-exam | Course description, exam plan |

- Look for a dedicated exam announcement or exam slide deck before deciding what is in scope. It often limits the syllabus.
- The exam plan is the official source for dates; the newest teacher announcement usually wins for content.
- **Two sources disagree:** write both with their source and date, and ask the student. Never choose silently.
- Not found: "not announced yet", and add it to the open list in STATUS.md.
- If calendar reminders are on, create or update them now, with the source and check date in the description. Ask before deleting any event.

## Past exams
Nothing says more about an exam than earlier ones. Look yourself **and** ask the student, in the interview, again when exam preparation starts, and once more if you still have fewer than two.

**Where to look and what to ask for**
| Place | Look or ask for |
|---|---|
| Course page | Folders called exam, old exams, assignments, "previous"; the last two lectures; announcements about the exam; sample questions |
| Exam system or exam office, library | An archive of earlier papers; examiner reports; pass rates and grade statistics |
| Earlier years of the same course | The old course page, if the student still has access; the older course description, to see what changed |
| The teacher | "Which old exams come closest to this year's?" and "Is there a sample with solutions?" |
| Student association, older students, study group | Papers and their own solutions; which topics came up |
| The textbook | End-of-chapter questions, if the exams look like them |
| The same course at another university, on its public website | Extra practice only. Another teacher, another exam |

Offer to write the short message to the teacher or the association. The student sends it.

**What they remember.** Someone who took the exam can describe topics and form, if the school allows that. Write it down as "told by a student, not checked".

**What is not allowed**
- Nothing from an exam that is running or not published yet, and no leaked papers. If something looks like that, do not open it, and say why.
- Do not go around a login or a paywall, and do not create accounts. Papers on note-sharing sites are often uploaded without permission: tell the student, and prefer the school's own sources.
- The papers are for the student's own preparation. Keep lessons that show them private.

**File each one** in `<Course>/Exam/Old exams`, for example `00a_ Exam February 2024.pdf` and `00b_ Exam February 2024 solution.pdf`, with `--source` (who or where) and `--note "official"`, `"from a student"` or `"other university"`. Write in the exam info under "Old exams" how many there are, from which years, with or without solutions.

**Then use them:** the exam map in `teacher.md`, examples and emphasis in the books, the lessons, and one complete paper kept aside for the mock exam. Check first that each paper still fits: same teacher, same syllabus, same form, same aids? Official solutions can be wrong too; recompute them.

**None to be found?** Say it, write it in the open list of STATUS.md, and build the practice from sample questions, learning goals and exercise classes, marked ⟪AI⟫.
