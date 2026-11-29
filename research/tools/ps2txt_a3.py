#!/usr/bin/env python3
# Crude text extractor for dvips PostScript output (treats the file purely as data).
import re, sys

OT1 = {0x00:'Γ',0x01:'Δ',0x02:'Θ',0x03:'Λ',0x04:'Ξ',0x05:'Π',0x06:'Σ',0x07:'Υ',0x08:'Φ',0x09:'Ψ',0x0A:'Ω',
       0x0B:'ff',0x0C:'fi',0x0D:'fl',0x0E:'ffi',0x0F:'ffl',0x10:'i',0x11:'j',0x12:'`',0x13:"'",0x14:'ˇ',0x15:'˘',
       0x16:'¯',0x17:'°',0x18:'¸',0x19:'ß',0x1A:'æ',0x1B:'œ',0x1C:'ø',0x1D:'Æ',0x1E:'Œ',0x1F:'Ø',
       0x22:'"',0x5C:'"',0x7B:'–',0x7C:'—',0x7D:'˝',0x7E:'~',0x7F:'¨',0x5E:'^',0x5F:'˙',0x3C:'¡',0x3E:'¿'}
CMMI = {0x0B:'α',0x0C:'β',0x0D:'γ',0x0E:'δ',0x0F:'ε',0x10:'ζ',0x11:'η',0x12:'θ',0x13:'ι',0x14:'κ',0x15:'λ',0x16:'μ',
        0x17:'ν',0x18:'ξ',0x19:'π',0x1A:'ρ',0x1B:'σ',0x1C:'τ',0x1D:'υ',0x1E:'φ',0x1F:'χ',0x20:'ψ',0x21:'ω',0x22:'ε',
        0x23:'ϑ',0x24:'ϖ',0x25:'ϱ',0x26:'ς',0x27:'ϕ',0x3A:'.',0x3B:',',0x3C:'<',0x3D:'/',0x3E:'>',0x3F:'⋆',0x40:'∂',
        0x00:'Γ',0x01:'Δ',0x02:'Θ',0x03:'Λ',0x04:'Ξ',0x05:'Π',0x06:'Σ',0x07:'Υ',0x08:'Φ',0x09:'Ψ',0x0A:'Ω',
        0x5B:'♭',0x5C:'♮',0x5D:'♯',0x60:'ℓ',0x7B:'ı',0x7C:'ȷ',0x7D:'℘',0x7E:'⃗',0x28:'↼',0x29:'↽',0x2A:'⇀',0x2B:'⇁',
        0x2E:'▷',0x2F:'◁'}
CMSY = {0x00:'−',0x01:'·',0x02:'×',0x03:'∗',0x04:'÷',0x05:'⋄',0x06:'±',0x07:'∓',0x08:'⊕',0x09:'⊖',0x0A:'⊗',0x0B:'⊘',
        0x0C:'⊙',0x0D:'○',0x0E:'∘',0x0F:'•',0x10:'≍',0x11:'≡',0x12:'⊆',0x13:'⊇',0x14:'≤',0x15:'≥',0x16:'⪯',0x17:'⪰',
        0x18:'∼',0x19:'≈',0x1A:'⊂',0x1B:'⊃',0x1C:'≪',0x1D:'≫',0x1E:'≺',0x1F:'≻',0x20:'←',0x21:'→',0x22:'↑',0x23:'↓',
        0x24:'↔',0x25:'↗',0x26:'↘',0x27:'≃',0x28:'⇐',0x29:'⇒',0x2A:'⇑',0x2B:'⇓',0x2C:'⇔',0x2D:'↖',0x2E:'↙',0x2F:'∝',
        0x30:'′',0x31:'∞',0x32:'∈',0x33:'∋',0x34:'△',0x35:'▽',0x36:'̸',0x37:'↦',0x38:'∀',0x39:'∃',0x3A:'¬',0x3B:'∅',
        0x3C:'ℜ',0x3D:'ℑ',0x3E:'⊤',0x3F:'⊥',0x40:'ℵ',0x5B:'∪',0x5C:'∩',0x5D:'⊎',0x5E:'∧',0x5F:'∨',0x60:'⊢',0x61:'⊣',
        0x62:'⌊',0x63:'⌋',0x64:'⌈',0x65:'⌉',0x66:'{',0x67:'}',0x68:'⟨',0x69:'⟩',0x6A:'|',0x6B:'‖',0x6C:'↕',0x6D:'⇕',
        0x6E:'\\',0x6F:'≀',0x70:'√',0x71:'⨿',0x72:'∇',0x73:'∫',0x74:'⊔',0x75:'⊓',0x76:'⊑',0x77:'⊒',0x78:'§',0x79:'†',
        0x7A:'‡',0x7B:'¶',0x7C:'♣',0x7D:'♢',0x7E:'♡',0x7F:'♠'}
