import json,sys,os,glob,re
P,R=sys.argv[1],sys.argv[2]
EMAIL=re.compile(r"[A-Za-z0-9._%+-]+@gmail\.com",re.I)
def scrub(s): return EMAIL.sub("[email removed]",s)
# 2. agent logs: assistant text + tool calls + short tool results, no system context
os.makedirs(R+"/agent-logs",exist_ok=True)
n=0
for f in sorted(glob.glob(P+"/subagents/**/agent-*.jsonl",recursive=True)):
    meta={}
    try: meta=json.load(open(f[:-6]+".meta.json"))
    except Exception: pass
    label=meta.get("description") or meta.get("label") or os.path.basename(f)[:-6]
    run=os.path.basename(os.path.dirname(f)); run="standalone" if run=="subagents" else run
    lines=["# %s\n\nrun: %s, agent file: %s\n"%(label,run,os.path.basename(f))]
    for ln in open(f,errors="replace"):
        try: d=json.loads(ln)
        except Exception: continue
        m=d.get("message") or {}; c=m.get("content") if isinstance(m,dict) else None
        if not isinstance(c,list): continue
        for b in c:
            if not isinstance(b,dict): continue
            k=b.get("type")
            if d.get("type")=="assistant" and k=="text" and b.get("text","").strip():
                lines.append("\n[agent] "+b["text"].strip()+"\n")
            elif d.get("type")=="assistant" and k=="tool_use":
                inp=json.dumps(b.get("input",{}),ensure_ascii=False)
                lines.append("\n[tool call: %s] %s\n"%(b.get("name"), inp if len(inp)<=4000 or b.get("name")=="StructuredOutput" else inp[:4000]+" …[truncated]"))
            elif d.get("type")=="user" and k=="tool_result":
                cc=b.get("content"); txt=cc if isinstance(cc,str) else " ".join(x.get("text","") for x in (cc or []) if isinstance(x,dict))
                txt=txt.strip().replace("\n"," ")
                lines.append("[tool result, first 300 chars] "+txt[:300]+("…" if len(txt)>300 else "")+"\n")
    os.makedirs(R+"/agent-logs/"+run,exist_ok=True)
    safe=re.sub(r"[^A-Za-z0-9._-]+","_",label)
    open(R+"/agent-logs/%s/%s__%s.md"%(run,safe,os.path.basename(f)[6:-6]),"w").write(scrub("".join(lines))); n+=1
print("agent logs written:",n)
