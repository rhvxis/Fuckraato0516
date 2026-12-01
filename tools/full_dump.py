#!/usr/bin/env python3
"""
full_dump.py — one-pass total extraction of the NEON ESCAPE client.

Sweeps the deobfuscated sources and dumps everything into structured files:
  data/full-dump.json   — constants, quests, message types, RTDB paths,
                          localStorage keys, settings keys, anim states, ...
  data/maps/<id>.txt    — every map definition object, verbatim
  data/all-strings.txt  — every string literal in the client

Usage: python3 tools/full_dump.py
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src" / "js"
DATA = ROOT / "data"

FILES = ["chunk-AMMPKXSL.js", "chunk-MHM54P6O.js", "chunk-TNPEA43H.js",
         "admin-DLZV7EY5.js", "gachacine-FHCVKXZH.js", "dive-ZFHLNJKN.js",
         "config.js", "sw.js"]


def brace(src, start):
    depth = 0
    j = start
    while j < len(src):
        if src[j] == "{":
            depth += 1
        elif src[j] == "}":
            depth -= 1
            if depth == 0:
                return src[start:j + 1]
        j += 1
    return ""


def enclosing(src, pos):
    depth = 0
    i = pos
    while i >= 0:
        c = src[i]
        if c == "}":
            depth += 1
        elif c == "{":
            if depth == 0:
                return i
            depth -= 1
        i -= 1
    return -1


def main():
    texts = {fn: (SRC / fn).read_text(encoding="utf-8") for fn in FILES}
    mhm = texts["chunk-MHM54P6O.js"]
    tn = texts["chunk-TNPEA43H.js"]
    am = texts["chunk-AMMPKXSL.js"]
    dump = {}

    # --- named numeric constants (var blocks) -------------------------------
    consts = {}
    for m in re.finditer(r"\b([A-Za-z_$][\w$]*)=(\d+\.?\d*|\.\d+)(?=[,;\)])", mhm + tn):
        consts.setdefault(m.group(1), m.group(2))
    dump["numeric_constants_sample"] = dict(list(consts.items())[:400])
    dump["numeric_constants_count"] = len(consts)

    # --- quest / achievement definitions: mt('id','kind',n,{...}) -----------
    quests = []
    for m in re.finditer(r"mt\('([^']+)','([^']+)',(\d+),\{", mhm):
        obj = brace(mhm, m.end() - 1)
        quests.append({"id": m.group(1), "kind": m.group(2),
                       "target": int(m.group(3)), "def": obj[:300]})
    dump["quests"] = quests

    # --- reward ladders: Wt('kind',[[n,{...}],...]) --------------------------
    ladders = {}
    for m in re.finditer(r"Wt\('([^']+)',\[", mhm):
        seg = mhm[m.end():m.end() + 400]
        ladders[m.group(1)] = re.findall(r"\[\s*(\d+)\s*,", seg)
    dump["reward_ladders"] = ladders

    # --- net message types ----------------------------------------------------
    dump["net_message_types"] = sorted(set(re.findall(r"'t':'([a-z]{2,8})'", mhm)))

    # --- RTDB paths referenced -------------------------------------------------
    paths = set()
    for t in texts.values():
        paths.update(re.findall(r"'([a-zA-Z]+)/'", t))
        paths.update(re.findall(r"'([a-zA-Z]+/)'\+", t))
    dump["rtdb_path_segments"] = sorted(p.rstrip("/") for p in paths)

    # --- localStorage keys ------------------------------------------------------
    ls = set()
    for t in texts.values():
        ls.update(re.findall(r"localStorage\.(?:getItem|setItem|removeItem)\('([^']+)'", t))
        ls.update(re.findall(r"'((?:ne|neonEscape)\.[\w.*]+)'", t))
    dump["localstorage_keys"] = sorted(ls)

    # --- anim state enum ---------------------------------------------------------
    m = re.search(r"Object\.freeze\(\[((?:'[^']+',?)+)\]\)", mhm)
    dump["anim_states"] = re.findall(r"'([^']+)'", m.group(1)) if m else []

    # --- key bindings --------------------------------------------------------------
    kb = re.findall(r"\['([a-z0-9]+)','([^']+)','(Key\w+|ShiftLeft|Space|Mouse\d|Escape)'", mhm)
    dump["key_bindings"] = [{"action": a, "label": b, "code": c} for a, b, c in kb]

    # --- all maps: full geometry objects -------------------------------------------
    maps_dir = DATA / "maps"
    maps_dir.mkdir(exist_ok=True)
    map_index = []
    seen = set()
    for m in re.finditer(r"'hunterBox'", am):
        s = enclosing(am, m.start())
        if s < 0 or s in seen:
            continue
        seen.add(s)
        obj = brace(am, s)
        if len(obj) < 500:
            continue
        idm = re.search(r"'id':'([^']+)'", obj[:400]) or re.search(r"'name':'([^']+)'", obj[:400])
        mid = idm.group(1) if idm else f"map-{len(map_index)}"
        (maps_dir / f"{mid}.txt").write_text(obj, encoding="utf-8")
        map_index.append({"id": mid, "chars": len(obj),
                          "keys": re.findall(r"'([a-zA-Z]+)':", obj)[:20]})
    dump["maps"] = map_index

    # --- every string literal -------------------------------------------------------
    sys.path.insert(0, str(ROOT / "tools"))
    from neon_decrypt import tokenize
    allstr = set()
    for fn, t in texts.items():
        raw = (ROOT / "assets" / fn).read_text(encoding="utf-8") if (ROOT / "assets" / fn).exists() else t
        for kind, text in tokenize(raw):
            if kind == "str" and len(text) > 2:
                allstr.add(text[1:-1])
    (DATA / "all-strings.txt").write_text("\n".join(sorted(allstr)), encoding="utf-8")
    dump["string_literals_count"] = len(allstr)

    (DATA / "full-dump.json").write_text(
        json.dumps(dump, ensure_ascii=False, indent=1), encoding="utf-8")
    print("quests:", len(quests), "| ladders:", len(ladders),
          "| msg types:", len(dump["net_message_types"]),
          "| maps:", len(map_index), "| strings:", len(allstr),
          "| consts:", len(consts), "| ls keys:", len(dump["localstorage_keys"]))


if __name__ == "__main__":
    main()
