# Extras: exam aid, cheat sheet, practice exam

Interactive lessons have their own file: `lessons.md`. The order of everything before an exam: `teacher.md`.

Offer them when they fit; do not make them unasked. First settle the exam info: form, duration, number of questions, **which aids are allowed**, and **whether AI-made notes are allowed**. If the school's rules do not say, tell the student to ask before they bring one.

| Exam | Offer |
|---|---|
| Written, printed or digital aids allowed | Lessons, exam aid, mock exam |
| Written, no aids | Lessons, cheat sheet for learning, practice exam |
| Multiple choice | Lessons with a timed test, practice exam with explanations, cheat sheet |
| Oral or project report | Question cards with answer outlines, report checklist, lessons for the difficult topics |

Start each from its template: `book.py new <data> aid`, `cheat` or `practice`. They are saved like this: the **exam aid or cheat sheet beside the main and slim books**, in the course folder; everything else in the course's `Exam` folder. One file per aid: a new version takes the same name. Build: `book.py build <data> practice.js`.

## Exam aid
For someone who may look things up during the exam, under time pressure. In this order, tested with students who felt lost before:
1. **Finder,** page 1: the words of the question → topic → page. Below it: "explain" and "comment" questions → page with a text to adapt.
2. **How to answer,** page 2: minutes per point, what to do when stuck, what a full answer looks like, what the exam verbs want (calculate, explain, comment), signs and short forms, what to check before handing in.
3. **All definitions,** from the first words you need to the special ones, grouped by theme. Three columns: term **and its other names**, meaning in plain words, example. Use one small example firm or case for all of them.
4. **All formulas,** in words, each with a tiny example and what the letters mean.
5. **Topics in depth,** from simple to difficult: Spot it · the idea · numbered steps · a solved old question · an empty answer table · sentences for "explain" questions · traps.
6. **Old exams:** which page solves which question, and how many minutes it gets.
7. **A to Z index** with every term and synonym.

For a course without calculations, models and theories take the place of the formulas, and each topic gets "how to use it on a case" and a sample answer.

Rules: definitions and formulas come first, so that a beginner can start on page 3. Refer to page numbers and check them in the PDF. Mark your own explanations and answers ⟪AI⟫. Keep the answers to the exam saved for the mock out of it, in a separate file.

**Test it twice.** Solve each old exam with nothing but the aid. Then read it as someone who knows nothing and wants a top grade: every word that is used before it is explained is a gap. Fill all gaps.

## Cheat sheet (1–2 pages)
Formulas, models, definitions, how they connect. Use `margin: 700` and `size: 17`. Everything on it must also be in the slim book.

## Practice exam
- Same form, time and rules as the real one. For multiple choice about three times the real number of questions, so that it can be repeated.
- Style of the official sample questions if there are any. Never copy a real exam and call it new.
- Answer key at the end: the answer, why, why the others are wrong, and the lecture and slide.
- Every topic in scope is tested at least once. Everything is marked AI-generated.
- Offer to run it as an interactive quiz in the chat.
- Check every figure and answer independently before delivering: a wrong key is worse than no key.

## Report or oral exam
Requirements from the course files as a checklist with sources; likely questions with outlines. Do not write the report, or answers to be handed in, for the student.
