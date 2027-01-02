# Interactive exam lessons

A lesson is one page that the student works through: short stops with pictures, films with a voice, sliders, guided exam questions with instant checks, and at the end a list of their own mistakes. It opens in any browser as one file, also without internet and without Claude.

**Contents:** When · Prepare · Build · Compact · The rules · Three reviews · Kinds of pages · Calculated answers · Films and widgets · Language and look · Deliver · Reading the results · Next lesson

## When
Offer lessons for every written exam, and for the topics of an oral exam or report that must be understood. Agree on the plan first (`teacher.md`). Say that a lesson takes a good part of their AI usage, so you make one at a time. They only want a quick explanation or a quiz? Then the sections on that in `teacher.md` are enough.

## Prepare
1. **Exam map** (`teacher.md`): which topics, with which share, asked in which way.
2. **Sources for this part:** the lecture and theme in the books, old exam questions with their solutions, exercises. Read them completely. Solve every question yourself, recompute it with code, and compare with the official solution.
3. **The student:** CLAUDE.md, the mistakes in `Exam plan.md`, and every comment they made about earlier lessons.
4. **Outline:** three or four stops, about 90 minutes and 15 pages in total. Mark the ones that matter most as `core`. In each stop: something to guess, a film, one exam or exam-style question with half of it solved. The last stop is "from memory". Everything that is nice but not needed (sliders, order pages, repairs) goes to an optional stop with `extra: 1`.

## Build
```
python _system/engine/lesson.py new   "_system/books/S1 Autumn 2026 - <Course>" 1 "Costs and breakeven"
python _system/engine/lesson.py check "_system/books/S1 Autumn 2026 - <Course>/lesson-1"
```
`new` makes a template with every kind of page you need: `lesson.js` (texts, questions, answers), `films.js`, `widgets.js` and `img/`. Fill in each `{{...}}`, copy a page for more questions, delete what does not fit. **Read `_system/engine/lesson/example/` first:** it shows every kind of page. Copy its shape, never its content. Leave `helpers.js`, `engine.js` and `style.css` alone.

Write one stop at a time and run `check` after each. It recomputes every sum, finds missing hints and wrong references, packs the page and, if Playwright is installed, clicks through it on a wide screen and on a phone. Look at the pictures of the pages it saves. `check` cannot judge whether an explanation is good: that is what the three reviews are for.

## Compact
Students finish a short lesson and give up on a long one. So `LESSON.compact: 1` is the standard; turn it off only if they ask for more practice.
- At most 18 pages, 45 answer boxes and 110 minutes, optional stops not counted. `check` warns above that.
- Every page opens with `idea`: one full sentence with the one thing to remember.
- Then a story of two to four sentences and **one** data table. The printed exam text is in a fold; in Exam mode it is open.
- **Solve one half, let them do the other.** `x` on a block is a solved table, the next block asks for the same with other numbers. Never the same sum twice.
- `fastOnly: 1` on a part: only in Exam mode. `fcarry` on a page: data shown only in Exam mode.
- Written questions: two or three quick choices that lead to the answer, then a full answer to keep.
- `breaks: [1]` suggests a break after stop 1 (counted from 0). The start page lists the pages of each stop by itself.

## The rules
They come from students who worked through such lessons and said what stopped them.

**Situation first**
- Every exercise opens with who you are, what must be decided and the question. Only then the numbers.
- Tell a case in time order. Leave out data that the question does not use, and say that you did.
- Order and recall pages need a situation, a question and the known numbers too. A bare list of steps teaches nothing.

**From easy to exam**
- Idea in plain words with an everyday picture or a yes/no test, then a tiny example with small numbers, then the exam numbers. The course term comes with it, not before it.
- An exam question starts with the question as it is printed, then the story in plain words, then the difficult words, the plan, and small steps. "Exam mode" shows only the printed question and checks the final answers.
- When the answer is a table or a statement, show the empty form with the known numbers and ? for the rest.

