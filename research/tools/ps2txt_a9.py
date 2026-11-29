#!/usr/bin/env python3
# Crude text extractor for dvips PostScript output with bitmap fonts.
# Reads the file purely as data; never executes anything.
import sys, re

def enc_ot1():
    m = {}
    greek = "ΓΔΘΛΞΠΣΥΦΨΩ"
    for i,ch in enumerate(greek): m[i]=ch
    m.update({11:"ff",12:"fi",13:"fl",14:"ffi",15:"ffl",16:"ı",17:"ȷ",18:"`",19:"´",20:"ˇ",21:"˘",22:"¯",23:"˚",24:"¸",25:"ß",26:"æ",27:"œ",28:"ø",29:"Æ",30:"Œ",31:"Ø",34:"”",39:"’",60:"¡",62:"¿",92:"“",94:"^",95:"˙",96:"‘",123:"–",124:"—",125:"˝",126:"~",127:"¨"})
    return m
def enc_mi():
    m = {}
    greek = "ΓΔΘΛΞΠΣΥΦΨΩ"
    for i,ch in enumerate(greek): m[i]=ch
    low = "αβγδεζηθικλμνξπρστυφχψω"
    for i,ch in enumerate(low): m[11+i]=ch
    m.update({34:"ε",35:"ϑ",36:"ϖ",37:"ϱ",38:"ς",39:"φ",40:"↼",41:"↽",42:"⇀",43:"⇁",46:"▷",47:"◁",58:".",59:",",60:"<",61:"/",62:">",63:"⋆",64:"∂",91:"♭",92:"♮",93:"♯",94:"⌣",95:"⌢",96:"ℓ",123:"ı",124:"ȷ",125:"℘",126:"→",127:"⁀"})
    for i in range(48,58): m[i]=chr(i)
    return m
def enc_sy():
    s = ["−","·","×","∗","÷","⋄","±","∓","⊕","⊖","⊗","⊘","⊙","○","∘","•","≍","≡","⊆","⊇","≤","≥","⪯","⪰","∼","≈","⊂","⊃","≪","≫","≺","≻","←","→","↑","↓","↔","↗","↘","≃","⇐","⇒","⇑","⇓","⇔","↖","↙","∝","′","∞","∈","∋","△","▽","̸","↦","∀","∃","¬","∅","ℜ","ℑ","⊤","⊥","ℵ"]
    m = {i:ch for i,ch in enumerate(s)}
    for i in range(65,91): m[i]=chr(i)  # calligraphic
    t = ["∪","∩","⊎","∧","∨","⊢","⊣","⌊","⌋","⌈","⌉","{","}","⟨","⟩","|","‖","↕","⇕","\\","≀","√","⨿","∇","∫","⊔","⊓","⊑","⊒","§","†","‡","¶","♣","♢","♡","♠"]
    for i,ch in enumerate(t): m[91+i]=ch
    return m
def enc_msam():
    m = {0x03:"□",0x04:"■",0x0D:"⊩",0x0F:"⊨",0x16:"↾",0x17:"⇂",0x36:"≤",0x3E:"≥",0x40:"⊏",0x41:"⊐",0x42:"⊳",0x43:"⊲",0x44:"⊵",0x45:"⊴",0x4D:"△",0x2C:"≜"}
    return m
def enc_msbm():
    m = {0x28:"⊊",0x29:"⊋",0x2A:"⊈",0x2B:"⊉",0x2D:"∤",0x30:"⊬",0x31:"⊮",0x32:"⊭",0x3F:"∅",0x40:"∄",0x72:"∖",0x02:"≰",0x03:"≱",0x35:"⋬",0x36:"⋪",0x08:"≨",0x0C:"⪇"}
    bb = {"R":"ℝ","N":"ℕ","Q":"ℚ","Z":"ℤ","C":"ℂ","P":"ℙ","H":"ℍ"}
    for i in range(65,91):
        c = chr(i); m[i] = bb.get(c, c)
    return m
def enc_ex():
    return {}
def enc_lasy():
    return {0x32:"□",0x33:"◇",0x31:"⋈"}

def family(fontname):
    fn = fontname.lower()
    if fn.startswith(("cmr","cmbx","cmti","cmss","cmsl","cmcsc","cmtt","cmb")): return "ot1"
    if fn.startswith("cmmi") or fn.startswith("cmmib"): return "mi"
    if fn.startswith("cmsy") or fn.startswith("cmbsy"): return "sy"
    if fn.startswith("msam"): return "msam"
    if fn.startswith("msbm"): return "msbm"
    if fn.startswith("cmex"): return "ex"
    if fn.startswith("lasy"): return "lasy"
    if fn.startswith("euf"): return "ot1"
    return "ot1"

