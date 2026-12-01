// Decoder v2 for the 2026-12-01 08:22 build's packer (chunk-KXRN6QC6 / TNPEA43H).
// AST-based: finds `const [$$a, $$b, ...] = (decoderFn)(blob, K, n)`, evaluates the
// call, maps each $$name to its decoded string, and substitutes literals back.
// Usage: node decode2.js <in.js> <out.js>
'use strict';
const fs = require('fs');
const vm = require('vm');
const acorn = require('/home/hatch/workspace/dotopia-re/tools/node_modules/acorn');

const [inPath, outPath] = process.argv.slice(2);
const src = fs.readFileSync(inPath, 'utf8');
const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'module' });

// find the variable declaration whose id is an ArrayPattern of $$ names
let decl = null;
(function walk(node) {
  if (!node || typeof node.type !== 'string' || decl) return;
  if (node.type === 'VariableDeclarator' && node.id.type === 'ArrayPattern' &&
      node.id.elements.length > 100 && node.id.elements[0] && node.id.elements[0].name && node.id.elements[0].name.startsWith('$$')) {
    decl = node; return;
  }
  for (const k of Object.keys(node)) {
    const v = node[k];
    if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v.type === 'string') walk(v);
  }
})(ast);
if (!decl) { console.error('packer declaration not found'); process.exit(1); }

const names = decl.id.elements.map(e => e ? e.name : null);
const callText = src.slice(decl.init.start, decl.init.end);
const table = vm.runInNewContext(callText, {});
console.log('names:', names.length, 'table len:', table.length,
  'unique:', Array.prototype.filter.call(table, x => x !== undefined).length);

const map = new Map();
names.forEach((name, idx) => { if (name && table[idx] !== undefined) map.set(name, table[idx]); });
console.log('mapped:', map.size);

let out = src, replaced = 0;
const sorted = [...map.keys()].sort((a, b) => b.length - a.length);
const re = new RegExp(sorted.map(n => n.replace(/\$/g, '\\$')).join('|') + '(?![\\w$])', 'g');
out = out.replace(re, m => { replaced++; return JSON.stringify(map.get(m)); });
console.log('replacements:', replaced);
fs.writeFileSync(outPath, out);
console.log('wrote', outPath, out.length, 'bytes');