**One small step at a time**
- One sum per step. A label is a full question; a hint is one instruction with the names of the numbers ("Fixed costs + the profit that you want"). Never "do the same again" or "as before". A sum with more than three numbers becomes two sums.
- A formula box in words on every page with calculations: numbered steps, each with a plain question, with the same names as the answer boxes, and a tiny worked example.
- Give the mistakes that students really make as `traps`, each with a message that says what went wrong.

**Nothing to search for**
- A page repeats every number it needs from earlier pages, with where it comes from (`carry`).
- Group a table by unit (per piece, per month, paid once), explain each row in small text, and add "How to read it".

**Exact words**
- Use the course's own term everywhere, one term for one thing. The plain meaning stands beside it.
- No everyday stand-in for a term: not "gain" for profit or "bill" for cost. Labels, formulas and table heads use the exam's word.
- Every sentence must be clear on its own page. Quiz items are small complete cases of two or three sentences, with the reason after the answer.
- Say what a rule assumes and when it stops working.
- If the exam is mostly calculations, keep written questions few and give ready sentences to adapt. If it is mostly text, turn it around: more `write` pages with marking points.

**Honest**
- Old exam questions keep their year. Questions you made up carry `own: 1` and the label `ai()`. No official solution: say so.
- Do not use the exam that is saved for the mock.
- Videos only after you opened the page and checked that it fits; give the title and from which minute.

## Three reviews before you deliver
Read the whole lesson three times, each time as someone else, and fix what you find. Repeat until a round finds nothing.
1. **This student,** with their level, comments and earlier mistakes. Where do they stop reading?
2. **A student who needs slower steps** or loses focus easily, on a phone. Is every page clear without the previous one? Is there one thing to do per screen?
3. **The teacher.** Is every term, number and method exactly as in the course? Would this answer get full points?

Tell the student in one line what you could not check.

## Kinds of pages
Every page: `id` (unique in the whole lesson), `stop` (from 0), `k`, `h` (heading), `idea` (the main idea, one sentence). `src`, `pts`, `min` name the exam question.

| `k` | Use it for | Fields |
|---|---|---|
| `choice` | A guess at the start, a concept, multiple choice | `html`, `opts [{t, why, ok:1}]`, `guess:1` if a wrong answer is no mistake, `after` |
| `film` | One idea in 4 to 8 moving steps | `film`, `after`, `watch [url, title, what to look at]` |
| `widget` | A moving chart, sorting, an exercise with small numbers | `w`, `html`, `data`, `sort`, `end`, `parts`, `form`, `carry`, `after` |
| `exam` | A full exam question | `paper` (as printed), `words`, `given` (the story and the plan), `form`, `parts`, `write` (model answer), `why` (source, notes), `min`, `fcarry` |
| `write` | An explanation in their own words | `q` or `paper`, `html`, `rubric` (marking points), `model`, `minWords` |
| `order` | Steps from memory | `html`, `steps` (right order, 3 to 11), `asks` (one guiding question per step) |
| `drill` | Which method, term or theory fits? | `html`, `types`, `items [[case, type number, where to read, reason]]` |
| `mock` | A timed test without help | `min`, `html`, `items [{t: topic, pts, q, opts, ok, why}` or `{t, pts, q, u, ans, how, why}]` |
| `sheet` | The error sheet, always the last page | `html`, `next` |

Any page with a task can take `paper`, `words [[term, meaning]]` and `carry` where the table shows them or where data is needed again. Helpers for text: `tbl()`, `flow()`, `box()`, `duo()`, `cut()`, `frac()`, `plan()`, `Q()`, `again()`, `ai()`.

`LESSON` itself: `id` (storage key, **never change it once the student has started**), `course`, `title`, `exam`, `part`, `lead`, `stops [{n, min, core, extra, d, take}]`, `screens`, `compact`, `breaks`, `videos {stop number from 1: [[title, url]]}`, and if useful `learner` (one phrase for the AI help, no private details), `breakMin`, `accent`.

