from pathlib import Path
import re
pages = {}
for name in 'index diensten kennismaken werk samenwerkingen sterre'.split():
    p = Path(name+'.html')
    assert p.exists(), p
    pages[name] = html = p.read_text(encoding='utf-8')
    assert 'href="https://calendar.app.google/5UFwvPpU2GDdFGL57"' in html and 'Plan een kennismaking' in html
assert pages['werk'].count('<figcaption>') == 9
assert pages['samenwerkingen'].count('<blockquote>') == 6
assert all('watch?v='+v in pages['sterre'] for v in ('gGsvK6bSEXs','ENE2miRGb_Q'))
assert pages['index'].count('class="photo"') == 5
assert pages['index'].count('class="review-card') == 6
assert pages['index'].count('class="service"') == 3
for html in pages.values():
    assert 'class="invitation"' in html
    for link in re.findall(r'(?:href|src)="([^":]+)"',html):
        file, _, anchor = link.partition('#')
        if file: assert Path(file).is_file(), link
        if anchor: assert f'id="{anchor}"' in (pages[Path(file).stem] if file else html), link
print('6 pages, booking, local links, 9 photos, 6 reviews and 2 vlogs OK')
assert all("https://funnelbricks.com" in h for h in pages.values())
assert all("site.js" in pages[p] for p in ("index","werk")), "slider pages need site.js"
assert all("class=\"pill\"" in h for h in pages.values()), "nav pill"

assert all("↗" not in h.replace("↗︎","") for h in pages.values()), "↗ needs U+FE0E so iOS draws a text arrow, not an emoji"

assert all(c.isprintable() or c.isspace() for c in Path("site.css").read_text(encoding="utf-8")), "control character in site.css"
