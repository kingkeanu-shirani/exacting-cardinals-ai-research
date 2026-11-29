import sys, re, html
from html.parser import HTMLParser
class P(HTMLParser):
    def __init__(self):
        super().__init__()
        self.out=[]; self.skip=0; self.inmath=0
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        if tag in ('script','style','nav','header','footer'): self.skip+=1
        if tag=='math':
            self.inmath+=1
            alt=a.get('alttext')
            if alt: self.out.append(' '+alt+' ')
        if tag in ('p','div','br','h1','h2','h3','h4','h5','h6','li','tr','section'): self.out.append('\n')
    def handle_endtag(self, tag):
        if tag in ('script','style','nav','header','footer'): self.skip=max(0,self.skip-1)
        if tag=='math': self.inmath=max(0,self.inmath-1)
        if tag in ('p','div','h1','h2','h3','h4','h5','h6','li','tr','section'): self.out.append('\n')
    def handle_data(self, data):
        if self.skip or self.inmath: return
        self.out.append(data)
p=P()
p.feed(open(sys.argv[1],encoding='utf-8',errors='replace').read())
t=''.join(p.out)
t=re.sub(r'[ \t]+',' ',t)
t=re.sub(r'\n\s*\n+','\n\n',t)
open(sys.argv[2],'w',encoding='utf-8').write(t)
print(len(t))
