# Uni Bookbuilder

**Two study books per course, and a personal teacher for the exam.**

A free skill for Claude and other AI helpers. It reads your slides, exercises and old exams, writes the books, prepares you for the exam with interactive lessons and explainer videos, and keeps your study folder in order.

**[Install it](#install-it-in-claude)** · [Website](https://neural-netchill.github.io/uni-bookbuilder/) · **[Try a lesson](https://neural-netchill.github.io/uni-bookbuilder/lesson/)** · **[Watch a video](https://neural-netchill.github.io/uni-bookbuilder/video/)**

| Main book: understand the course | Slim book: revise for the exam |
|---|---|
| ![A page from a main book](docs/img/main-book.png) | ![The same topic in the slim book](docs/img/slim-book.png) |

## Then it gets you ready for the exam

1. **Old exams first.** It asks for every past paper you can get and counts what comes up most.
2. **A plan** for the days and minutes you really have.
3. **Interactive lessons,** one part at a time: short films, sliders, guided exam questions with instant checks. Half of each question is solved, you do the other half. About 90 minutes each, in one file that opens in any browser.
4. **Your mistakes come back** in the next lesson, with new numbers.
5. **A mock exam on time,** then a short overview of your own weak points.

![Part of a lesson: one right answer, and one wrong answer with an explanation of the mistake](docs/img/lesson.png)

## Missed a lecture? Watch it

[![A scene from the example video: a soup truck and its fixed cost of 4,500 a month](docs/img/video.png)](https://neural-netchill.github.io/uni-bookbuilder/video/)

Ask for a video about a topic. It explains the idea from zero with drawings, a voice and subtitles, and stops once to ask you a question. [Watch the example (47 seconds)](https://neural-netchill.github.io/uni-bookbuilder/video/). Nothing to install: your browser reads it aloud. A more natural free voice, as in the example, and an MP4 file are optional.

## Everything it can make

Each one starts from a template, so that no part is forgotten.

| You get | For |
|---|---|
| Main book, slim book | Understanding the course; revising it |
| Exam aid | Exams with notes: finder, definitions, formulas, topics with steps and a solved question |
| Cheat sheet | One or two pages to learn |
| Practice exam | New questions in your exam's style, with an explained answer key |
| Exam plan | What old exams ask, what to do each day, your mistakes |
| Lessons, videos | Working through a topic; watching it first |

**Already have a messy folder?** It can sort your existing files by semester, course and lecture. You see the full old-to-new list first, and nothing moves before you say yes.

Take both books, only one, or another version: shorter, exam-only, an exercise book, or your own idea. You choose per course and can change it later.

## Install it in Claude

1. In Claude, open **Settings → Capabilities** and switch on code execution and file creation.
2. Open **Customize → Plugins**, then **Add → Add marketplace → Add from a repository**.
3. Paste this link: `https://github.com/Neural-Netchill/uni-bookbuilder`
4. Add **Uni Bookbuilder** from the list.
5. Start a **new chat** and write: *"Start uni-bookbuilder."*

**Just pasting the link into a chat does not install it.** Claude can read the page, but the skill is not saved for your next chat.

**No "Add marketplace"?** [Download the ZIP](https://github.com/Neural-Netchill/uni-bookbuilder/raw/main/docs/uni-bookbuilder.zip), do not unpack it, and choose **Add → Upload plugin**, or in older menus **Customize → Skills → + → Upload a skill**. With the ZIP you install new versions yourself.

**What happens then**

1. It explains in a few lines what you get and how it works.
2. It asks four multiple-choice questions: which course, where the files are, which old exams you can get, which language. Your own words work too.
3. It shows one table with everything it will make. You say yes, or change something.
4. You get one sample lecture, and say what should be different.
5. It makes the rest.

You need nothing but Claude: no Word add-ins, nothing to program.

It installs on every Claude plan. Working directly in a folder on your computer, or in your browser, needs a paid plan. Without one, you upload files to the chat and save what comes back. (Claude's guides: [plugins](https://support.claude.com/en/articles/13837440-use-plugins-in-claude), [skills](https://support.claude.com/en/articles/12512180-use-skills-in-claude))

**In Claude Code:** `/plugin install uni-bookbuilder --marketplace Neural-Netchill/uni-bookbuilder`

## Use it in another AI tool

[Download the ZIP](https://github.com/Neural-Netchill/uni-bookbuilder/raw/main/docs/uni-bookbuilder.zip), unpack it and put the `uni-bookbuilder` folder where your tool looks for skills (for Codex: `.agents/skills`). No skills in your tool? Put the folder inside your study folder and write: *"Read uni-bookbuilder/SKILL.md and follow it."*

Then write: *"Start uni-bookbuilder."* The tool must be able to read files and run Python and Node.js (18 or newer); nothing else has to be installed. So far the skill has only been tested in Claude.

## What you can say

| Say | You get |
|---|---|
| "update books" | New material found, filed and added |
| "what should I do today?" | The next step: a plan, a lesson, a quiz or a repeat |
| "make a video about lecture 4" | The lecture explained from zero, one topic per video |
| "here is an old exam" | It is filed, added to the plan and used for practice |
| "explain ..." or "quiz me on ..." | A simple version with an example, or questions one at a time |
| "change ..." | Shorter solutions, another look, a new course: done and remembered |

Or just say what you want in your own words.

What you write in the own-notes boxes stays when a book is updated.

## Good to know

- Everything that does not come from your teacher's files is labelled *AI-generated*. AI makes mistakes, so check important facts against the slides.
- It does not take graded tests or write hand-ins for you.
- You log in yourself. It never asks for your password.
- The books are built from your teachers' material. Share the link to this skill, not the finished books, lessons or videos.
- Check your school's rules before you bring AI-made notes to an exam.

## What is in here

| Folder | Contents |
|---|---|
| `plugin/` | The skill: instructions, build code, an example course |
| `.claude-plugin/` | Lets Claude install it from the link |
| `docs/` | The website, the example lesson and video, and the ZIP |

Something wrong or missing? [Report it here](https://github.com/Neural-Netchill/uni-bookbuilder/issues). Changes per version are in [CHANGELOG.md](CHANGELOG.md).

**Free for your own studies.** You may not sell it, republish it or pass on copies: share the link instead. See the [licence](LICENSE). The fonts and the Word library have their own licences (SIL OFL, in `docs/fonts` and `engine/lesson`; MIT, in `engine/vendor`). Not connected to Anthropic, SDU or itslearning.
