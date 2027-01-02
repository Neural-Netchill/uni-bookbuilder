# The interview

Finish this before building. The standard settings are tested, so a student in a hurry can accept them all; each one can be changed, now or later.

## How to ask
- **Use the cards below as they are:** translate them, fill in the `<...>` parts, keep the order. The first answer is the recommended one; mark it "(recommended)". The text after the colon says what the answer means.
- Use the answer-box tool if there is one, up to 4 questions at once. If not, number the questions and letter the answers, and end with: "Reply like this: 1a, 2c. Or just write it in your own words."
- **An answer in their own words is always fine.** Say so once per round. If the answer boxes have no free-text field, add "Something else (I'll type it)".
- Look up first what you can (course list, exam form) and put it in the answers. Skip a question that is already answered.
- "I don't know" means the recommended answer. Do not ask again.
- Ask a follow-up only if the answer changes what you make. For small details pick something sensible and say so.

## The four questions (everyone)
> "Four quick questions, then I make a sample. Your own words are always fine."

| | Question | Answers |
|---|---|---|
| 1 | **Which course do we start with?** | `<the 2 or 3 most likely courses, nearest exam first>` · All of this semester's: takes much more of your AI usage. *No course list? Ask them to type school, semester and course* |
| 2 | **Where are the course files?** | On the course page: I collect them after you log in · On my computer: I copy them in, sorted, and your originals stay · In a folder you may sort: you see the full list before anything moves · I upload them here |
| 3 | **Which old exams can you get?** (more than one) | I have some · They are on the course page or in the exam system · Older students or a student association may have them · I don't know: please look |
| 4 | **Which language should the books have?** | English, with the course's own terms · `<the course's language>` · `<the student's language, if different>`, with the course's own terms |

Offer only what works here: without a browser, leave out "On the course page" and say how to download instead.

Everything else gets the standard. Go straight to "The table of choices"; whoever wants more choices gets them there.

## The table of choices
Always show it, so that nobody is surprised by a setting they never saw:

> **This is what I will make:**
>
> | | |
> |---|---|
> | Course | `<course, school, semester>` |
> | Books | Main book (complete) and slim book (by theme, about a quarter as long) |
> | Language | `<language>` |
> | Look | Red titles, blue text, green links |
> | Exam | `<form and date, or "not found yet, I will look">` |
> | Exam help | Plan, interactive lessons, practice, mock exam. Videos when you ask for one |
> | Files from | `<sources>`. I may download course files without asking each time |
> | Saved in | `<folder, or "you save what I send">` |
> | Updates | You say "update books"; I show what is new and wait for your OK |

Then ask **"Is this right?"**: Yes, make the sample · Change the books · Change the look · Change something else. For a change ask only the matching cards below, show the table again, and go on.

## More choices (only when asked for)
Questions 1 to 4 of a group can go together. Books first, because the answer decides what else to ask.

| | Question | Answers |
|---|---|---|
| **Books** | Which books do you want? | Both · Only the main book · Only the slim book · Another version: shorter, exam only, exercises, your idea (`versions.md`) |
| | How detailed should the main book be? | Every slide and exercise · Everything, explained more briefly · Only what the exam covers |
| | How should the slim book be? | By theme, about a quarter · Even shorter · By lecture |
| **Look** | How should the books look? | Red titles, blue text, green links · Black and white for printing · Larger text, easier to read · Other colours (settings: `build.md`, section 3) |
| **Exam** | What kind of exam is it? *Only if you did not find it* | Calculations · Multiple choice · Essay or case · Oral or report. Mixed: more than one |
| | How much exam help do you want? | All: plan, lessons, practice, mock exam · Only aids and practice exams · None, just books |
| **Updates** | When there is new material? | Show me first · Do everything, then tell me |
| | Which words start an update? | "update books" · My own word |

Explain a lesson in one line if they ask: "a page with films, sliders and guided exam questions that checks your answers and remembers your mistakes".

The books can differ per course. Calendar reminders are off unless the student asks (then 1 week and 2 days before exams, 1 hour before lectures). Days, time and what feels hardest are asked when the exam comes closer (`teacher.md`).

## After the yes
Say what happens now and roughly in which order; then work without more questions until the sample is ready.
1. Set up the folder (`folder.md`), sort files they already have (`reorganize.md`), and write every choice, also the standard ones, into CLAUDE.md. Colours, font and translated labels go in `_system/look.json` (`build.md`).
2. Collect and file the material (`sources.md`): for the sample, lecture 1 and the exam info are enough.
3. **Sample:** lecture 1 of the main book and one slim theme from it (only the books they chose), with a coverage check (`build.md`).
4. Show it, say in two lines what to look at, and ask:

| | Question | Answers |
|---|---|---|
| 1 | **How are the explanations?** | Just right · Too long · Too short · Too difficult |
| 2 | **How does it look?** | Good · Larger text · Other colours · More tables and pictures |
| 3 | **What now?** | Make the rest of this course · Change the sample first · Stop here for today |

5. Write changes into CLAUDE.md. "Just right" and "Good": go on. Otherwise change the sample and show it once more before you build the rest, one course at a time.
6. After the first finished book, show what they can say (`guide.md`, section 6).
