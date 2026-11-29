import json,sys,os,time
base="/root/.claude/projects/-home-user-hi/dfbd3369-c8ab-51ec-a4a7-cb9d8d8d998c/subagents/workflows/"
man=json.load(open(sys.argv[1]))
now=time.time(); tot_run=0; tot_done=0; tot_fail=0
for r in man["runs"]:
    p=base+r["run"]; started={}; done={}; failed=set()
    try:
        for line in open(p+"/journal.jsonl"):
            try: d=json.loads(line)
            except Exception: continue
            t=d.get("type")
            if t=="started": started[d["agentId"]]=d.get("label")
            elif t=="result": done[d["agentId"]]=d.get("result")
            elif t=="failed": failed.add(d["agentId"])
    except FileNotFoundError: pass
    desc=[]
    for a,l in started.items():
        if a in done or a in failed: continue
        f=p+"/agent-"+a+".jsonl"
        try: st=os.stat(f); desc.append("%s(%dKB,%ds)"%(l,st.st_size//1024,int(now-st.st_mtime)))
        except Exception: desc.append(l+"(nofile)")
    tot_run+=len(desc); tot_done+=len(done); tot_fail+=len(failed)
    print(r["run"][-12:],"done:",[started[a] for a in done],"FAILED:",[started[a] for a in failed],"running:","; ".join(desc))
print("TOTAL running",tot_run,"done",tot_done,"failed",tot_fail)
