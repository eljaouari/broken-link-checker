# Prints the width of each homepage H1 in em (DM Sans 700, letter-spacing -.035em),
# at opsz 14 and 28, plus 2 %: copy the result into H1W in build.mjs. Needs: pip install fonttools brotli
import re
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
FONT = 'src/static/assets/dm-sans-latin.woff2'
for lang in ['en', 'es', 'fr', 'de', 'pt']:
    h1 = re.search(r"h1: '([^']*)'", open(f'src/i18n/{lang}.mjs', encoding='utf-8').read()).group(1)
    out = []
    for opsz in (14, 28):
        f = instantiateVariableFont(TTFont(FONT), {'opsz': opsz, 'wght': 700})
        cmap, hmtx, upm = f.getBestCmap(), f['hmtx'], f['head'].unitsPerEm
        out.append(round((sum(hmtx[cmap[ord(c)]][0] for c in h1) / upm - .035 * len(h1)) * 1.02, 2))
    print(f'{lang}: {out},')
