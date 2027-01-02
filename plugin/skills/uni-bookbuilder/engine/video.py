#!/usr/bin/env python3
"""video.py: full explainer videos with pictures, voice, subtitles and one question. How to write one: references/videos.md in the skill.

  new    DATA NUMBER "Title"      start DATA/video-NUMBER/video.js (DATA = _system/books/<semester> - <course>)
  check  VIDEO_DIR                look for gaps, pack, and take a picture of every line on a wide screen and a phone
  pack   VIDEO_DIR                one HTML file in DATA/out/ that opens in any browser. Without a voice file, the browser reads it aloud
  script VIDEO_DIR                the spoken lines as text, for recording them or for any voice tool
  voice  VIDEO_DIR [--voice bf_emma] [--lang en-gb] [--speed 1] [--download]   natural voice made on this computer with Kokoro (free)
  voice  VIDEO_DIR --from FOLDER  use recordings instead: one file per line, named like the line (hook1.mp3 or .wav)
  mp4    VIDEO_DIR [--fps 24]     a normal video file; needs a voice file, Playwright and ffmpeg
"""
import argparse, base64, json, os, re, shutil, struct, subprocess, sys, urllib.request, wave
from pathlib import Path
HERE = Path(__file__).resolve().parent; ENG = HERE / 'video'
sys.path.insert(0, str(HERE)); from book import node_env
MODELS = Path(os.environ.get('KOKORO_DIR') or Path.home() / '.cache' / 'uni-bookbuilder'); RATE = 24000
URL = 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/'; FILES = ['kokoro-v1.0.int8.onnx', 'voices-v1.0.bin']
def die(m): sys.exit('STOPPED: ' + m)
def node(*a, **k): return subprocess.run(['node', *map(str, a)], text=True, encoding='utf-8', errors='replace', env=node_env(), **k)
def folder(d):
    d = Path(d).resolve()
    if not (d / 'video.js').is_file(): die(f'no video.js in {d}')
    return d
def fields(d):
    r = node('-e', "const vm=require('vm'),fs=require('fs'),c=vm.createContext({});for(const f of process.argv.slice(1))vm.runInContext(fs.readFileSync(f,'utf8'),c);console.log(vm.runInContext('JSON.stringify(VIDEO)',c))", ENG / 'kit.js', d / 'video.js', capture_output=True)
    if r.returncode: die('video.js does not load\n' + r.stderr[-800:])
    return json.loads(r.stdout)
def new(a):
    data = Path(a.dir).resolve()
    if not (data / 'config.js').is_file(): die(f'no config.js in {data}; run folder.py add-course first')
    if not re.fullmatch(r'\d{1,2}', a.number): die('NUMBER must be 1, 2, 3 ...')
    course = node('-p', f'require({json.dumps((data / "config.js").as_posix())}).COURSE', capture_output=True).stdout.strip() or die('config.js has no COURSE')
    d = data / f'video-{int(a.number)}'
    if d.exists(): die(f'{d.name} already exists')
    d.mkdir(); q = lambda s: s.replace('\\', '\\\\').replace("'", "\\'")
    (d / 'video.js').write_text((HERE / 'starter' / 'video.js').read_text(encoding='utf-8').replace('@@COURSE@@', q(course)).replace('@@TITLE@@', q(a.title)), encoding='utf-8')
    print('created', d / 'video.js')
def sound(d, v):
    """the voice file, if it still fits the words"""
    f = d / 'cues.json'
    if not f.is_file(): return None
    c = json.loads(f.read_text(encoding='utf-8'))
    if c['words'] != [[l[0], l[2]] for l in v['lines']]: print('look at    the words changed after the voice was made: run "voice" again. Until then the browser reads them aloud'); return None
    return c
