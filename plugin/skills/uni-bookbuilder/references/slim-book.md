# The slim book

The quick-study book: `<Course> Slim Book.docx`. For someone who has a week, not a semester. Someone who never opened the main book must be able to follow it.

`writing.md` applies here too. Write the slim book from the main book **and** the course files: check each number, definition and source against the original, so that a mistake in the main book is not copied.

## Size and choice
- About a quarter of the main book (roughly 5–8 pages per theme), unless the student chose otherwise.
- **Keep:** every idea the exam can ask about, exact exam terms in bold, the course's own examples and figures, one worked example per method, formulas, typical mistakes.
- **Leave out:** practice questions, own-notes boxes, administrative slides, repeated examples, details that only matter for one slide. The pointer to the main book covers those (if there is one; see `versions.md` for a slim book on its own).
- Nothing disappears silently: the lecture map lists every lecture, exercise class, case and guest lecture with its theme.

## Themes
1. List the topics of all lectures, exercises, readings and old exams.
2. Group them into 5–10 themes that follow how the exam asks, not the calendar. One lecture may be split over themes; two may merge.
3. Add an "Exam toolkit" theme when the exam form needs technique (essay, oral, case, report): how to answer, time plan, all cases in one place.
4. **Show the theme map to the student and ask with choices** (approve / fewer, bigger themes / change something) before writing.
5. During the semester: a new lecture goes into an existing theme if it fits. Ask before changing the map.

## A theme, in this order
`book.py new <data> theme 2` gives a template with all of these blocks.

| Block | Code | Content |
|---|---|---|
| Title and source line | `title`, `sub` | "Theme 2 · Structure and coordination"; lectures, dates, chapters, exercises |
| In one minute | `minute` | 3–5 bullets: what to know if you read nothing else |
| Sections 2.1, 2.2 ... | `H2` | One idea each: a plain sentence or everyday example, then the precise version |
| Term tables | `T([...], { labelCol: true })` | Term → meaning, in the course's sense |
| Figures | `Img` | The original ones worth remembering, with source |
| Green banner | `Rule` | The one sentence to remember. At most one per section |
| Example card | `Ex` | Lecture example or exercise: data, calculation lines, then "➜" with the lesson |
| Formulas | `Box('formula', ...)` with `{calc: ...}` | Plain text lines, so they also show in the PDF |
| Typical mistakes | `mistakes` | What goes wrong and why; 3–6 bullets |
| Connections | `connections` | Every extra item (guest lecture, case, reading) tied to its topic; other courses marked ↔ |
| Main book | `main` | Where the full version is |

An example card must be solvable from what is printed on it. If a figure is missing, add it.

## End of the book (`slim_map.js`)
- **Formula sheet** (calculation courses) or **model sheet** (name, author, parts, when to use): everything on 1–3 pages.
- **Connection map:** how themes, extra material and other courses hang together.

## Independent check
When all themes are written, go through the book again as if someone else had made it: recompute every number, look up every attribution, and look for ideas no newcomer would understand. With the student's OK, a second AI or a sub-agent can do this; it finds more. Fix everything before delivering, and tell the student what changed.
