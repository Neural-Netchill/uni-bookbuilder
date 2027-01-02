# Explainer videos

A full video with moving drawings, a voice, subtitles, chapters and one question in the middle. It is one HTML file that opens in any browser, fits a wide screen and a phone, and needs no installation. A better voice and an MP4 file are possible extras.

**Contents:** When · Steps · The words · The pictures · The voice · Check and deliver · Long videos

## When
| They need | Make |
|---|---|
| One idea of a lesson to move | A short film inside the lesson (`lessons.md`), not a video |
| To understand a topic or a missed lecture from zero | A video of 4 to 10 minutes per topic |
| A whole lecture or course on video | A series, one topic per video, in the order of the book |

Say first that a long video takes a good part of their AI usage. Make the first two minutes, let them watch, and ask about voice, speed and drawing style before you make the rest. Write their answers in CLAUDE.md. Watching is not practising: end with the exercise or lesson to do next.

## Steps
```
python _system/engine/video.py new   "_system/books/S1 Autumn 2026 - <Course>" 1 "When does the truck earn money?"
python _system/engine/video.py check "_system/books/S1 Autumn 2026 - <Course>/video-1"
python _system/engine/video.py voice "_system/books/S1 Autumn 2026 - <Course>/video-1"
```
Look at `_system/engine/video/example/video.js` first: a finished minute. Then, in this order:
1. **Source.** Read the lecture and its chapter in the main book completely. List the three to five things someone must be able to do afterwards.
2. **Words.** Fill in `VIDEO` in `video.js`. Read `video.py script` aloud in your head and correct it until a newcomer can follow without pictures.
3. **Pictures.** One per line in `SHOT`, chapter by chapter, with `check` after each chapter.
4. **Voice,** last, because it must be made again when a word changes.

## The words
**The story of a good video**
1. `hook` A person with a concrete problem and a surprising question. No greeting, no list of contents, no definition.
2. `idea` The same thing in an everyday situation, then the idea in one sentence, then the course term for it.
3. `method` A worked example with small round numbers. One thing changes per line. Always say what a number means, not only how big it is.
4. `quiz` Repeat the numbers and let the viewer decide. The wrong options are mistakes that students really make, each with its reason.
5. `answer` The sum, and what it means for the person.
6. `exam` Which words in a question tell you to use this, and the trap.
7. `recap` The rule in one sentence, and back to the person from the start.

**Each line**
- One thought, at most 28 words, spoken language. About 150 words make a minute.
- Write numbers as they are spoken ("four thousand five hundred"); the picture shows 4,500.
- The course term every time, never a second word for the same thing. Explain it when it first appears.
- No "as you can see", no "remember that...", no jokes that need explaining. The fun comes from the situation.
- Facts come from the course. An invented person or firm is fine and is named in `credits`.

## The pictures
`SHOT.name = () => one(background, drawing)` or `two(background, left, right)`, each square 800 x 800. On a phone the two stand below each other. A third value `1` adds a floor for people.

| Tool | Draws |
|---|---|
| `person(x, {shirt, style, mood, talk, left, right})` | A person. Keep the same look for the same person |
| `bubble` `card` `text` `rect` `arrow` `bar` | Speech, a box with a title, words, shapes, an amount as a bar |
| `sum(y, ['60', 'price'], '−', ['35', 'cost'], '=', ['25', 'left'])` | A calculation that appears part by part |
| `coin` `tag` `paper` `box` `shop` `tick` `cross` `many` | Things. Draw a new one around (0, 0) at the bottom of `video.js` |
| `at` `show` `pop` `hide` `move` `num` | Place, let appear, jump in, disappear, change a number, count up |

Times are parts of the line: `show(.5, ...)` appears when half of it is spoken. So the picture fits every voice.

- The picture shows what the voice says at that moment, and appears on that word.
- At most eight words in a picture. The subtitle has the rest. No text smaller than 44.
- Something changes at least every ten seconds. Move what the idea moves: a pile shrinks, a bar grows, money goes from one person to another. Nothing moves for decoration.
- The same thing has the same colour and place in the whole video. Never show a meaning only by colour.
- Two pictures in a row look different: a person, then a sum, then a thing.

## The voice
| Way | Cost and installation | Use it when |
|---|---|---|
| **Browser reads aloud** (automatic) | Nothing. Any language that the computer has a voice for | Default. Edge and Chrome usually have the better voices; the viewer can choose one under the video |
| **Kokoro** (`voice`) | Free, one installation, about 120 MB. Runs on the computer; no text leaves it | A natural voice in English, Spanish, French, Italian, Portuguese, Hindi, Japanese or Chinese |
| **Own recording or another tool** (`voice --from <folder>`) | One sound file per line, named like the line. Needs ffmpeg | The student or a friend reads it, or a voice tool from `tools.md`, for example for Danish |

Kokoro: ask first, then `pip install kokoro-onnx` and `video.py voice <folder> --download`. Change it with `--voice af_heart --lang en-us --speed 0.95`; a wrong voice name shows the list. Let the student hear one line in two voices before you make a long video. You cannot hear the result yourself: say so, and ask them to listen to names and terms.

Another language: `lang: 'da-DK'` and `numbers: 'da-DK'` in `VIDEO`, and `ui: {play: '...', speed: '...'}` for the buttons. Never copy the voice of a real person without their permission.

## Check and deliver
`check` finds lines without a picture, text that is too small, overlaps or runs out of the picture, and, with Playwright, saves a picture of every line on both screens and presses Play. **Look at both overview pictures.** Then read the words three times as in `lessons.md`: as this student, as someone who needs slower steps, as the teacher.

```
python _system/engine/folder.py deliver . "<data>/out/<Course> Video 1 - <Title>.html" "S1 Autumn 2026/<Course>/Videos/<Course> Video 1 - <Title>.html"
```
**MP4** only if they ask, for example for the television: `video.py mp4 <folder>` needs a voice file, Playwright and ffmpeg, and has no quiz. If this app can publish private pages, publish the HTML too, so that it opens on the phone.

## Long videos
Do not make one file of an hour. Thirty minutes of lecture are four to six videos, each with its own question and recap; the next one starts with one sentence about the last. Keep people, colours and drawings in one place and copy them to each new `video.js`. After each video, ask one thing: too fast, too slow or right?