## Calculated answers
`parts` is a list. `{g: 'Title', t: 'why this block', x: 'solved table'}` starts a block; blocks open one after another.

A number: `{id, label, sub, u, ans, how, hint, err, traps: [[wrong value, message]], tol, pct: 1, final: 1}`
A choice: `{id, pick: 1, label, opts, ok, how, hint, err, final: 1}`
- `how` is a complete sum, `4,500 ÷ 25 = 180`; the check recomputes it. `err` is the general rule that goes on the error sheet.
- `final: 1` marks what Exam mode asks for. `tol` is the allowed difference and must be smaller than the distance to every trap. `pct: 1` accepts 35% and 0.35.
- Students may type a sum (5,000 × 7.5) and either number style (1,000.50 or 1.000,50).

## Films and widgets
**Film:** an SVG plus spoken sentences. `data-s="2-"` shows a part from step 2 on, `"1-3"` during steps 1 to 3 (counted from 0). `data-m="0:0,0;2:40,60;3:0,0,1.5,1"` moves (x, y) and stretches it (sx, sy) from that step on. Let things really move from cause to effect, one new idea per step, and end with the link to the exam. Colours come from classes: `fi` black, `fr` red, `fm` grey, `st` and `sr` lines, text `b`, `s`, `r`, `w`.

**Film or video?** A film is a minute inside a lesson. A whole topic or lecture is a video (`videos.md`).

**Widget:** a function in `widgets.js`. Use `slider()` with `dial()`, so that every number can also be typed; prices move by 0.1, counts by whole steps. `sorter` is ready-made. Never show a meaning only by colour.

**Pictures** from the course: save them in `img/` and write `<img src="img/name.png" alt="...">`. They become part of the file.

## Language and look
Another language: put `Object.assign(SET, { lang: 'da', numbers: 'da-DK', ui: {...} })` at the top of `lesson.js`. `lesson.py strings <folder>` prints the interface texts to translate. Keep the course's terms in the course's language.

## Deliver
Always save the file, because it works everywhere:
```
python _system/engine/folder.py deliver . "<data>/out/<Course> Lesson 1 - <Title>.html" "S1 Autumn 2026/<Course>/Exam/Lessons/<Course> Lesson 1 - <Title>.html"
```
Double-click opens it. Progress is saved in that browser, for that file: they should keep using the same browser and not move the file while they work.

**If this app can publish private pages (Claude: artifacts),** publish the same file as well. It then opens on the phone too. Keep it private, because it holds exam texts and course material. Declare what it can use: `db` and `user` (progress that follows the account), `tts` (voice), `sample` (answers from Claude on the page). The page also works without them.

Then tell them in three lines: how long it takes, that they can stop at any time, and what to do at the end (paste the error sheet, or say "I finished lesson 1").

**Correcting a lesson they are using:** keep every `id`, publish to the same page, change only what is wrong, and say what changed. Their progress stays.

## Reading the results
- **Private page in Claude:** the page's database, document `data/users/<user id>/<lesson id>`. `miss` = the error sheet (`l` where, `t` rule, `s` topic). `r` = one entry per answer (`n` wrong tries, `shown` looked up, `ok`). `text` = what they wrote.
- **File:** ask them to press "Copy the sheet" on the last page and paste it in the chat. It holds the score per stop and every mistake.

Copy the mistakes as rules into part 4 of `Exam plan.md`, change the levels in part 1, and say in two lines what you see ("the sums are fine; you mix up fixed and variable").

## Next lesson
Open it with a two-minute repeat (`drill`) and a repair exercise on their mistakes, with new small numbers. Use their comments: a comment about one page is usually a rule for all pages, so write it in CLAUDE.md under "How this student learns" and follow it from then on. After the last lesson: mock exam and final overview (`teacher.md`).
