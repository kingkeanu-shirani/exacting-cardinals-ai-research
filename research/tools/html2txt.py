import sys, re, html
src = open(sys.argv[1], encoding='utf-8', errors='replace').read()
maths = []
def m(mo):
    a = re.search(r'alttext="([^"]*)"', mo.group(0))
    maths.append(html.unescape(a.group(1)) if a else '')
    return ' @@M%d@@ ' % (len(maths) - 1)
src = re.sub(r'<math\b.*?</math>', m, src, flags=re.S)
src = re.sub(r'<(script|style)\b.*?</\1>', ' ', src, flags=re.S)
src = re.sub(r'</(p|div|h\d|li|section|tr)>', '\n', src)
src = re.sub(r'<[^>]+>', '', src)
src = html.unescape(src)
src = re.sub(r'@@M(\d+)@@', lambda mo: '$' + maths[int(mo.group(1))] + '$', src)
src = re.sub(r'[ \t]+', ' ', src)
src = re.sub(r'\n\s*\n+', '\n\n', src)
open(sys.argv[2], 'w', encoding='utf-8').write(src)
print(sys.argv[2], len(src))
