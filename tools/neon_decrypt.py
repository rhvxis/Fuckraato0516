#!/usr/bin/env python3
"""
neon_decrypt.py — surface-obfuscation remover for the NEON ESCAPE client chunks.

The game's JS is not protected by a real obfuscator (no string-array decoder,
no control-flow flattening). The disguise is purely cosmetic:

  * numeric literals written in hex          0x3e8        -> 1000
  * property access in bracket notation      obj['name']  -> obj.name
  * string escapes                            '\\x20'      -> ' '
  * boolean idioms                            !0 / !1      -> true / false

This tool tokenizes the source (code / string / template / comment / regex),
applies the rewrites only where they are safe, and re-emits the code with
brace-based indentation so a human can actually read it.

Usage:
    python3 neon_decrypt.py <input.js> [output.js]
    python3 neon_decrypt.py --dir <in_dir> <out_dir>     # batch *.js

It is a readability aid for analysis, not a perfect decompiler: identifier
names were destroyed by the minifier and cannot be recovered.
"""

import re
import sys
from pathlib import Path

IDENT = re.compile(r"^[A-Za-z_$][A-Za-z0-9_$]*$")
HEXNUM = re.compile(r"0x[0-9a-fA-F]+")
REGEX_PREV = set("(=,:[!&|?{};+-*%<>^~")  # chars after which '/' starts a regex


def tokenize(src: str):
    """Yield (kind, text) segments. kind in code/str/tpl/comment/regex."""
    i, n = 0, len(src)
    buf = []
    prev_sig = ""  # last significant code char (for regex detection)

    def flush():
        nonlocal buf
        if buf:
            out = ("code", "".join(buf))
            buf = []
            return out
        return None

    while i < n:
        c = src[i]
        # comments
        if c == "/" and i + 1 < n and src[i + 1] == "/":
            seg = flush()
            if seg:
                yield seg
            j = src.find("\n", i)
            j = n if j < 0 else j
            yield ("comment", src[i:j])
            i = j
            continue
        if c == "/" and i + 1 < n and src[i + 1] == "*":
            seg = flush()
            if seg:
                yield seg
            j = src.find("*/", i + 2)
            j = n if j < 0 else j + 2
            yield ("comment", src[i:j])
            i = j
            continue
        # regex literal (heuristic)
        if c == "/" and (prev_sig == "" or prev_sig in REGEX_PREV):
            j = i + 1
            in_class = False
            while j < n:
                if src[j] == "\\":
                    j += 2
                    continue
                if src[j] == "[":
                    in_class = True
                elif src[j] == "]":
                    in_class = False
                elif src[j] == "/" and not in_class:
                    break
                elif src[j] == "\n":
                    break
                j += 1
            if j < n and src[j] == "/":
                seg = flush()
                if seg:
                    yield seg
                k = j + 1
                while k < n and src[k].isalpha():
                    k += 1
                yield ("regex", src[i:k])
                prev_sig = "/"
                i = k
                continue
        # strings
        if c in "'\"":
            seg = flush()
            if seg:
                yield seg
            j = i + 1
            while j < n:
                if src[j] == "\\":
                    j += 2
                    continue
                if src[j] == c or src[j] == "\n":
                    break
                j += 1
            j = min(j + 1, n)
            yield ("str", src[i:j])
            prev_sig = c
            i = j
            continue
        # template literals (kept verbatim except ${} code inside is left as-is;
        # good enough for readability of this codebase)
        if c == "`":
            seg = flush()
            if seg:
                yield seg
            j = i + 1
            depth = 0
            while j < n:
                if src[j] == "\\":
                    j += 2
                    continue
                if src[j] == "$" and j + 1 < n and src[j + 1] == "{":
                    depth += 1
                    j += 2
                    continue
                if src[j] == "}" and depth:
                    depth -= 1
                    j += 1
                    continue
                if src[j] == "`" and depth == 0:
                    break
                j += 1
            j = min(j + 1, n)
            yield ("tpl", src[i:j])
            prev_sig = "`"
            i = j
            continue
        buf.append(c)
        if not c.isspace():
            prev_sig = c
        i += 1
    seg = flush()
    if seg:
        yield seg


def decode_string(seg: str) -> str:
    """Decode \\xNN and \\uNNNN escapes inside a quoted string segment."""
    if len(seg) < 2:
        return seg
    q, body = seg[0], seg[1:-1] if seg[-1] == seg[0] else seg[1:]

    def unesc(m):
        val = m.group(1) if m.group(1) is not None else m.group(2)
        try:
            ch = chr(int(val, 16))
        except ValueError:
            return m.group(0)
        if ch in ("'", '"', "\\"):
            return "\\" + ch
        if ch == "\n":
            return "\\n"
        if ord(ch) < 0x20:
            return m.group(0)  # keep control escapes escaped
        return ch

    body = re.sub(r"\\x([0-9a-fA-F]{2})|\\u([0-9a-fA-F]{4})", unesc, body)
    return q + body + q


