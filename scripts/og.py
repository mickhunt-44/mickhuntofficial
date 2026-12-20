"""Builds a 1200x630 link-preview image per main page into public/og/. Run: python3 scripts/og.py"""
import json, pathlib, html
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
PUB = ROOT / 'public'
offers = json.load(open('/tmp/offers.json')) if pathlib.Path('/tmp/offers.json').exists() else []

cards = [
  dict(name='speaking', kicker='Keynote speaker', a="Your people don't need another pep talk.", b='They need a standard.', img='img/stage-maroon-blazer.webp', pos='50% 18%'),
  dict(name='about', kicker='About Mick Hunt', a='I made a promise at', b='ten years old.', img='img/about-mick-black.webp', pos='50% 8%'),
  dict(name='programs', kicker='Work with Mick', a='Five doors.', b='One standard.', img='img/founder-office.webp', pos='72% 30%'),
  dict(name='podcast', kicker='Signal Award winner · 1M+ monthly listens', a='Mick', b='Unplugged.', img='img/podcast-cover.webp', pos='50% 50%', square=True),
  dict(name='book', kicker='USA TODAY bestseller · Wiley', a='How to Be a Good Leader', b="When You've Never Had One", img='img/book-cover.webp', pos='50% 50%', cover=True),
  dict(name='events', kicker='March 18 + 19, 2027 · Greenville, SC', a='Greenville', b='has pull.', img='img/gravity-still.webp', pos='50% 40%'),
  dict(name='ai-leadership', kicker='AI + Leadership', a='AI raised the floor.', b='Leaders set the ceiling.', img='img/ai-mick-studio.webp', pos='50% 30%'),
  dict(name='speaker-kit', kicker='For event organizers', a='Speaker', b='kit.', img='img/mick-blazer-sitting.webp', pos='50% 25%'),
]
for o in offers:
  cards.append(dict(name='program-' + o['slug'], kicker=o['name'], a=o['hook'], b=o['gold'], img=o['photo'].lstrip('/'), pos=o['pos']))

def page(c):
  fonts = (PUB / 'fonts').as_uri()
  img = (PUB / c['img']).as_uri()
  mono = (PUB / 'img/mh-monogram.png').as_uri()
  n = len(c['a']) + len(c['b'])
  size = 116 if n < 24 else 96 if n < 40 else 80 if n < 56 else 68
  if c.get('cover') or c.get('square'):
    w = 300 if c.get('cover') else 360
    pic = f'<div class="stage"><img class="obj" style="width:{w}px" src="{img}"></div>'
  else:
    pic = f'<div class="photo"><img src="{img}" style="object-position:{c["pos"]}"></div>'
  return f'''<!doctype html><html><head><style>
  @font-face{{font-family:Anton;src:url({fonts}/anton.woff2)}}
  @font-face{{font-family:Archivo;src:url({fonts}/archivo.woff2);font-weight:100 900}}
  *{{margin:0;box-sizing:border-box}}
  body{{width:1200px;height:630px;overflow:hidden;background:#0A0E1A;font-family:Archivo,sans-serif;position:relative}}
  .photo{{position:absolute;top:0;right:0;bottom:0;width:560px}}
  .photo img{{width:100%;height:100%;object-fit:cover}}
  .photo::after{{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#0A0E1A 0,rgba(10,14,26,.55) 22%,transparent 55%)}}
  .stage{{position:absolute;top:0;right:0;bottom:0;width:520px;display:grid;place-items:center;background:radial-gradient(360px 300px at 50% 50%,rgba(217,164,60,.22),transparent 70%)}}
  .obj{{height:auto;border-radius:8px;box-shadow:0 40px 70px -20px rgba(0,0,0,.95);transform:rotate(-3deg)}}
  .copy{{position:absolute;left:64px;top:64px;bottom:56px;width:620px;display:flex;flex-direction:column}}
  .k{{font-family:Anton;font-size:22px;letter-spacing:.02em;text-transform:uppercase;color:#D9A43C}}
  h1{{margin:auto 0;padding-bottom:10px;font-family:Anton;font-weight:400;font-size:{size}px;line-height:1.02;text-transform:uppercase;color:#FAFAF7}}
  h1 em{{font-style:normal;color:#D9A43C;display:block}}
  .foot{{margin-top:auto;display:flex;align-items:center;gap:18px}}
  .foot img{{height:58px}}
  .foot b{{font-family:Anton;font-weight:400;font-size:22px;color:#FAFAF7;letter-spacing:.02em}}
  .foot span{{font-size:16px;color:rgba(250,250,247,.55);margin-left:6px}}
  </style></head><body>{pic}
  <div class="copy"><div class="k">{html.escape(c["kicker"])}</div>
  <h1>{html.escape(c["a"])} <em>{html.escape(c["b"])}</em></h1>
  <div class="foot"><img src="{mono}"><b>MICK HUNT</b><span>mickhuntofficial.com</span></div></div>
  </body></html>'''

with sync_playwright() as p:
  b = p.chromium.launch()
  pg = b.new_page(viewport={'width': 1200, 'height': 630})
  for c in cards:
    f = pathlib.Path('/tmp/og-' + c['name'] + '.html'); f.write_text(page(c))
    pg.goto(f.as_uri()); pg.wait_for_timeout(250)
    pg.screenshot(path=str(PUB / 'og' / (c['name'] + '.jpg')), type='jpeg', quality=86)
    print(c['name'])
  b.close()