ENC = {"ot1":enc_ot1(),"mi":enc_mi(),"sy":enc_sy(),"msam":enc_msam(),"msbm":enc_msbm(),"ex":enc_ex(),"lasy":enc_lasy()}

def decode(bs, fam):
    table = ENC[fam]
    out = []
    for b in bs:
        if b in table: out.append(table[b])
        elif 32 <= b < 127 and fam in ("ot1","mi"): out.append(chr(b))
        elif fam == "ex": out.append("")
        else: out.append("[%s:%d]" % (fam,b))
    return "".join(out)

def tokenize(data):
    i = 0; n = len(data)
    while i < n:
        c = data[i]
        if c in b" \t\r\n":
            i += 1; continue
        if c == ord("%"):
            j = data.find(b"\n", i)
            if j < 0: j = n
            yield ("comment", data[i:j]); i = j; continue
        if c == ord("("):
            depth = 1; i += 1; buf = bytearray()
            while i < n and depth > 0:
                ch = data[i]
                if ch == ord("\\"):
                    i += 1; e = data[i]
                    if chr(e) in "01234567":
                        j = i; v = 0; k = 0
                        while k < 3 and j < n and chr(data[j]) in "01234567":
                            v = v*8 + (data[j]-48); j += 1; k += 1
                        buf.append(v & 255); i = j; continue
                    mp = {ord("n"):10,ord("r"):13,ord("t"):9,ord("b"):8,ord("f"):12}
                    if e in mp: buf.append(mp[e])
                    elif e == 10: pass
                    else: buf.append(e)
                    i += 1; continue
                if ch == ord("("): depth += 1; buf.append(ch); i += 1; continue
                if ch == ord(")"):
                    depth -= 1
                    if depth == 0: i += 1; break
                    buf.append(ch); i += 1; continue
                buf.append(ch); i += 1
            yield ("str", bytes(buf)); continue
        if c == ord("<"):
            j = data.find(b">", i)
            if j < 0: j = n
            yield ("hex", data[i:j+1]); i = j+1; continue
        if c in b"[]{}":
            yield ("punct", bytes([c])); i += 1; continue
        j = i
        while j < n and data[j] not in b" \t\r\n()<>[]{}%":
            j += 1
        if j == i: j = i+1
        yield ("tok", data[i:j]); i = j

def main(path):
    data = open(path,"rb").read()
    fonts = {}
    for m in re.finditer(rb"%DVIPSBitmapFont: (\S+) (\S+) ", data):
        fonts[m.group(1).decode()] = family(m.group(2).decode())
    start = data.find(b"%%Page:")
    body = data[start:]
    out = []
    cur = "ot1"; pending = None; delta = 0; nums = []; lasty = None
    SP = 16
    def flush_str():
        nonlocal pending
        if pending is not None:
            out.append(decode(pending, cur)); pending = None
    for kind, val in tokenize(body):
        if kind == "comment":
            if val.startswith(b"%%Page:"):
                flush_str(); out.append("\n\n===== " + val.decode(errors="replace") + " =====\n")
            continue
        if kind == "str":
            flush_str(); pending = val; continue
        if kind == "tok":
            t = val.decode(errors="replace")
            if re.fullmatch(r"-?\d+(\.\d+)?", t):
                nums.append(float(t)); continue
            if t in fonts:
                flush_str(); cur = fonts[t]; nums = []; continue
            if t == "b":
                flush_str()
                if nums:
                    delta = nums[-1]
                    if delta > SP: out.append(" ")
                nums = []; continue
            if t in list("cdefghijk"):
                flush_str()
                mv = delta + ("cdefghijk".index(t) - 4)
                if mv > SP: out.append(" ")
                nums = []; continue
            if t in list("lmnoqrst"):
                flush_str(); nums = []; continue
            if t == "p":
                flush_str(); nums = []; continue
            if t == "w":
                flush_str()
                if nums and nums[-1] > SP: out.append(" ")
                nums = []; continue
            if t == "a":
                flush_str()
                if len(nums) >= 2:
                    y = nums[-1]
                    if lasty is None or abs(y - lasty) > 30: out.append("\n")
                    else: out.append(" ")
                    lasty = y
                nums = []; continue
            if t == "y":
                flush_str()
                if len(nums) >= 2:
                    y = nums[-1]
                    if lasty is None or abs(y - lasty) > 30: out.append("\n")
                    else: out.append(" ")
                    lasty = y
                nums = []; continue
            if t == "x":
                nums = []; continue
            if t in ("bop","eop"):
                flush_str(); nums = []; lasty = None; out.append("\n"); continue
            # other operators
            nums = []
            continue
    flush_str()
    sys.stdout.write("".join(out))

if __name__ == "__main__":
    main(sys.argv[1])