def rewrite_code(code: str) -> str:
    # hex -> decimal
    code = HEXNUM.sub(lambda m: str(int(m.group(0), 16)), code)
    # boolean idioms left by minifiers (keep a space after keywords: return!1)
    code = re.sub(r"([A-Za-z])!0(?![0-9])", r"\1 true", code)
    code = re.sub(r"([A-Za-z])!1(?![0-9])", r"\1 false", code)
    code = re.sub(r"!0(?![0-9])", "true", code)
    code = re.sub(r"!1(?![0-9])", "false", code)
    return code


def deobfuscate(src: str) -> str:
    parts = []  # (kind, text)
    for kind, text in tokenize(src):
        if kind == "code":
            parts.append((kind, rewrite_code(text)))
        elif kind == "str":
            parts.append((kind, decode_string(text)))
        else:
            parts.append((kind, text))

    # bracket -> dot, but ONLY for true member access:  expr['ident']
    # Array literals (['a','b']) and method definitions ({['m'](){}},
    # class{['m'](){}}) must stay bracketed or the syntax breaks.
    KEYWORDS = {"of", "in", "return", "typeof", "case", "new", "delete",
                "void", "instanceof", "yield", "await", "else", "do",
                "get", "set", "static", "async"}
    out = []
    i = 0
    while i < len(parts):
        kind, text = parts[i]
        if kind == "str" and out and out[-1][0] == "code":
            body = text[1:-1] if len(text) >= 2 else ""
            prev = out[-1][1].rstrip()
            if prev.endswith("[") and IDENT.match(body) and "\\" not in body:
                before = prev[:-1].rstrip()          # code before the '['
                last = before[-1] if before else ""
                word = re.search(r"[A-Za-z_$][A-Za-z0-9_$]*$", before)
                is_member = (
                    last in ")]\"'`" or last.isdigit()
                    or (last.isalnum() or last in "_$")
                    and not (word and word.group(0) in KEYWORDS)
                ) and last not in "}]"
                # the bracket must close immediately after this string,
                # otherwise it is a computed key like ['img'+x] — skip those
                closes_now = (
                    i + 1 < len(parts) and parts[i + 1][0] == "code"
                    and parts[i + 1][1].lstrip().startswith("]")
                )
                if is_member and closes_now:
                    out[-1] = ("code", prev[:-1] + "." + body)
                    nxt = parts[i + 1][1].lstrip()
                    parts[i + 1] = ("code", nxt[1:])
                    i += 1
                    continue
        out.append((kind, text))
        i += 1
    return "".join(t for _, t in out)


def beautify(src: str) -> str:
    """Light brace/semicolon indentation. Strings/templates/regex untouched."""
    segs = list(tokenize(src))
    lines, cur, depth = [], "", 0

    def emit():
        nonlocal cur
        if cur.strip():
            lines.append("  " * max(depth, 0) + cur.strip())
        cur = ""

    for kind, text in segs:
        if kind != "code":
            cur += text
            continue
        for ch in text:
            if ch == "{":
                cur += "{"
                emit()
                depth += 1
            elif ch == "}":
                emit()
                depth -= 1
                cur += "}"
            elif ch == ";":
                cur += ";"
                emit()
            else:
                cur += ch
    emit()
    return "\n".join(lines) + "\n"


def process(src: str) -> str:
    return beautify(deobfuscate(src))


def main(argv):
    if len(argv) >= 4 and argv[1] == "--dir":
        in_dir, out_dir = Path(argv[2]), Path(argv[3])
        out_dir.mkdir(parents=True, exist_ok=True)
        for f in sorted(in_dir.glob("*.js")):
            out = out_dir / f.name
            out.write_text(process(f.read_text(encoding="utf-8", errors="replace")),
                           encoding="utf-8")
            print(f"{f.name}: {f.stat().st_size} -> {out.stat().st_size}")
        return 0
    if len(argv) in (2, 3):
        src = Path(argv[1]).read_text(encoding="utf-8", errors="replace")
        result = process(src)
        if len(argv) == 3:
            Path(argv[2]).write_text(result, encoding="utf-8")
        else:
            sys.stdout.write(result)
        return 0
    print(__doc__)
    return 1


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
