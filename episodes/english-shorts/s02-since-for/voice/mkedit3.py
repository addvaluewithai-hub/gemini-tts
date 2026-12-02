import json, sys
# per line: take:turn (take files englishshorts-s02v3-<take>.json); override with argv like 1=e1:0
P = {1: "a1:0", 2: "a1:1", 3: "c1:2", 4: "c1:3", 5: "c1:4", 6: "c1:5", 7: "a1:6", 8: "a1:7", 9: "c1:8", 10: "a1:9", 11: "c1:10", 12: "c1:11", 13: "a1:12"}
GAP = {1: 0.5, 2: 0.55, 3: 0.35, 4: 0.35, 5: 0.35, 6: 0.45, 7: 0.4, 8: 0.45, 9: 0.45, 10: 0.45, 11: 0.4, 12: 0.45, 13: 0.2}
for a in sys.argv[1:]: k, v = a.split("="); P[int(k)] = v
lines = []
for n in range(1, 14):
    tk, ti = P[n].split(":")
    lines.append(dict(take=tk, request=f"englishshorts-s02v3-{tk}.json", turn=int(ti), maxpause=0.4 if n not in (8, 9) else 0.5, gap=GAP[n]))
json.dump({"level": -19.0, "lead": 0.1, "lines": lines}, open("edit.json", "w"), indent=1)
