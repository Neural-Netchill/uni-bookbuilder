# Optional outside tools

Everything in this skill works without them. Suggest one only when it solves something the student asked for, one at a time: what it does, what it costs, what leaves their computer, and the recommended choice first. Install or sign up only after a yes; accounts and payments are always theirs.

Checked on 2 January 2027. Prices and terms change: open the tool's own page before you recommend it.

**First question: does course material leave the computer?** With an online service it does. Slides and old exams belong to the teacher or school, so ask the student to check the rules, and prefer a tool that runs on the computer. Text that you wrote yourself, without names, is less delicate.

## Voices
| Tool | Runs | Free? | Good to know |
|---|---|---|---|
| The browser's own voices | On the computer, some online | Yes | Built in. Windows and macOS let you add voices in the language settings |
| [Kokoro](https://github.com/thewh1teagle/kokoro-onnx) | On the computer | Yes, Apache 2.0 model | **Recommended.** Works with `video.py voice`. No Danish or German. Other websites named "Kokoro" are not official |
| [Piper](https://github.com/OHF-Voice/piper1-gpl) | On the computer | Yes, GPL program; each voice has its own licence | Many languages, sounds more like a machine. [Danish voice "talesyntese"](https://huggingface.co/rhasspy/piper-voices/blob/main/da/da_DK/talesyntese/medium/MODEL_CARD): CC0 |
| [ElevenLabs](https://elevenlabs.io/pricing) | Online | 10,000 credits a month | Very natural, many languages. The free plan is for private use and asks for credit when you publish |

Any tool that saves one sound file per line works: `video.py script` prints the lines, `video.py voice --from <folder>` puts them in.

## Pictures and animation
| Tool | For | Licence |
|---|---|---|
| The drawing kit in `engine/video/kit.js` | People, things, sums, bars | Part of this skill. **Start here** |
| [Open Peeps](https://openpeeps.com) | Hand-drawn people | CC0, no credit needed |
| [LottieFiles](https://lottiefiles.com) | Ready-made animations | Read the licence of each one |
| [Wikimedia Commons](https://commons.wikimedia.org) | Photos, maps, diagrams | Different per file: copy author and licence into the credits |
| [draw.io](https://www.drawio.com) | Diagrams the student wants to edit | Free |
| [Remotion](https://www.remotion.dev) | Videos made with code, for students who program | Free for one person and small teams |

Use one drawing style per video. A picture that only decorates is left out.

## Video, and more
| Tool | For | Note |
|---|---|---|
| [ffmpeg](https://ffmpeg.org) | MP4 files, own recordings | Free, on the computer |
| [Playwright](https://playwright.dev) | The automatic look at lessons and videos | Free, on the computer |
| [NotebookLM](https://support.google.com/notebooklm/answer/16213268) | A quick spoken or video overview of a source | Online, free with limits (100 notebooks, 50 sources each). You upload the source, and nobody checked what it says |
| [Anki](https://apps.ankiweb.net) | Repeating definitions on the phone | Free on computers and Android. Make a text file: question, tab, answer |
| [LibreOffice](https://www.libreoffice.org) | PDF of books and aids | Free, on the computer |
