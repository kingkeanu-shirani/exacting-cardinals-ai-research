import sys, re
src = open(sys.argv[1], 'rb').read().decode('latin-1')
# start after setup
i = src.find('%%EndSetup')
body = src[i:] if i >= 0 else src
out = []
pos = 0
n = len(body)
buf = []
gap = ''
while pos < n:
    ch = body[pos]
    if ch == '%' and body.startswith('%%Page:', pos):
        j = body.find('\n', pos)
        buf.append('\n\n=== ' + body[pos:j] + ' ===\n')
        pos = j + 1
        gap = ''
        continue
    if ch == '(':
        # parse string with nesting and escapes
        depth = 1
        pos += 1
        s = []
        while pos < n and depth > 0:
            c = body[pos]
            if c == '\\':
                nxt = body[pos+1]
                if nxt in '0123456789':
                    m = re.match(r'[0-7]{1,3}', body[pos+1:pos+4])
                    code = int(m.group(0), 8)
                    s.append(chr(code) if 32 <= code < 127 else '?')
                    pos += 1 + len(m.group(0))
                    continue
                elif nxt == '\n':
                    pos += 2
                    continue
                else:
                    s.append(nxt)
                    pos += 2
                    continue
            if c == '(':
                depth += 1
            elif c == ')':
                depth -= 1
                if depth == 0:
                    pos += 1
                    break
            s.append(c)
            pos += 1
        # decide separator from gap
        g = gap.strip()
        sep = ''
        if re.search(r'\d', g):
            # numeric move: treat as space if big or line change
            nums = [int(x) for x in re.findall(r'-?\d+', g)]
            if any(abs(x) >= 9 for x in nums) or len(nums) >= 2:
                sep = ' '
        if 'y' in g or 'x' in g and len(g) > 3:
            sep = '\n' if re.search(r'\d+\s+\d+\s+[a-zA-Z]', g) else sep
        if re.search(r'\bF[a-zA-Z]\b', g) and not sep:
            sep = ' '
        buf.append(sep + ''.join(s))
        gap = ''
        continue
    gap += ch
    pos += 1
sys.stdout.write(''.join(buf))