def pack(d):
    d = folder(d); v = fields(d); c = sound(d, v); uri = lambda p, t: f'data:{t};base64,' + base64.b64encode(p.read_bytes()).decode()
    audio = 'null'
    if c: p = d / c['file']; audio = json.dumps({'src': uri(p, 'audio/mpeg' if p.suffix == '.mp3' else 'audio/wav'), 'length': c['length'], 'cues': c['cues']})
    js = '\n'.join([(ENG / 'kit.js').read_text(encoding='utf-8'), (d / 'video.js').read_text(encoding='utf-8'), f'const AUDIO={audio};', (ENG / 'player.js').read_text(encoding='utf-8')])
    html = (ENG / 'index.html').read_text(encoding='utf-8').replace('{{TITLE}}', v['title'].replace('&', '&amp;').replace('<', '&lt;')).replace('{{FONT}}', uri(HERE / 'lesson' / 'archivo.woff2', 'font/woff2')).replace('{{SCRIPTS}}', re.sub(r'</(script)', r'<\\/\1', js, flags=re.I))
    out = d.parent / 'out'; out.mkdir(exist_ok=True); n = re.search(r'(\d+)$', d.name); safe = lambda s: re.sub(r'[<>:"/\\|?*]', '_', s).strip().rstrip('.')
    dst = out / f"{safe(v['course'])} Video {n[1] if n else ''} - {safe(v['title'])}.html".replace('  ', ' '); dst.write_text(html, encoding='utf-8')
    print(f'ready: {dst} ({dst.stat().st_size // 1024} KB, voice: {c["voice"] if c else "the browser reads aloud"})'); return dst
def check(a):
    d = folder(a.dir)
    if node(ENG / 'check.js', 'content', d).returncode: sys.exit(1)
    dst = pack(d); pics = d.parent / 'out' / f'{d.name}-pictures'; pics.mkdir(exist_ok=True)
    r = node(ENG / 'check.js', 'shots', dst, pics).returncode
    if r == 3: return
    for kind in ('wide', 'phone'):
        s = subprocess.run([sys.executable, HERE / 'sheet.py', pics / f'all-{kind}.png', *sorted(pics.glob(kind + '-*.png'))], capture_output=True, text=True)
        if not s.returncode: print('look at', pics / f'all-{kind}.png')
    if r: sys.exit(1)
def script(a):
    v = fields(folder(a.dir)); last = None
    for i, c, t in v['lines']:
        if c != last: print(f'\n# {dict(v["chapters"])[c]}'); last = c
        print(f'[{i}] {t}')
def read_wav(p):
    with wave.open(str(p)) as w: return w.readframes(w.getnframes())
def trim(b):
    """cut silence at both ends, keep a little"""
    n = len(b) // 2; x = struct.unpack(f'<{n}h', b[:n * 2]); loud = [i for i in range(0, n, 50) if abs(x[i]) > 250]
    return b if not loud else b[max(0, loud[0] - 1200) * 2:min(n, loud[-1] + 2400) * 2]