MSAM = {0x16:'↾',0x03:'□',0x04:'■',0x1E:'⊲',0x1F:'⊳',0x45:'⊴',0x44:'⊵',0x6A:'⋔',0x51:'⊨'}
MSBM = {0x3F:'∅',0x28:'⊊',0x29:'⊋',0x24:'⊊',0x25:'⊋',0x2D:'∤',0x30:'⊬',0x32:'⊭',0x6E:'∖',0x16:'≁',0x7F:'↾'}
LASY = {0x32:'□',0x33:'◇',0x31:'⊳',0x30:'⊲',0x3B:'⇝',0x01:'⊲',0x03:'⊳'}

def fam(name):
    n = name.upper()
    for f in ('CMMI','CMSY','MSAM','MSBM','LASY','CMEX'):
        if n.startswith(f): return f
    return 'OT1'

def decode(bs, f):
    out = []
    for c in bs:
        if f == 'OT1':
            out.append(OT1.get(c, chr(c) if 32 <= c < 127 else '?'))
        elif f == 'CMMI':
            out.append(CMMI.get(c, chr(c) if 32 <= c < 127 else '?'))
        elif f == 'CMSY':
            if 0x41 <= c <= 0x5A: out.append(chr(c))  # calligraphic
            else: out.append(CMSY.get(c, '?'))
        elif f == 'MSAM':
            out.append(MSAM.get(c, '?'))
        elif f == 'MSBM':
            if 0x41 <= c <= 0x5A: out.append(chr(c))
            else: out.append(MSBM.get(c, '?'))
        elif f == 'LASY':
            out.append(LASY.get(c, '?'))
        else:
            out.append('?')
    return ''.join(out)

def main(path, thresh=6.0):
    data = open(path, 'rb').read()
    # font map
    fonts = {}
    setup_end = data.find(b'%%EndSetup')
    head = data[:setup_end].decode('latin-1')
    for m in re.finditer(r'/(F[A-Za-z0-9]+)\s[^/]*?/([A-Z]+[0-9]+)\s+rf', head, flags=re.S):
        fonts[m.group(1)] = m.group(2)
    body = data[setup_end:]
    i = 0; n = len(body)
    cur = 'OT1'; delta = 0.0
    out = []
    numstack = []
    pending = None
    def emit(s): out.append(s)
    while i < n:
        c = body[i]
        if c == 0x25:  # comment
            j = body.find(b'\n', i)
            if j < 0: j = n
            line = body[i:j].decode('latin-1')
            if line.startswith('%%Page:'):
                emit('\n\n=== ' + line.strip() + ' ===\n')
            i = j + 1; continue
        if c == 0x28:  # string
            depth = 1; j = i + 1; bs = bytearray()
            while j < n and depth > 0:
                d = body[j]
                if d == 0x5C:  # backslash
                    e = body[j+1]
                    if 0x30 <= e <= 0x37:
                        k = j + 1; val = 0; cnt = 0
                        while k < n and cnt < 3 and 0x30 <= body[k] <= 0x37:
                            val = val*8 + (body[k]-0x30); k += 1; cnt += 1
                        bs.append(val & 0xFF); j = k; continue
                    elif e == 0x0A:
                        j += 2; continue
                    else:
                        mp = {ord('n'):10, ord('r'):13, ord('t'):9, ord('b'):8, ord('f'):12}
                        bs.append(mp.get(e, e)); j += 2; continue
                elif d == 0x28:
                    depth += 1; bs.append(d)
                elif d == 0x29:
                    depth -= 1
                    if depth > 0: bs.append(d)
                elif d == 0x0A:
                    bs.append(d)
                else:
                    bs.append(d)
                j += 1
            s = decode(bytes([b for b in bs if b != 0x0A]), cur)
            emit(s)
            i = j; numstack = []
            continue
        # token
        m = re.compile(rb'[^\s()%]+').match(body, i)
        if not m:
            i += 1; continue
        tok = m.group(0).decode('latin-1'); i = m.end()
        if re.fullmatch(r'-?\d+(\.\d+)?', tok):
            numstack.append(float(tok)); continue
        if tok in fonts:
            cur = fam(fonts[tok]); numstack = []; continue
        if tok == 'b':
            if numstack:
                delta = numstack[-1]
            if delta >= thresh: emit(' ')
        elif tok in 'cdefghijk' and len(tok) == 1:
            adj = 'cdefghijk'.index(tok) - 4
            delta = delta + adj
            if delta >= thresh: emit(' ')
        elif tok in 'lmnoqrst' and len(tok) == 1:
            pass
        elif tok == 'w':
            if numstack and numstack[-1] >= thresh: emit(' ')
        elif tok == 'a' or tok == 'y':
            emit('\n')
        elif tok == 'p':
            pass
        numstack = []
    txt = ''.join(out)
    sys.stdout.write(txt)

if __name__ == '__main__':
    main(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 6.0)
