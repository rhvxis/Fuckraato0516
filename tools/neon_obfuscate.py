#!/usr/bin/env python3
"""
neon_obfuscate.py — simulator of the NEON ESCAPE client's obfuscation pass.

Reverse-engineered pattern (measured on the shipped chunks, see
docs/obfuscation-spec.md):

  P4  true / false            ->  !0 / !1            (minifier idiom, applied first)
  P1  every integer literal   ->  lowercase hex      1000 -> 0x3e8, 0 -> 0x0
                                  (floats are left in decimal)
  P2  every member access     ->  bracket notation   obj.name -> obj['name']
                                  (65,373 occurrences, zero dot-access survivors)
  P3  inside string literals: ' ' -> \\x20, '"' -> \\x22, the escape \\n -> \\x0a
                                  (literal spaces in strings: 0 in the whole client)

Applying P4 before P1 reproduces the shipped `!0x0` / `!0x1` forms exactly.

This is the inverse of neon_decrypt.py and exists to prove the pattern model:
    decrypt(x) -> obfuscate(...) ~= x          (round-trip A, vs. the original)
    obfuscate(clean) -> decrypt(...) == clean  (round-trip B)

Usage:
    python3 neon_obfuscate.py <input.js> [output.js]
"""

import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from neon_decrypt import tokenize  # noqa: E402

IDENT = re.compile(r"[A-Za-z_$][A-Za-z0-9_$]*")


def obfuscate_code(code: str) -> str:
    # P4: booleans (word-boundary, not property names after '.')
    code = re.sub(r"(?<![\w$.])true(?![\w$])", "!0", code)
    code = re.sub(r"(?<![\w$.])false(?![\w$])", "!1", code)
    # P2: dot access -> bracket. Skip '...' spread and decimal points:
    # a convertible dot is a single '.' followed by an identifier, where the
    # previous char is not '.' or a digit.
    out = []
    i = 0
    while i < len(code):
        c = code[i]
        if c == "." and (i == 0 or code[i - 1] != ".") and (i + 1 >= len(code) or code[i + 1] != "."):
            m = IDENT.match(code, i + 1)
            if m:
                # skip only when the dot belongs to a numeric literal:
                # walk back over the word-char run ending at the dot; if the
                # run is all digits it is a number (1.toString), if it starts
                # with a letter/_/$ it is an identifier (g2.sea) -> convert.
                j = i - 1
                while j >= 0 and (code[j].isalnum() or code[j] in "_$"):
                    j -= 1
                run = code[j + 1:i]
                if not (run and run.isdigit()):
                    out.append("['" + m.group(0) + "']")
                    i = m.end()
                    continue
        out.append(c)
        i += 1
    code = "".join(out)
    # P1: integer literals -> hex (not floats, not identifier parts,
    # not the digits inside a bracket string — those are string segments,
    # already separated by the tokenizer)
    def to_hex(m):
        return "0x" + format(int(m.group(0)), "x")
    code = re.sub(r"(?<![\w$.])\d+(?![\w$.]|\.\d)", to_hex, code)
    return code


def obfuscate_string(seg: str) -> str:
    if len(seg) < 2:
        return seg
    q, body = seg[0], seg[1:-1]
    body = body.replace("\\n", "\\x0a")     # newline escape -> \x0a
    body = body.replace('"', "\\x22")       # double quote   -> \x22
    body = body.replace(" ", "\\x20")       # space          -> \x20
    return q + body + q


def obfuscate(src: str) -> str:
    parts = []
    for kind, text in tokenize(src):
        if kind == "code":
            parts.append(obfuscate_code(text))
        elif kind == "str":
            parts.append(obfuscate_string(text))
        else:
            parts.append(text)
    return "".join(parts)


def main(argv):
    if len(argv) in (2, 3):
        src = Path(argv[1]).read_text(encoding="utf-8", errors="replace")
        result = obfuscate(src)
        if len(argv) == 3:
            Path(argv[2]).write_text(result, encoding="utf-8")
        else:
            sys.stdout.write(result)
        return 0
    print(__doc__)
    return 1


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
