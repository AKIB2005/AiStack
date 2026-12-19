"""Adds an `origin` record (repo, path, commit, license, upstream name) to every
imported item in src/content/data/**.json by matching each item's content to
the upstream files it was ported from."""
import json, glob, os, re, subprocess, csv, sys, difflib
csv.field_size_limit(10**9)
S = '/tmp/claude-0/s/887855025087/scratchpad'
A = '/home/user/aistack'
SRC = f'{S}/src2'

def sha(repo_dir):
    try: return subprocess.check_output(['git','-C',repo_dir,'rev-parse','HEAD'],text=True).strip()
    except Exception: return None

def lic(pack):
    t = open(f'{A}/third-party/{pack}.LICENSE.txt').read()
    for name, key in [('MIT','MIT License'),('Apache-2.0','Apache License'),('CC0-1.0','CC0'),('CC0-1.0','Creative Commons Legal Code'),('MIT / Apache-2.0 / CC-BY-4.0','licensing transition')]:
        if key in t[:400]: return name
    return 'see third-party/'+pack+'.LICENSE.txt'

TOK = re.compile(r'[A-Za-z_][A-Za-z0-9_]{2,}')
def toks(s): return set(t.lower() for t in TOK.findall(s))
def jac(a,b): return len(a&b)/max(1,len(a|b))
def norm(s): return re.sub(r'[^a-z0-9]','',s.lower())

# pack -> (repo dir, list of candidate globs relative to repo, kind)
PACKS = {
 'fx':('magicuidesign_magicui',['apps/www/registry/magicui/*.tsx']),
 'motion':('ibelick_motion-primitives',['components/core/*.tsx']),
 'chat':('ibelick_prompt-kit',['components/prompt-kit/*.tsx']),
 'anim':('codse_animata',['animata/**/*.tsx']),
 'kits':('kokonut-labs_kokonutui',['components/kokonutui/**/*.tsx']),
 'studio':('nolly-studio_cult-ui',['apps/www/registry/default/ui/*.tsx']),
 'glow':('karthikmudunuri_eldoraui',['apps/www/registry/eldoraui/*.tsx']),
 'css':('uiverse-io_galaxy',['**/*.html']),
 'instructions':('github_awesome-copilot',['instructions/*.md']),
 'cursor':('PatrickJS_awesome-cursorrules',['rules/**/*.mdc','rules/**/.cursorrules','rules/**/*.md']),
 'subagents':('VoltAgent_awesome-claude-code-subagents',['categories/**/*.md']),
 'crew':('wshobson_agents',['plugins/*/agents/*.md']),
 'copilot-agents':('github_awesome-copilot',['agents/*.md','chatmodes/*.md']),
 'crew-skills':('wshobson_agents',['plugins/*/skills/*/SKILL.md']),
 'process':('obra_superpowers',['skills/*/SKILL.md']),
 'examples':('../as',['skills/*/SKILL.md']),
 'toolbox':('github_awesome-copilot',['skills/*/SKILL.md']),
}
REPO_URL = {p: open(f'{A}/third-party/{p}.LICENSE.txt').readline().split('Source:')[1].strip() for p in list(PACKS)+['library','mcp']}

def item_text(kind, pack, it):
    if kind=='components':
        if it.get('html') is not None: return it['html']+'\n'+it.get('cssCode','')
        p=f'{A}/src/registry/aistack/{pack}/{it["slug"]}.tsx'
        return open(p).read() if os.path.exists(p) else it.get('title','')
    return it.get('prompt') or it.get('content') or it.get('skillMd') or ''

def cand_name(path):
    b=os.path.basename(path)
    if b in ('SKILL.md',): return os.path.basename(os.path.dirname(path))
    return re.sub(r'(\.(agent|chatmode|instructions|prompt))?\.(tsx|md|mdc|html|cursorrules)$','',b) or os.path.basename(os.path.dirname(path))

stats={}
for f in sorted(glob.glob(f'{A}/src/content/data/*/*.json')):
    kind=f.split('/')[-2]; pack=os.path.basename(f)[:-5]
    items=json.load(open(f))
    if pack=='library':
        repo=f'{SRC}/f_awesome-chatgpt-prompts'
        rows=list(csv.DictReader(open(f'{repo}/prompts.csv',encoding='utf-8')))
        by_act={norm(r['act']):r['act'] for r in rows}
        prompts=[(r['act'],toks(r['prompt'])) for r in rows]
        commit=sha(repo); ok=0
        for it in items:
            act=by_act.get(norm(it['title']))
            if not act:
                t=toks(it['prompt']); best=max(prompts,key=lambda r: jac(t,r[1])); act=best[0] if jac(t,best[1])>0.5 else None
            it['origin']={'repo':REPO_URL['library'],'path':'prompts.csv','name':act,'commit':commit,'license':'CC0-1.0'}
            ok+= act is not None
        stats[pack]=(ok,len(items))
    elif pack=='directory':
        commit=sha(f'{SRC}/modelcontextprotocol_servers')
        for it in items:
            ref=it.get('url')
            it['origin']={'repo':REPO_URL['mcp'],'path':'README.md (server list, before commit 5914f61)' if it.get('category')!='reference' else f"src/{it['slug'].replace('-','')}",'name':it['title'],'url':ref,'commit':commit,'license':'CC-BY-4.0 (docs) / MIT'}
        stats[pack]=(len(items),len(items))
    elif pack in PACKS:
        rdir,globs=PACKS[pack]; repo=os.path.normpath(f'{SRC}/{rdir}')
        cands=[]
        for g in globs:
            for p in glob.glob(f'{repo}/{g}',recursive=True):
                if any(x in p for x in ('.stories.','node_modules','/example','-demo')): continue
                try: cands.append((os.path.relpath(p,repo),cand_name(p),toks(open(p,errors='ignore').read())))
                except Exception: pass
        commit=sha(repo); license=lic(pack); ok=0
        for it in items:
            t=toks(item_text(kind,pack,it)); s=norm(it['slug'])
            best=None;bs=0
            for rel,name,ct in cands:
                sc=jac(t,ct)+0.35*difflib.SequenceMatcher(None,s,norm(name)).ratio()
                if sc>bs: bs,best=sc,(rel,name)
            conf='high' if bs>0.75 else 'medium' if bs>0.5 else 'low'
            it['origin']={'repo':REPO_URL[pack],'path':best[0] if best else None,'name':best[1] if best else None,'commit':commit,'license':license,'match':conf}
            ok+= conf!='low'
        stats[pack]=(ok,len(items))
    else:
        print('no mapping for',pack); continue
    json.dump(items,open(f,'w'),indent=2,ensure_ascii=False); open(f,'a').write('\n')
# ui-kit (affectUI) by name
uk=f'{A}/src/content/data/ui-kit.json'; items=json.load(open(uk)); c=sha(f'{S}/af/affectui')
for it in items:
    sec={'Components':'components','Blocks':'blocks','Illustrations':'illustrations','Motion':'motion'}[it['section']]
    fn = f"{it['slug']}-clean.tsx" if it.get('classic') or os.path.exists(f"{S}/af/affectui/{sec}/{it['slug']}-clean.tsx") else f"{it['slug']}.tsx"
    it['origin']={'repo':'https://github.com/flohoeller/affectui','path':f'{sec}/{fn}','name':it['name'],'commit':c,'license':'MIT'}
json.dump(items,open(uk,'w'),indent=2,ensure_ascii=False); open(uk,'a').write('\n')
for k,(a,b) in stats.items(): print(f'{k:16} matched {a}/{b}')
