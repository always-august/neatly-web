// 사용법: node tools/check.js data/파일.js
// 데이터 파일 문법, 필수 필드, CSS 스코프(.d-<카테고리>-<번호>), keyframes 이름 접두어를 검사합니다.
const fs = require('fs');
const vm = require('vm');
const file = process.argv[2];
if (!file) { console.error('파일 경로를 넣어주세요'); process.exit(1); }
const store = {};
const ctx = { UX: { items(id, a) { store[id] = a; }, every() {}, after() {} }, console };
ctx.window = ctx;
vm.runInNewContext(fs.readFileSync(file, 'utf8'), ctx, { filename: file });

function topRules(css) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const out = []; let depth = 0, buf = '', sel = '', inner = '';
  for (const ch of css) {
    if (ch === '{') { if (depth === 0) { sel = buf.trim(); buf = ''; inner = ''; } else inner += ch; depth++; }
    else if (ch === '}') { depth--; if (depth === 0) { out.push({ sel, inner }); buf = ''; } else inner += ch; }
    else if (depth === 0) buf += ch; else inner += ch;
  }
  return out;
}
function selsOf(css) {
  const res = [];
  topRules(css).forEach(r => {
    if (r.sel.startsWith('@media') || r.sel.startsWith('@supports')) res.push(...selsOf(r.inner));
    else res.push(r.sel);
  });
  return res;
}

let errors = 0, total = 0;
for (const [id, arr] of Object.entries(store)) {
  console.log(`- ${id}: ${arr.length}개`);
  arr.forEach((it, i) => {
    total++;
    const n = i + 1, scope = `.d-${id}-${n}`, tag = `${id}#${n} ${it.ko || ''}`;
    for (const k of ['ko', 'en', 'desc', 'prompt', 'html']) if (!it[k]) { console.log(`  ✗ ${tag}: ${k} 없음`); errors++; }
    if (it.prompt && it.prompt.length < 60) { console.log(`  ✗ ${tag}: 프롬프트가 너무 짧음`); errors++; }
    if (it.css) {
      selsOf(it.css).forEach(sel => {
        if (sel.startsWith('@keyframes')) {
          const name = sel.replace('@keyframes', '').trim();
          if (!name.startsWith(`${id.replace(/-/g, '')}${n}`)) { console.log(`  ✗ ${tag}: keyframes '${name}' → '${id.replace(/-/g, '')}${n}-...' 로 시작해야 함`); errors++; }
          return;
        }
        sel.split(',').forEach(part => {
          if (!part.includes(scope)) { console.log(`  ✗ ${tag}: 스코프 없는 선택자 '${part.trim()}'`); errors++; }
        });
      });
    }
    ['init', 'enter', 'leave'].forEach(k => { if (it[k] && typeof it[k] !== 'function') { console.log(`  ✗ ${tag}: ${k}는 함수여야 함`); errors++; } });
  });
}
console.log(errors ? `\n오류 ${errors}개 (항목 ${total}개)` : `\n통과 (항목 ${total}개)`);
process.exit(errors ? 1 : 0);
