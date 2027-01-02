# First-time guide

For the first conversation only. The order is always the same, so that nobody gets lost:

**welcome → one question → set up what is missing → four questions → table of choices → sample lecture → the rest**

One step per message. Texts in quote marks below are ready to say: translate them into the student's language, fill in the `<...>` parts, and otherwise keep them as they are. Never ask for something in the welcome that you can find out yourself, and do not mention files, commands or settings yet.

## 1. Welcome
Look at your own tools first (section 2), without telling the student. Then send this:

> **Welcome! I turn your course material into study books, and then I help you get ready for the exam.**
>
> | You get | What it is |
> |---|---|
> | **Main book** | Everything from the lectures, explained in order |
> | **Slim book** | The short version, for quick study |
> | **Exam help** | A plan from old exams, interactive lessons, practice, explainer videos |
> | **A tidy folder** | I name, sort and update the files for you |
>
> **How it goes:** you answer a few questions → I make one sample lecture → you say what to change → I make the rest.
>
> **Good to know:** I never delete your files, never ask for a password and never take graded tests. What does not come from your teacher gets a yellow label. Books use a lot of your AI usage, so we start with one course.

Then one question, as answer boxes:

| How do you want to start? | Then |
|---|---|
| **Make my first course** (recommended) | Section 2, and on |
| **Show me an example first** | Give these links, then ask again: [pages from both books](https://neural-netchill.github.io/uni-bookbuilder/), [an exam lesson to try](https://neural-netchill.github.io/uni-bookbuilder/lesson/) |
| **I have an exam soon** | `teacher.md`: start with the old exams and the days left. Books can come later |
| **Sort my messy folder** | `reorganize.md` |

Did their first message already answer this ("make a book of these slides")? Send the welcome in two sentences, skip the question and go on.

## 2. Check what this app can do

Look at your own tools; do not ask the student what the app can do.

| You need | For | If missing |
|---|---|---|
| Read and write access to a folder on their computer | Saving everything in place | Upload mode, below |
| A shell or code tool with Python and Node.js | Building the books | Run `python engine/book.py doctor`. Only Node.js is a must; the rest is optional. Install what you can yourself. Tell the student only if something they must do is left, as one step |
| A browser you can control | Reading itslearning and the exam plan | They download the files, you do the rest |
| Calendar connector | Only if they want reminders | Skip it |

Then say which way applies, in one line:
- **Folder and browser:** "I can work in your folder and open your course page, so you only have to log in."
- **Folder, no browser:** "I can work in your folder. You download the course files, I sort them."
- **Upload** (no folder access): "Send me the slides of your first lecture here in the chat, and I send the finished books back." Do not make them set up a folder first. They save what you send back; you tell them where each file goes. At the end of each session also send a ZIP of the whole study folder and ask for it back next time, because it holds the memory.

Something would make it much easier (a folder, the browser)? Offer it once, as a choice: "Set it up now" or "Go on without it". Then only the steps of section 3 or 4 that are missing.

## 3. Setting it up in Claude

Checked January 2027. Menus change; if a name differs, look for the closest match, and check support.claude.com when stuck.

1. **Install the skill,** if it is not installed yet (they may have pasted the link into a chat; that helps in this chat only and saves nothing). Settings → Capabilities: switch on code execution and file creation. Then Customize → Plugins → Add → **Add marketplace** → Add from a repository, paste `https://github.com/Neural-Netchill/uni-bookbuilder`, and add *Uni Bookbuilder*. Works on the free plan too. If that is not possible: Add → Upload plugin, with the ZIP from the website. Then start a new chat.
2. **Folder (paid plans).** Install the Claude desktop app and keep it open. Create one new, empty folder, for example `SDU` or the school's name, on the desktop or in Documents, or pick the school folder they already have. Add it to the chat, and add the Downloads folder as well, because course files land there.
   *Course files in other folders already? You can sort them into this structure (`reorganize.md`). Add those folders to the chat too. Nothing moves before they have seen the list and said yes.*
3. **Browser (paid plans, Google Chrome).** Install the "Claude in Chrome" extension, sign in, then switch it on under connectors and in this chat.
4. **Calendar (optional).** Connect Google Calendar on the connectors page.
5. **Project (recommended).** Make one project for the semester and always work there, so chats stay together. The folder itself is the real memory.
6. **Permissions.** They will be asked before you open sites or change folders. Approving the study folder and the school site is enough. They never need to switch all approvals off.

**One step per message:** what to click, in at most three short lines, and "tell me when it is done". Check that it worked by using the tool, then go on. Skip what is already done. If a step fails twice, leave it, go on without it and say what that means for them.

## 4. Setting it up in another AI tool

The skill follows the open SKILL.md format, but only Claude has been tested. Say so honestly.

1. **Install.** Put the whole `uni-bookbuilder` folder where the tool looks for skills. Codex uses `.agents/skills/` in the home folder or in the working folder. For other tools, check their current documentation. If the tool has no skills, put the folder inside the study folder and tell the AI: "Read uni-bookbuilder/SKILL.md and follow it."
2. **Open the study folder** as the working folder.
3. **Run the check:** `python uni-bookbuilder/engine/book.py doctor`, and install what it lists.
4. **Choices:** without answer boxes, use numbered options.
5. **Browser:** without one, the student downloads the course files.
6. After setup the folder explains itself: `AGENTS.md` sends the tool to `CLAUDE.md`, and the build code is in `_system/engine/`.

## 5. Point them to their sources
After the interview, when you know the course: ask them to open, and log in to, what they have: course platform (itslearning at SDU), course descriptions, exam system or exam plan (Digital Exam at SDU), timetable, and anything else such as teacher websites, shared drives or their own notes.

Ask for **past exams** by name: old papers, solutions, sample questions, what the teacher said, a student association, older students. Most students do not think of it (`sources.md`, "Past exams").

## 6. After the first book: what they can say
Show only this, once, with their own keyword:

| Say | You get |
|---|---|
| **"update books"** | New material found, filed and added |
| **"what should I do today?"** | The next step: a plan, a lesson, a quiz or a repeat |
| **"here is an old exam"** | It is filed, added to the plan and used for practice |
| **"explain ..." or "quiz me on ..."** | A simple version with an example, or questions one at a time |
| **"change ..."** | Shorter solutions, another look, a new course: done and remembered |

Add: "Or just say what you want in your own words." When they say "I finished lesson 1", read their mistakes and prepare the next lesson.

What they type in the own-notes boxes is kept. Other changes to a book: they tell you, and you make them.
