#!/usr/bin/env python3
"""Build standalone Protomaps region extracts; publish only verified release assets."""
import hashlib, json, math, os, pathlib, re, subprocess, sys
SOURCE="https://build.protomaps.com/20261223.pmtiles"
LIMIT=1_800_000_000
ESTIMATE_LIMIT=1_650_000_000
ROOTS={
 "west-z11":[("western-europe","Запад Европы",11,(-25,34,0,72))],
 "central-z11":[("central-europe","Центр Европы",11,(0,34,20,72))],
 "east-z11":[("eastern-europe","Восток Европы",11,(20,34,40,72))],
 "urals-z11":[("european-russia","Восточная часть Европы и Урал",11,(40,34,60,72))],
 "atlantic-z12":[("atlantic-europe","Британия, Ирландия и запад Франции",12,(-11,44,2,60))],
 "france-benelux-z12":[("france-benelux","Франция и Бенилюкс",12,(-5,42,8,52))],
 "central-z12":[("central-europe","Германия, Альпы и Центральная Европа",12,(5,44,24,56))],
 "south-z12":[("southern-europe","Иберия, Италия и Балканы",12,(-10,35,29,44))],
 "east-z12":[("eastern-europe","Польша, Балтия, Беларусь и запад Украины",12,(20,44,42,57))],
 "north-z12":[("northern-europe","Скандинавия и Финляндия",12,(5,56,32,72))],
 "cities-west-z15":[("london","Лондон",15,(-0.55,51.25,0.35,51.75)),("paris","Париж",15,(1.95,48.65,2.77,49.12)),("berlin","Берлин",15,(13.05,52.30,13.80,52.75)),("madrid","Мадрид",15,(-3.95,40.20,-3.45,40.65))],
 "cities-east-z15":[("moscow","Москва",15,(37.15,55.40,38.05,56.00)),("saint-petersburg","Санкт-Петербург",15,(29.90,59.68,30.75,60.18)),("warsaw","Варшава",15,(20.75,52.05,21.35,52.43)),("kyiv","Киев",15,(30.18,50.22,30.85,50.67))]
}
def run(*a, capture=False):
    return subprocess.run(a,check=True,text=True,stdout=subprocess.PIPE if capture else None).stdout
def readgh(*a):
    return json.loads(run("gh",*a,capture=True))
def digest(path):
    with open(path,"rb") as f: return hashlib.file_digest(f,"sha256").hexdigest()
def release_info(tag):
    return readgh("release","view",tag,"--json","isDraft,assets")
def verify_entry(a,remote):
    return a["size"]==remote["size"] and remote.get("digest")=="sha256:"+a["sha256"] and remote.get("state")=="uploaded"
def upload(tag,path):
    name=path.name; sha=digest(path); size=path.stat().st_size
    existing=next((x for x in release_info(tag)["assets"] if x["name"]==name),None)
    if existing is None:
        run("gh","release","upload",tag,str(path))
        existing=next(x for x in release_info(tag)["assets"] if x["name"]==name)
    assert verify_entry({"size":size,"sha256":sha},existing), "Remote digest/size differ: "+name
    return size,sha
def estimate(cli,bbox,z):
    p=subprocess.run([cli,"extract",SOURCE,"estimate.pmtiles","--bbox="+bbox,"--maxzoom="+str(z),"--dry-run"],check=True,text=True,stdout=subprocess.PIPE,stderr=subprocess.STDOUT)
    print(p.stdout[-3000:],flush=True)
    m=re.search(r"archive size of\s+([0-9.]+)\s*([kMGT]?B)",p.stdout,re.I)
    if not m: raise ValueError("No dry-run archive size found")
    return float(m[1])*{"B":1,"KB":1000,"MB":1000000,"GB":1000000000,"TB":1000000000000}[m[2].upper()]
def split(box):
    w,s,e,n=box
    if (e-w)*math.cos(math.radians((s+n)/2)) > n-s:
        mid=(w+e)/2
        return [(w,s,mid,n),(mid,s,e,n)]
    mid=(s+n)/2
    return [(w,s,e,mid),(w,mid,e,n)]
def format_box(b): return ",".join(f"{v:.6f}" for v in b)
def build(cli,tag,slug,label,z,box,entries,part="",depth=0):
    assert depth<=6 and len(entries)<60, "Safety limit on automatic splitting"
    bbox=format_box(box)
    print("Planning",slug,z,bbox,flush=True)
    planned=estimate(cli,bbox,z)
    if planned>=ESTIMATE_LIMIT:
        for i,b in enumerate(split(box),1): build(cli,tag,slug,label,z,b,entries,part+str(i),depth+1)
        return
    filename=f"eu-{slug}-z{z}"+("-p"+part if part else "")+".pmtiles"
    f=pathlib.Path(filename)
    with open("extract.log","w") as log:
        proc=subprocess.run([cli,"extract",SOURCE,str(f),"--bbox="+bbox,"--maxzoom="+str(z),"--download-threads=4"],stdout=log,stderr=subprocess.STDOUT)
    with open("extract.log","rb") as log:
        log.seek(max(0,os.fstat(log.fileno()).st_size-2500)); print(log.read().decode(errors="replace"),flush=True)
    proc.check_returncode()
    if f.stat().st_size>=LIMIT:
        f.unlink()
        for i,b in enumerate(split(box),1): build(cli,tag,slug,label,z,b,entries,part+str(i),depth+1)
        return
    run(cli,"verify",str(f))
    h=json.loads(run(cli,"show",str(f),"--header-json",capture=True))
    m=json.loads(run(cli,"show",str(f),"--metadata",capture=True))
    assert h["tile_type"]=="mvt" and h["minzoom"]==0 and h["maxzoom"]==z,h
    assert {"roads","places","water"}<={x["id"] for x in m["vector_layers"]}
    size,sha=upload(tag,f)
    entries.append(dict(target="geopacks/"+filename,asset=filename,label=f"{label} · Z{z}"+(f" · часть {part}" if part else ""),size=size,sha256=sha,required=False,recommended=False,release=tag))
    print("VERIFIED",filename,size,sha,"BBOX",bbox,flush=True)
    f.unlink()
