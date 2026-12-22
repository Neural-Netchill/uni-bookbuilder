# Extras: exam aid, cheat sheet, practice exam

Offer them when they fit; do not make them unasked. First settle the exam info: form, duration, number of questions, **which aids are allowed**, and **whether AI-made notes are allowed**. If the school's rules do not say, tell the student to ask before they bring one.

| Exam | Offer |
|---|---|
| Written, printed or digital aids allowed | Exam aid |
| Written, no aids | Cheat sheet for learning, practice exam |
| Multiple choice | Practice exam with explanations, cheat sheet |
| Oral or project report | Question cards with answer outlines, report checklist |

All use one module each (see `assets/example/practice.js`) and are saved in the course's `Exam` folder. Build: `book.py build <data> practice.js`.

## Exam aid (organised by problem type, about half the slim book)
1. **Finder** on page 1: wording of the question → problem type → page. The student searches under time pressure, so this matters most.
2. **One page per problem type:** Spot it · Method in numbered steps · Formulas · Worked mini example · Empty answer table · Traps.
3. **Old exams:** step plan with minutes per question.
4. Short answers for discussion questions, glossary, hand-in checklist, formula index.

Test it: solve each old exam using only the aid. Fill every gap you find. Page numbers in the finder must match the PDF.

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
