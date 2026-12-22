# Uni Bookbuilder

**Your course material, turned into two study books per course.**

A free skill for Claude and other AI helpers. It reads your slides, exercises and exam info, writes the books, and keeps your study folder in order.

**[Download the skill (ZIP)](https://github.com/Neural-Netchill/uni-bookbuilder/raw/main/docs/uni-bookbuilder.zip)** · [Website](https://neural-netchill.github.io/uni-bookbuilder/)

| Main book: understand the course | Slim book: revise for the exam |
|---|---|
| ![A page from a main book](docs/img/main-book.png) | ![The same topic in the slim book](docs/img/slim-book.png) |

Take both books, only one, or another version: shorter, exam-only, an exercise book, or your own idea. You choose per course and can change it later.

## Install it in Claude

1. Download the ZIP. Do not unpack it.
2. In Claude: **Settings → Capabilities**, and switch on code execution and file creation.
3. **Plugins → Add → Upload plugin**, and pick the ZIP. If your sidebar says *Customize*: **Skills → + → Upload a skill**.
4. Start a new chat and write: *"Set up my study books with uni-bookbuilder."*

It then guides you through the rest and asks you a few multiple-choice questions before it builds anything.

It installs on every Claude plan. Working directly in a folder on your computer, or in your browser, needs a paid plan. Without one, you upload files to the chat and save what comes back. ([Claude's guide to skills](https://support.claude.com/en/articles/12512180-use-skills-in-claude))

## Use it in another AI tool

Unpack the ZIP and put the `uni-bookbuilder` folder where your tool looks for skills (for Codex: `.agents/skills`). No skills in your tool? Put the folder inside your study folder and write: *"Read uni-bookbuilder/SKILL.md and follow it."*

The tool must be able to read files and run Python and Node.js. So far the skill has only been tested in Claude.

## What you can say

| Say | You get |
|---|---|
| "update books" (or your own phrase) | New material found, filed and added |
| "when is my next exam?" | Dates, form and aids, with the source |
| "quiz me on lecture 3" | Questions one at a time, with feedback |
| "plan my exam prep" | A day-by-day plan up to the exam |
| "make the solutions shorter" | The rule is changed and remembered |

What you write in the own-notes boxes stays when a book is updated.

## Good to know

- Everything that does not come from your teacher's files is labelled *AI-generated*. AI makes mistakes, so check important facts against the slides.
- It does not take graded tests or write hand-ins for you.
- You log in yourself. It never asks for your password.
- The books are built from your teachers' material. Share the link to this skill, not the finished books.
- Check your school's rules before you bring AI-made notes to an exam.

## What is in here

| Folder | Contents |
|---|---|
| `uni-bookbuilder/` | The skill: instructions, build code, an example course |
| `docs/` | The website and the ZIP |

Something wrong or missing? [Report it here](https://github.com/Neural-Netchill/uni-bookbuilder/issues). Changes per version are in [CHANGELOG.md](CHANGELOG.md).

**Free for your own studies.** You may not sell it, republish it or pass on copies: share the link instead. See the [licence](LICENSE). The website's fonts have their own licence (SIL OFL, in `docs/fonts`). Not connected to Anthropic, SDU or itslearning.