def voice(a):
    d = folder(a.dir); v = fields(d); ff = shutil.which('ffmpeg'); clips = []
    if a.source:
        if not ff: die('recordings need ffmpeg (ffmpeg.org)')
        src = Path(a.source); tmp = d / 'voice-parts'; tmp.mkdir(exist_ok=True)
        for i, _, t in v['lines']:
            f = next((src / (i + e) for e in ('.mp3', '.wav', '.m4a', '.ogg') if (src / (i + e)).is_file()), None) or die(f'no recording for line {i} in {src}')
            subprocess.run([ff, '-y', '-loglevel', 'error', '-i', str(f), '-ac', '1', '-ar', str(RATE), '-sample_fmt', 's16', str(tmp / (i + '.wav'))], check=True); clips.append(read_wav(tmp / (i + '.wav')))
        name = 'recording'
    else:
        try: from kokoro_onnx import Kokoro
        except ImportError: die('Kokoro is not installed. With the student\'s OK: pip install kokoro-onnx, then run this again with --download. Or skip it: the browser reads the video aloud')
        miss = [f for f in FILES if not (MODELS / f).is_file()]
        if miss and not a.download: die(f'the voice files are not here yet (about 120 MB, once, from {URL}). Ask the student, then add --download')
        MODELS.mkdir(parents=True, exist_ok=True)
        for f in miss: print('downloading', f); urllib.request.urlretrieve(URL + f, MODELS / (f + '.part')); os.replace(MODELS / (f + '.part'), MODELS / f)
        k = Kokoro(str(MODELS / FILES[0]), str(MODELS / FILES[1]))
        if a.voice not in k.get_voices(): die('voices: ' + ', '.join(k.get_voices()))
        for i, _, t in v['lines']:
            x, sr = k.create(t, voice=a.voice, speed=a.speed, lang=a.lang)
            if sr != RATE: die(f'unexpected sample rate {sr}')
            clips.append(b''.join(struct.pack('<h', int(max(-1, min(1, float(y))) * 32767)) for y in x))
        name = 'Kokoro ' + a.voice
    sil = lambda s: b'\0\0' * int(s * RATE); buf = bytearray(sil(.4)); cues = {}; last = None
    for (i, c, t), clip in zip(v['lines'], clips):
        if last and c != last: buf += sil(.6)
        last = c; clip = trim(clip); s = len(buf) / 2 / RATE; buf += clip; cues[i] = [round(s, 3), round(len(buf) / 2 / RATE, 3)]; buf += sil(.3)
    buf += sil(1); wav = d / 'voice.wav'
    with wave.open(str(wav), 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(RATE); w.writeframes(bytes(buf))
    f = 'voice.wav'
    if ff and not subprocess.run([ff, '-y', '-loglevel', 'error', '-i', str(wav), '-b:a', '64k', str(d / 'voice.mp3')]).returncode: f = 'voice.mp3'
    (d / 'cues.json').write_text(json.dumps({'file': f, 'voice': name, 'length': round(len(buf) / 2 / RATE, 3), 'cues': cues, 'words': [[l[0], l[2]] for l in v['lines']]}, ensure_ascii=False), encoding='utf-8')
    print(f'voice: {name}, {len(buf) / 2 / RATE:.0f} seconds. Now run check again, and listen to difficult words and numbers')
def mp4(a):
    d = folder(a.dir); c = sound(d, fields(d)) or die('an MP4 needs a voice file: run "voice" first')
    if not shutil.which('ffmpeg'): die('ffmpeg is missing (ffmpeg.org)')
    h = pack(d); out = h.with_suffix('.mp4'); r = node(ENG / 'check.js', 'mp4', h, d / c['file'], out, a.fps)
    print(f'ready: {out}' if not r.returncode else 'STOPPED: no MP4 made'); sys.exit(1 if r.returncode else 0)
def main():
    for s in (sys.stdout, sys.stderr):
        if hasattr(s, 'reconfigure'): s.reconfigure(encoding='utf-8', line_buffering=True)
    if not shutil.which('node'): die('Node.js is missing (nodejs.org)')
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); sub = p.add_subparsers(dest='cmd', required=True)
    for n, f in [('new', new), ('check', check), ('pack', lambda a: pack(a.dir)), ('script', script), ('voice', voice), ('mp4', mp4)]:
        q = sub.add_parser(n); q.set_defaults(fn=f); q.add_argument('dir')
        if n == 'new': q.add_argument('number'); q.add_argument('title')
        if n == 'voice':
            q.add_argument('--voice', default='bf_emma'); q.add_argument('--lang', default='en-gb'); q.add_argument('--speed', type=float, default=1.0); q.add_argument('--download', action='store_true'); q.add_argument('--from', dest='source')
        if n == 'mp4': q.add_argument('--fps', type=int, default=24)
    a = p.parse_args(); a.fn(a)
if __name__ == '__main__': main()
