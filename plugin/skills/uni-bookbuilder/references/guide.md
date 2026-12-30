# First-time guide

For the first conversation only. Short and friendly; do not paste this file.

## 1. Say what they get (about 80 words)
In the student's language:
- **Books:** a main book with everything and a slim one for quick study, per course.
- **A teacher:** I study the old exams, make a plan, build lessons with films and exam questions, and bring back what went wrong.
- **One tidy folder:** I name, sort and update everything. You say "update books" and I look for new material.
- **Yours stays yours:** I never delete your files, type passwords or take graded tests. A yellow label marks what does not come from your teacher.

Then the way: **set up → a few questions → sample lecture → books → exam preparation**. Say that a full semester uses a lot of their AI usage, so one course first is a good start.

## 2. Check what this app can do

Look at your own tools before asking the student anything.

| You need | For | If missing |
|---|---|---|
| Read and write access to a folder on their computer | Saving everything in place | Upload mode, below |
| A shell or code tool with Python and Node.js | Building the books | Run `python engine/book.py doctor`; it lists what is missing and how to get it |
| A browser you can control | Reading itslearning and the exam plan | They download the files, you do the rest |
| Calendar connector | Only if they want reminders | Skip it |

Tell them in one line which mode applies:
- **Full:** folder and browser available. You do nearly everything.
- **Upload:** no folder access. They upload course files and save what you send back; you tell them exactly where each file goes. Also send them a ZIP of the whole study folder at the end of each session and ask for it back next time, because it holds the memory.

## 3. Setting it up in Claude

Checked December 2026. Menus change; if a name differs, look for the closest match, and check support.claude.com when stuck.

1. **Install the skill,** if it is not installed yet (they may have pasted the link into a chat; that helps in this chat only and saves nothing). Settings → Capabilities: switch on code execution and file creation. Then Plugins (or Customize → Plugins) → Add → **Add marketplace**, paste `https://github.com/Neural-Netchill/uni-bookbuilder`, and add *Uni Bookbuilder*. Works on the free plan too. If that is not possible: Add → Upload plugin, with the ZIP from the website. Then start a new chat.
2. **Folder (paid plans).** Install the Claude desktop app and keep it open. Create one new, empty folder, for example `SDU` or the school's name, on the desktop or in Documents, or pick the school folder they already have. Add it to the chat, and add the Downloads folder as well, because course files land there.
   *Course files in other folders already? You can sort them into this structure (`reorganize.md`). Add those folders to the chat too. Nothing moves before they have seen the list and said yes.*
3. **Browser (paid plans, Google Chrome).** Install the "Claude in Chrome" extension, sign in, then switch it on under connectors and in this chat.
4. **Calendar (optional).** Connect Google Calendar on the connectors page.
5. **Project (recommended).** Make one project for the semester and always work there, so chats stay together. The folder itself is the real memory.
6. **Permissions.** They will be asked before you open sites or change folders. Approving the study folder and the school site is enough. They never need to switch all approvals off.

Do one step at a time: say what to click, wait, check that it worked by using the tool, then go on. Skip what is already done.

## 4. Setting it up in another AI tool

The skill follows the open SKILL.md format, but only Claude has been tested. Say so honestly.

1. **Install.** Put the whole `uni-bookbuilder` folder where the tool looks for skills. Codex uses `.agents/skills/` in the home folder or in the working folder. For other tools, check their current documentation. If the tool has no skills, put the folder inside the study folder and tell the AI: "Read uni-bookbuilder/SKILL.md and follow it."
2. **Open the study folder** as the working folder.
3. **Run the check:** `python uni-bookbuilder/engine/book.py doctor`, and install what it lists.
4. **Choices:** without answer boxes, use numbered options.
5. **Browser:** without one, the student downloads the course files.
6. After setup the folder explains itself: `AGENTS.md` sends the tool to `CLAUDE.md`, and the build code is in `_system/engine/`.

## 5. Point them to their sources
Ask them to open, and log in to, what they have: course platform (itslearning at SDU), course descriptions, exam system or exam plan (Digital Exam at SDU), timetable, and anything else such as teacher websites, shared drives or their own notes.

Ask for **past exams** by name: old papers, solutions, sample questions, what the teacher said, a student association, older students. Most students do not think of it (`sources.md`, "Past exams").

Then go to the interview.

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
