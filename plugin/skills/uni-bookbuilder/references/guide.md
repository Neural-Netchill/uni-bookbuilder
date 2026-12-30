# First-time guide

For the first conversation only. Aim for a short, friendly walk-through; do not paste this file.

## 1. Say what they get (about 150 words)

Cover these points in your own words, in the student's language:
- Two books per course: the **main book** has everything, the **slim book** is for quick study. They can also take only one of them, or another version.
- Exam dates, rules, aids and old exams collected in one place per course.
- You are also their **personal teacher** before an exam: you study the old exams, make a plan, build interactive lessons one at a time, practise with them and bring back what went wrong.
- One folder that you name, sort and keep up to date. Files they already have can be sorted into it. Say the keyword ("update books") and you look for new material and add it.
- Colours: red titles, blue text, green links, black formulas. A yellow label marks everything that does not come from the teacher.
- The boxes for their own notes are left to them.
- You never take graded tests for them, type passwords, or delete files without asking.

Also say that what they type in the own-notes boxes is kept when a book is updated, and that they should not edit other parts of the book directly: they tell you, and you change it.

Then show the steps: **set up → interview → sample lecture → books → exam preparation**. Tell them that the first round for a full semester is long and uses a lot of their AI usage, so one course at a time is a good way to start.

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

Ask them to open, and log in to, whatever they have:
- the course platform (itslearning at SDU)
- the official course descriptions
- the exam system or exam plan (Digital Exam at SDU)
- the timetable
- **everything about past exams:** old papers, solutions, sample questions, what the teacher said about the exam, a student association or older students. Ask for this by name; most students do not think of it. Details in `sources.md`, "Past exams"
- anything else: teacher websites, shared drives, textbooks they own, their own notes

Then go to the interview.

## 6. After the first book: what they can say
Show this short list once, when the first book is ready. Use their own keyword.

| Say | You get |
|---|---|
| "update books" | New material found, filed and added |
| "when is my next exam?" | Dates, form and aids, with the source |
| "quiz me on lecture 3" | Questions one at a time, with feedback |
| "explain this like I'm new" | A simple version with an example |
| "plan my exam prep" | A table of what the exam asks, and a day-by-day plan |
| "make my first lesson" | An interactive lesson with films, guided exam questions and instant checks |
| "I finished lesson 1" | Your mistakes are read, and the next lesson repeats them |
| "what should I do today?" | Today's step from the plan |
| "here is an old exam" | It is filed, added to the plan and used for practice |
| "make the solutions shorter" | The rule is changed and remembered |
| "add my new courses" | The next semester set up beside this one |
| "sort my old folder" | Files they already have, sorted into the structure after a yes |
