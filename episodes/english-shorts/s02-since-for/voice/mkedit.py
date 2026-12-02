import json, sys
A, Cq = "englishshorts-s02-a1.json", "englishshorts-s02-c1.json"
l10 = sys.argv[1] if len(sys.argv) > 1 else "c1:9"
tk, ti = l10.split(":")
L = [("c1", Cq, 0, dict(maxpause=0.7, gap=0.45)), ("a1", A, 1, dict(maxpause=0.35, gap=0.55)), ("c1", Cq, 2, dict(maxpause=0.35, gap=0.3)),
     ("c1", Cq, 3, dict(maxpause=0.35, gap=0.3)), ("c1", Cq, 4, dict(maxpause=0.35, gap=0.4)), ("a1", A, 5, dict(maxpause=0.45, gap=0.45)),
     ("c1", Cq, 6, dict(maxpause=0.4, gap=0.45)), ("c1", Cq, 7, dict(maxpause=0.55, gap=0.45)), ("a1", A, 8, dict(maxpause=0.4, gap=0.4)),
     (tk, f"englishshorts-s02-{tk}.json", int(ti), dict(maxpause=0.35, gap=0.45)), ("c1", Cq, 10, dict(maxpause=0.6, gap=0.2))]
json.dump({"level": -19.0, "lead": 0.1, "lines": [dict(take=t, request=r, turn=i, **o) for t, r, i, o in L]}, open("edit.json", "w"), indent=1)