def build_group(group):
    tag="eu-"+group+"-2026-12"
    cli=str(pathlib.Path("pmtiles").resolve())
    try: info=release_info(tag)
    except subprocess.CalledProcessError:
        run("gh","release","create",tag,"--draft","--latest=false","--title","Atlas Sandbox — "+group,"--notes","Optional offline vector maps. Source: Protomaps / OpenStreetMap snapshot 2026-12-23. See GEOPACK-LICENSES.txt.")
        info=release_info(tag)
    if not info["isDraft"]:
        print("Already published; catalog validates asset digests.");return
    entries=[]
    for slug,label,z,box in ROOTS[group]: build(cli,tag,slug,label,z,box,entries)
    assert entries
    pathlib.Path("catalog-entries.json").write_text(json.dumps(entries,ensure_ascii=False,indent=2)+"\n")
    pathlib.Path("GEOPACK-LICENSES.txt").write_text("Atlas Sandbox — optional vector extracts\nSource: "+SOURCE+"\nSnapshot: 2026-12-23; go-pmtiles v1.31.2.\n© OpenStreetMap contributors: https://www.openstreetmap.org/copyright\nODbL 1.0: https://opendatacommons.org/licenses/odbl/1-0/\nProtomaps: https://protomaps.com/ ; Natural Earth: public domain.\nUnmodified source vector tiles; rectangles include surrounding land and sea.\nStandalone extracts include zooms 0 through the indicated maximum.\n")
    pathlib.Path("SHA256SUMS.txt").write_text("".join(a["sha256"]+"  "+a["asset"]+"\n" for a in entries))
    for f in ("catalog-entries.json","GEOPACK-LICENSES.txt","SHA256SUMS.txt"): upload(tag,pathlib.Path(f))
    run("gh","release","edit",tag,"--draft=false","--latest=false")
    assert not release_info(tag)["isDraft"]
    print("PUBLISHED",tag,len(entries),sum(x["size"] for x in entries),flush=True)
def finalize():
    run("gh","release","download","dev23","-p","atlas-release.json","-D",".")
    p=pathlib.Path("atlas-release.json");original=p.read_bytes()
    m=json.loads(original);assert m["tag"]=="dev23"
    assert readgh("release","view","--json","tagName")["tagName"]=="dev23"
    existing={a["target"]:a for a in m["files"]}
    complete=0;added=0;groups=[]
    for group in ROOTS:
        tag="eu-"+group+"-2026-12"
        try:
            info=release_info(tag)
            if info["isDraft"]: continue
        except subprocess.CalledProcessError: continue
        sub=pathlib.Path("catalogs")/group;sub.mkdir(parents=True,exist_ok=True)
        run("gh","release","download",tag,"-p","catalog-entries.json","-D",str(sub))
        entries=json.loads((sub/"catalog-entries.json").read_text())
        assert isinstance(entries,list) and entries
        remote={v["name"]:v for v in info["assets"]}
        for a in entries:
            assert a["release"]==tag and a["target"]=="geopacks/"+a["asset"] and a["required"] is False
            assert verify_entry(a,remote[a["asset"]])
            if a["target"] in existing: assert existing[a["target"]]==a
            else:
                m["files"].append(a);existing[a["target"]]=a;added+=1
        groups.append((group,len(entries),sum(a["size"] for a in entries)));complete+=1
    assert complete and len(m["files"])<=120
    if added:
        p.write_text(json.dumps(m,ensure_ascii=False,indent=2)+"\n")
        d=pathlib.Path("rollback");d.mkdir();(d/p.name).write_bytes(original)
        try:
            run("gh","release","upload","dev23",str(p),"--clobber")
            run("gh","release","download","dev23","-p",p.name,"-D","check")
            assert p.read_bytes()==(pathlib.Path("check")/p.name).read_bytes()
        except Exception:
            run("gh","release","upload","dev23",str(d/p.name),"--clobber");raise
    print("CATALOG VERIFIED",complete,"of",len(ROOTS),"groups;",added,"new packs",json.dumps(groups),flush=True)
    if complete!=len(ROOTS): sys.exit(2)
if __name__=="__main__":
    if sys.argv[1]=="finalize": finalize()
    else: build_group(sys.argv[1])
