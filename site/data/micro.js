/* 완료(complete) + 다양한 모션(micro) */
(function () {
  'use strict';

  /* ---------- 공통 도우미 ---------- */
  // css 안의 '&' → .d-<id>-<n>, '~' → <id><n>- (keyframes 접두어)
  const BASE = '& p{margin:0} & svg{display:block} & .cd{background:#fff;border-radius:14px;box-shadow:0 4px 16px rgba(0,0,0,.06)} & .col{display:flex;flex-direction:column;align-items:center;text-align:center} & .t{font-size:14px;font-weight:700;color:var(--ink);letter-spacing:-.02em} & .s{font-size:11px;color:var(--sub);margin-top:4px} & .btn{border:0;background:var(--blue);color:#fff;font-weight:700;font-size:13px;border-radius:10px;padding:9px 16px;transition:transform .12s cubic-bezier(.3,0,.5,1),background .2s} & .btn:active{transform:scale(.95)}';
  function mk(id, arr) {
    const p = id.replace(/-/g, '');
    return arr.map((it, i) => {
      const sc = '.d-' + id + '-' + (i + 1);
      it.css = (BASE + ' ' + (it.css || '')).replace(/&/g, sc).replace(/~/g, p + (i + 1) + '-');
      return it;
    });
  }
  const q = (el, s) => el.querySelector(s);
  const qa = (el, s) => Array.prototype.slice.call(el.querySelectorAll(s));
  function replay(t, c) { t.classList.remove(c); void t.offsetWidth; t.classList.add(c); }
  const rp = el => replay(el, 'on');
  const off = el => el.classList.remove('on');
  const clickReplay = el => el.addEventListener('click', () => rp(el));
  function T(el, fn, ms) { (el._ts || (el._ts = [])).push(setTimeout(fn, ms)); }
  function stop(el) { (el._ts || []).forEach(clearTimeout); el._ts = []; cancelAnimationFrame(el._raf); }
  const eo = t => 1 - Math.pow(1 - t, 3);
  const eio = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  function tw(el, dur, fn, done, ease) {
    cancelAnimationFrame(el._raf);
    const t0 = performance.now(); ease = ease || eo;
    const f = now => { const t = Math.min(1, (now - t0) / dur); fn(ease(t)); if (t < 1) el._raf = requestAnimationFrame(f); else if (done) done(); };
    f(t0);
  }
  const rep = (n, fn) => Array.from({ length: n }, (_, k) => fn(k)).join('');
  const fmt = n => n.toLocaleString('ko-KR');
  const ic = (d, cls) => `<svg${cls ? ` class="${cls}"` : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const CHK = ic('<path d="M5 12.5l4.5 4.5L19 7.5"/>');
  const HEART = ic('<path d="M12 20.5s-7.5-4.6-9.2-9.4C1.6 7.6 3.9 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8 3.3 0 5.6 3.1 4.4 6.6-1.7 4.8-9.2 9.4-9.2 9.4z"/>');
  const BELL = ic('<path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>');
  const PLANE = ic('<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>');
  const BOOK = '<path d="M6 3.5h12v17l-6-4-6 4z"/>';
  const STAR = '<svg viewBox="0 0 24 24"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.5 1.2 6.4L12 17.3l-5.7 3.1 1.2-6.4-4.7-4.5 6.4-.8z"/></svg>';
  const SVG_CK = '<svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-9"/></svg>';
  const COLS = ['#3182f6', '#f04452', '#ffc342', '#03b26c', '#7c5cff'];

  // 데모 박스 안에서만 터지는 컨페티 (x, y는 el 기준 좌표)
  function confetti(el, x, y, n) {
    if (!Element.prototype.animate) return;
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i');
      const w = 4 + Math.random() * 4;
      p.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${w * 1.6}px;margin:${-w / 2}px;border-radius:${i % 3 ? '2px' : '50%'};background:${COLS[i % 5]};pointer-events:none;z-index:5`;
      el.appendChild(p);
      const a = (-90 + (Math.random() - .5) * 130) * Math.PI / 180, v = 45 + Math.random() * 75;
      const dx = Math.cos(a) * v, dy = Math.sin(a) * v, r = Math.random() * 720 - 360;
      const an = p.animate([
        { transform: 'translate(0,0) rotate(0) scale(.6)', opacity: 1 },
        { transform: `translate(${dx}px,${dy}px) rotate(${r / 2}deg) scale(1)`, opacity: 1, offset: .35 },
        { transform: `translate(${dx * 1.4}px,${dy + 150}px) rotate(${r}deg) scale(1)`, opacity: 0 }
      ], { duration: 1100 + Math.random() * 600, easing: 'cubic-bezier(.2,.6,.4,1)' });
      an.onfinish = () => p.remove();
    }
  }
  function center(el, node) {
    const a = el.getBoundingClientRect(), b = node.getBoundingClientRect();
    return [b.left - a.left + b.width / 2, b.top - a.top + b.height / 2];
  }

  /* =====================================================================
     완료
     ===================================================================== */
  UX.items('complete', mk('complete', [
    {
      ko: '체크 그리기', en: 'Check draw', hint: 'hover',
      desc: '원이 먼저 그려지고 그 안에 체크가 쓱 그어지는 완료 표시예요. 결제나 저장이 끝났다는 걸 확실히 알려줄 때 써요.',
      prompt: '결제 완료 화면에 들어갈 체크 그리기 애니메이션을 만들어줘. 72px SVG 안에 초록(#03b26c) 원(stroke 3px)과 체크(stroke 4px, 라운드 캡)를 넣고, stroke-dasharray와 stroke-dashoffset으로 원은 600ms, 체크는 550ms 뒤부터 350ms 동안 cubic-bezier(.65,0,.35,1)로 그려지게 해줘. 다 그려지면 400ms 동안 scale 1.08로 한 번 튀게 해줘. prefers-reduced-motion이면 애니메이션 없이 완성된 상태로 보여줘.',
      html: `<div class="col"><svg class="ck" viewBox="0 0 52 52"><circle class="c" cx="26" cy="26" r="24"/><path class="k" d="M15 27l7 7 15-15"/></svg><p class="t">결제를 완료했어요</p><p class="s">클릭하면 다시 그려요</p></div>`,
      css: `& .ck{width:72px;height:72px;margin-bottom:12px} & .c{fill:none;stroke:var(--green);stroke-width:3;stroke-dasharray:151;transform:rotate(-90deg);transform-origin:center;transform-box:fill-box} & .k{fill:none;stroke:var(--green);stroke-width:4;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:36} &.on .c{animation:~c 600ms cubic-bezier(.65,0,.35,1) both} &.on .k{animation:~k 350ms 550ms cubic-bezier(.65,0,.35,1) both} &.on .ck{animation:~p 400ms 880ms cubic-bezier(.34,1.56,.64,1)} @keyframes ~c{from{stroke-dashoffset:151}} @keyframes ~k{from{stroke-dashoffset:36}} @keyframes ~p{50%{transform:scale(1.08)}}`,
      init: clickReplay, enter: rp, leave: off
    },
    {
      ko: '할 일 줄긋기', en: 'Todo strike-through', hint: 'click',
      desc: '할 일을 누르면 체크가 채워지고 글자 위로 줄이 그어져요. 완료한 항목을 지우지 않고 남겨서 성취감을 줄 때 써요.',
      prompt: '할 일 목록에 완료 줄긋기 효과를 만들어줘. 각 줄은 20px 체크박스(모서리 6px)와 13px 글자로 구성하고, 누르면 체크박스가 파랑으로 채워지며 체크가 cubic-bezier(.34,1.56,.64,1)로 scale 0→1 튀어나오게 해줘. 동시에 글자 위에 2px 회색 선이 왼쪽부터 300ms 동안 scaleX 0→1로 그어지고 글자색은 회색으로 바뀌게 해줘. 다시 누르면 되돌리고, 각 줄은 role="checkbox"와 aria-checked로 상태를 알려줘.',
      html: `<ul class="cd l">${['장보기 목록 정리', '운동 30분 하기', '책 20쪽 읽기'].map((t, k) => `<li class="${k === 0 ? 'done' : ''}" role="checkbox" aria-checked="${k === 0}"><i>${CHK}</i><span>${t}</span></li>`).join('')}</ul>`,
      css: `& .l{list-style:none;margin:0;padding:4px 16px;width:210px} & li{display:flex;align-items:center;gap:10px;padding:11px 0;font-size:13px;font-weight:600;cursor:pointer} & li+li{border-top:1px solid var(--line)} & li i{width:20px;height:20px;border-radius:6px;border:2px solid var(--sub2);display:grid;place-items:center;color:#fff;flex:none;transition:background .2s,border-color .2s} & li i svg{width:14px;height:14px;stroke-width:3;transform:scale(0);transition:transform .3s cubic-bezier(.34,1.56,.64,1)} & li span{position:relative;transition:color .3s} & li span:after{content:'';position:absolute;left:-2px;right:-2px;top:52%;height:2px;border-radius:1px;background:var(--sub2);transform:scaleX(0);transform-origin:left;transition:transform .3s cubic-bezier(.65,0,.35,1)} & li.done i{background:var(--blue);border-color:var(--blue)} & li.done i svg{transform:scale(1)} & li.done span{color:var(--sub)} & li.done span:after{transform:scaleX(1)}`,
      init(el) { qa(el, 'li').forEach(li => li.addEventListener('click', () => { const d = li.classList.toggle('done'); li.setAttribute('aria-checked', d); })); }
    },
    {
      ko: '버튼 모핑', en: 'Button morph', hint: 'click',
      desc: '누른 버튼이 동그랗게 줄어들며 로딩을 보여주고, 끝나면 체크로 바뀌어요. 결제나 제출처럼 결과를 기다리는 버튼에 써요.',
      prompt: '결제 버튼에 모핑 애니메이션을 만들어줘. 180x48px 파란 버튼을 누르면 글자가 150ms에 사라지고, 400ms 동안 cubic-bezier(.65,0,.35,1)로 너비 48px 원형(radius 24px)으로 줄어들며 가운데 20px 스피너가 돌게 해줘. 1.2초 뒤 초록으로 바뀌며 체크 아이콘이 cubic-bezier(.34,1.56,.64,1)로 scale 0→1 튀어나오게 해줘. 진행 중에는 중복 클릭을 막고 aria-busy를 true로 해줘.',
      html: `<button class="mb"><span class="lb">결제하기</span><i class="sp"></i><b class="ok">${CHK}</b></button>`,
      css: `& .mb{position:relative;width:180px;height:48px;border:0;border-radius:14px;background:var(--blue);color:#fff;font-weight:700;font-size:14px;overflow:hidden;transition:width .4s cubic-bezier(.65,0,.35,1),border-radius .4s cubic-bezier(.65,0,.35,1),background .3s,transform .12s} & .mb:active{transform:scale(.97)} & .mb.is-l,& .mb.is-d{width:48px;border-radius:24px} & .mb.is-d{background:var(--green)} & .lb{display:block;white-space:nowrap;transition:opacity .15s} & .is-l .lb,& .is-d .lb{opacity:0} & .sp{position:absolute;left:50%;top:50%;width:20px;height:20px;margin:-10px;border:2.5px solid rgba(255,255,255,.35);border-top-color:#fff;border-radius:50%;opacity:0;animation:~s .7s linear infinite} & .is-l .sp{opacity:1;transition:opacity .2s .3s} & .ok{position:absolute;inset:0;display:grid;place-items:center;transform:scale(0)} & .ok svg{width:22px;height:22px;stroke-width:3} & .is-d .ok{transform:scale(1);transition:transform .45s cubic-bezier(.34,1.56,.64,1)} @keyframes ~s{to{transform:rotate(360deg)}}`,
      init(el) {
        const b = q(el, '.mb');
        b.addEventListener('click', () => {
          if (b._busy) return; b._busy = 1; b.setAttribute('aria-busy', 'true');
          b.classList.add('is-l');
          setTimeout(() => { b.classList.remove('is-l'); b.classList.add('is-d'); }, 1300);
          setTimeout(() => { b.classList.remove('is-d'); b._busy = 0; b.setAttribute('aria-busy', 'false'); }, 2900);
        });
      }
    },
    {
      ko: '진행률 완료', en: 'Progress to complete', hint: 'hover',
      desc: '진행 바가 100%까지 차오르면 초록으로 바뀌고 완료 문구가 떠올라요. 업로드나 설치처럼 진행이 보이는 작업 끝에 써요.',
      prompt: '업로드 진행률이 100%가 되면 완료로 바뀌는 카드를 만들어줘. 위에 작은 회색 라벨과 22px 굵은 퍼센트 숫자, 아래 8px 높이 둥근 진행 바를 놓아줘. 숫자와 바는 1.4초 동안 easeOutCubic으로 함께 올라가고, 100%가 되면 바와 숫자가 300ms에 초록(#03b26c)으로 바뀌며 체크+"업로드 완료" 문구가 cubic-bezier(.34,1.56,.64,1)로 6px 아래에서 떠오르게 해줘. 진행 바에는 role="progressbar"와 aria-valuenow를 넣어줘.',
      html: `<div class="cd w"><div class="r"><span class="s">업로드 중</span><b class="n">72%</b></div><div class="bar" role="progressbar" aria-valuenow="72"><i></i></div><div class="dn">${CHK}<span>업로드 완료</span></div></div>`,
      css: `& .w{width:210px;padding:16px 18px} & .r{display:flex;justify-content:space-between;align-items:baseline} & .r .s{margin:0} & .n{font-size:22px;font-weight:800;font-variant-numeric:tabular-nums;transition:color .3s} & .bar{height:8px;border-radius:4px;background:var(--bg);margin-top:8px;overflow:hidden} & .bar i{display:block;height:100%;width:72%;background:var(--blue);border-radius:4px;transition:background .3s} & .dn{display:flex;align-items:center;gap:6px;margin-top:12px;color:var(--green);font-weight:700;font-size:13px;opacity:0;transform:translateY(6px);transition:opacity .25s,transform .4s cubic-bezier(.34,1.56,.64,1)} & .dn svg{width:16px;height:16px;stroke-width:3} & .fin .bar i{background:var(--green)} & .fin .n{color:var(--green)} & .fin .dn{opacity:1;transform:none}`,
      enter(el) {
        const w = q(el, '.w'), bar = q(el, '.bar'), i = q(el, '.bar i'), n = q(el, '.n');
        const run = () => {
          w.classList.remove('fin');
          tw(el, 1400, t => { const v = Math.round(t * 100); i.style.width = v + '%'; n.textContent = v + '%'; bar.setAttribute('aria-valuenow', v); }, () => w.classList.add('fin'));
        };
        run(); el.onclick = run;
      },
      leave(el) { stop(el); q(el, '.w').classList.remove('fin'); q(el, '.bar i').style.width = '72%'; q(el, '.n').textContent = '72%'; }
    },
    {
      ko: '보냄 애니메이션', en: 'Sent animation', hint: 'hover',
      desc: '전송 버튼의 종이비행기가 날아가고 "보냈어요"가 잠깐 떠요. 메시지나 의견을 보냈다는 걸 손맛 있게 알려줄 때 써요.',
      prompt: '메시지 입력창에 보냄 애니메이션을 만들어줘. 오른쪽 36px 파란 전송 버튼을 누르면 종이비행기 아이콘이 살짝 움츠렸다가(scale .9) 900ms 동안 cubic-bezier(.55,0,.4,1)로 오른쪽 위로 60px 날아가며 사라지고, 버튼 안으로 다시 튀어 돌아오게 해줘. 동시에 입력 글자는 위로 8px 올라가며 사라지고, 아래에 초록 체크와 "보냈어요"가 1.6초 동안 떴다 사라지게 해줘. 전송 결과는 aria-live로 읽어줘.',
      html: `<div class="col"><div class="cd w"><div class="in">내일 2시에 봬요 👋</div><button class="pl" aria-label="보내기">${PLANE}</button></div><p class="ms" aria-live="polite">${CHK}보냈어요</p></div>`,
      css: `& .w{display:flex;align-items:center;gap:8px;padding:8px 8px 8px 14px;width:220px} & .in{flex:1;font-size:12px;color:var(--ink2);text-align:left} & .pl{width:36px;height:36px;border:0;border-radius:10px;background:var(--blue);color:#fff;display:grid;place-items:center;padding:0} & .pl svg{width:18px;height:18px} & .ms{display:flex;align-items:center;gap:4px;margin-top:14px;font-size:12px;font-weight:700;color:var(--green);opacity:0} & .ms svg{width:14px;height:14px;stroke-width:3} &.on .pl svg{animation:~f 900ms cubic-bezier(.55,0,.4,1) both} &.on .in{animation:~x 1400ms both} &.on .ms{animation:~m 1600ms 450ms both} @keyframes ~f{0%{transform:none}15%{transform:translate(-3px,3px) scale(.9)}55%{transform:translate(60px,-60px) rotate(-8deg);opacity:0}56%{transform:translateY(10px) scale(.3);opacity:0}100%{transform:none;opacity:1}} @keyframes ~x{0%,20%{opacity:1;transform:none}40%,75%{opacity:0;transform:translateY(-8px)}76%{transform:translateY(6px)}100%{opacity:1;transform:none}} @keyframes ~m{0%{opacity:0;transform:translateY(6px)}20%,80%{opacity:1;transform:none}100%{opacity:0}}`,
      init(el) { q(el, '.pl').addEventListener('click', () => rp(el)); }, enter: rp, leave: off
    },
    {
      ko: '스탬프', en: 'Stamp', hint: 'hover',
      desc: '도장이 크게 날아와 쾅 찍히는 완료 표시예요. 출석, 미션 달성처럼 "해냈다"는 느낌을 재미있게 줄 때 써요.',
      prompt: '출석 체크 카드에 스탬프 애니메이션을 만들어줘. 카드 오른쪽 아래에 64px 원형 도장(빨간 3px 테두리, 안쪽 이중선, "출석 완료" 13px 굵게)을 -12deg 기울여 놓아줘. 도장은 scale 2.4, rotate -30deg, 투명 상태에서 500ms 동안 cubic-bezier(.2,.8,.3,1.2)로 scale .9까지 내려와 찍힌 뒤 1로 돌아오게 하고, 찍히는 순간(약 270ms) 카드가 2px 눌렸다 올라오게 해줘. 움직임 줄이기 설정이면 도장만 페이드인해줘.',
      html: `<div class="cd w"><p class="s">12월 1일 월요일</p><p class="t">오늘의 출석</p><p class="s">7일 연속 출석 중이에요</p><div class="st">출석<br>완료</div></div>`,
      css: `& .w{position:relative;width:200px;height:132px;padding:16px 18px;text-align:left} & .w .t{font-size:16px;margin-top:2px} & .st{position:absolute;right:14px;bottom:12px;width:64px;height:64px;border-radius:50%;border:3px solid var(--red);color:var(--red);font-weight:800;font-size:13px;line-height:1.15;display:grid;place-items:center;text-align:center;transform:rotate(-12deg);box-shadow:inset 0 0 0 2px #fff,inset 0 0 0 3.5px var(--red);background:rgba(240,68,82,.04)} &.on .st{animation:~s 500ms cubic-bezier(.2,.8,.3,1.2) both} &.on .w{animation:~k 260ms 250ms ease-out} @keyframes ~s{0%{opacity:0;transform:scale(2.4) rotate(-30deg)}55%{opacity:1;transform:scale(.9) rotate(-12deg)}78%{transform:scale(1.04) rotate(-12deg)}100%{transform:scale(1) rotate(-12deg)}} @keyframes ~k{35%{transform:translateY(2px) scale(.99)}}`,
      init: clickReplay, enter: rp, leave: off
    },
    {
      ko: '배지 획득', en: 'Badge earned', hint: 'hover',
      desc: '배지가 빙글 튀어나오고 표면에 빛이 한 번 스쳐 가요. 첫 결제, 연속 출석 같은 업적을 달성했을 때 보상으로 보여줘요.',
      prompt: '업적 달성 시 보여줄 배지 획득 연출을 만들어줘. 76px 원형 배지(노랑→주황 135deg 그라데이션, 안쪽 4px 반투명 링, 가운데 흰 별)를 scale 0, rotate -40deg에서 600ms 동안 cubic-bezier(.34,1.56,.64,1)로 튀어나오게 해줘. 550ms 뒤 105deg 흰 빛줄기가 800ms 동안 왼쪽에서 오른쪽으로 스쳐 가고, 아래 제목과 설명은 350ms, 450ms에 8px 아래에서 차례로 떠오르게 해줘. 배지 이름은 스크린리더가 읽도록 텍스트로 넣어줘.',
      html: `<div class="col"><div class="bd">${STAR}<i class="sh"></i></div><p class="t">첫 결제 배지를 받았어요!</p><p class="s">결제 1회 달성 · 포인트 +100</p></div>`,
      css: `& .bd{position:relative;width:76px;height:76px;border-radius:50%;background:linear-gradient(135deg,#ffd76a,#ffa318);display:grid;place-items:center;color:#fff;box-shadow:0 8px 18px rgba(255,163,24,.35),inset 0 0 0 4px rgba(255,255,255,.35);overflow:hidden;margin-bottom:12px} & .bd svg{width:36px;height:36px;fill:currentColor;filter:drop-shadow(0 1px 2px rgba(180,100,0,.3))} & .sh{position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.8) 50%,transparent 65%);transform:translateX(-110%)} &.on .bd{animation:~p 600ms cubic-bezier(.34,1.56,.64,1) both} &.on .sh{animation:~h 800ms 550ms ease-in-out} &.on .t{animation:~u 400ms 350ms cubic-bezier(.2,0,0,1) both} &.on .s{animation:~u 400ms 450ms cubic-bezier(.2,0,0,1) both} @keyframes ~p{0%{transform:scale(0) rotate(-40deg)}100%{transform:none}} @keyframes ~h{to{transform:translateX(110%)}} @keyframes ~u{from{opacity:0;transform:translateY(8px)}}`,
      init: clickReplay, enter: rp, leave: off
    },
    {
      ko: '컨페티', en: 'Confetti', hint: 'hover',
      desc: '색종이가 위로 터졌다가 천천히 떨어지는 축하 효과예요. 목표 달성이나 첫 구매처럼 크게 기뻐할 순간에만 아껴서 써요.',
      prompt: '목표 달성 화면에 컨페티 효과를 만들어줘. 화면 가운데 40% 높이에서 색종이 36개(4~8px, 파랑·빨강·노랑·초록·보라)가 위쪽 ±65도 범위로 45~120px 터진 뒤, 1.1~1.7초 동안 회전하며 아래로 150px 떨어지고 사라지게 해줘. Web Animations API로 cubic-bezier(.2,.6,.4,1)를 쓰고, 끝나면 요소를 지워줘. 가운데 이모지는 scale 0→1.2→1로 튀고, "한 번 더" 버튼으로 다시 터뜨리게 해줘. prefers-reduced-motion이면 컨페티는 생략해줘.',
      html: `<div class="col"><div class="em">🎉</div><p class="t">목표를 달성했어요!</p><p class="s">30일 연속 출석</p><button class="btn">한 번 더</button></div>`,
      css: `& .em{font-size:40px;line-height:1;margin-bottom:10px} & .btn{margin-top:14px;padding:8px 16px;font-size:12px} &.on .em{animation:~p 600ms cubic-bezier(.34,1.56,.64,1) both} @keyframes ~p{0%{transform:scale(0) rotate(-20deg)}60%{transform:scale(1.2) rotate(8deg)}100%{transform:none}}`,
      init(el) { q(el, '.btn').addEventListener('click', () => { rp(el); confetti(el, el.clientWidth / 2, el.clientHeight * .38, 36); }); },
      enter(el) { rp(el); confetti(el, el.clientWidth / 2, el.clientHeight * .38, 36); }, leave: off
    },
    {
      ko: '완료 화면', en: 'Success screen', hint: 'hover',
      desc: '체크, 결과 요약, 확인 버튼이 차례로 올라오는 완료 전용 화면이에요. 주문·결제·가입처럼 한 흐름이 끝났을 때 써요.',
      prompt: '주문 결제가 끝났을 때 보여줄 주문 완료 화면을 만들어줘. 위에서부터 34px 초록 원 안의 체크, "주문이 완료됐어요"(13px 굵게, 2줄), 주문번호(10px 회색), 배송비 요약 박스, 맨 아래 꽉 찬 파란 "확인" 버튼을 가운데 정렬해줘. 체크 원은 450ms cubic-bezier(.34,1.56,.64,1)로 튀어나오고 체크는 300ms에 그려지며, 나머지는 450ms부터 120ms 간격으로 12px 아래에서 떠오르게 해줘. 화면이 열리면 제목에 포커스를 줘서 스크린리더가 결과를 읽게 해줘.',
      html: `<div class="ph"><div class="ck">${SVG_CK}</div><p class="t">주문이<br>완료됐어요</p><p class="s">주문번호 2412-0381</p><div class="sm"><span>배송비</span><b>무료</b></div><button class="btn">확인</button></div>`,
      css: `& .ph{width:150px;height:180px;border-radius:18px;background:#fff;box-shadow:0 4px 16px rgba(0,0,0,.06);display:flex;flex-direction:column;align-items:center;text-align:center;padding:16px 12px 10px} & .ck{width:34px;height:34px;flex:none;border-radius:50%;background:var(--green);color:#fff;display:grid;place-items:center;margin-bottom:8px} & .ck svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:20} & .ph .t{font-size:13px;font-weight:800;line-height:1.3} & .ph .s{font-size:10px;margin-top:3px} & .sm{display:flex;justify-content:space-between;width:100%;font-size:10px;color:var(--sub);background:var(--bg);border-radius:8px;padding:5px 8px;margin-top:7px} & .sm b{color:var(--ink2)} & .btn{margin-top:auto;width:100%;padding:7px;font-size:12px} &.on .ck{animation:~p 450ms cubic-bezier(.34,1.56,.64,1) both} &.on .ck svg{animation:~d 300ms 300ms cubic-bezier(.65,0,.35,1) both} &.on .t{animation:~u 400ms 450ms cubic-bezier(.2,0,0,1) both} &.on .s{animation:~u 400ms 570ms cubic-bezier(.2,0,0,1) both} &.on .sm{animation:~u 400ms 690ms cubic-bezier(.2,0,0,1) both} &.on .btn{animation:~u 400ms 810ms cubic-bezier(.2,0,0,1) both} @keyframes ~p{from{transform:scale(0)}} @keyframes ~d{from{stroke-dashoffset:20}to{stroke-dashoffset:0}} @keyframes ~u{from{opacity:0;transform:translateY(12px)}}`,
      init: clickReplay, enter: rp, leave: off
    }
  ]));

  /* =====================================================================
     다양한 모션 (마이크로 인터랙션)
     ===================================================================== */
  const row = (t, s) => `<div class="it"><i></i><div><b>${t}</b><span>${s}</span></div></div>`;

  UX.items('micro', mk('micro', [
    /* 1 스피너 */
    {
      ko: '스피너', en: 'Spinner', hint: 'hover',
      desc: '빙글빙글 돌며 기다려 달라고 알려주는 가장 기본 로딩 표시예요. 길이를 알 수 없는 짧은 기다림에 써요.',
      prompt: '머티리얼 스타일 원형 스피너를 만들어줘. 46px SVG 원(r 20, stroke 4.5px, 라운드 캡, 파랑)을 1.4초 linear로 계속 회전시키고, 동시에 stroke-dasharray를 1→90으로 늘렸다 줄이는 1.4초 ease-in-out 애니메이션을 겹쳐서 호가 늘었다 줄었다 하게 해줘. 아래에 11px 회색 "불러오는 중" 문구를 둬. role="status"와 aria-label을 넣고, 움직임 줄이기 설정에서는 회전 속도를 절반으로 줄여줘.',
      html: `<div class="col" role="status" aria-label="불러오는 중"><svg class="sp" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20"/></svg><p class="s">불러오는 중</p></div>`,
      css: `& .sp{width:46px;height:46px;color:var(--blue);margin-bottom:10px;animation:~r 1.4s linear -.4s infinite paused} & .sp circle{fill:none;stroke:currentColor;stroke-width:4.5;stroke-linecap:round;animation:~d 1.4s ease-in-out -.4s infinite paused} &.hov .sp,&.hov .sp circle{animation-play-state:running} @keyframes ~r{to{transform:rotate(360deg)}} @keyframes ~d{0%{stroke-dasharray:1 126;stroke-dashoffset:0}50%{stroke-dasharray:90 126;stroke-dashoffset:-35}100%{stroke-dasharray:90 126;stroke-dashoffset:-124}}`
    },
    /* 2 스켈레톤 */
    {
      ko: '스켈레톤', en: 'Skeleton', hint: 'hover',
      desc: '실제 내용이 올 자리에 회색 뼈대를 먼저 보여주는 로딩이에요. 화면 구조를 미리 알려줘서 기다림이 짧게 느껴져요.',
      prompt: '피드 카드용 스켈레톤 로딩을 만들어줘. 34px 원형 프로필, 10px 높이 줄 두 개(70%, 40%), 70px 이미지 자리를 #eceef1 회색 둥근 박스로 배치하고 1.2초 ease-in-out으로 opacity 1↔.45 숨쉬듯 깜빡이게 해줘. 데이터가 오면 실제 카드가 같은 자리에 400ms cubic-bezier(.2,0,0,1)로 4px 아래에서 페이드인하고 뼈대는 300ms에 사라지게 해줘. 로딩 중엔 aria-busy="true"를 걸어줘.',
      html: `<div class="cd w"><div class="ly sk" aria-hidden="true"><div class="hd"><i class="av"></i><div class="tx"><i></i><i></i></div></div><i class="im"></i></div><div class="ly rl"><div class="hd"><span class="av">🐶</span><div class="tx"><b>몽이 집사</b><span>3분 전</span></div></div><div class="im">한강 산책 다녀왔어요</div></div></div>`,
      css: `& .w{position:relative;width:200px;height:146px} & .ly{position:absolute;inset:0;padding:14px;text-align:left} & .hd{display:flex;gap:10px;align-items:center;margin-bottom:12px} & .av{width:34px;height:34px;border-radius:50%;flex:none} & .tx{display:flex;flex-direction:column;gap:6px;flex:1} & .sk i{display:block;background:#eceef1;border-radius:6px} & .sk .av{border-radius:50%} & .sk .tx i{height:10px;width:70%} & .sk .tx i+i{width:40%} & .im{height:72px;border-radius:10px} & .sk{animation:~p 1.2s ease-in-out infinite} & .rl{opacity:0} & .rl .tx{gap:1px} & .rl .av{background:var(--blue-soft);display:grid;place-items:center;font-size:16px} & .rl b{font-size:13px} & .rl .tx span{font-size:11px;color:var(--sub)} & .rl .im{background:linear-gradient(135deg,#a7d1ff,#7c5cff);color:#fff;font-size:12px;font-weight:700;padding:10px;display:flex;align-items:flex-end} &.hov .rl{animation:~in 400ms 1400ms cubic-bezier(.2,0,0,1) both} &.hov .sk{animation:~p 1.2s ease-in-out infinite,~out 300ms 1400ms both} @keyframes ~p{50%{opacity:.45}} @keyframes ~in{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}} @keyframes ~out{to{opacity:0;visibility:hidden}}`
    },
    /* 3 시머 */
    {
      ko: '시머', en: 'Shimmer', hint: 'hover',
      desc: '회색 뼈대 위로 반짝이는 빛이 왼쪽에서 오른쪽으로 훑고 지나가요. 스켈레톤이 멈춰 보이지 않게 살아 있는 느낌을 줘요.',
      prompt: '목록 스켈레톤에 시머 효과를 만들어줘. 40px 썸네일과 10px 높이 줄 두 개짜리 행을 3개 쌓고, 각 회색(#eceef1) 박스에 100deg 방향으로 40%~60% 구간만 밝은(#f8f9fb) 선형 그라데이션을 background-size 200%로 깔아줘. background-position을 150%→-50%로 1.2초 cubic-bezier(.4,0,.2,1) 무한 반복해서 빛이 왼쪽→오른쪽으로 지나가게 해줘. prefers-reduced-motion이면 시머를 멈추고 회색만 보여줘.',
      html: `<div class="cd w" aria-busy="true">${rep(3, () => '<div class="r"><i class="th"></i><div class="tx"><i></i><i></i></div></div>')}</div>`,
      css: `& .w{width:210px;padding:14px;display:flex;flex-direction:column;gap:12px} & .r{display:flex;gap:10px;align-items:center} & .tx{flex:1;display:flex;flex-direction:column;gap:7px} & i{display:block;border-radius:6px;background:#eceef1 linear-gradient(100deg,rgba(248,249,251,0) 40%,#f8f9fb 50%,rgba(248,249,251,0) 60%);background-size:200% 100%;background-position:150% 0;background-repeat:no-repeat} & .th{width:40px;height:40px;border-radius:10px;flex:none} & .tx i{height:10px} & .tx i+i{width:55%} &.hov i{animation:~s 1.2s cubic-bezier(.4,0,.2,1) infinite} @keyframes ~s{from{background-position:150% 0}to{background-position:-50% 0}}`
    },
    /* 4 펄스 */
    {
      ko: '펄스', en: 'Pulse', hint: 'hover',
      desc: '점 주위로 물결이 퍼져 나가며 "지금 살아 있음"을 알려요. 내 위치, 녹음 중, 새 기능 안내처럼 시선을 끌 때 써요.',
      prompt: '지도 위 내 위치 점에 펄스 효과를 만들어줘. 22px 파란 점(흰 3px 테두리, 옅은 그림자) 뒤에 같은 크기 파란 원 두 개를 두고, 2초 cubic-bezier(0,.55,.45,1) 무한 반복으로 scale 1→4, opacity .45→0으로 퍼지게 하되 두 번째 원은 1초 늦게 시작해줘. 가운데 점도 2초마다 scale 1.12로 살짝 숨쉬게 해줘. 펄스는 장식이니 aria-hidden 처리하고, 움직임 줄이기 설정에선 멈춰줘.',
      html: `<div class="col"><div class="p" aria-hidden="true"><i></i><i></i><b></b></div><p class="t">내 위치를 찾고 있어요</p><p class="s">GPS 신호 확인 중</p></div>`,
      css: `& .p{position:relative;width:22px;height:22px;margin:28px 0 34px} & .p b{position:absolute;inset:0;border-radius:50%;background:var(--blue);border:3px solid #fff;box-shadow:0 2px 8px rgba(49,130,246,.45)} & .p i{position:absolute;inset:0;border-radius:50%;background:var(--blue);opacity:.16;transform:scale(2.2)} & .p i+i{opacity:0} &.hov .p i{animation:~r 2s cubic-bezier(0,.55,.45,1) infinite} &.hov .p i+i{animation-delay:1s} &.hov .p b{animation:~b 2s ease-in-out infinite} @keyframes ~r{from{transform:scale(1);opacity:.45}to{transform:scale(4);opacity:0}} @keyframes ~b{50%{transform:scale(1.12)}}`
    },
    /* 5 당겨서 새로고침 */
    {
      ko: '당겨서 새로고침', en: 'Pull to refresh', hint: 'drag',
      desc: '목록 맨 위에서 아래로 끌어당기면 새로고침돼요. 피드나 메일함처럼 새 내용이 자주 쌓이는 화면에 써요.',
      prompt: '목록에 당겨서 새로고침을 만들어줘. 맨 위에서 아래로 드래그하면 목록이 손가락 거리의 50%만(최대 80px) 저항감 있게 따라오고, 위에서 30px 흰 원형 새로고침 아이콘이 내려오며 당긴 거리×5도만큼 회전하게 해줘. 48px 이상 당겼다 놓으면 52px 위치에 멈춰 0.7초 주기로 회전하다가 1초 뒤 새 항목을 맨 위에 하이라이트로 추가하고, 350ms cubic-bezier(.2,.9,.3,1.2)로 제자리로 돌아가게 해줘. 덜 당기면 그냥 되돌리고, 새 항목 추가는 aria-live로 알려줘.',
      html: `<div class="ph"><div class="ind">${ic('<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>')}</div><div class="ls" aria-live="polite">${row('오늘의 추천 소식', '1시간 전')}${row('주간 리포트 도착', '어제')}${row('이벤트 당첨 안내', '2일 전')}</div><p class="hn">↓ 아래로 당겨 보세요</p></div>`,
      css: `& .ph{position:relative;width:180px;height:180px;border-radius:18px;background:#fff;box-shadow:0 4px 16px rgba(0,0,0,.06);overflow:hidden;touch-action:none;cursor:grab;text-align:left} & .ph:active{cursor:grabbing} & .ls{padding:8px 12px} & .it{display:flex;gap:8px;align-items:center;padding:8px 6px;margin:0 -6px;border-radius:8px;border-bottom:1px solid var(--line)} & .it i{width:28px;height:28px;border-radius:8px;background:var(--blue-soft);flex:none} & .it b{display:block;font-size:12px} & .it span{font-size:10px;color:var(--sub)} & .it.nw{animation:~n 1.2s ease-out} & .it.nw i{background:var(--blue)} & .ind{position:absolute;left:50%;top:0;width:30px;height:30px;margin-left:-15px;border-radius:50%;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.14);display:grid;place-items:center;color:var(--blue);transform:translateY(-36px);z-index:2} & .ind svg{width:16px;height:16px} & .ind.spin svg{animation:~s .7s linear infinite} & .hn{position:absolute;bottom:8px;left:0;right:0;text-align:center;font-size:10px;color:var(--sub2)} @keyframes ~s{to{transform:rotate(360deg)}} @keyframes ~n{from{background:var(--blue-soft)}}`,
      init(el) {
        const ph = q(el, '.ph'), ls = q(el, '.ls'), ind = q(el, '.ind'), sv = q(ind, 'svg');
        let y0 = null, d = 0, busy = 0, cnt = 1;
        const set = v => { ls.style.transform = `translateY(${v}px)`; ind.style.transform = `translateY(${v - 36}px)`; ind.style.opacity = Math.min(1, v / 40); if (!busy) sv.style.transform = `rotate(${v * 5}deg)`; };
        const tr = s => { ls.style.transition = ind.style.transition = s; };
        ph.addEventListener('pointerdown', e => { if (busy) return; y0 = e.clientY; d = 0; ph.setPointerCapture(e.pointerId); tr('none'); });
        ph.addEventListener('pointermove', e => { if (y0 == null) return; d = Math.min(80, Math.max(0, e.clientY - y0) * .5); set(d); });
        const end = () => {
          if (y0 == null) return; y0 = null;
          tr('transform .35s cubic-bezier(.2,.9,.3,1.2), opacity .2s');
          if (d >= 48) {
            set(52); busy = 1; sv.style.transform = ''; ind.classList.add('spin');
            setTimeout(() => {
              const n = document.createElement('div');
              n.innerHTML = row('새 소식 ' + (cnt++) + '건', '방금 전');
              const it = n.firstChild; it.classList.add('nw'); ls.insertBefore(it, ls.firstChild);
              if (ls.children.length > 4) ls.lastChild.remove();
              ind.classList.remove('spin'); busy = 0; set(0);
            }, 1000);
          } else set(0);
          d = 0;
        };
        ph.addEventListener('pointerup', end); ph.addEventListener('pointercancel', end);
      }
    },
    /* 6 무한 스크롤 */
    {
      ko: '무한 스크롤', en: 'Infinite scroll', hint: 'scroll',
      desc: '목록 끝에 닿으면 다음 내용을 알아서 불러와 이어 붙여요. 피드나 검색 결과처럼 끝없이 둘러보는 화면에 써요.',
      prompt: '목록에 무한 스크롤을 만들어줘. 스크롤이 바닥에서 30px 이내로 오면 맨 아래에 14px 스피너와 "불러오는 중"을 보여주고, 700ms 뒤 항목 4개를 이어 붙여줘. 새 항목은 400ms cubic-bezier(.2,0,0,1)로 8px 아래에서 페이드인하고 60ms 간격으로 차례로 나타나게 해줘. 불러오는 중엔 중복 요청을 막고, 30개를 넘으면 "모두 봤어요"로 끝을 알려줘. 새 항목이 붙을 때 포커스가 튀지 않게 해줘.',
      html: `<div class="cd bx"><div class="ls"></div><div class="ld" role="status"><i></i><span>불러오는 중</span></div></div>`,
      css: `& .bx{width:200px;height:176px;overflow-y:auto;padding:4px 12px;overscroll-behavior:contain;text-align:left} & .it{display:flex;gap:8px;align-items:center;padding:8px 0;border-bottom:1px solid var(--line);font-size:12px;font-weight:600} & .it i{width:26px;height:26px;border-radius:8px;flex:none} & .it.in{animation:~in 400ms cubic-bezier(.2,0,0,1) both} & .ld{display:flex;align-items:center;justify-content:center;gap:6px;padding:12px 0;font-size:11px;color:var(--sub)} & .ld i{width:14px;height:14px;border:2px solid var(--line);border-top-color:var(--blue);border-radius:50%;animation:~s .7s linear infinite} & .ld.end i{display:none} @keyframes ~in{from{opacity:0;transform:translateY(8px)}} @keyframes ~s{to{transform:rotate(360deg)}}`,
      init(el) {
        const bx = q(el, '.bx'), ls = q(el, '.ls'), ld = q(el, '.ld');
        const hues = ['#e8f3ff', '#ffeef0', '#fff6e0', '#e6f8f0', '#f0ecff'];
        let n = 0, busy = 0;
        const add = (k, anim) => { for (let j = 0; j < k; j++) { n++; const d = document.createElement('div'); d.className = 'it' + (anim ? ' in' : ''); d.style.animationDelay = j * 60 + 'ms'; d.innerHTML = `<i style="background:${hues[n % 5]}"></i>게시글 ${n}번`; ls.appendChild(d); } };
        add(5);
        bx.addEventListener('scroll', () => {
          if (busy || n >= 30 || bx.scrollTop + bx.clientHeight < bx.scrollHeight - 30) return;
          busy = 1;
          setTimeout(() => { add(4, 1); busy = 0; if (n >= 30) { ld.classList.add('end'); q(ld, 'span').textContent = '모두 봤어요'; } }, 700);
        });
      }
    },
    /* 7 타이핑 인디케이터 */
    {
      ko: '타이핑 인디케이터', en: 'Typing indicator', hint: 'hover',
      desc: '상대가 답장을 쓰는 중일 때 말풍선 안 점 세 개가 통통 튀어요. 채팅에서 "곧 답이 와요"를 알려줄 때 써요.',
      prompt: '채팅 화면에 타이핑 인디케이터를 만들어줘. 상대 쪽 흰 말풍선(radius 16px, 왼쪽 아래만 4px) 안에 7px 회색 점 3개를 4px 간격으로 놓고, 1.2초 cubic-bezier(.45,0,.55,1) 무한 반복으로 위로 5px 튀며 진해지게 하되 150ms씩 늦게 시작해줘. 말풍선은 처음 나타날 때 왼쪽 아래 기준으로 scale .6→1, 300ms cubic-bezier(.34,1.56,.64,1)로 튀어나오게 해줘. 아래에 "오민석 님이 입력 중…"을 aria-live로 읽어줘.',
      html: `<div class="cht"><div class="bb me">오늘 저녁 뭐 먹을까?</div><div class="bb tp" aria-hidden="true"><i></i><i></i><i></i></div><p class="s" aria-live="polite">오민석 님이 입력 중…</p></div>`,
      css: `& .cht{width:210px;display:flex;flex-direction:column;gap:8px} & .bb{padding:9px 12px;border-radius:16px;font-size:12px;max-width:80%} & .me{align-self:flex-end;background:var(--blue);color:#fff;border-bottom-right-radius:4px} & .tp{align-self:flex-start;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.06);border-bottom-left-radius:4px;display:flex;gap:4px;padding:13px 14px;transform-origin:0 100%} & .tp i{width:7px;height:7px;border-radius:50%;background:var(--sub2)} & .cht .s{align-self:flex-start;margin:0 0 0 4px} &.hov .tp{animation:~in 300ms cubic-bezier(.34,1.56,.64,1)} &.hov .tp i{animation:~b 1.2s cubic-bezier(.45,0,.55,1) infinite} &.hov .tp i:nth-child(2){animation-delay:.15s} &.hov .tp i:nth-child(3){animation-delay:.3s} @keyframes ~in{from{transform:scale(.6);opacity:0}} @keyframes ~b{0%,60%,100%{transform:none;background:var(--sub2)}30%{transform:translateY(-5px);background:var(--sub)}}`
    },
    /* 8 점 로딩 */
    {
      ko: '점 로딩', en: 'Dot loader', hint: 'hover',
      desc: '점 세 개가 차례로 커졌다 작아지며 기다림을 알려요. 버튼 안이나 작은 영역처럼 스피너가 크게 느껴지는 곳에 써요.',
      prompt: '점 세 개짜리 로딩 표시를 만들어줘. 12px 파란 점을 8px 간격으로 놓고, 900ms cubic-bezier(.45,0,.55,1) 무한 반복으로 scale .7→1, opacity .3→1로 커졌다 돌아오게 하되 150ms씩 늦게 시작해서 물결처럼 보이게 해줘. 아래 11px 회색 "잠시만 기다려 주세요" 문구를 둬. role="status"에 aria-label을 넣고, 움직임 줄이기 설정에서는 opacity만 바꿔줘.',
      html: `<div class="col" role="status" aria-label="불러오는 중"><div class="dl"><i></i><i></i><i></i></div><p class="s">잠시만 기다려 주세요</p></div>`,
      css: `& .dl{display:flex;gap:8px;margin-bottom:14px} & .dl i{width:12px;height:12px;border-radius:50%;background:var(--blue);opacity:.3;transform:scale(.7)} & .dl i:first-child{opacity:1;transform:none} &.hov .dl i{animation:~d 900ms cubic-bezier(.45,0,.55,1) infinite} &.hov .dl i:nth-child(2){animation-delay:150ms} &.hov .dl i:nth-child(3){animation-delay:300ms} @keyframes ~d{0%,80%,100%{opacity:.3;transform:scale(.7)}40%{opacity:1;transform:scale(1)}}`
    },
    /* 9 페이지 인디케이터 */
    {
      ko: '페이지 인디케이터', en: 'Page indicator', hint: 'hover',
      desc: '슬라이드가 넘어갈 때 아래 점이 애벌레처럼 늘어났다 줄며 옮겨 가요. 배너나 온보딩처럼 몇 장 중 몇 번째인지 보여줄 때 써요.',
      prompt: '배너 캐러셀에 늘어나는 페이지 인디케이터를 만들어줘. 8px 회색 점 4개를 8px 간격으로 놓고, 현재 위치는 파란 알약 하나가 덮게 해줘. 다음으로 넘어갈 때 알약의 앞쪽 끝이 220ms 먼저 cubic-bezier(.4,0,.2,1)로 늘어나고 뒤쪽 끝은 110ms 늦게 따라와서 애벌레처럼 움직이게 해줘(뒤로 갈 땐 반대). 슬라이드는 450ms cubic-bezier(.65,0,.35,1)로 넘기고, 점을 누르면 해당 장으로 가게 하고 aria-current로 현재 장을 알려줘.',
      html: `<div class="col"><div class="vp"><div class="tr"><div>이번 주 혜택 🎁</div><div>하루마켓 신상품 출시</div><div>친구 초대 이벤트</div><div>연말 세일 최대 50%</div></div></div><div class="dots">${rep(4, k => `<i data-k="${k}"${k ? '' : ' aria-current="true"'}></i>`)}<b class="th"></b></div></div>`,
      css: `& .vp{width:200px;height:116px;border-radius:14px;overflow:hidden;margin-bottom:14px} & .tr{display:flex;height:100%;transition:transform 450ms cubic-bezier(.65,0,.35,1)} & .tr div{flex:none;width:100%;display:flex;align-items:flex-end;padding:14px;color:#fff;font-weight:800;font-size:14px} & .tr div:nth-child(1){background:linear-gradient(135deg,#3182f6,#7c5cff)} & .tr div:nth-child(2){background:linear-gradient(135deg,#ff8a5c,#f04452)} & .tr div:nth-child(3){background:linear-gradient(135deg,#03b26c,#3cc9c0)} & .tr div:nth-child(4){background:linear-gradient(135deg,#ffc342,#ff8a5c)} & .dots{position:relative;display:flex;gap:8px} & .dots i{width:8px;height:8px;border-radius:4px;background:var(--sub2);opacity:.5;cursor:pointer} & .th{position:absolute;top:0;height:8px;border-radius:4px;background:var(--blue);left:0;right:48px;pointer-events:none}`,
      init(el) {
        const tr = q(el, '.tr'), th = q(el, '.th'), dots = qa(el, '.dots i');
        let cur = 0;
        const E = 'cubic-bezier(.4,0,.2,1)';
        el._go = i => {
          if (i === cur) return;
          const fw = i > cur;
          th.style.transition = fw ? `right 220ms ${E}, left 220ms 110ms ${E}` : `left 220ms ${E}, right 220ms 110ms ${E}`;
          th.style.left = i * 16 + 'px'; th.style.right = (48 - i * 16) + 'px';
          tr.style.transform = `translateX(${-i * 100}%)`;
          dots.forEach((d, k) => k === i ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current'));
          cur = i; el._cur = i;
        };
        el._cur = 0;
        dots.forEach((d, k) => d.addEventListener('click', () => el._go(k)));
      },
      enter(el) { el._t = setInterval(() => el._go((el._cur + 1) % 4), 1500); },
      leave(el) { clearInterval(el._t); }
    },
    /* 10 알림 뱃지 */
    {
      ko: '알림 뱃지', en: 'Notification badge', hint: 'click',
      desc: '새 알림이 오면 숫자 뱃지가 톡 튀고 종이 흔들려요. 읽지 않은 알림이나 장바구니 개수를 보여줄 때 써요.',
      prompt: '헤더 종 아이콘에 알림 뱃지를 만들어줘. 56px 흰 버튼 안 26px 종 아이콘의 오른쪽 위에 빨간(#f04452) 숫자 뱃지(높이 22px, 최소 너비 22px, 흰 2px 테두리, 11px 굵은 숫자)를 붙여줘. 새 알림이 오면 숫자가 오르며 뱃지가 450ms cubic-bezier(.34,1.56,.64,1)로 scale .4→1.25→1 튀고, 종은 위쪽 축 기준으로 500ms 동안 14°→-12°→8°→-4° 흔들리게 해줘. 99 넘으면 "99+"로 줄이고, aria-label에 "알림 n개"를 넣어줘.',
      html: `<div class="col"><button class="bl" aria-label="알림 3개">${BELL}<b class="bg">3</b></button><p class="s">눌러서 알림 받기</p></div>`,
      css: `& .bl{position:relative;width:56px;height:56px;border:0;border-radius:16px;background:#fff;box-shadow:0 4px 16px rgba(0,0,0,.06);color:var(--ink);display:grid;place-items:center;margin-bottom:10px;padding:0} & .bl svg{width:26px;height:26px;transform-origin:50% 8%} & .bg{position:absolute;top:4px;right:2px;min-width:22px;height:22px;padding:0 5px;border-radius:11px;background:var(--red);color:#fff;font-size:11px;font-weight:800;line-height:18px;border:2px solid #fff;font-variant-numeric:tabular-nums} & .go svg{animation:~r 500ms cubic-bezier(.36,.07,.19,.97)} & .go .bg{animation:~p 450ms cubic-bezier(.34,1.56,.64,1)} @keyframes ~r{20%{transform:rotate(14deg)}40%{transform:rotate(-12deg)}60%{transform:rotate(8deg)}80%{transform:rotate(-4deg)}} @keyframes ~p{0%{transform:scale(.4)}60%{transform:scale(1.25)}100%{transform:scale(1)}}`,
      init(el) {
        const b = q(el, '.bl'), bg = q(el, '.bg'); let n = 3;
        el._bump = () => { n++; bg.textContent = n > 99 ? '99+' : n; b.setAttribute('aria-label', '알림 ' + n + '개'); replay(b, 'go'); };
        b.addEventListener('click', el._bump);
      },
      enter(el) { T(el, el._bump, 250); }, leave: stop
    },
    /* 11 닷 */
    {
      ko: '닷', en: 'Status dot', hint: 'click',
      desc: '프로필 사진 구석의 작은 점 색으로 접속 상태를 알려요. 메신저나 협업 툴에서 지금 대화할 수 있는지 보여줄 때 써요.',
      prompt: '사용자 목록에 상태 닷을 만들어줘. 32px 원형 프로필 오른쪽 아래에 11px 점(흰 2px 테두리)을 붙이고, 온라인은 초록(#03b26c), 자리 비움은 노랑, 오프라인은 회색으로 300ms에 색이 바뀌게 해줘. 상태가 바뀔 때 점이 400ms cubic-bezier(.34,1.56,.64,1)로 scale 1.5까지 튀고, 온라인 점 주위엔 1.6초마다 링이 scale 2.2로 퍼지며 사라지게 해줘. 색만으로 구분하지 않도록 옆에 상태 글자도 같이 써줘.',
      html: `<div class="cd w">${[['🐱', '오민석', 'on', '온라인'], ['🦊', '오민석', 'away', '자리 비움'], ['🐻', '오민석', 'offl', '오프라인']].map(a => `<div class="r ${a[2]}"><span class="av">${a[0]}<i></i></span><b>${a[1]}</b><em>${a[3]}</em></div>`).join('')}</div>`,
      css: `& .w{width:200px;padding:6px 14px;text-align:left} & .r{display:flex;align-items:center;gap:10px;padding:8px 0;cursor:pointer} & .r+.r{border-top:1px solid var(--line)} & .av{position:relative;width:32px;height:32px;border-radius:50%;background:var(--bg);display:grid;place-items:center;font-size:16px;flex:none} & .av i{position:absolute;right:-1px;bottom:-1px;width:11px;height:11px;border-radius:50%;border:2px solid #fff;background:var(--sub2);transition:background .3s} & .av i:after{content:'';position:absolute;inset:-2px;border-radius:50%;border:2px solid var(--green);opacity:0} & .r b{flex:1;font-size:13px} & .r em{font-style:normal;font-size:11px;color:var(--sub);transition:color .3s} & .on .av i{background:var(--green)} & .on em{color:var(--green)} & .away .av i{background:var(--yellow)} & .bump .av i{animation:~b 400ms cubic-bezier(.34,1.56,.64,1)} &.hov .on .av i:after{animation:~p 1.6s ease-out infinite} @keyframes ~b{50%{transform:scale(1.5)}} @keyframes ~p{0%{transform:scale(1);opacity:.6}100%{transform:scale(2.2);opacity:0}}`,
      init(el) {
        qa(el, '.r').forEach(r => r.addEventListener('click', () => {
          const on = r.classList.contains('on');
          r.classList.remove('on', 'away', 'offl'); r.classList.add(on ? 'offl' : 'on');
          q(r, 'em').textContent = on ? '오프라인' : '온라인';
          replay(r, 'bump');
        }));
      }
    },
    /* 12 라이브 뱃지 */
    {
      ko: '라이브 뱃지', en: 'LIVE badge', hint: 'hover',
      desc: '빨간 LIVE 표시 안의 점이 깜빡이며 지금 방송 중임을 알려요. 라이브 커머스나 생중계 썸네일에 붙여서 써요.',
      prompt: '방송 썸네일에 라이브 뱃지를 만들어줘. 왼쪽 위 8px 위치에 빨간(#f04452) 알약 뱃지(10px 굵은 "LIVE", 자간 .04em, 안쪽 6px 흰 점)를 두고, 흰 점은 1초 ease-in-out으로 opacity 1↔.25 깜빡이게 해줘. 옆에는 반투명 검정 배경의 시청자 수를 두고 700ms마다 숫자가 오를 때 180ms 동안 scale 1.15로 살짝 튀게 해줘. 깜빡임은 초당 3회를 넘지 않게 하고, 뱃지에 aria-label="생방송 중"을 넣어줘.',
      html: `<div class="cd w"><div class="th"><span class="lv" aria-label="생방송 중"><i></i>LIVE</span><span class="vw">${ic('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>')}<b>12,480</b></span></div><p class="t">겨울 패딩 특가 라이브</p></div>`,
      css: `& .w{width:200px;padding:8px;text-align:left} & .th{position:relative;height:112px;border-radius:10px;background:linear-gradient(135deg,#ff9a6b,#f04452 55%,#7c5cff)} & .lv{position:absolute;left:8px;top:8px;display:flex;align-items:center;gap:4px;background:var(--red);color:#fff;font-size:10px;font-weight:800;letter-spacing:.04em;padding:3px 7px;border-radius:5px;box-shadow:0 0 0 0 rgba(240,68,82,.5)} & .lv i{width:6px;height:6px;border-radius:50%;background:#fff} &.hov .lv i{animation:~b 1s ease-in-out infinite} &.hov .lv{animation:~g 2s ease-out infinite} & .vw{position:absolute;left:58px;top:8px;background:rgba(0,0,0,.45);color:#fff;font-size:10px;padding:3px 7px;border-radius:5px;display:flex;gap:4px;align-items:center} & .vw svg{width:11px;height:11px} & .vw b{display:inline-block;font-variant-numeric:tabular-nums} & .vw b.tk{animation:~t 180ms ease-out} & .w .t{padding:8px 4px 2px;font-size:13px} @keyframes ~b{50%{opacity:.25}} @keyframes ~g{0%{box-shadow:0 0 0 0 rgba(240,68,82,.5)}70%,100%{box-shadow:0 0 0 8px rgba(240,68,82,0)}} @keyframes ~t{50%{transform:scale(1.15)}}`,
      enter(el) { const b = q(el, '.vw b'); el._t = setInterval(() => { b.textContent = fmt(+b.textContent.replace(/,/g, '') + 1 + Math.floor(Math.random() * 30)); replay(b, 'tk'); }, 700); },
      leave(el) { clearInterval(el._t); }
    },
    /* 13 진행 바 */
    {
      ko: '진행 바', en: 'Progress bar', hint: 'hover',
      desc: '가로 막대가 차오르며 얼마나 진행됐는지 숫자와 함께 보여줘요. 업로드, 다운로드처럼 진행률을 알 수 있는 작업에 써요.',
      prompt: '파일 업로드 진행 바를 만들어줘. 카드 위쪽에 파일명과 오른쪽 퍼센트(18px 굵게, tabular-nums)를, 아래에 8px 높이 둥근 바(배경 #f2f4f6, 채움 파랑)를 놓아줘. 진행은 35%→62%→100%처럼 구간마다 600ms easeInOutCubic으로 채우고 250ms씩 멈추게 해서 실제 업로드처럼 보이게 하고, 숫자도 같은 곡선으로 함께 올려줘. 100%가 되면 바를 초록으로 바꾸고, role="progressbar"와 aria-valuenow를 갱신해줘.',
      html: `<div class="cd w"><div class="r"><span>report.pdf</span><b class="n">48%</b></div><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="48"><i></i></div><p class="s">2.4MB 중 1.2MB</p></div>`,
      css: `& .w{width:210px;padding:16px 18px;text-align:left} & .r{display:flex;justify-content:space-between;align-items:baseline;font-size:12px;font-weight:600;color:var(--ink2)} & .n{font-size:18px;font-weight:800;color:var(--ink);font-variant-numeric:tabular-nums;transition:color .3s} & .bar{height:8px;border-radius:4px;background:var(--bg);margin:8px 0 2px;overflow:hidden} & .bar i{display:block;height:100%;width:48%;border-radius:4px;background:var(--blue);transition:background .3s} & .fin .bar i{background:var(--green)} & .fin .n{color:var(--green)}`,
      enter(el) {
        const w = q(el, '.w'), i = q(el, '.bar i'), n = q(el, '.n'), bar = q(el, '.bar'), s = q(el, '.s');
        const set = v => { i.style.width = v + '%'; n.textContent = Math.round(v) + '%'; bar.setAttribute('aria-valuenow', Math.round(v)); s.textContent = `2.4MB 중 ${(2.4 * v / 100).toFixed(1)}MB`; };
        const steps = [35, 62, 100]; let k = 0, cur = 0;
        w.classList.remove('fin'); set(0);
        const nx = () => { if (k >= steps.length) { w.classList.add('fin'); return; } const a = cur, b = steps[k++]; tw(el, 600, t => set(a + (b - a) * t), () => { cur = b; T(el, nx, 250); }, eio); };
        T(el, nx, 200);
      },
      leave(el) { stop(el); q(el, '.w').classList.remove('fin'); q(el, '.bar i').style.width = '48%'; q(el, '.n').textContent = '48%'; q(el, '.s').textContent = '2.4MB 중 1.2MB'; }
    },
    /* 14 무한 진행 */
    {
      ko: '무한 진행', en: 'Indeterminate progress', hint: 'hover',
      desc: '끝을 알 수 없을 때 막대 조각이 계속 흘러가며 일하는 중임을 알려요. 서버 연결이나 확인 작업처럼 시간을 예측 못 할 때 써요.',
      prompt: '끝을 모르는 작업용 무한 진행 바를 만들어줘. 6px 높이 옅은 파랑(#e8f3ff) 트랙 안에 파란 조각 두 개를 넣고, 첫 조각은 1.6초 cubic-bezier(.65,.815,.735,.395)로 왼쪽 밖에서 오른쪽 밖까지, 두 번째 조각은 같은 주기에 cubic-bezier(.165,.84,.44,1)로 0.8초 늦게 더 넓게 지나가게 해서 길이가 늘었다 줄며 흐르게 해줘. 위에 "서버와 연결 중" 문구를 두고, role="progressbar"에 aria-valuenow 없이 aria-label만 넣어줘.',
      html: `<div class="cd w"><p class="t">서버와 연결 중</p><p class="s">잠시만 기다려 주세요</p><div class="bar" role="progressbar" aria-label="연결 중"><i></i><i></i></div></div>`,
      css: `& .w{width:210px;padding:16px 18px;text-align:left} & .bar{position:relative;height:6px;border-radius:3px;background:var(--blue-soft);overflow:hidden;margin-top:14px} & .bar i{position:absolute;top:0;bottom:0;border-radius:3px;background:var(--blue);animation:~a 1.6s cubic-bezier(.65,.815,.735,.395) -.35s infinite paused} & .bar i+i{animation:~b 1.6s cubic-bezier(.165,.84,.44,1) -1.15s infinite paused} &.hov .bar i{animation-play-state:running} @keyframes ~a{0%{left:-35%;right:100%}60%,100%{left:100%;right:-90%}} @keyframes ~b{0%{left:-200%;right:100%}60%,100%{left:107%;right:-8%}}`
    },
    /* 15 단계 표기 */
    {
      ko: '단계 표기', en: 'Step indicator', hint: 'click',
      desc: '여러 단계 중 지금 몇 번째인지 동그라미와 선으로 보여줘요. 주문, 가입처럼 순서가 정해진 흐름의 맨 위에 써요.',
      prompt: '주문 흐름 상단에 단계 표기를 만들어줘. 28px 원 4개(정보·배송·결제·완료)를 2px 회색 선으로 잇고 원 아래 10px 라벨을 둬. 다음 단계로 가면 지난 선이 350ms cubic-bezier(.65,0,.35,1)로 scaleX 0→1 파랗게 채워지고, 지난 원은 파랑으로 채워지며 숫자 대신 체크가 cubic-bezier(.34,1.56,.64,1)로 튀어나오게 해줘. 현재 원은 파란 테두리와 4px 옅은 파랑 링으로 강조하고, 컨테이너에 aria-current="step"으로 현재 단계를 알려줘.',
      html: `<div class="col"><div class="stp">${['정보', '배송', '결제', '완료'].map((t, k) => `${k ? '<b class="ln"><u></u></b>' : ''}<div class="sp${k ? '' : ' cur'}"><i><span>${k + 1}</span>${SVG_CK}</i><em>${t}</em></div>`).join('')}</div><button class="btn nx">다음 단계</button></div>`,
      css: `& .stp{display:flex;align-items:flex-start;width:224px;margin-bottom:20px} & .sp{display:flex;flex-direction:column;align-items:center;gap:6px;width:32px;flex:none} & .sp i{position:relative;width:28px;height:28px;border-radius:50%;background:#fff;border:2px solid var(--line);color:var(--sub);font-style:normal;font-size:12px;font-weight:700;display:grid;place-items:center;transition:background .3s,border-color .3s,color .3s,box-shadow .3s} & .sp i span{transition:opacity .15s} & .sp i svg{position:absolute;width:15px;height:15px;fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;opacity:0;transform:scale(.3);transition:transform .35s cubic-bezier(.34,1.56,.64,1),opacity .2s} & .sp em{font-style:normal;font-size:10px;color:var(--sub);white-space:nowrap} & .cur i{border-color:var(--blue);color:var(--blue);box-shadow:0 0 0 4px var(--blue-soft);transition-delay:.2s} & .cur em{color:var(--blue);font-weight:700} & .dn i{background:var(--blue);border-color:var(--blue)} & .dn i span{opacity:0} & .dn i svg{opacity:1;transform:none} & .dn em{color:var(--ink2)} & .ln{flex:1;height:2px;background:var(--line);margin-top:13px;position:relative;overflow:hidden} & .ln u{position:absolute;inset:0;background:var(--blue);transform:scaleX(0);transform-origin:left;transition:transform 350ms cubic-bezier(.65,0,.35,1)} & .ln.f u{transform:none}`,
      init(el) {
        const sp = qa(el, '.sp'), ln = qa(el, '.ln'), b = q(el, '.nx'); let k = 0;
        const draw = () => {
          sp.forEach((s, j) => { s.classList.toggle('dn', j < k); s.classList.toggle('cur', j === k); j === k ? s.setAttribute('aria-current', 'step') : s.removeAttribute('aria-current'); });
          ln.forEach((l, j) => l.classList.toggle('f', j < k));
          b.textContent = k >= 4 ? '처음으로' : k === 3 ? '완료하기' : '다음 단계';
        };
        b.addEventListener('click', () => { k = k >= 4 ? 0 : k + 1; draw(); });
      }
    },
    /* 16 원형 진행 */
    {
      ko: '원형 진행', en: 'Circular progress', hint: 'hover',
      desc: '동그란 링이 시계 방향으로 차오르며 진행률을 보여줘요. 공간이 좁거나 숫자를 가운데 크게 보여주고 싶을 때 써요.',
      prompt: '원형 진행 표시를 만들어줘. 96px SVG에 r 34, stroke 7px 회색 링을 깔고 위에 파란 링(라운드 캡)을 -90도 돌려 12시부터 그리게 해줘. stroke-dashoffset을 1.6초 easeOutCubic으로 줄이며 가운데 20px 굵은 퍼센트 숫자를 함께 올리고, 100%가 되면 링이 초록으로 바뀌고 숫자 대신 체크가 450ms cubic-bezier(.34,1.56,.64,1)로 튀어나오게 해줘. role="progressbar"에 aria-valuenow를 갱신해줘.',
      html: `<div class="col"><div class="rg" role="progressbar" aria-valuenow="64"><svg viewBox="0 0 80 80"><circle class="bgc" cx="40" cy="40" r="34"/><circle class="fg" cx="40" cy="40" r="34"/></svg><b class="n">64%</b><span class="ok">${CHK}</span></div><p class="s">저장 공간 정리 중</p></div>`,
      css: `& .rg{position:relative;width:96px;height:96px;margin-bottom:8px} & .rg svg{width:100%;height:100%;transform:rotate(-90deg)} & circle{fill:none;stroke-width:7} & .bgc{stroke:var(--line)} & .fg{stroke:var(--blue);stroke-linecap:round;stroke-dasharray:213.6;stroke-dashoffset:76.9;transition:stroke .3s} & .n{position:absolute;inset:0;display:grid;place-items:center;font-size:20px;font-weight:800;font-variant-numeric:tabular-nums;transition:opacity .2s,transform .2s} & .ok{position:absolute;inset:0;display:grid;place-items:center;color:var(--green);transform:scale(0)} & .ok svg{width:32px;height:32px;stroke-width:3} & .fin .fg{stroke:var(--green)} & .fin .n{opacity:0;transform:scale(.6)} & .fin .ok{transform:scale(1);transition:transform .45s .1s cubic-bezier(.34,1.56,.64,1)}`,
      enter(el) {
        const rg = q(el, '.rg'), fg = q(el, '.fg'), n = q(el, '.n');
        rg.classList.remove('fin');
        tw(el, 1600, t => { fg.style.strokeDashoffset = 213.6 * (1 - t); const v = Math.round(t * 100); n.textContent = v + '%'; rg.setAttribute('aria-valuenow', v); }, () => rg.classList.add('fin'));
      },
      leave(el) { stop(el); q(el, '.rg').classList.remove('fin'); q(el, '.fg').style.strokeDashoffset = ''; q(el, '.n').textContent = '64%'; }
    },
    /* 17 스크롤 진행바 */
    {
      ko: '스크롤 진행바', en: 'Scroll progress', hint: 'scroll',
      desc: '글을 내리는 만큼 화면 맨 위 얇은 막대가 차올라요. 긴 글이나 아티클에서 얼마나 읽었는지 알려줄 때 써요.',
      prompt: '긴 글 화면 맨 위에 스크롤 진행바를 만들어줘. 상단에 4px 높이 막대를 고정하고, 스크롤 위치÷(전체 높이-보이는 높이) 비율로 파란 채움을 transform: scaleX(0~1), transform-origin left로 늘려줘. width 대신 transform을 쓰고 80ms linear 트랜지션으로 부드럽게 따라오게 해줘. 오른쪽 아래에는 읽은 비율을 작은 검정 알약에 퍼센트로 보여주고, 진행바는 aria-hidden으로 장식 처리해줘.',
      html: `<div class="cd w"><div class="pb" aria-hidden="true"><i></i></div><div class="bx"><h4>겨울철 전기요금 아끼는 법</h4><p>난방기를 켜기 전에 창문 틈새부터 막아 보세요. 문풍지 하나로 실내 온도가 2도 가까이 올라가요.</p><p>전기장판은 처음에 고온으로 데운 뒤 중간 온도로 낮추면 전력을 30% 넘게 아낄 수 있어요.</p><p>가습기를 함께 틀면 같은 온도에서도 더 따뜻하게 느껴져요. 습도는 40~60%가 좋아요.</p><p>마지막으로 대기전력! 쓰지 않는 플러그만 뽑아도 한 달 몇천 원이 절약돼요.</p></div><span class="pc">0%</span></div>`,
      css: `& .w{position:relative;width:210px;height:178px;overflow:hidden;text-align:left} & .pb{position:absolute;left:0;right:0;top:0;height:4px;background:var(--bg);z-index:1} & .pb i{display:block;height:100%;background:var(--blue);transform:scaleX(0);transform-origin:left;transition:transform 80ms linear} & .bx{height:100%;overflow-y:auto;padding:16px 14px 30px} & .bx h4{margin:0 0 8px;font-size:14px;font-weight:800} & .bx p{margin:0 0 10px;font-size:12px;line-height:1.6;color:var(--ink2)} & .pc{position:absolute;right:10px;bottom:10px;font-size:10px;font-weight:700;background:var(--ink);color:#fff;padding:3px 7px;border-radius:8px;opacity:.88;font-variant-numeric:tabular-nums}`,
      init(el) {
        const bx = q(el, '.bx'), i = q(el, '.pb i'), pc = q(el, '.pc');
        bx.addEventListener('scroll', () => { const r = bx.scrollTop / Math.max(1, bx.scrollHeight - bx.clientHeight); i.style.transform = `scaleX(${r})`; pc.textContent = Math.round(r * 100) + '%'; });
      }
    },
    /* 18 버튼 로딩 */
    {
      ko: '버튼 로딩', en: 'Button loading', hint: 'click',
      desc: '누른 버튼 안에서 글자가 스피너로 바뀌고 끝나면 결과를 보여줘요. 저장이나 전송처럼 버튼 크기를 그대로 둔 채 기다리게 할 때 써요.',
      prompt: '저장 버튼에 로딩 상태를 만들어줘. 170x48px 파란 버튼을 누르면 120ms 동안 scale .96으로 눌리고, 글자는 200ms에 위로 8px 사라지며 가운데 20px 흰 스피너(.7초 회전)가 나타나게 해줘. 버튼 너비는 그대로 두고 배경만 살짝 연하게 바꿔 비활성처럼 보이게 해줘. 1.4초 뒤 초록 배경에 체크와 "저장됐어요"가 300ms cubic-bezier(.2,0,0,1)로 아래에서 올라오고 1.5초 뒤 원래대로 돌아오게 해줘. 로딩 중엔 disabled와 aria-busy를 걸어줘.',
      html: `<button class="bt"><span class="lb">저장하기</span><i class="sp"></i><span class="dn">${CHK}저장됐어요</span></button>`,
      css: `& .bt{position:relative;width:170px;height:48px;border:0;border-radius:12px;background:var(--blue);color:#fff;font-weight:700;font-size:14px;overflow:hidden;transition:background .25s,transform .12s cubic-bezier(.3,0,.5,1)} & .bt:active{transform:scale(.96)} & .lb,& .dn{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:6px;transition:opacity .2s,transform .3s cubic-bezier(.2,0,0,1)} & .dn{opacity:0;transform:translateY(10px)} & .dn svg{width:16px;height:16px;stroke-width:3} & .sp{position:absolute;left:50%;top:50%;width:20px;height:20px;margin:-10px;border-radius:50%;border:2.5px solid rgba(255,255,255,.35);border-top-color:#fff;opacity:0;transition:opacity .2s;animation:~s .7s linear infinite} & .ld{background:#64a8ff;cursor:progress} & .ld .lb{opacity:0;transform:translateY(-10px)} & .ld .sp{opacity:1} & .ok{background:var(--green)} & .ok .lb{opacity:0;transform:translateY(-10px)} & .ok .dn{opacity:1;transform:none} @keyframes ~s{to{transform:rotate(360deg)}}`,
      init(el) {
        const b = q(el, '.bt');
        b.addEventListener('click', () => {
          if (b._busy) return; b._busy = 1; b.classList.add('ld'); b.setAttribute('aria-busy', 'true');
          setTimeout(() => { b.classList.remove('ld'); b.classList.add('ok'); b.setAttribute('aria-busy', 'false'); }, 1400);
          setTimeout(() => { b.classList.remove('ok'); b._busy = 0; }, 2900);
        });
      }
    },
    /* 19 체크 그리기 */
    {
      ko: '체크 그리기', en: 'Check draw', hint: 'hover',
      desc: '파란 원이 톡 튀어나온 뒤 체크가 한 획으로 그어지고 링이 퍼져요. 작은 완료 피드백에 손으로 쓴 듯한 맛을 줄 때 써요.',
      prompt: '완료 체크 마이크로 인터랙션을 만들어줘. 64px 파란 원이 450ms cubic-bezier(.34,1.56,.64,1)로 scale 0→1 튀어나오고, 260ms 뒤 흰 체크(stroke 2.6px, 라운드 캡)가 stroke-dashoffset 20→0으로 280ms cubic-bezier(.65,0,.35,1)에 그려지게 해줘. 400ms에는 같은 색 2px 링이 scale 1→1.6, opacity .6→0으로 600ms 동안 퍼지게 해줘. 누를 때마다 다시 재생하고, 아이콘엔 aria-label="완료"를 넣어줘.',
      html: `<div class="col"><button class="cb" aria-label="완료">${SVG_CK}</button><p class="s">눌러서 다시 보기</p></div>`,
      css: `& .cb{position:relative;width:64px;height:64px;border:0;border-radius:50%;background:var(--blue);color:#fff;display:grid;place-items:center;margin-bottom:14px;padding:0;box-shadow:0 6px 16px rgba(49,130,246,.35)} & .cb svg{width:32px;height:32px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:20} & .cb:after{content:'';position:absolute;inset:0;border-radius:50%;border:2px solid var(--blue);opacity:0} &.on .cb{animation:~b 450ms cubic-bezier(.34,1.56,.64,1) both} &.on .cb svg{animation:~d 280ms 260ms cubic-bezier(.65,0,.35,1) both} &.on .cb:after{animation:~r 600ms 400ms ease-out} @keyframes ~b{from{transform:scale(0)}to{transform:scale(1)}} @keyframes ~d{from{stroke-dashoffset:20}to{stroke-dashoffset:0}} @keyframes ~r{from{opacity:.6;transform:scale(1)}to{opacity:0;transform:scale(1.6)}}`,
      init: clickReplay, enter: rp, leave: off
    },
    /* 20 체크박스 */
    {
      ko: '체크박스', en: 'Animated checkbox', hint: 'click',
      desc: '누르면 상자가 살짝 눌렸다가 가운데부터 파랗게 차고 체크가 그어져요. 약관 동의나 설정 목록의 체크박스를 쫀득하게 만들 때 써요.',
      prompt: '애니메이션 체크박스를 만들어줘. 22px 상자(radius 7px, 2px 회색 테두리)를 누르는 동안 scale .85로 눌리게 하고, 체크되면 안쪽 파란 배경이 250ms cubic-bezier(.34,1.56,.64,1)로 가운데부터 scale 0→1 차오르게 해줘. 흰 체크(stroke 3px)는 100ms 늦게 stroke-dashoffset 20→0으로 250ms 동안 그려지고, 해제할 땐 100ms로 빠르게 지워지게 해줘. 실제 input type="checkbox"를 숨겨 두고 라벨과 연결해서 키보드 스페이스로도 토글되게 해줘.',
      html: `<div class="cd w">${['전체 동의', '이용약관 (필수)', '마케팅 수신 (선택)'].map((t, k) => `<div class="r${k === 1 ? ' ck' : ''}" role="checkbox" aria-checked="${k === 1}"><span class="bx">${SVG_CK}</span>${t}</div>`).join('')}</div>`,
      css: `& .w{width:200px;padding:6px 16px;text-align:left} & .r{display:flex;align-items:center;gap:10px;padding:10px 0;font-size:13px;font-weight:600;cursor:pointer} & .r:first-child{border-bottom:1px solid var(--line);font-weight:700} & .bx{position:relative;width:22px;height:22px;border-radius:7px;border:2px solid var(--sub2);transition:border-color .2s,transform .15s cubic-bezier(.3,0,.5,1);flex:none} & .bx:before{content:'';position:absolute;inset:-2px;border-radius:7px;background:var(--blue);transform:scale(0);transition:transform .2s cubic-bezier(.4,0,1,1)} & .bx svg{position:absolute;inset:-2px;width:22px;height:22px;fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:20;stroke-dashoffset:20;transition:stroke-dashoffset .1s} & .r:active .bx{transform:scale(.85)} & .ck .bx{border-color:var(--blue)} & .ck .bx:before{transform:scale(1);transition:transform .25s cubic-bezier(.34,1.56,.64,1)} & .ck .bx svg{stroke-dashoffset:0;transition:stroke-dashoffset .25s .1s cubic-bezier(.65,0,.35,1)}`,
      init(el) {
        const rs = qa(el, '.r');
        const sync = () => { const all = rs.slice(1).every(r => r.classList.contains('ck')); rs[0].classList.toggle('ck', all); rs[0].setAttribute('aria-checked', all); };
        rs.forEach((r, k) => r.addEventListener('click', () => {
          const v = !r.classList.contains('ck');
          (k ? [r] : rs).forEach(x => { x.classList.toggle('ck', v); x.setAttribute('aria-checked', v); });
          if (k) sync();
        }));
      }
    },
    /* 21 컨페티 */
    {
      ko: '컨페티', en: 'Confetti burst', hint: 'click',
      desc: '누른 자리에서 색종이가 팡 터져 흩어져요. 버튼 하나의 성공 순간을 짧고 가볍게 축하해 줄 때 써요.',
      prompt: '클릭 위치에서 터지는 컨페티를 만들어줘. 누른 좌표를 기준으로 4~8px 색종이 28개(파랑·빨강·노랑·초록·보라, 사각형과 원 섞기)를 위쪽 ±65도로 45~120px 흩뿌리고, 35% 지점부터 회전하며 150px 떨어지면서 1.1~1.7초에 사라지게 해줘. Web Animations API와 cubic-bezier(.2,.6,.4,1)를 쓰고 끝난 요소는 지워줘. 버튼은 누를 때 scale .94로 눌리게 하고, 컨페티는 pointer-events:none, 움직임 줄이기 설정이면 생략해줘.',
      html: `<div class="col"><button class="btn bg">🎉 축하하기</button><p class="s">아무 곳이나 눌러도 터져요</p></div>`,
      css: `& .bg{padding:12px 22px;font-size:14px;border-radius:14px;box-shadow:0 6px 16px rgba(49,130,246,.3)} & .bg:active{transform:scale(.94)} & .col .s{margin-top:14px}`,
      init(el) {
        el.addEventListener('pointerdown', e => { const r = el.getBoundingClientRect(); confetti(el, e.clientX - r.left, e.clientY - r.top, 28); });
      },
      enter(el) { const c = center(el, q(el, '.bg')); confetti(el, c[0], c[1], 24); }
    },
    /* 22 토스트 */
    {
      ko: '토스트', en: 'Toast', hint: 'click',
      desc: '화면 아래에서 짧은 알림이 톡 올라왔다가 알아서 사라져요. "저장했어요"처럼 가벼운 결과를 방해 없이 알릴 때 써요.',
      prompt: '저장 결과를 알리는 토스트를 만들어줘. 화면 아래 16px 위치 가운데에 반투명 검정(rgba(25,31,40,.92)) 박스(radius 14px, 패딩 11px 16px, 13px 흰 글자, 초록 체크 아이콘)를 띄워줘. 나타날 땐 아래에서 450ms cubic-bezier(.2,.9,.3,1.25)로 살짝 튀어 오르고, 1.8초 뒤 250ms cubic-bezier(.4,0,1,1)로 내려가며 사라지게 해줘. 다시 누르면 타이머만 연장하고, role="status"와 aria-live="polite"로 읽어줘.',
      html: `<button class="btn sv">저장하기</button><div class="ts" role="status" aria-live="polite">${CHK}<span>저장했어요</span></div>`,
      css: `& .sv{padding:11px 24px;font-size:14px;margin-bottom:30px} & .ts{position:absolute;left:50%;bottom:16px;display:flex;align-items:center;gap:8px;padding:11px 16px;border-radius:14px;background:rgba(25,31,40,.92);color:#fff;font-size:13px;font-weight:600;white-space:nowrap;transform:translate(-50%,calc(100% + 24px));opacity:0;transition:transform 250ms cubic-bezier(.4,0,1,1),opacity 250ms} & .ts svg{width:16px;height:16px;color:var(--green);stroke-width:3} & .ts.sh{transform:translate(-50%,0);opacity:1;transition:transform 450ms cubic-bezier(.2,.9,.3,1.25),opacity 200ms}`,
      init(el) {
        const ts = q(el, '.ts');
        q(el, '.sv').addEventListener('click', () => { ts.classList.add('sh'); clearTimeout(el._h); el._h = setTimeout(() => ts.classList.remove('sh'), 1800); });
      }
    },
    /* 23 스낵바 */
    {
      ko: '스낵바', en: 'Snackbar', hint: 'click',
      desc: '아래에 짧은 알림과 "실행 취소" 같은 버튼 하나가 함께 떠요. 삭제처럼 되돌릴 수 있는 동작 직후에 써요.',
      prompt: '메일 삭제 후 뜨는 스낵바를 만들어줘. 휴지통을 누르면 해당 줄이 250ms 동안 왼쪽으로 40px 밀리며 사라지고 높이가 300ms cubic-bezier(.4,0,.2,1)로 접히게 해줘. 화면 아래 12px 여백에 진한 회색(#191f28) 바(radius 12px, 12px 흰 글자 "메일을 삭제했어요", 오른쪽 파란 "실행 취소")가 400ms cubic-bezier(.2,.9,.3,1.15)로 올라오고 3초 뒤 내려가게 해줘. 실행 취소를 누르면 그 줄을 되살리고, 스낵바는 role="status"로 읽어줘.',
      html: `<div class="cd w">${[['📮', '주간 리포트가 왔어요'], ['🎟️', '공연 예매 완료 안내'], ['💳', '12월 카드 명세서']].map(a => `<div class="it"><i>${a[0]}</i><span>${a[1]}</span><button class="del" aria-label="삭제">${ic('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>')}</button></div>`).join('')}<p class="em">받은 메일이 없어요</p></div><div class="sb" role="status"><span>메일을 삭제했어요</span><button class="un">실행 취소</button></div>`,
      css: `& .w{position:relative;width:210px;height:140px;padding:4px 12px;margin-bottom:40px;text-align:left} & .it{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:600;max-height:44px;padding:9px 0;overflow:hidden;border-bottom:1px solid var(--line);transition:max-height .3s cubic-bezier(.4,0,.2,1) .15s,padding .3s cubic-bezier(.4,0,.2,1) .15s,opacity .2s,transform .25s cubic-bezier(.4,0,1,1),border-color .2s} & .it span{flex:1} & .it i{font-style:normal} & .del{border:0;background:none;color:var(--sub2);width:26px;height:26px;border-radius:8px;display:grid;place-items:center;padding:0;transition:background .15s,color .15s} & .del:hover{background:var(--bg);color:var(--red)} & .del svg{width:15px;height:15px} & .it.gone{max-height:0;padding:0;opacity:0;transform:translateX(-40px);border-color:transparent} & .em{position:absolute;inset:0;display:grid;place-items:center;font-size:12px;color:var(--sub);opacity:0;transition:opacity .3s;pointer-events:none} & .w.empty .em{opacity:1;transition-delay:.3s} & .sb{position:absolute;left:12px;right:12px;bottom:12px;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 8px 9px 14px;border-radius:12px;background:var(--ink);color:#fff;font-size:12px;transform:translateY(calc(100% + 16px));transition:transform 250ms cubic-bezier(.4,0,1,1)} & .sb.sh{transform:none;transition:transform 400ms cubic-bezier(.2,.9,.3,1.15)} & .un{border:0;background:none;color:#64a8ff;font-weight:700;font-size:12px;padding:4px 6px;border-radius:6px} & .un:hover{background:rgba(255,255,255,.08)}`,
      init(el) {
        const w = q(el, '.w'), sb = q(el, '.sb'), its = qa(el, '.it'); let last = null;
        const chk = () => w.classList.toggle('empty', its.every(x => x.classList.contains('gone')));
        const hide = () => {
          sb.classList.remove('sh'); last = null;
          if (its.every(x => x.classList.contains('gone'))) setTimeout(() => { its.forEach(x => x.classList.remove('gone')); chk(); }, 700);
        };
        its.forEach(it => q(it, '.del').addEventListener('click', () => {
          it.classList.add('gone'); last = it; chk();
          sb.classList.add('sh'); clearTimeout(el._h); el._h = setTimeout(hide, 3000);
        }));
        q(el, '.un').addEventListener('click', () => { if (last) last.classList.remove('gone'); chk(); clearTimeout(el._h); hide(); });
      }
    },
    /* 24 흔들기 */
    {
      ko: '흔들기', en: 'Shake', hint: 'click',
      desc: '틀린 비밀번호를 넣으면 입력 칸이 도리도리 고개를 젓듯 흔들려요. 말보다 빨리 "아니에요"를 전할 때 써요.',
      prompt: '비밀번호가 틀렸을 때 흔들기 피드백을 만들어줘. 14px 점 4개로 된 PIN 표시를 420ms cubic-bezier(.36,.07,.19,.97)로 좌우 -8px↔8px 흔들되 점점 작아지게(8→4→2px) 해줘. 흔들리는 동안 점은 빨강(#f04452)으로 바뀌고, 아래 "비밀번호가 맞지 않아요" 11px 빨간 문구가 200ms에 4px 아래로 내려오며 나타났다 1.4초 뒤 사라지게 해줘. 오류 문구는 role="alert"로 읽어주고, 움직임 줄이기 설정이면 흔들기 대신 색만 바꿔줘.',
      html: `<div class="col sk"><p class="s">비밀번호 4자리</p><div class="pin"><i></i><i></i><i></i><i></i></div><p class="er" role="alert">비밀번호가 맞지 않아요</p><button class="btn">잠금 해제</button></div>`,
      css: `& .sk .s{margin:0 0 14px} & .pin{display:flex;gap:14px} & .pin i{width:14px;height:14px;border-radius:50%;background:var(--ink);transition:background .2s} & .er{font-size:11px;color:var(--red);font-weight:600;height:16px;margin:10px 0 10px;opacity:0;transform:translateY(-4px);transition:opacity .2s,transform .2s} & .bad .pin{animation:~s 420ms cubic-bezier(.36,.07,.19,.97)} & .bad .pin i{background:var(--red)} & .bad .er{opacity:1;transform:none} @keyframes ~s{10%,90%{transform:translateX(-2px)}20%,80%{transform:translateX(4px)}30%,50%,70%{transform:translateX(-8px)}40%,60%{transform:translateX(8px)}}`,
      init(el) {
        const c = q(el, '.sk');
        q(el, '.btn').addEventListener('click', () => { replay(c, 'bad'); clearTimeout(el._h); el._h = setTimeout(() => c.classList.remove('bad'), 1400); });
      }
    },
    /* 25 좋아요 버튼 */
    {
      ko: '좋아요 버튼', en: 'Like button', hint: 'click',
      desc: '하트를 누르면 쪼그라들었다 커지며 빨갛게 차고, 주위로 작은 불꽃이 터져요. 좋아요 한 번에 손맛을 더하고 싶을 때 써요.',
      prompt: '좋아요 하트 버튼을 만들어줘. 28px 하트 아이콘을 누르면 450ms cubic-bezier(.17,.89,.32,1.49)로 scale .6→1.3→1 튀면서 빨강(#f04452)으로 채워지게 해줘. 동시에 하트 뒤 빨간 링이 테두리 6px→0, scale .3→1.5로 퍼지고, 45도 간격 작은 점 8개(빨강·노랑 번갈아)가 120ms 뒤 10px→30px 바깥으로 550ms 동안 흩어지며 사라지게 해줘. 옆 숫자는 ±1 하고, 다시 누르면 조용히 빈 하트로 돌려줘. aria-pressed로 상태를 알려줘.',
      html: `<div class="cd row"><button class="lk" aria-label="좋아요" aria-pressed="false"><span class="pt">${rep(8, k => `<i style="--a:${k * 45}deg"></i>`)}</span><span class="rg"></span>${HEART}</button><b class="ct">128</b></div>`,
      css: `& .row{display:flex;align-items:center;gap:4px;padding:6px 18px 6px 8px;border-radius:30px} & .lk{position:relative;width:44px;height:44px;border:0;background:none;padding:0;color:var(--sub);display:grid;place-items:center} & .lk svg{position:relative;width:28px;height:28px;fill:transparent;transition:fill .2s,color .2s,transform .12s} & .lk:active svg{transform:scale(.85)} & .lk.on svg{color:var(--red);fill:var(--red)} & .lk.pop svg{animation:~h 450ms cubic-bezier(.17,.89,.32,1.49)} & .rg{position:absolute;inset:6px;border-radius:50%;border:3px solid var(--red);opacity:0} & .lk.pop .rg{animation:~r 450ms cubic-bezier(.2,.8,.3,1)} & .pt i{position:absolute;left:50%;top:50%;width:5px;height:5px;margin:-2.5px;border-radius:50%;background:var(--red);opacity:0} & .pt i:nth-child(even){background:var(--yellow);width:4px;height:4px;margin:-2px} & .lk.pop .pt i{animation:~p 550ms 120ms cubic-bezier(.2,.8,.3,1) both} & .ct{font-size:15px;font-variant-numeric:tabular-nums;min-width:28px;text-align:left} @keyframes ~h{0%{transform:scale(.6)}50%{transform:scale(1.3)}100%{transform:scale(1)}} @keyframes ~r{0%{transform:scale(.3);opacity:1;border-width:6px}100%{transform:scale(1.5);opacity:0;border-width:0}} @keyframes ~p{0%{opacity:1;transform:rotate(var(--a)) translateY(-10px)}100%{opacity:0;transform:rotate(var(--a)) translateY(-30px) scale(.4)}}`,
      init(el) {
        const b = q(el, '.lk'), ct = q(el, '.ct');
        b.addEventListener('click', () => {
          const on = b.classList.toggle('on'); b.setAttribute('aria-pressed', on);
          ct.textContent = +ct.textContent + (on ? 1 : -1);
          if (on) replay(b, 'pop'); else b.classList.remove('pop');
        });
      }
    },
    /* 26 더블 탭 좋아요 */
    {
      ko: '더블 탭 좋아요', en: 'Double-tap like', hint: 'click',
      desc: '사진을 두 번 톡톡 누르면 가운데 큰 하트가 튀어나왔다 사라져요. 인스타그램처럼 사진 피드에서 빠르게 좋아요를 누를 때 써요.',
      prompt: '사진 피드에 더블 탭 좋아요를 만들어줘. 이미지를 320ms 안에 두 번 탭하면 가운데 64px 흰 하트(그림자 포함)가 900ms 동안 scale 0→1.25→.95→1로 cubic-bezier(.17,.89,.32,1.28) 튀었다가 위로 30px 떠오르며 사라지게 해줘. 동시에 아래 작은 하트 아이콘이 빨갛게 채워지며 400ms 동안 scale 1.35로 튀고 좋아요 수를 1 올려줘. 이미 좋아요 상태면 숫자는 그대로 두고, 작은 하트 버튼으로도 같은 동작을 할 수 있게 해줘.',
      html: `<div class="cd w"><div class="im"><span class="bh">${HEART}</span><span class="tip">두 번 탭해 보세요</span></div><div class="bar"><button class="sm" aria-label="좋아요" aria-pressed="false">${HEART}</button><b class="ct">좋아요 1,024개</b></div></div>`,
      css: `& .w{width:200px;padding:8px;text-align:left} & .im{position:relative;height:120px;border-radius:10px;background:linear-gradient(135deg,#ffd1a8,#ff8fa3 50%,#a98bff);display:grid;place-items:center;cursor:pointer;touch-action:manipulation} & .bh{width:64px;height:64px;color:#fff;opacity:0;transform:scale(0);filter:drop-shadow(0 4px 10px rgba(0,0,0,.2));pointer-events:none} & .bh svg{width:100%;height:100%;fill:currentColor;stroke:none} & .go .bh{animation:~b 900ms cubic-bezier(.17,.89,.32,1.28) both} & .tip{position:absolute;bottom:8px;font-size:10px;color:#fff;background:rgba(0,0,0,.25);padding:3px 8px;border-radius:8px;pointer-events:none} & .bar{display:flex;align-items:center;gap:6px;padding:8px 2px 2px} & .sm{width:22px;height:22px;border:0;background:none;padding:0;color:var(--ink)} & .sm svg{width:100%;height:100%;fill:transparent;transition:fill .2s,color .2s} & .lk .sm{color:var(--red)} & .lk .sm svg{fill:var(--red)} & .pp .sm{animation:~s 400ms cubic-bezier(.34,1.56,.64,1)} & .ct{font-size:12px} @keyframes ~b{0%{opacity:0;transform:scale(0)}15%{opacity:1;transform:scale(1.25)}30%{transform:scale(.95)}45%,70%{opacity:1;transform:scale(1)}100%{opacity:0;transform:translateY(-30px) scale(.8)}} @keyframes ~s{50%{transform:scale(1.35)}}`,
      init(el) {
        const w = q(el, '.w'), im = q(el, '.im'), sm = q(el, '.sm'), ct = q(el, '.ct'); let n = 1024, last = 0;
        const like = v => { if (v === w.classList.contains('lk')) return; w.classList.toggle('lk', v); n += v ? 1 : -1; ct.textContent = '좋아요 ' + fmt(n) + '개'; sm.setAttribute('aria-pressed', v); if (v) replay(w, 'pp'); };
        im.addEventListener('pointerdown', () => { const t = Date.now(); if (t - last < 320) { replay(w, 'go'); like(true); last = 0; } else last = t; });
        sm.addEventListener('click', () => like(!w.classList.contains('lk')));
      }
    },
    /* 27 북마크 */
    {
      ko: '북마크', en: 'Bookmark fill', hint: 'click',
      desc: '책갈피 아이콘을 누르면 아래에서 위로 색이 차오르며 저장돼요. 글이나 상품을 나중에 다시 보려고 모아 둘 때 써요.',
      prompt: '글 카드에 북마크 버튼을 만들어줘. 22px 책갈피 외곽선 아이콘 위에 같은 모양의 파란 채움 아이콘을 겹치고, 누르면 clip-path inset(100% 0 0 0)→inset(0)으로 300ms cubic-bezier(.65,0,.35,1) 동안 아래에서 위로 차오르게 해줘. 150ms 뒤 버튼이 scale .8→1.18→1로 400ms cubic-bezier(.34,1.56,.64,1) 튀고, 카드 아래 "북마크에 저장했어요"가 6px 위로 떠오르게 해줘. 다시 누르면 위에서 아래로 빠지게 하고 aria-pressed를 갱신해줘.',
      html: `<div class="cd w"><div class="th"></div><div class="tx"><b>겨울 여행지 10곳</b><span>여행 · 5분 읽기</span></div><button class="bm" aria-label="북마크" aria-pressed="false">${ic(BOOK)}<span class="fl">${ic(BOOK)}</span></button></div><p class="lb">북마크에 저장했어요</p>`,
      css: `& .w{width:220px;padding:12px;display:flex;gap:10px;align-items:center;text-align:left} & .th{width:44px;height:44px;border-radius:10px;background:linear-gradient(135deg,#7fd3ff,#3182f6);flex:none} & .tx{flex:1;min-width:0} & .tx b{display:block;font-size:13px} & .tx span{font-size:11px;color:var(--sub)} & .bm{position:relative;width:36px;height:36px;border:0;border-radius:10px;background:none;color:var(--sub2);padding:0;display:grid;place-items:center;transition:color .2s} & .bm:hover{background:var(--bg)} & .bm svg{width:22px;height:22px} & .fl{position:absolute;inset:0;display:grid;place-items:center;color:var(--blue);clip-path:inset(0 0 100% 0);transition:clip-path 250ms cubic-bezier(.65,0,.35,1)} & .fl svg{fill:currentColor} &.sv .bm{color:var(--blue);animation:~p 400ms 150ms cubic-bezier(.34,1.56,.64,1)} &.sv .fl{clip-path:inset(0 0 0 0);transition:clip-path 300ms cubic-bezier(.65,0,.35,1)} & .lb{position:absolute;bottom:30px;left:0;right:0;text-align:center;font-size:12px;font-weight:600;color:var(--blue);opacity:0;transform:translateY(6px);transition:opacity .25s,transform .3s cubic-bezier(.2,0,0,1)} &.sv .lb{opacity:1;transform:none;transition-delay:.2s} @keyframes ~p{0%{transform:scale(1)}35%{transform:scale(.8)}70%{transform:scale(1.18)}100%{transform:scale(1)}}`,
      init(el) {
        const b = q(el, '.bm');
        b.addEventListener('click', () => {
          const v = !el.classList.contains('sv');
          const fl = q(el, '.fl');
          // 채울 땐 아래→위, 뺄 땐 위→아래
          fl.style.transition = 'none'; fl.style.clipPath = v ? 'inset(100% 0 0 0)' : 'inset(0 0 0 0)'; void fl.offsetWidth; fl.style.transition = ''; fl.style.clipPath = v ? '' : 'inset(100% 0 0 0)';
          if (!v) setTimeout(() => { fl.style.transition = 'none'; fl.style.clipPath = ''; void fl.offsetWidth; fl.style.transition = ''; }, 300);
          el.classList.toggle('sv', v); b.setAttribute('aria-pressed', v);
        });
      }
    },
    /* 28 별점 */
    {
      ko: '별점', en: 'Star rating', hint: 'click',
      desc: '별에 마우스를 올리면 미리 채워지고, 누르면 하나씩 차례로 톡톡 튀며 채워져요. 리뷰 작성처럼 만족도를 직접 고를 때 써요.',
      prompt: '리뷰용 별점 입력을 만들어줘. 34px 별 5개를 4px 간격으로 놓고, 마우스를 올리면 그 별까지 옅은 노랑(#ffe09a)으로 미리 채우며 올린 별은 scale 1.15로 키워줘. 누르면 그 별까지 노랑(#ffc342)으로 채우면서 각 별이 50ms 간격으로 420ms cubic-bezier(.34,1.56,.64,1) scale .6→1.3→1 튀게 해줘. 아래에 "별로예요~최고예요!" 문구를 바꿔 보여주고, role="radiogroup"과 각 별 aria-label("별 3개")로 키보드 선택도 되게 해줘.',
      html: `<div class="col"><div class="st" role="radiogroup" aria-label="별점">${rep(5, k => `<button role="radio" aria-checked="false" aria-label="별 ${k + 1}개">${STAR}</button>`)}</div><p class="t lb">별을 눌러 평가해 주세요</p></div>`,
      css: `& .st{display:flex;gap:4px;margin-bottom:12px} & .st button{border:0;background:none;padding:2px;color:var(--line);transition:transform .15s cubic-bezier(.3,0,.5,1),color .15s} & .st svg{width:34px;height:34px;fill:currentColor} & .st button.pv{color:#ffe09a} & .st button.f{color:var(--yellow)} & .st button:hover{transform:scale(1.15)} & .st button.pop{animation:~p 420ms cubic-bezier(.34,1.56,.64,1) both} & .lb{font-size:13px;min-height:20px} & .lb.ch{animation:~u 250ms cubic-bezier(.2,0,0,1)} @keyframes ~p{0%{transform:scale(.6)}60%{transform:scale(1.3)}100%{transform:scale(1)}} @keyframes ~u{from{opacity:0;transform:translateY(4px)}}`,
      init(el) {
        const bs = qa(el, '.st button'), lb = q(el, '.lb'), st = q(el, '.st');
        const W = ['별로예요', '그저 그래요', '괜찮아요', '좋아요', '최고예요!'];
        bs.forEach((b, i) => {
          b.addEventListener('mouseenter', () => bs.forEach((x, j) => x.classList.toggle('pv', j <= i)));
          b.addEventListener('click', () => {
            bs.forEach((x, j) => {
              x.classList.toggle('f', j <= i); x.setAttribute('aria-checked', j === i);
              x.classList.remove('pop');
              if (j <= i) { x.style.animationDelay = j * 50 + 'ms'; void x.offsetWidth; x.classList.add('pop'); }
            });
            lb.textContent = W[i]; replay(lb, 'ch');
          });
        });
        st.addEventListener('mouseleave', () => bs.forEach(x => x.classList.remove('pv')));
      }
    },
    /* 29 숫자 롤링 */
    {
      ko: '숫자 롤링', en: 'Rolling number', hint: 'hover',
      desc: '숫자가 바뀔 때 자릿수마다 슬롯머신처럼 위아래로 굴러가요. 적립금, 포인트, 방문자 수처럼 커지는 숫자를 눈에 띄게 보여줄 때 써요.',
      prompt: '금액이 바뀔 때 숫자 롤링(오도미터) 효과를 만들어줘. 28px 굵은 숫자의 각 자리를 높이 1.15em, overflow hidden 칸으로 만들고 안에 0~9를 세로로 쌓아서 translateY(-n×1.15em)로 900ms cubic-bezier(.2,.9,.25,1.1) 굴러가게 해줘. 자릿수마다 왼쪽부터 40ms씩 늦게 시작하고, 쉼표와 "원"은 고정해줘. 아래 초록 글씨로 증가분(+12,000원)을 보여주고, 실제 값은 aria-label에 넣어 스크린리더가 숫자 하나씩 읽지 않게 해줘.',
      html: `<div class="cd w"><p class="s">오늘 누적 매출</p><div class="od"></div><p class="up">+0원</p></div>`,
      css: `& .w{padding:18px 20px;width:220px;text-align:left} & .w .s{margin:0} & .od{display:flex;align-items:baseline;font-size:28px;font-weight:800;font-variant-numeric:tabular-nums;margin-top:6px;letter-spacing:-.02em;line-height:1.15} & .dg{display:inline-block;height:1.15em;overflow:hidden} & .cl{display:flex;flex-direction:column;transition:transform 900ms cubic-bezier(.2,.9,.25,1.1)} & .cl i{font-style:normal;height:1.15em} & .wn{font-size:17px;margin-left:2px} & .up{font-size:12px;color:var(--green);font-weight:700;margin-top:4px}`,
      init(el) {
        const od = q(el, '.od'); let v = 1234500;
        od.innerHTML = fmt(v).split('').map(c => c === ',' ? '<span>,</span>' : `<span class="dg"><span class="cl">${rep(10, k => `<i>${k}</i>`)}</span></span>`).join('') + '<span class="wn">원</span>';
        const cls = qa(el, '.cl');
        const set = x => { const ds = String(x).split(''); cls.forEach((c, k) => { c.style.transitionDelay = k * 40 + 'ms'; c.style.transform = `translateY(${-ds[k] * 1.15}em)`; }); od.setAttribute('aria-label', fmt(x) + '원'); };
        set(v);
        el._bump = () => { const d = (1 + Math.floor(Math.random() * 30)) * 1000; v = v + d > 9999999 ? 1234500 : v + d; set(v); q(el, '.up').textContent = '+' + fmt(d) + '원'; };
        el.addEventListener('click', el._bump);
      },
      enter(el) { el._bump(); el._t = setInterval(el._bump, 1700); },
      leave(el) { clearInterval(el._t); }
    },
    /* 30 찜 버튼 */
    {
      ko: '찜 버튼', en: 'Wishlist heart', hint: 'click',
      desc: '상품 사진 위 하트를 누르면 쫀득하게 튀며 채워지고 "찜 목록에 담았어요"가 떠요. 쇼핑몰에서 마음에 드는 상품을 모아 둘 때 써요.',
      prompt: '상품 카드에 찜 버튼을 만들어줘. 이미지 오른쪽 아래 32px 반투명 흰 원 안에 18px 하트를 두고, 누르면 500ms cubic-bezier(.34,1.56,.64,1)로 scale 1→.75→1.25→1 쫀득하게 튀며 빨강으로 채워지게 해줘. 동시에 뒤에서 빨간 원이 scale .6→2, opacity .35→0으로 퍼지고, 카드 아래쪽에 검정 알약 "찜 목록에 담았어요"가 400ms cubic-bezier(.2,.9,.3,1.2)로 올라와 1.4초 뒤 내려가게 해줘. 카드 링크와 클릭이 겹치지 않게 막고, aria-pressed를 갱신해줘.',
      html: `<div class="cd w"><div class="im"><button class="hb" aria-label="찜하기" aria-pressed="false">${HEART}</button></div><p class="nm">울 케이블 니트 가디건</p><b class="pr">39,000원</b><div class="tp" role="status">찜 목록에 담았어요</div></div>`,
      css: `& .w{position:relative;width:156px;padding:8px;overflow:hidden;text-align:left} & .im{position:relative;height:108px;border-radius:10px;background:linear-gradient(160deg,#f3e3d3,#d9b99b)} & .hb{position:absolute;right:6px;bottom:6px;width:32px;height:32px;border:0;border-radius:50%;background:rgba(255,255,255,.92);color:var(--sub);display:grid;place-items:center;padding:0} & .hb svg{position:relative;width:18px;height:18px;fill:transparent;transition:fill .15s,color .15s} & .hb:before{content:'';position:absolute;inset:0;border-radius:50%;background:var(--red);opacity:0} &.sv .hb{color:var(--red);animation:~p 500ms cubic-bezier(.34,1.56,.64,1)} &.sv .hb svg{fill:var(--red)} &.sv .hb:before{animation:~r 500ms ease-out} & .nm{font-size:12px;color:var(--ink2);margin:8px 2px 2px} & .pr{display:block;font-size:14px;margin:0 2px 2px} & .tp{position:absolute;left:8px;right:8px;bottom:8px;background:var(--ink);color:#fff;font-size:11px;font-weight:600;padding:8px;border-radius:8px;text-align:center;transform:translateY(150%);transition:transform .25s cubic-bezier(.4,0,1,1)} & .tp.sh{transform:none;transition:transform .4s cubic-bezier(.2,.9,.3,1.2)} @keyframes ~p{0%{transform:scale(1)}30%{transform:scale(.75)}65%{transform:scale(1.25)}100%{transform:scale(1)}} @keyframes ~r{from{opacity:.35;transform:scale(.6)}to{opacity:0;transform:scale(2)}}`,
      init(el) {
        const b = q(el, '.hb'), tp = q(el, '.tp');
        b.addEventListener('click', e => {
          e.stopPropagation();
          const v = !el.classList.contains('sv'); el.classList.toggle('sv', v); b.setAttribute('aria-pressed', v);
          tp.textContent = v ? '찜 목록에 담았어요' : '찜을 해제했어요';
          tp.classList.add('sh'); clearTimeout(el._h); el._h = setTimeout(() => tp.classList.remove('sh'), 1400);
        });
      }
    },
    /* 31 스위치 */
    {
      ko: '스위치', en: 'Switch', hint: 'click',
      desc: '켜고 끄는 토글이에요. 누르는 동안 손잡이가 옆으로 늘어나 말랑하게 눌리는 느낌을 줘요. 설정을 바로 적용할 때 써요.',
      prompt: '설정 화면용 스위치를 만들어줘. 50x30px 트랙(꺼짐 #e5e8eb, 켜짐 파랑)에 24px 흰 손잡이(그림자 0 2px 5px)를 두고, 켜고 끌 때 손잡이가 320ms cubic-bezier(.3,1.4,.6,1)로 살짝 지나쳤다 돌아오게 해줘. 누르고 있는 동안엔 손잡이 너비를 180ms 만에 24→30px로 늘려 말랑하게 눌리는 느낌을 주고, 켜진 상태에선 오른쪽 끝을 기준으로 늘어나게 해줘. 트랙 색은 250ms로 바꾸고, role="switch"와 aria-checked를 넣어줘.',
      html: `<div class="cd w"><div class="r"><span>알림 받기</span><button class="sw on" role="switch" aria-checked="true" aria-label="알림 받기"><i></i></button></div><div class="r"><span>야간 모드</span><button class="sw" role="switch" aria-checked="false" aria-label="야간 모드"><i></i></button></div><div class="r"><span>위치 사용</span><button class="sw" role="switch" aria-checked="false" aria-label="위치 사용"><i></i></button></div></div>`,
      css: `& .w{width:200px;padding:4px 16px} & .r{display:flex;align-items:center;justify-content:space-between;padding:11px 0;font-size:13px;font-weight:600} & .r+.r{border-top:1px solid var(--line)} & .sw{position:relative;width:50px;height:30px;border:0;border-radius:15px;background:var(--line);padding:0;transition:background 250ms} & .sw i{position:absolute;left:3px;top:3px;width:24px;height:24px;border-radius:12px;background:#fff;box-shadow:0 2px 5px rgba(0,0,0,.18);transition:transform 320ms cubic-bezier(.3,1.4,.6,1),width 180ms cubic-bezier(.3,0,.5,1)} & .sw.on{background:var(--blue)} & .sw.on i{transform:translateX(20px)} & .sw:active i{width:30px} & .sw.on:active i{transform:translateX(14px)}`,
      init(el) { qa(el, '.sw').forEach(s => s.addEventListener('click', () => s.setAttribute('aria-checked', s.classList.toggle('on')))); }
    },
    /* 32 세그먼트 */
    {
      ko: '세그먼트', en: 'Segmented control', hint: 'click',
      desc: '몇 개의 선택지 중 하나를 고르면 흰 손잡이가 미끄러지듯 옮겨 가요. 일간·주간·월간처럼 보기 방식을 바꿀 때 써요.',
      prompt: '기간 선택용 세그먼트 컨트롤을 만들어줘. 210px 회색(#e9ebee) 트랙(radius 12px, 패딩 3px) 안에 일간·주간·월간 버튼 3개를 같은 너비로 놓고, 선택된 칸 아래에 흰 손잡이(radius 9px, 옅은 그림자)를 깔아줘. 누르면 손잡이가 380ms cubic-bezier(.3,1.25,.5,1)로 살짝 지나쳤다 자리 잡고 글자는 200ms에 진해지게 해줘. 아래 금액은 250ms 동안 6px 아래에서 페이드인으로 바꿔주고, role="tablist"/"tab"과 aria-selected를 넣어줘.',
      html: `<div class="col"><div class="sg" role="tablist"><b class="th"></b><button role="tab" aria-selected="true" class="on">일간</button><button role="tab" aria-selected="false">주간</button><button role="tab" aria-selected="false">월간</button></div><p class="s">이번 기간 주문 금액</p><b class="n">32,000원</b></div>`,
      css: `& .sg{position:relative;display:flex;width:210px;padding:3px;border-radius:12px;background:#e9ebee;margin-bottom:16px} & .sg button{position:relative;flex:1;border:0;background:none;padding:8px 0;font-size:12px;font-weight:600;color:var(--sub);transition:color .2s,transform .12s;z-index:1} & .sg button:active{transform:scale(.95)} & .sg button.on{color:var(--ink);font-weight:700} & .th{position:absolute;top:3px;bottom:3px;left:3px;width:calc((100% - 6px) / 3);border-radius:9px;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.1);transition:transform 380ms cubic-bezier(.3,1.25,.5,1)} & .n{font-size:24px;font-weight:800;margin-top:2px;font-variant-numeric:tabular-nums} & .n.ch{animation:~u 250ms cubic-bezier(.2,0,0,1)} @keyframes ~u{from{opacity:0;transform:translateY(6px)}}`,
      init(el) {
        const bs = qa(el, '.sg button'), th = q(el, '.th'), n = q(el, '.n'), V = ['32,000원', '214,500원', '860,000원'];
        bs.forEach((b, i) => b.addEventListener('click', () => {
          bs.forEach((x, j) => { x.classList.toggle('on', i === j); x.setAttribute('aria-selected', i === j); });
          th.style.transform = `translateX(${i * 100}%)`; n.textContent = V[i]; replay(n, 'ch');
        }));
      }
    },
    /* 33 라디오 */
    {
      ko: '라디오', en: 'Radio button', hint: 'click',
      desc: '여러 개 중 딱 하나만 고르는 버튼이에요. 고르면 가운데 점이 톡 튀어나오고 줄 전체가 옅게 물들어요. 배송 방법 선택 등에 써요.',
      prompt: '배송 방법 선택용 라디오 그룹을 만들어줘. 각 줄에 20px 원(2px 회색 테두리), 13px 이름, 오른쪽 11px 회색 가격을 놓고 줄 전체를 누를 수 있게 해줘. 선택되면 테두리가 파랑으로, 안쪽 점이 320ms cubic-bezier(.34,1.56,.64,1)로 scale 0→1 튀어나오고 줄 배경이 옅은 파랑(#e8f3ff)으로 200ms에 바뀌게 해줘. 해제된 점은 200ms cubic-bezier(.4,0,1,1)로 빠르게 줄어들고, 누르는 동안 원이 scale .88로 눌리게 해줘. role="radiogroup"과 화살표 키 이동을 지원해줘.',
      html: `<div class="cd w" role="radiogroup">${[['일반 배송', '무료'], ['빠른 배송', '+2,500원'], ['새벽 배송', '+4,000원']].map((a, k) => `<div class="o${k ? '' : ' on'}" role="radio" aria-checked="${!k}"><i></i><span>${a[0]}</span><em>${a[1]}</em></div>`).join('')}</div>`,
      css: `& .w{width:210px;padding:6px;text-align:left} & .o{display:flex;align-items:center;gap:10px;padding:11px 10px;border-radius:10px;font-size:13px;font-weight:600;cursor:pointer;transition:background .2s} & .o span{flex:1} & .o em{font-style:normal;font-size:11px;color:var(--sub)} & .o i{position:relative;width:20px;height:20px;border-radius:50%;border:2px solid var(--sub2);transition:border-color .2s,transform .15s;flex:none} & .o i:after{content:'';position:absolute;inset:3px;border-radius:50%;background:var(--blue);transform:scale(0);transition:transform 200ms cubic-bezier(.4,0,1,1)} & .o:active i{transform:scale(.88)} & .o.on{background:var(--blue-soft)} & .o.on i{border-color:var(--blue)} & .o.on i:after{transform:scale(1);transition:transform 320ms cubic-bezier(.34,1.56,.64,1)} & .o.on em{color:var(--blue)}`,
      init(el) {
        const os = qa(el, '.o');
        os.forEach(o => o.addEventListener('click', () => os.forEach(x => { x.classList.toggle('on', x === o); x.setAttribute('aria-checked', x === o); })));
      }
    },
    /* 34 칩 */
    {
      ko: '칩', en: 'Choice chip', hint: 'click',
      desc: '작은 알약 모양 선택지예요. 누르면 파랗게 물들며 앞에 체크가 쓱 생겨요. 관심사나 필터처럼 여러 개를 골라 담을 때 써요.',
      prompt: '관심사 고르기용 선택 칩을 만들어줘. 34px 높이 알약 칩(1.5px 회색 테두리, 13px 글자)을 8px 간격으로 줄바꿈 배치해줘. 누르면 배경 옅은 파랑, 테두리와 글자 파랑으로 200ms에 바뀌고, 앞쪽 체크 아이콘 자리가 0→14px로 250ms cubic-bezier(.3,0,.2,1) 벌어지며 150ms 뒤 체크가 stroke-dashoffset으로 그려지게 해줘. 누르는 동안 scale .94로 눌리게 하고, 여러 개 선택 가능하게 aria-pressed를 넣어줘.',
      html: `<div class="col"><p class="t">관심사를 골라 주세요</p><p class="s cnt">1개 선택됨</p><div class="cp">${['여행', '맛집', '카페', '운동', '독서', '전시'].map((t, k) => `<button class="c${k === 1 ? ' on' : ''}" aria-pressed="${k === 1}"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>${t}</button>`).join('')}</div></div>`,
      css: `& .cnt{margin-bottom:14px} & .cp{display:flex;flex-wrap:wrap;gap:8px;width:230px;justify-content:center} & .c{display:inline-flex;align-items:center;height:34px;padding:0 14px;border-radius:17px;border:1.5px solid var(--line);background:#fff;font-size:13px;font-weight:600;color:var(--ink2);transition:background .2s,border-color .2s,color .2s,padding .25s cubic-bezier(.3,0,.2,1),transform .12s} & .c:active{transform:scale(.94)} & .c svg{width:0;height:14px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:22;stroke-dashoffset:22;transition:width .25s cubic-bezier(.3,0,.2,1),margin .25s cubic-bezier(.3,0,.2,1),stroke-dashoffset .15s} & .c.on{background:var(--blue-soft);border-color:var(--blue);color:var(--blue);padding-left:10px} & .c.on svg{width:14px;margin-right:4px;stroke-dashoffset:0;transition:width .25s cubic-bezier(.3,0,.2,1),margin .25s cubic-bezier(.3,0,.2,1),stroke-dashoffset .25s .15s cubic-bezier(.65,0,.35,1)}`,
      init(el) {
        const cs = qa(el, '.c'), cnt = q(el, '.cnt');
        cs.forEach(c => c.addEventListener('click', () => { c.setAttribute('aria-pressed', c.classList.toggle('on')); cnt.textContent = cs.filter(x => x.classList.contains('on')).length + '개 선택됨'; }));
      }
    },
    /* 35 탭 인디케이터 */
    {
      ko: '탭 인디케이터', en: 'Tab indicator', hint: 'click',
      desc: '탭을 누르면 아래 밑줄이 글자 너비에 맞춰 늘었다 줄며 옮겨 가요. 지금 어느 탭을 보고 있는지 자연스럽게 알려줄 때 써요.',
      prompt: '상단 탭에 미끄러지는 인디케이터를 만들어줘. 탭 4개(홈·추천·저장함·설정, 13px) 아래 2.5px 높이 검정 밑줄을 하나만 두고, 누른 탭 글자의 위치와 너비를 재서 transform: translateX와 width를 300ms cubic-bezier(.4,0,.2,1)로 함께 옮겨줘. 아래 내용 영역은 이동 방향에 따라 ±16px에서 300ms로 미끄러져 들어오며 페이드인하게 해줘. 창 크기가 바뀌면 위치를 다시 계산하고, role="tab"과 aria-selected를 넣어줘.',
      html: `<div class="cd w"><div class="tb" role="tablist">${['홈', '추천', '저장함', '설정'].map((t, k) => `<button role="tab" aria-selected="${!k}"${k ? '' : ' class="on"'}><span>${t}</span></button>`).join('')}<b class="ind"></b></div><div class="pn"><p class="pt">홈</p><i></i><i></i><i></i></div></div>`,
      css: `& .w{width:220px;overflow:hidden;text-align:left} & .tb{position:relative;display:flex;padding:0 6px;border-bottom:1px solid var(--line)} & .tb button{flex:1;border:0;background:none;padding:13px 0 10px;font-size:13px;font-weight:600;color:var(--sub);transition:color .2s} & .tb button.on{color:var(--ink);font-weight:700} & .ind{position:absolute;bottom:-1px;left:0;width:20px;height:2.5px;border-radius:2px;background:var(--ink);transform:translateX(26px);transition:transform 300ms cubic-bezier(.4,0,.2,1),width 300ms cubic-bezier(.4,0,.2,1)} & .pn{padding:14px;display:flex;flex-direction:column;gap:8px} & .pt{font-size:15px;font-weight:800;margin-bottom:2px} & .pn i{height:10px;border-radius:5px;background:var(--bg)} & .pn i:nth-of-type(1){width:85%} & .pn i:nth-of-type(2){width:65%} & .pn i:nth-of-type(3){width:45%} & .pn.ch{animation:~f 300ms cubic-bezier(.2,0,0,1)} @keyframes ~f{from{opacity:0;transform:translateX(var(--dx,16px))}}`,
      init(el) {
        const bs = qa(el, '.tb button'), ind = q(el, '.ind'), pn = q(el, '.pn'), pt = q(el, '.pt'); let cur = 0;
        const place = i => { const s = q(bs[i], 'span'); if (!s.offsetWidth) return; ind.style.width = s.offsetWidth + 'px'; ind.style.transform = `translateX(${s.offsetLeft}px)`; };
        bs.forEach((b, i) => b.addEventListener('click', () => {
          if (i === cur) return;
          bs.forEach((x, j) => { x.classList.toggle('on', i === j); x.setAttribute('aria-selected', i === j); });
          pn.style.setProperty('--dx', (i > cur ? 16 : -16) + 'px'); cur = i;
          place(i); pt.textContent = q(b, 'span').textContent; replay(pn, 'ch');
        }));
        el._place = () => place(cur);
        requestAnimationFrame(el._place);
      },
      enter(el) { el._place(); }
    },
    /* 36 스테퍼 */
    {
      ko: '스테퍼', en: 'Stepper', hint: 'click',
      desc: '빼기·더하기 버튼으로 수량을 하나씩 바꿔요. 숫자가 위아래로 굴러가며 바뀌어서 늘었는지 줄었는지 한눈에 보여요.',
      prompt: '장바구니 수량 스테퍼를 만들어줘. 흰 박스(radius 14px) 안에 40px 회색 −/+ 버튼과 가운데 48px 너비 숫자 칸(20px 굵게, overflow hidden)을 놓아줘. +를 누르면 새 숫자가 아래에서 translateY(100%)→0으로, 이전 숫자는 위로 빠지며 260ms cubic-bezier(.3,1.3,.6,1)로 굴러가게 하고, −는 반대 방향으로 해줘. 버튼은 누를 때 scale .9로 눌리고, 최소 1·최대 9에 닿으면 disabled와 opacity .35로 막아줘. 숫자 칸에 aria-live="polite"를 넣어줘.',
      html: `<div class="col"><div class="stp"><button class="mn" aria-label="빼기">−</button><div class="vw" aria-live="polite"><span class="v">2</span></div><button class="pl" aria-label="더하기">+</button></div><p class="s">수량 (최대 9개)</p></div>`,
      css: `& .stp{display:flex;align-items:center;gap:4px;background:#fff;border-radius:14px;padding:4px;box-shadow:0 4px 16px rgba(0,0,0,.06);margin-bottom:8px} & .stp button{width:40px;height:40px;border:0;border-radius:10px;background:var(--bg);font-size:20px;font-weight:600;color:var(--ink);padding:0;transition:transform .12s cubic-bezier(.3,0,.5,1),opacity .2s} & .stp button:active{transform:scale(.9)} & .stp button:disabled{opacity:.35;cursor:default;transform:none} & .vw{position:relative;width:48px;height:40px;overflow:hidden} & .v{position:absolute;inset:0;display:grid;place-items:center;font-size:20px;font-weight:800;font-variant-numeric:tabular-nums;transition:transform 260ms cubic-bezier(.3,1.3,.6,1),opacity 200ms}`,
      init(el) {
        const vw = q(el, '.vw'), mn = q(el, '.mn'), pl = q(el, '.pl'); let n = 2;
        const set = d => {
          const nn = n + d; if (nn < 1 || nn > 9) return; n = nn;
          const old = vw.lastElementChild, nv = document.createElement('span');
          nv.className = 'v'; nv.textContent = n; nv.style.transition = 'none'; nv.style.transform = `translateY(${d * 100}%)`; nv.style.opacity = 0;
          vw.appendChild(nv); void nv.offsetWidth; nv.style.transition = ''; nv.style.transform = ''; nv.style.opacity = '';
          old.style.transform = `translateY(${-d * 100}%)`; old.style.opacity = 0;
          setTimeout(() => old.remove(), 300);
          mn.disabled = n <= 1; pl.disabled = n >= 9;
        };
        mn.addEventListener('click', () => set(-1)); pl.addEventListener('click', () => set(1));
      }
    }
  ]));
})();
