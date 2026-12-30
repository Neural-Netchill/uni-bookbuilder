# Reorganizing folders the student already has

For a student with course files spread over existing folders, now or later ("sort my folder", "clean this up"). `engine/reorganize.py` does the moving, so that nothing gets lost and everything can be put back.

## 1. Choose the way, with choices
| Choice | What happens | Best when |
|---|---|---|
| **Copy into the study folder** (recommended when the files are in several places) | The originals stay; a sorted copy goes into the new folder | Files in several folders, or an unsure student |
| **Reorganize in place** | The existing folder becomes the study folder; files move and get new names | One school folder they already use |
| **Leave the old files** | Start empty, only new material | Old files no longer matter |

Ask before an in-place move:
- **Is the folder shared, or synced with others** (OneDrive, Google Drive, Teams)? Then moving files moves them for everyone: copy instead.
- **Do other files link to these files?** Shortcuts, linked spreadsheets and notes with file links stop working after a move.
- **What must stay untouched?** Private folders, own projects, hobby files.
Files that exist only in the cloud are downloaded when they are read: say so when there are many. Everything must be closed in Word, Excel and PowerPoint.

## 2. Scan
```
python engine/reorganize.py scan "<Study folder>"                              in place
python engine/reorganize.py scan "<Study folder>" --from "<existing folder>"   copy; repeat all steps per folder
```
It lists every file with size, date and duplicates in `_system/reorganize/plan.csv`. Hidden folders and program projects are left alone. Scan only the folder with course files, never a whole drive, home folder or all of Downloads.

## 3. Fill in the plan
For every row: `action` (`move` or `leave`; `?` = not decided), `new` (full path inside the study folder, with the names from `folder.md`), `date` (when the lecture was held, YYYY-MM-DD) and a short `note` if something is unclear.
- Find out what a file is from its name, its folder and, if needed, its first page. Take lecture numbers and dates from the course plan, not from the file date.
- **Not sure? Ask,** grouped into a few choices ("these 6 files look like Statistics: right?"), never file by file. Still unclear: `leave`.
- **Duplicates and earlier versions:** propose the newest one for the course folder and `_system/archive/Earlier versions/` for the others. You never delete one.
- Private or unrelated files: `leave`. Do not open them.
- Finished courses: their own semester folder, the same structure. Books are only made if the student wants them.
- Summaries or books they made before: `Extra material`, with their own name.
- Their own CLAUDE.md, AGENTS.md, STATUS.md or INDEX.md at the top level: give it another place, because the system needs those names. Tell them.

Write the file with a short script (csv module), not by hand: names contain commas.

## 4. Show, then wait for a yes
```
python engine/reorganize.py preview "<Study folder>"
```
It stops on clashes, forbidden names and paths that are too long, and writes `Old to new list.md`. Give the student that list with a short summary: how many files per course, what stays, what you were unsure about. Change what they want, and preview again. **No yes, no move.**

## 5. Move
```
python engine/reorganize.py apply "<Study folder>" --student-agreed
```
It makes a backup ZIP in `_system/backups/`, moves or copies, compares every file with the scan, registers it, and removes folders the move left empty. If one step fails, everything goes back. Not enough room for the backup: ask; `--no-backup` only after a yes to exactly that.

Then `folder.py init`, `add-course` for each course, and `index`. Fill in the guide files as after any setup. Books made with this method before: see `folder.md`.

**Regrets?** `reorganize.py undo "<Study folder>"` puts the files of the last move back. Copies leave the originals where they were, so there is nothing to undo.

## 6. Report
Files per course, what was left alone and why, duplicates, open questions, and where the backup is. Offer the first book, or an "update books" round to fill gaps such as missing lectures.

## Without a shell or folder access
Make the same old-to-new list by hand, get the yes, and move with the tools you have, one course at a time, checking each one. In upload mode: ask for a ZIP of the old folder, run the steps on it with `--from`, and send back the finished study folder.
