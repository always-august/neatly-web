#!/usr/bin/env node
/* 사이트 데이터(data/*.js, app.js의 SIDES·META)로 Claude Code 사내 플러그인의 references를 다시 만든다.
   사용: node tools/build-plugin.js
   결과: plugin/plugins/basic-ui-ux/skills/basic-ui-ux/references/*.md (SKILL.md, 매니페스트는 손으로 관리) */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const APP = path.resolve(__dirname, '..');
const ROOT = path.join(APP, 'site'); // 사이트 소스 (index.html, app.js, data/, assets/)
const OUT = path.join(APP, 'plugin/plugins/basic-ui-ux/skills/basic-ui-ux/references');

// app.js에서 SIDES, META만 잘라 평가
const app = fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');
const s = app.indexOf('  const SIDES = {'), e = app.indexOf('  const CATS = [');
if (s < 0 || e < 0) throw new Error('app.js에서 SIDES/META를 찾지 못했어요');
const meta = vm.runInNewContext(app.slice(s, e) + '\n({ SIDES, META })');

// 데이터 파일 로드 (index.html의 순서대로)
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const files = [...html.matchAll(/<script src="(data\/[^"?]+)/g)].map(m => m[1]);
const data = {};
const ctx = { UX: { items(id, arr) { data[id] = arr; } }, console };
vm.createContext(ctx);
for (const f of files) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });

const oneLine = t => String(t || '').replace(/\s+/g, ' ').trim();
const slug = side => ({ ui: 'ui', ux: 'ux', sample: 'sample' }[side]);
const SIDE_KO = { ui: 'UI', ux: 'UX', sample: 'SAMPLE' };

fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(OUT)) if (f.endsWith('.md')) fs.unlinkSync(path.join(OUT, f));

let total = 0;
const indexLines = [];
indexLines.push('# 패턴 색인', '');
indexLines.push('사이트 "예쁘게만들어줘(UI UX 가이드)"의 전체 패턴 목록이에요. 이름으로 찾고, 상세(설명·프롬프트)는 오른쪽 파일에서 읽어요.', '');
indexLines.push('형식: 카테고리 → 파일, 그 아래 `한글 이름 / English name` 목록. 설명과 구현 프롬프트는 카테고리 파일에 있어요.', '');

for (const side of ['ui', 'ux', 'sample']) {
  const groups = meta.META.filter(g => g.side === side);
  indexLines.push(`## ${SIDE_KO[side]}${meta.SIDES[side] ? ` — ${meta.SIDES[side].ko}` : ''}`, '');
  for (const g of groups) {
    if (side !== 'sample') indexLines.push('', `### ${g.group}`, '');
    for (const [id, ko, en, intro] of g.cats) {
      const items = data[id] || [];
      if (!items.length) continue;
      const file = `${slug(side)}-${id}.md`;
      total += items.length;
      indexLines.push(`- **${ko} (${en})** → \`references/${file}\` — ${oneLine(intro)}`, ...items.map(it => `  - ${it.ko} / ${it.en}`));

      const md = [];
      md.push(`# ${ko} (${en})`, '');
      md.push(`${SIDE_KO[side]}${side !== 'sample' ? ` · ${g.group}` : ''} · 패턴 ${items.length}개`, '');
      md.push(`> ${oneLine(intro)}`, '');
      items.forEach((it, i) => {
        md.push(`## ${String(i + 1).padStart(2, '0')}. ${it.ko} / ${it.en}`, '');
        md.push(`- 언제: ${oneLine(it.desc)}`);
        md.push(`- 체험 방식: ${it.hint || '-'}`, '');
        md.push('구현 프롬프트(이 기준대로 만들면 돼요):', '');
        md.push('```text', oneLine(it.prompt), `(UI 이름: ${it.ko} / ${it.en})`, '```', '');
      });
      fs.writeFileSync(path.join(OUT, file), md.join('\n'));
    }
  }
}
indexLines.splice(4, 0, `총 ${total}개 패턴.`, '');
fs.writeFileSync(path.join(OUT, 'index.md'), indexLines.join('\n'));
console.log(`references ${fs.readdirSync(OUT).length}개 파일, 패턴 ${total}개 → ${path.relative(ROOT, OUT)}`);

// 사이트 Skill.md 페이지용: SKILL.md 전문과 스킬 zip
const SKILL_DIR = path.dirname(OUT);
fs.writeFileSync(path.join(ROOT, 'assets/skill-md.js'), '/* 자동 생성: tools/build-plugin.js */\nwindow.SKILL_MD = ' + JSON.stringify(fs.readFileSync(path.join(SKILL_DIR, 'SKILL.md'), 'utf8')) + ';\n');
const zip = path.join(ROOT, 'assets/basic-ui-ux-skill.zip');
if (fs.existsSync(zip)) fs.unlinkSync(zip);
require('child_process').execFileSync('zip', ['-qr', '-X', zip, 'basic-ui-ux'], { cwd: path.dirname(SKILL_DIR) });
console.log('assets/skill-md.js, assets/basic-ui-ux-skill.zip 갱신');
