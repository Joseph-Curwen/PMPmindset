"""Cold-answer test helper.
  python3 scripts/cold-export.py export <out.json> <questions files...>   -> key-free copy
  python3 scripts/cold-export.py compare <answers.json ...>               -> compares with the keys
Answers file: [{"id": "...", "answer": "B" | "AD", "confidence": "high|medium|low", "also": "C" or null, "reason": "..."}]
"""
import json, sys, glob
L = 'ABCDE'
def allq():
    d = {}
    for f in sorted(glob.glob('content/questions*.json')):
        for q in json.load(open(f)): d[q['id']] = q
    return d
if sys.argv[1] == 'export':
    out = []
    for f in sys.argv[3:]:
        for q in json.load(open(f)):
            out.append({'id': q['id'], 'scenario': (q.get('case') or {}).get('text'), 'stem': q['stem'], 'options': {L[i]: o['text'] for i, o in enumerate(q['options'])}})
    json.dump(out, open(sys.argv[2], 'w'), indent=1, ensure_ascii=False); print(len(out), 'questions exported')
else:
    Q = allq(); n = ok = 0; rows = []
    for f in sys.argv[2:]:
        for a in json.load(open(f)):
            q = Q.get(a['id'])
            if not q: continue
            key = ''.join(L[i] for i, o in enumerate(q['options']) if o['correct']); ans = ''.join(sorted(a['answer'].replace(' ', '').replace(',', '').upper()))
            n += 1; ok += ans == key
            if ans != key or a.get('also'): rows.append((a['id'], ans, key, 'MISMATCH' if ans != key else 'ambiguous', a.get('confidence'), a.get('also'), a.get('reason', '')))
    print(f'{ok}/{n} match the key; {sum(r[3]=="MISMATCH" for r in rows)} mismatches; {sum(r[3]=="ambiguous" for r in rows)} matched but flagged a second defensible option')
    for r in rows: print(' | '.join(str(x) for x in r))
