/* UIUX 이름 사전 — 기본 UI: 디자인 스타일 · 화면 배치 · 간격 이름 · 카드 모양 · 메뉴 아이콘 */
(function () {
  'use strict';

  /* ===================== 1) 디자인 스타일 ===================== */
  // 모든 스타일이 같은 위젯(제목 + 설명 + 토글 + 버튼)을 입어요.
  const W = cap => `<div class="w"><div class="t">아침 알림</div><div class="s">매일 오전 9시에 알려요</div><div class="row"><button class="tg on" type="button" aria-label="알림 켜고 끄기"><i></i></button><button class="b" type="button">저장</button></div></div><p class="cap">${cap}</p>`;
  const base = s => `
${s}{flex-direction:column;gap:12px;transition:background .4s}
${s} .w{width:172px;padding:16px;display:flex;flex-direction:column;gap:3px;position:relative;z-index:2;transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s cubic-bezier(.2,.8,.2,1),background .35s,border-color .35s,color .35s}
${s} .t{font-size:14px;font-weight:800;letter-spacing:-.02em;transition:color .35s}
${s} .s{font-size:11px;transition:color .35s}
${s} .row{display:flex;align-items:center;justify-content:space-between;margin-top:14px}
${s} .tg{width:38px;height:22px;border:0;padding:0;border-radius:99px;position:relative;flex:none;transition:background .25s,box-shadow .25s}
${s} .tg i{position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;transition:transform .28s cubic-bezier(.3,1.4,.5,1)}
${s} .tg.on i{transform:translateX(16px)}
${s} .b{border:0;font-size:12px;font-weight:700;padding:7px 14px;position:relative;overflow:hidden;transition:transform .2s,box-shadow .2s,background .25s,color .25s}
${s} .cap{margin:0;font-size:11px;font-weight:700;position:relative;z-index:2;transition:color .35s}`;
  const tog = el => {
    const t = el.querySelector('.tg');
    if (t) t.addEventListener('click', () => t.classList.toggle('on'));
  };

  UX.items('style', [
    {
      ko: '플랫', en: 'Flat design', hint: 'hover',
      desc: '그림자와 질감을 빼고 단색 면과 선명한 색만으로 그리는 스타일이에요. 가볍고 읽기 쉬워서 앱 아이콘이나 일러스트에 많이 써요.',
      prompt: '플랫 디자인 스타일로 설정 카드를 만들어줘. 그림자, 그라데이션, 테두리 없이 단색 면만 쓰고 모서리는 6px로 작게 해줘. 제목 14px 굵게, 설명 11px 회색, 아래에 초록 토글(38×22px)과 파란 단색 버튼(모서리 4px)을 놓아줘. 마우스를 올리면 250ms 동안 카드 배경이 파랑으로, 글자가 흰색으로 바뀌게 하고 깊이감은 절대 넣지 마. 색 대비는 4.5:1 이상 지켜줘.',
      html: W('단색 · 그림자 없음 · 선명한 색'),
      css: base('.d-style-1') + `
.d-style-1{background:#f5f6fa}
.d-style-1 .w{background:#fff;border-radius:6px}
.d-style-1 .t{color:#2d3436}
.d-style-1 .s{color:#636e72}
.d-style-1 .tg{background:#dfe6e9}
.d-style-1 .tg.on{background:#00b894}
.d-style-1 .tg i{background:#fff}
.d-style-1 .b{background:#0984e3;color:#fff;border-radius:4px}
.d-style-1 .cap{color:#636e72}
.d-style-1.hov .w{background:#0984e3}
.d-style-1.hov .t,.d-style-1.hov .s{color:#fff}
.d-style-1.hov .b{background:#fdcb6e;color:#2d3436}
.d-style-1.hov .tg.on{background:#55efc4}`,
      init: tog
    },
    {
      ko: '스큐어모피즘', en: 'Skeuomorphism', hint: 'hover',
      desc: '가죽, 금속, 유리처럼 실제 물건의 재질과 광택을 흉내 내는 스타일이에요. 초기 아이폰처럼 눌러보고 싶은 느낌을 줄 때 써요.',
      prompt: '스큐어모피즘 스타일로 설정 카드를 만들어줘. 카드는 아이보리 종이 질감 그라데이션에 안쪽 5px 위치에 점선 바느질 테두리를 넣고, 위 1px 흰 하이라이트와 아래 그림자로 두께감을 줘. 버튼은 위아래가 반으로 나뉜 광택 파랑 그라데이션(모서리 8px), 토글은 홈이 파인 레일에 볼록한 금속 손잡이로 만들어줘. 마우스를 올리면 버튼이 1px 내려가며 안쪽 그림자로 눌린 느낌을 줘. 글자에는 흰색 1px text-shadow로 음각 효과를 넣어줘.',
      html: W('실제 재질 · 광택 · 바느질'),
      css: base('.d-style-2') + `
.d-style-2{background:radial-gradient(circle at 50% 30%,#e9dfcc,#c9b99c)}
.d-style-2 .w{background:linear-gradient(#fdfbf5,#ebe4d4);border:1px solid #bfb39b;border-radius:10px;box-shadow:inset 0 1px 0 #fff,0 3px 8px rgba(60,40,10,.3)}
.d-style-2 .w::before{content:'';position:absolute;inset:5px;border:1.5px dashed rgba(130,105,70,.4);border-radius:7px;pointer-events:none}
.d-style-2 .t{color:#4a3c28;text-shadow:0 1px 0 #fff}
.d-style-2 .s{color:#85765e;text-shadow:0 1px 0 #fff}
.d-style-2 .tg{background:linear-gradient(#a9a295,#d6d0c4);box-shadow:inset 0 2px 4px rgba(0,0,0,.4),0 1px 0 #fff}
.d-style-2 .tg.on{background:linear-gradient(#3fae4a,#6fd36b)}
.d-style-2 .tg i{background:radial-gradient(circle at 40% 30%,#fff,#cfcfcf 70%,#a9a9a9);box-shadow:0 2px 3px rgba(0,0,0,.45)}
.d-style-2 .b{color:#fff;border:1px solid #1a5bb0;border-radius:8px;background:linear-gradient(#79bbff,#3a8bea 50%,#2273d6 51%,#4a99ee);text-shadow:0 -1px 0 rgba(0,0,0,.35);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 2px 3px rgba(0,0,0,.35)}
.d-style-2 .cap{color:#5c4d35;text-shadow:0 1px 0 rgba(255,255,255,.6)}
.d-style-2.hov .b{transform:translateY(1px);background:linear-gradient(#2a74d0,#3a8bea);box-shadow:inset 0 2px 6px rgba(0,0,0,.45),0 1px 0 rgba(255,255,255,.5)}`,
      init: tog
    },
    {
      ko: '뉴모피즘', en: 'Neumorphism', hint: 'hover',
      desc: '배경과 같은 색의 요소에 밝은 그림자와 어두운 그림자를 함께 줘서 말랑하게 튀어나온 듯 보이게 하는 스타일이에요. 대비가 약해 포인트로만 써요.',
      prompt: '뉴모피즘 스타일로 설정 카드를 만들어줘. 배경과 카드를 같은 #e0e5ec로 칠하고, 카드에 오른쪽 아래 8px 어두운 그림자(#b8bec7)와 왼쪽 위 -8px 흰 그림자를 함께 줘서 튀어나와 보이게 해줘(모서리 18px). 마우스를 올리면 300ms 동안 두 그림자가 inset으로 바뀌어 안으로 눌린 것처럼 보이게 해줘. 토글 레일은 안으로 파이고 손잡이만 파랑으로 해줘. 대비가 약하니 글자는 #4e5968 이상 진하게 써줘.',
      html: W('배경과 같은 색 · 빛과 그림자'),
      css: base('.d-style-3') + `
.d-style-3{background:#e0e5ec}
.d-style-3 .w{background:#e0e5ec;border-radius:18px;box-shadow:8px 8px 16px #b8bec7,-8px -8px 16px #fff}
.d-style-3 .t{color:#3d4757}
.d-style-3 .s{color:#6b7686}
.d-style-3 .tg{background:#e0e5ec;box-shadow:inset 3px 3px 6px #b8bec7,inset -3px -3px 6px #fff}
.d-style-3 .tg i{background:#aab3c0}
.d-style-3 .tg.on i{background:#3182f6}
.d-style-3 .b{background:#e0e5ec;color:#3182f6;border-radius:12px;box-shadow:4px 4px 8px #b8bec7,-4px -4px 8px #fff}
.d-style-3 .cap{color:#6b7686}
.d-style-3.hov .w{box-shadow:inset 6px 6px 12px #b8bec7,inset -6px -6px 12px #fff}
.d-style-3 .b:active{box-shadow:inset 3px 3px 6px #b8bec7,inset -3px -3px 6px #fff}`,
      init: tog
    },
    {
      ko: '글래스모피즘', en: 'Glassmorphism', hint: 'hover',
      desc: '반투명한 판 뒤로 배경이 뿌옇게 비치는 젖빛 유리 스타일이에요. 화려한 배경 위에 카드나 메뉴를 띄울 때 잘 어울려요.',
      prompt: '글래스모피즘 스타일로 설정 카드를 만들어줘. 짙은 남색 배경에 분홍, 보라, 하늘색 원형 블롭 3개를 깔고, 카드는 흰색 18% 반투명 배경에 backdrop-filter blur 14px, 흰색 45% 1px 테두리, 모서리 18px로 해줘. 마우스를 올리면 블롭들이 6초 주기로 천천히 떠다니며 유리 뒤로 비치게 해줘. 글자는 흰색으로 하고, backdrop-filter를 지원하지 않는 브라우저에서는 배경 불투명도를 60%로 올려 읽히게 해줘.',
      html: `<i class="blob b1"></i><i class="blob b2"></i><i class="blob b3"></i>` + W('반투명 · 뒤 배경 흐림'),
      css: base('.d-style-4') + `
.d-style-4{background:linear-gradient(135deg,#2b2a6b,#17163f)}
.d-style-4 .blob{position:absolute;border-radius:50%;z-index:1}
.d-style-4 .b1{width:90px;height:90px;background:#ff6b9d;left:calc(50% - 110px);top:30px}
.d-style-4 .b2{width:80px;height:80px;background:#7c5cff;left:calc(50% + 30px);top:90px}
.d-style-4 .b3{width:56px;height:56px;background:#3ad0ff;left:calc(50% + 40px);top:18px}
.d-style-4.hov .b1{animation:style41-float 6s ease-in-out infinite}
.d-style-4.hov .b2{animation:style41-float 6s ease-in-out -2s infinite reverse}
.d-style-4.hov .b3{animation:style41-float 5s ease-in-out -1s infinite}
@keyframes style41-float{0%,100%{transform:translate(0,0)}33%{transform:translate(40px,20px)}66%{transform:translate(-30px,30px)}}
.d-style-4 .w{background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.45);border-radius:18px;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:0 8px 24px rgba(0,0,0,.2)}
.d-style-4 .t{color:#fff}
.d-style-4 .s{color:rgba(255,255,255,.75)}
.d-style-4 .tg{background:rgba(255,255,255,.22)}
.d-style-4 .tg.on{background:rgba(255,255,255,.55)}
.d-style-4 .tg i{background:#fff}
.d-style-4 .b{background:rgba(255,255,255,.25);color:#fff;border:1px solid rgba(255,255,255,.5);border-radius:10px}
.d-style-4 .cap{color:rgba(255,255,255,.85)}`,
      init: tog
    },
    {
      ko: '머티리얼', en: 'Material Design', hint: 'click',
      desc: '구글이 만든 디자인 규칙으로, 종이가 겹친 높이를 그림자로 표현하고 누르면 물결이 퍼져요. 안드로이드 앱의 기본 느낌이에요.',
      prompt: '머티리얼 디자인 스타일로 설정 카드를 만들어줘. 흰 카드(모서리 4px)에 높이 1단계 그림자를 주고, 마우스를 올리면 250ms 동안 높이 8단계 그림자로 떠오르게 해줘. 버튼은 보라 #6200ee 배경에 흰 글자, 모서리 4px로 하고, 카드나 버튼을 누르면 누른 위치에서 원형 물결(ripple)이 600ms 동안 4배로 커지며 사라지게 해줘. 토글은 켜지면 손잡이가 보라, 레일이 40% 보라가 되게 해줘. 물결은 prefers-reduced-motion이면 생략해줘.',
      html: W('그림자 높이 · 누르면 물결'),
      css: base('.d-style-5') + `
.d-style-5{background:#fafafa}
.d-style-5 .w{background:#fff;border-radius:4px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,.2),0 1px 1px rgba(0,0,0,.14)}
.d-style-5.hov .w{box-shadow:0 5px 5px -3px rgba(0,0,0,.2),0 8px 10px 1px rgba(0,0,0,.14),0 3px 14px 2px rgba(0,0,0,.12);transform:translateY(-2px)}
.d-style-5 .t{color:rgba(0,0,0,.87)}
.d-style-5 .s{color:rgba(0,0,0,.6)}
.d-style-5 .tg{background:#bdbdbd;height:14px;margin:4px 0}
.d-style-5 .tg i{top:-3px;left:-2px;width:20px;height:20px;background:#fafafa;box-shadow:0 1px 3px rgba(0,0,0,.4)}
.d-style-5 .tg.on{background:rgba(98,0,238,.4)}
.d-style-5 .tg.on i{background:#6200ee;transform:translateX(22px)}
.d-style-5 .b{background:#6200ee;color:#fff;border-radius:4px;letter-spacing:.06em;box-shadow:0 2px 4px rgba(0,0,0,.25)}
.d-style-5 .rp{position:absolute;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;background:currentColor;opacity:.3;pointer-events:none;animation:style5-ripple .6s ease-out forwards}
.d-style-5 .w>.rp{color:#6200ee}
.d-style-5 .b>.rp{color:#fff}
@keyframes style5-ripple{from{transform:scale(0);opacity:.35}to{transform:scale(5);opacity:0}}
.d-style-5 .cap{color:rgba(0,0,0,.6)}`,
      init(el) {
        tog(el);
        const add = (host, e) => {
          const r = host.getBoundingClientRect();
          const sp = document.createElement('span');
          sp.className = 'rp';
          sp.style.left = (e.clientX - r.left) + 'px';
          sp.style.top = (e.clientY - r.top) + 'px';
          host.appendChild(sp);
          setTimeout(() => sp.remove(), 650);
        };
        const w = el.querySelector('.w'), b = el.querySelector('.b');
        b.addEventListener('pointerdown', e => { e.stopPropagation(); add(b, e); });
        w.addEventListener('pointerdown', e => { if (!e.target.closest('.tg')) add(w, e); });
      }
    },
    {
      ko: '브루탈리즘', en: 'Brutalism', hint: 'hover',
      desc: '두꺼운 검정 선, 딱딱한 그림자, 원색을 일부러 거칠게 쓰는 스타일이에요. 개성 있고 눈에 확 띄는 랜딩 페이지에 써요.',
      prompt: '네오 브루탈리즘 스타일로 설정 카드를 만들어줘. 노랑 #ffe14d 카드에 3px 검정 테두리, 모서리 0, 흐림 없는 6px 6px 검정 그림자를 주고 글꼴은 모노스페이스로 해줘. 버튼은 분홍 배경에 2px 검정 테두리와 3px 그림자, 토글은 네모난 모양으로 만들어줘. 마우스를 올리면 150ms 동안 카드가 오른쪽 아래로 4px 밀리면서 그림자가 2px로 줄어 눌리는 느낌을 줘. 초점 표시도 3px 검정 외곽선으로 확실히 보이게 해줘.',
      html: W('두꺼운 선 · 딱딱한 그림자'),
      css: base('.d-style-6') + `
.d-style-6{background:#f3efe4}
.d-style-6 .w{background:#ffe14d;border:3px solid #000;border-radius:0;box-shadow:6px 6px 0 #000;font-family:ui-monospace,Menlo,Consolas,monospace;transition:transform .15s,box-shadow .15s}
.d-style-6.hov .w{transform:translate(4px,4px);box-shadow:2px 2px 0 #000}
.d-style-6 .t{color:#000;font-size:15px}
.d-style-6 .s{color:#000}
.d-style-6 .tg{border-radius:0;border:2px solid #000;background:#fff;height:22px}
.d-style-6 .tg i{border-radius:0;top:2px;left:2px;width:14px;height:14px;background:#000}
.d-style-6 .tg.on{background:#5ce1e6}
.d-style-6 .b{background:#ff6fa5;color:#000;border:2px solid #000;border-radius:0;box-shadow:3px 3px 0 #000;font-family:inherit}
.d-style-6 .b:hover{transform:translate(3px,3px);box-shadow:0 0 0 #000}
.d-style-6 .cap{color:#000;font-family:ui-monospace,Menlo,monospace}`,
      init: tog
    },
    {
      ko: '벤토 그리드', en: 'Bento grid style', hint: 'hover',
      desc: '도시락 칸처럼 크기가 다른 둥근 타일을 맞춰 넣는 스타일이에요. 기능 소개 페이지나 애플식 제품 소개에서 자주 봐요.',
      prompt: '벤토 그리드 스타일로 설정 위젯을 만들어줘. 2열 그리드(칸 간격 6px)에 제목 타일(2칸 차지), 토글 타일, 버튼 타일, 큰 숫자 타일을 모서리 14px 흰 타일로 나눠 담아줘. 숫자 타일만 파랑 배경으로 강조해줘. 마우스를 올리면 타일들이 60ms 간격으로 차례로 2px 떠오르고, 개별 타일 위에서는 1.04배 커지게 해줘. 화면이 좁으면 1열로 쌓이게 해줘.',
      html: `<div class="bg"><div class="tl a"><div class="t">아침 알림</div><div class="s">매일 오전 9시</div></div><div class="tl c"><button class="tg on" type="button" aria-label="알림 켜고 끄기"><i></i></button><span>켜짐</span></div><div class="tl d"><b>9:00</b><span>다음 알림</span></div><div class="tl e"><button class="b" type="button">저장</button></div></div><p class="cap">크기 다른 타일을 맞춰 넣기</p>`,
      css: base('.d-style-7') + `
.d-style-7{background:#eef0f3}
.d-style-7 .bg{display:grid;grid-template-columns:84px 84px;gap:6px}
.d-style-7 .tl{background:#fff;border-radius:14px;padding:10px;display:flex;flex-direction:column;justify-content:center;gap:4px;transition:transform .3s cubic-bezier(.3,1.4,.5,1),box-shadow .3s}
.d-style-7 .a{grid-column:span 2}
.d-style-7 .t{color:var(--ink)}
.d-style-7 .s{color:var(--sub)}
.d-style-7 .c{align-items:flex-start}
.d-style-7 .c span{font-size:11px;color:var(--sub);font-weight:600}
.d-style-7 .tg{background:var(--sub2)}
.d-style-7 .tg.on{background:var(--blue)}
.d-style-7 .tg i{background:#fff}
.d-style-7 .d{grid-row:span 2;background:var(--blue);color:#fff}
.d-style-7 .d b{font-size:22px;letter-spacing:-.03em}
.d-style-7 .d span{font-size:10px;opacity:.85}
.d-style-7 .e{padding:8px}
.d-style-7 .b{background:var(--ink);color:#fff;border-radius:10px;width:100%}
.d-style-7 .cap{color:var(--ink2)}
.d-style-7.hov .tl{transform:translateY(-2px);box-shadow:0 6px 14px rgba(0,0,0,.08)}
.d-style-7.hov .c{transition-delay:.06s}
.d-style-7.hov .d{transition-delay:.12s}
.d-style-7.hov .e{transition-delay:.18s}
.d-style-7 .tl:hover{transform:scale(1.04);transition-delay:0s}`,
      init: tog
    },
    {
      ko: '다크 모드', en: 'Dark mode', hint: 'click',
      desc: '어두운 배경에 밝은 글자를 쓰는 화면 테마예요. 밤에 눈이 덜 부시고 배터리도 아껴서, 대부분 앱이 라이트와 함께 제공해요.',
      prompt: '라이트/다크 모드를 전환할 수 있는 설정 카드를 만들어줘. 다크 모드는 배경 #121212, 카드 #1e1f24, 제목 #e8eaed, 설명 #9aa0a6로 하고 순수 검정과 순수 흰색은 피해줘. 카드 오른쪽 위에 해/달 아이콘 버튼(28px)을 두고, 누르면 400ms 동안 배경과 글자색이 부드럽게 바뀌게 해줘. 색은 CSS 변수로 묶고 처음에는 prefers-color-scheme을 따르게 해줘. 고른 테마는 localStorage에 저장해줘.',
      html: W('어두운 배경 · 밝은 글자').replace('<div class="t">', '<button class="md" type="button" aria-label="라이트 모드로 바꾸기"><svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg><svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button><div class="t">'),
      css: base('.d-style-8') + `
.d-style-8{background:#121212}
.d-style-8 .w{background:#1e1f24;border-radius:14px;box-shadow:0 0 0 1px rgba(255,255,255,.06)}
.d-style-8 .t{color:#e8eaed}
.d-style-8 .s{color:#9aa0a6}
.d-style-8 .tg{background:#3a3d45}
.d-style-8 .tg.on{background:#4c8dff}
.d-style-8 .tg i{background:#fff}
.d-style-8 .b{background:#4c8dff;color:#fff;border-radius:10px}
.d-style-8 .cap{color:#9aa0a6}
.d-style-8 .md{position:absolute;right:10px;top:10px;width:28px;height:28px;border:0;border-radius:50%;background:rgba(255,255,255,.08);color:#ffd66b;display:grid;place-items:center;transition:background .3s,color .3s,transform .4s cubic-bezier(.3,1.4,.5,1)}
.d-style-8 .md svg{width:16px;height:16px;grid-area:1/1;transition:opacity .3s,transform .4s}
.d-style-8 .sun{opacity:0;transform:rotate(-90deg)}
.d-style-8.hov .md{transform:scale(1.12)}
.d-style-8.lt{background:#f4f5f7}
.d-style-8.lt .w{background:#fff;box-shadow:0 4px 16px rgba(0,0,0,.08)}
.d-style-8.lt .t{color:var(--ink)}
.d-style-8.lt .s,.d-style-8.lt .cap{color:var(--sub)}
.d-style-8.lt .tg{background:var(--line)}
.d-style-8.lt .tg.on{background:var(--blue)}
.d-style-8.lt .b{background:var(--blue)}
.d-style-8.lt .md{background:#fff3d6;color:#f59f00}
.d-style-8.lt .moon{opacity:0;transform:rotate(90deg)}
.d-style-8.lt .sun{opacity:1;transform:none}`,
      init(el) {
        tog(el);
        const md = el.querySelector('.md'), cap = el.querySelector('.cap');
        md.addEventListener('click', () => {
          const lt = el.classList.toggle('lt');
          md.setAttribute('aria-label', lt ? '다크 모드로 바꾸기' : '라이트 모드로 바꾸기');
          cap.textContent = lt ? '라이트 모드 · 달을 눌러 다시 어둡게' : '어두운 배경 · 밝은 글자';
        });
      }
    },
    {
      ko: '리퀴드 글래스', en: 'Liquid glass', hint: 'hover',
      desc: '애플이 2025년에 선보인, 물방울처럼 투명하고 가장자리에서 빛이 반사되는 유리 스타일이에요. 콘텐츠 위에 떠 있는 버튼이나 탭 바에 써요.',
      prompt: '애플 리퀴드 글래스 스타일로 설정 카드를 만들어줘. 카드는 흰색 8% 반투명에 backdrop-filter blur 4px saturate 180%로 뒤 배경이 거의 그대로 비치게 하고, 모서리 26px, 안쪽 위왼쪽에 1px 흰 하이라이트와 inset 18px 흰 광택을 넣어줘. 마우스 위치를 따라 반사광(흰색 radial-gradient)이 움직이고, 올리면 cubic-bezier(.34,1.56,.64,1)로 1.04배 말랑하게 커지게 해줘. 뒤 배경이 밝아도 글자가 읽히도록 은은한 text-shadow를 넣어줘.',
      html: `<i class="wall"></i>` + W('투명 유리 · 빛 반사 · 말랑한 반응'),
      css: base('.d-style-9') + `
.d-style-9{background:linear-gradient(120deg,#ff9a8b,#ff6a88 30%,#a18cd1 62%,#5ee7df)}
.d-style-9 .wall{position:absolute;inset:-40px;z-index:1;background:repeating-linear-gradient(45deg,rgba(255,255,255,.4) 0 7px,transparent 7px 22px),radial-gradient(circle at 30% 40%,#ffe66d 0 28px,transparent 29px),radial-gradient(circle at 72% 64%,#3a86ff 0 36px,transparent 37px)}
.d-style-9.hov .wall{animation:style9-drift 5s linear infinite}
@keyframes style9-drift{to{transform:translateX(31px)}}
.d-style-9 .w{--x:30%;--y:20%;background:rgba(255,255,255,.08);border-radius:26px;-webkit-backdrop-filter:blur(4px) saturate(180%) brightness(1.08);backdrop-filter:blur(4px) saturate(180%) brightness(1.08);box-shadow:inset 1.5px 1.5px 0 rgba(255,255,255,.85),inset -1px -1px 0 rgba(255,255,255,.35),inset 0 0 18px rgba(255,255,255,.35),0 12px 30px rgba(60,20,80,.25);transition:transform .5s cubic-bezier(.34,1.56,.64,1),box-shadow .3s}
.d-style-9 .w::before{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:radial-gradient(circle at var(--x) var(--y),rgba(255,255,255,.6),rgba(255,255,255,0) 45%);opacity:.7;transition:opacity .3s}
.d-style-9.hov .w{transform:scale(1.04)}
.d-style-9.hov .w::before{opacity:1}
.d-style-9 .t,.d-style-9 .s{color:#fff;text-shadow:0 1px 3px rgba(80,20,90,.35);position:relative}
.d-style-9 .row{position:relative}
.d-style-9 .tg{background:rgba(255,255,255,.3);box-shadow:inset 0 1px 2px rgba(0,0,0,.15)}
.d-style-9 .tg.on{background:rgba(52,199,89,.9)}
.d-style-9 .tg i{background:#fff;box-shadow:0 2px 4px rgba(0,0,0,.2)}
.d-style-9 .b{background:rgba(255,255,255,.22);color:#fff;border-radius:99px;box-shadow:inset 1px 1px 0 rgba(255,255,255,.8),inset 0 0 8px rgba(255,255,255,.3);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.d-style-9 .cap{color:#fff;text-shadow:0 1px 3px rgba(80,20,90,.4)}`,
      init(el) {
        tog(el);
        const w = el.querySelector('.w');
        w.addEventListener('pointermove', e => {
          const r = w.getBoundingClientRect();
          w.style.setProperty('--x', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
          w.style.setProperty('--y', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
        });
      },
      leave(el) {
        const w = el.querySelector('.w');
        w.style.setProperty('--x', '30%');
        w.style.setProperty('--y', '20%');
      }
    },
    {
      ko: 'Y2K', en: 'Y2K aesthetic', hint: 'hover',
      desc: '2000년 전후의 크롬 금속, 반짝이, 파스텔 무지개색을 되살린 레트로 스타일이에요. 10~20대를 겨냥한 패션, 음악 페이지에 잘 맞아요.',
      prompt: 'Y2K 스타일로 설정 카드를 만들어줘. 하늘색에서 연보라로 넘어가는 배경에 ✦ 반짝이 4개를 흩뿌리고, 카드는 은색 크롬 그라데이션(중간 50% 지점에서 끊기는 금속 광택)에 흰 2px 테두리와 보라 외곽선, 모서리 22px로 해줘. 제목은 분홍→파랑 그라데이션 글자, 버튼은 광택 있는 분홍 알약 모양으로 해줘. 마우스를 올리면 반짝이가 1.2초 주기로 깜빡이고 카드 위로 빛줄기가 900ms 동안 훑고 지나가게 해줘. 반짝이는 aria-hidden으로 숨겨줘.',
      html: `<i class="sp s1" aria-hidden="true">✦</i><i class="sp s2" aria-hidden="true">✦</i><i class="sp s3" aria-hidden="true">✧</i><i class="sp s4" aria-hidden="true">✦</i>` + W('크롬 · 반짝이 · 2000년대 감성'),
      css: base('.d-style-10') + `
.d-style-10{background:linear-gradient(180deg,#c6efff,#f3c4ff)}
.d-style-10 .sp{position:absolute;font-style:normal;color:#fff;text-shadow:0 0 6px #ff7ce5,0 0 12px #8f7cff;z-index:3}
.d-style-10 .s1{left:calc(50% - 104px);top:24px;font-size:20px}
.d-style-10 .s2{left:calc(50% + 86px);top:44px;font-size:14px}
.d-style-10 .s3{left:calc(50% - 92px);top:140px;font-size:16px}
.d-style-10 .s4{left:calc(50% + 78px);top:150px;font-size:22px}
.d-style-10.hov .sp{animation:style10-tw 1.2s ease-in-out infinite}
.d-style-10.hov .s2{animation-delay:-.3s}
.d-style-10.hov .s3{animation-delay:-.6s}
.d-style-10.hov .s4{animation-delay:-.9s}
@keyframes style10-tw{0%,100%{transform:scale(1) rotate(0);opacity:1}50%{transform:scale(.4) rotate(45deg);opacity:.4}}
.d-style-10 .w{overflow:hidden;border-radius:22px;border:2px solid #fff;background:linear-gradient(180deg,#fff 0%,#e3e9f3 46%,#b7c3d6 50%,#e9eef7 100%);box-shadow:0 0 0 2px #b18cff,0 10px 22px rgba(150,80,255,.3)}
.d-style-10 .w::after{content:'';position:absolute;top:-20%;bottom:-20%;left:-60%;width:40%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.9),transparent);transform:skewX(-20deg);pointer-events:none}
.d-style-10.hov .w::after{animation:style10-shine .9s ease-out .1s}
@keyframes style10-shine{to{left:130%}}
.d-style-10 .t{font-size:16px;font-style:italic;background:linear-gradient(90deg,#ff4fb8,#5a7bff);-webkit-background-clip:text;background-clip:text;color:transparent}
.d-style-10 .s{color:#6a5b8c}
.d-style-10 .tg{background:#d9d2ee;box-shadow:inset 0 1px 3px rgba(0,0,0,.2)}
.d-style-10 .tg.on{background:linear-gradient(#7af0ff,#3a8bff)}
.d-style-10 .tg i{background:linear-gradient(#fff,#dfe3ee);box-shadow:0 1px 3px rgba(0,0,0,.3)}
.d-style-10 .b{color:#fff;border-radius:99px;background:linear-gradient(#ffa6e4,#ff3fae);box-shadow:0 3px 8px rgba(255,63,174,.4),inset 0 -2px 0 rgba(0,0,0,.1)}
.d-style-10 .b::after{content:'';position:absolute;left:8px;right:8px;top:2px;height:45%;border-radius:99px;background:rgba(255,255,255,.55)}
.d-style-10 .cap{color:#7a4fc9}`,
      init: tog
    },
    {
      ko: '미니멀', en: 'Minimal design', hint: 'hover',
      desc: '꼭 필요한 요소만 남기고 넓은 여백, 흑백, 얇은 선으로 정리하는 스타일이에요. 브랜드 사이트나 포트폴리오처럼 콘텐츠가 주인공일 때 써요.',
      prompt: '미니멀 스타일로 설정 카드를 만들어줘. 흰 배경에 1px 연회색(#ececec) 테두리만 두고 그림자, 색, 아이콘은 빼줘. 안쪽 여백을 20px로 넉넉히 잡고 제목 15px 보통 굵기, 설명 11px 회색으로 해줘. 버튼은 배경 없는 "저장 →" 텍스트로 하고, 마우스를 올리면 300ms 동안 밑줄이 왼쪽에서 오른쪽으로 그어지고 화살표가 3px 이동하게 해줘. 토글은 검정과 연회색 두 색만 써줘. 색 대신 굵기와 여백으로 위계를 만들어줘.',
      html: W('여백 · 흑백 · 선 하나').replace('>저장<', '>저장 <em>→</em><'),
      css: base('.d-style-11') + `
.d-style-11{background:#fff}
.d-style-11 .w{background:#fff;border:1px solid #ececec;border-radius:2px;padding:20px}
.d-style-11 .t{color:#111;font-weight:500;font-size:15px}
.d-style-11 .s{color:#999}
.d-style-11 .row{margin-top:18px}
.d-style-11 .tg{background:#e5e5e5;width:32px;height:18px}
.d-style-11 .tg i{width:12px;height:12px;background:#fff}
.d-style-11 .tg.on{background:#111}
.d-style-11 .tg.on i{transform:translateX(14px)}
.d-style-11 .b{background:none;color:#111;padding:4px 0;font-weight:500}
.d-style-11 .b em{font-style:normal;display:inline-block;transition:transform .3s cubic-bezier(.2,.8,.2,1)}
.d-style-11 .b::after{content:'';position:absolute;left:0;bottom:0;height:1px;width:100%;background:#111;transform:scaleX(0);transform-origin:left;transition:transform .3s cubic-bezier(.2,.8,.2,1)}
.d-style-11.hov .b::after{transform:scaleX(1)}
.d-style-11.hov .b em{transform:translateX(3px)}
.d-style-11 .cap{color:#999;font-weight:500;letter-spacing:.04em}`,
      init: tog
    },
  ]);

  /* ===================== 2) 화면 배치 ===================== */
  // 회색 블록 와이어프레임. 마우스를 올리면 영역이 파랗게 칠해지고 이름표가 떠요.
  const NAV = '<div class="nav"><i class="bk lg"></i><i class="bk mn"></i></div>';
  const wf = s => `
${s} .pg{width:212px;height:160px;background:#fff;border-radius:12px;box-shadow:0 4px 16px rgba(0,0,0,.06);padding:8px;position:relative;display:flex;flex-direction:column;gap:6px;overflow:hidden}
${s} .bk{display:block;background:var(--line);border-radius:4px;position:relative;transition:background .3s,box-shadow .3s,transform .35s cubic-bezier(.3,1.4,.5,1)}
${s} .nav{display:flex;justify-content:space-between;align-items:center;height:10px;flex:none}
${s} .lg{width:26px;height:8px;background:var(--sub2)}
${s} .mn{width:64px;height:6px}
${s} .ln{display:block;height:5px;border-radius:3px;background:#d1d6db}
${s} .btn{display:block;width:38px;height:12px;border-radius:6px;background:var(--blue)}
${s} .lb{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) scale(.7);background:var(--blue);color:#fff;font-size:10px;font-weight:700;font-style:normal;line-height:1.2;padding:3px 7px;border-radius:99px;white-space:nowrap;opacity:0;transition:opacity .25s,transform .35s cubic-bezier(.3,1.4,.5,1);z-index:5;pointer-events:none}
${s}.hov .lb{opacity:1;transform:translate(-50%,-50%) scale(1)}
${s}.hov .hl{background:var(--blue-soft);box-shadow:inset 0 0 0 1.5px var(--blue)}`;

  UX.items('layout', [
    {
      ko: '히어로', en: 'Hero section', hint: 'hover',
      desc: '페이지에 들어오자마자 보이는 첫 화면의 큰 영역이에요. 큰 제목, 한 줄 설명, 대표 버튼으로 무엇을 하는 곳인지 바로 알려줘요.',
      prompt: '랜딩 페이지 맨 위에 히어로 섹션을 만들어줘. 화면 높이의 80% 정도를 차지하게 하고, 가운데에 48px 굵은 제목 2줄, 18px 회색 설명 1줄, 그 아래 높이 52px 파란 대표 버튼(CTA)을 24px 간격으로 세로 정렬해줘. 배경은 은은한 그라데이션으로 하고, 처음 들어올 때 요소들이 100ms 간격으로 아래에서 16px 떠오르며 나타나게 해줘. 모바일에서는 제목을 32px로 줄여줘.',
      html: `<div class="pg">${NAV}<div class="bk hero hl"><i class="ln w1"></i><i class="ln w2"></i><i class="ln w3"></i><i class="btn"></i><em class="lb">히어로 · 첫 화면</em></div><div class="row"><i class="bk"></i><i class="bk"></i><i class="bk"></i></div></div>`,
      css: wf('.d-layout-1') + `
.d-layout-1 .hero{flex:1;background:linear-gradient(160deg,#eef1f4,#e3e7eb);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px}
.d-layout-1 .ln{background:#b0b8c1}
.d-layout-1 .w1{width:110px;height:8px;border-radius:4px;background:var(--ink2)}
.d-layout-1 .w2{width:80px;height:8px;border-radius:4px;background:var(--ink2)}
.d-layout-1 .w3{width:96px;margin:2px 0 4px}
.d-layout-1 .row{display:flex;gap:6px;height:24px;flex:none}
.d-layout-1 .row .bk{flex:1}
.d-layout-1 .lb{top:16px}
.d-layout-1.hov .btn{animation:layout1-pulse 1.2s ease-in-out infinite}
@keyframes layout1-pulse{0%,100%{box-shadow:0 0 0 0 rgba(49,130,246,.5)}50%{box-shadow:0 0 0 6px rgba(49,130,246,0)}}`
    },
    {
      ko: '벤토 그리드', en: 'Bento grid', hint: 'hover',
      desc: '크기가 다른 사각 타일을 도시락 칸처럼 빈틈없이 짜 맞춘 배치예요. 기능 여러 개를 한 화면에서 강약을 주며 보여줄 때 좋아요.',
      prompt: '기능 소개용 벤토 그리드 레이아웃을 만들어줘. 4열 3행 CSS 그리드(간격 12px)에 2×2 큰 타일 1개, 2×1 가로 타일 2개, 1×1 작은 타일 2~3개를 빈틈없이 배치해줘. 타일은 모서리 20px, 각자 다른 연한 배경색에 제목과 짧은 설명을 넣어줘. 마우스를 올린 타일은 200ms 동안 1.02배 커지게 해줘. 768px 이하에서는 2열, 480px 이하에서는 1열로 바꿔줘.',
      html: `<div class="pg">${NAV}<div class="gr"><i class="bk hl a"><em class="lb">2×2</em></i><i class="bk hl b"><em class="lb">2×1</em></i><i class="bk hl c"><em class="lb">1×1</em></i><i class="bk hl d"><em class="lb">1×1</em></i><i class="bk hl e"><em class="lb">3×1</em></i><i class="bk hl f"><em class="lb">1×1</em></i></div></div>`,
      css: wf('.d-layout-2') + `
.d-layout-2 .gr{flex:1;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(3,1fr);gap:5px}
.d-layout-2 .a{grid-column:span 2;grid-row:span 2}
.d-layout-2 .b{grid-column:span 2}
.d-layout-2 .e{grid-column:span 3}
.d-layout-2 .bk{border-radius:7px}
.d-layout-2 .hl{transition-delay:0s}
.d-layout-2.hov .b,.d-layout-2.hov .b .lb{transition-delay:.08s}
.d-layout-2.hov .c,.d-layout-2.hov .c .lb{transition-delay:.16s}
.d-layout-2.hov .d,.d-layout-2.hov .d .lb{transition-delay:.24s}
.d-layout-2.hov .e,.d-layout-2.hov .e .lb{transition-delay:.32s}
.d-layout-2.hov .f,.d-layout-2.hov .f .lb{transition-delay:.4s}
.d-layout-2 .bk:hover{transform:scale(1.05);z-index:2}`
    },
    {
      ko: '스플릿', en: 'Split screen', hint: 'hover',
      desc: '화면을 왼쪽과 오른쪽 두 덩어리로 나눈 배치예요. 한쪽엔 글, 다른 쪽엔 이미지를 두거나 로그인 화면처럼 둘을 대비할 때 써요.',
      prompt: '화면을 반으로 나눈 스플릿 레이아웃 섹션을 만들어줘. 왼쪽 50%에는 32px 제목, 16px 설명 3줄, 파란 버튼을 세로 가운데 정렬하고, 오른쪽 50%에는 꽉 차는 이미지(object-fit cover)를 넣어줘. 두 칸 사이 간격은 48px, 섹션 위아래 여백은 80px로 해줘. 마우스를 올리면 이미지가 400ms 동안 1.05배 확대되게 해줘. 768px 이하에서는 이미지가 위로 가는 1열로 쌓아줘.',
      html: `<div class="pg">${NAV}<div class="sp"><div class="bk l hl"><i class="ln" style="width:70%;height:7px;background:var(--ink2)"></i><i class="ln" style="width:85%"></i><i class="ln" style="width:60%"></i><i class="btn"></i><em class="lb">텍스트 50%</em></div><div class="bk r hl"><em class="lb">이미지 50%</em></div><i class="mid"></i></div></div>`,
      css: wf('.d-layout-3') + `
.d-layout-3 .sp{flex:1;display:flex;gap:6px;position:relative}
.d-layout-3 .l{flex:1;background:#f2f4f6;display:flex;flex-direction:column;justify-content:center;gap:6px;padding:0 10px}
.d-layout-3 .l .btn{margin-top:4px}
.d-layout-3 .r{flex:1;background:linear-gradient(150deg,#c9d6e3,#9fb3c8);overflow:hidden}
.d-layout-3 .lb{top:auto;bottom:6px;transform:translate(-50%,0) scale(.7)}
.d-layout-3.hov .lb{transform:translate(-50%,0) scale(1)}
.d-layout-3 .mid{position:absolute;left:50%;top:-4px;bottom:-4px;border-left:1.5px dashed var(--blue);opacity:0;transform:scaleY(0);transition:opacity .3s,transform .45s cubic-bezier(.2,.8,.2,1)}
.d-layout-3.hov .mid{opacity:1;transform:scaleY(1)}
.d-layout-3.hov .r{background:linear-gradient(150deg,#bcd3f5,#7fa9ec)}`
    },
    {
      ko: '카드 그리드', en: 'Card grid', hint: 'hover',
      desc: '같은 크기의 카드를 바둑판처럼 줄 맞춰 늘어놓는 배치예요. 상품, 게시글, 프로젝트처럼 같은 종류를 많이 보여줄 때 기본으로 써요.',
      prompt: '상품 목록용 카드 그리드 레이아웃을 만들어줘. CSS grid의 repeat(auto-fill, minmax(220px, 1fr))로 열 수가 화면 폭에 맞춰 자동으로 바뀌게 하고, 가로세로 간격은 24px로 같게 해줘. 카드는 모두 같은 높이로 위에 4:3 썸네일, 아래에 제목 2줄과 가격을 넣어줘. 처음 보일 때 카드가 50ms 간격으로 차례로 페이드인되게 해줘. 카드가 0개면 빈 화면 안내를 보여줘.',
      html: `<div class="pg">${NAV}<i class="ln ttl"></i><div class="cg"><i class="cd"><i class="bk th"></i><i class="ln"></i></i><i class="cd"><i class="bk th"></i><i class="ln"></i></i><i class="cd"><i class="bk th"></i><i class="ln"></i></i><i class="cd"><i class="bk th"></i><i class="ln"></i></i><i class="cd"><i class="bk th"></i><i class="ln"></i></i><i class="cd"><i class="bk th"></i><i class="ln"></i></i></div><em class="lb">3열 · 같은 크기 · 같은 간격</em></div>`,
      css: wf('.d-layout-4') + `
.d-layout-4 .ttl{width:70px;height:7px;background:var(--ink2);flex:none}
.d-layout-4 .cg{flex:1;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:1fr 1fr;gap:6px}
.d-layout-4 .cd{display:flex;flex-direction:column;gap:4px;padding:4px;border-radius:6px;background:#f9fafb;box-shadow:0 0 0 1px var(--line);transition:background .3s,box-shadow .3s}
.d-layout-4 .th{flex:1}
.d-layout-4 .cd .ln{width:75%;height:4px}
.d-layout-4.hov .cd{animation:layout4-pop .45s cubic-bezier(.3,1.4,.5,1) both;background:var(--blue-soft);box-shadow:0 0 0 1.5px var(--blue)}
.d-layout-4.hov .cd:nth-child(2){animation-delay:.06s}
.d-layout-4.hov .cd:nth-child(3){animation-delay:.12s}
.d-layout-4.hov .cd:nth-child(4){animation-delay:.18s}
.d-layout-4.hov .cd:nth-child(5){animation-delay:.24s}
.d-layout-4.hov .cd:nth-child(6){animation-delay:.3s}
@keyframes layout4-pop{from{transform:scale(.8);opacity:.3}to{transform:scale(1);opacity:1}}
.d-layout-4 .lb{top:auto;bottom:6px;transform:translate(-50%,0) scale(.7)}
.d-layout-4.hov .lb{transform:translate(-50%,0) scale(1);transition-delay:.35s}`
    },
    {
      ko: '사이드바 레이아웃', en: 'Sidebar layout', hint: 'hover',
      desc: '왼쪽에 메뉴 기둥을 고정하고 오른쪽에 본문을 두는 배치예요. 메뉴가 많은 관리자 화면, 문서 사이트, 메일 앱에서 써요.',
      prompt: '왼쪽 사이드바 + 본문 레이아웃을 만들어줘. 사이드바는 폭 240px으로 화면 높이에 고정(sticky)하고 로고, 메뉴 6개(아이콘+글자, 높이 40px), 맨 아래 프로필을 넣어줘. 현재 메뉴는 파란 배경으로 표시하고, 본문은 남은 폭을 차지하며 따로 스크롤되게 해줘. 접기 버튼을 누르면 250ms 동안 폭 72px의 아이콘만 남게 해줘. 1024px 이하에서는 햄버거로 여는 서랍 메뉴로 바꿔줘.',
      html: `<div class="pg sb"><div class="bk side hl"><i class="lg"></i><i class="it on"></i><i class="it"></i><i class="it"></i><i class="it"></i><em class="lb">사이드바</em></div><div class="main"><i class="ln" style="width:60%;height:7px;background:var(--ink2)"></i><i class="bk box hl2"><em class="lb">본문</em></i><div class="two"><i class="bk"></i><i class="bk"></i></div></div></div>`,
      css: wf('.d-layout-5') + `
.d-layout-5 .sb{flex-direction:row}
.d-layout-5 .side{width:48px;flex:none;display:flex;flex-direction:column;gap:6px;padding:6px;background:#f2f4f6;transition:background .3s,box-shadow .3s,width .4s cubic-bezier(.2,.8,.2,1)}
.d-layout-5 .side .lg{display:block;width:100%;height:8px;border-radius:3px;margin-bottom:4px}
.d-layout-5 .it{display:block;height:8px;border-radius:3px;background:#d1d6db}
.d-layout-5 .it.on{background:var(--blue)}
.d-layout-5 .side .lb{top:auto;bottom:8px}
.d-layout-5 .main{flex:1;display:flex;flex-direction:column;gap:6px;padding:4px 2px}
.d-layout-5 .box{flex:1}
.d-layout-5 .two{display:flex;gap:6px;height:30px}
.d-layout-5 .two .bk{flex:1}
.d-layout-5.hov .side{width:60px}
.d-layout-5.hov .hl2{background:#fff6e5;box-shadow:inset 0 0 0 1.5px var(--yellow)}
.d-layout-5 .hl2 .lb{background:#e5a100}`
    },
    {
      ko: '매거진', en: 'Magazine layout', hint: 'hover',
      desc: '잡지처럼 큰 대표 기사와 작은 기사, 칼럼을 크기 차이를 두고 섞는 배치예요. 뉴스, 블로그 메인처럼 글이 많은 첫 화면에 써요.',
      prompt: '뉴스 메인용 매거진 레이아웃을 만들어줘. 맨 위에 28px 굵은 대표 헤드라인, 그 아래 12열 그리드에서 왼쪽 8열은 큰 대표 기사(16:9 이미지+제목), 오른쪽 4열은 썸네일 있는 보조 기사 3개를 세로로 쌓아줘. 아래 줄에는 텍스트만 있는 칼럼 3개를 1px 세로 구분선으로 나눠줘. 기사 제목에 마우스를 올리면 밑줄이 생기게 하고, 이미지마다 alt를 넣어줘.',
      html: `<div class="pg">${NAV}<i class="ln head"></i><div class="mg"><i class="bk big hl"><em class="lb">대표 기사</em></i><div class="subs"><i class="bk hl s1"><em class="lb">보조</em></i><i class="bk hl s2"></i></div></div><div class="cols"><div class="col"><i class="ln"></i><i class="ln" style="width:70%"></i></div><div class="col"><i class="ln"></i><i class="ln" style="width:80%"></i></div><div class="col"><i class="ln"></i><i class="ln" style="width:60%"></i></div><em class="lb">칼럼 3단</em></div></div>`,
      css: wf('.d-layout-6') + `
.d-layout-6 .head{height:9px;width:80%;background:var(--ink);border-radius:2px;flex:none}
.d-layout-6 .mg{flex:1;display:flex;gap:6px}
.d-layout-6 .big{flex:2;background:linear-gradient(150deg,#dfe4ea,#c5ced8)}
.d-layout-6 .subs{flex:1;display:flex;flex-direction:column;gap:6px}
.d-layout-6 .subs .bk{flex:1}
.d-layout-6 .cols{display:flex;height:26px;position:relative;flex:none;border-radius:4px;transition:background .3s,box-shadow .3s}
.d-layout-6 .col{flex:1;display:flex;flex-direction:column;gap:4px;padding:3px 5px}
.d-layout-6 .col+.col{border-left:1px solid var(--line)}
.d-layout-6.hov .cols{background:#fff6e5;box-shadow:inset 0 0 0 1.5px var(--yellow)}
.d-layout-6 .cols .lb{background:#e5a100}
.d-layout-6.hov .s2{transition-delay:.08s}
.d-layout-6.hov .head{animation:layout6-ink .5s ease-out}
@keyframes layout6-ink{from{width:0}}`
    },
    {
      ko: '대시보드', en: 'Dashboard', hint: 'hover',
      desc: '핵심 숫자, 그래프, 표를 한 화면에 모아 상황을 한눈에 보게 하는 배치예요. 매출 관리, 운영 툴, 통계 화면에 써요.',
      prompt: '관리자용 대시보드 레이아웃을 만들어줘. 왼쪽 폭 64px 아이콘 사이드바, 위에는 핵심 지표(KPI) 카드 4개를 한 줄로(큰 숫자 28px, 전주 대비 증감 %를 초록/빨강으로) 놓아줘. 그 아래 왼쪽 2/3는 막대 그래프, 오른쪽 1/3은 최근 주문 표 5줄로 나눠줘. 카드 간격은 16px로 통일하고, 데이터를 불러오는 동안은 같은 모양의 회색 스켈레톤을 보여줘.',
      html: `<div class="pg db"><div class="rail"><i></i><i class="on"></i><i></i><i></i></div><div class="main"><div class="kpi"><i class="bk hl k"><b>128</b><em class="lb">KPI</em></i><i class="bk hl k"><b>42%</b></i><i class="bk hl k"><b>9.1</b></i></div><div class="low"><div class="bk ch hl2"><i style="--h:40%"></i><i style="--h:65%"></i><i style="--h:50%"></i><i style="--h:85%"></i><i style="--h:70%"></i><em class="lb">차트</em></div><div class="bk tb"><i class="ln"></i><i class="ln"></i><i class="ln"></i><i class="ln"></i><em class="lb">표</em></div></div></div></div>`,
      css: wf('.d-layout-7') + `
.d-layout-7 .db{flex-direction:row;gap:6px}
.d-layout-7 .rail{width:20px;flex:none;background:var(--ink);border-radius:6px;display:flex;flex-direction:column;align-items:center;gap:7px;padding-top:8px}
.d-layout-7 .rail i{width:8px;height:8px;border-radius:3px;background:#4e5968}
.d-layout-7 .rail i.on{background:var(--blue)}
.d-layout-7 .main{flex:1;display:flex;flex-direction:column;gap:6px}
.d-layout-7 .kpi{display:flex;gap:5px;height:34px}
.d-layout-7 .k{flex:1;background:#f2f4f6;display:flex;align-items:center;justify-content:center}
.d-layout-7 .k b{font-size:11px;font-weight:800;color:var(--ink)}
.d-layout-7 .low{flex:1;display:flex;gap:5px}
.d-layout-7 .ch{flex:2;background:#f2f4f6;display:flex;align-items:flex-end;gap:5px;padding:8px}
.d-layout-7 .ch>i{flex:1;height:var(--h);background:var(--sub2);border-radius:2px 2px 0 0;transform-origin:bottom;transition:background .3s}
.d-layout-7.hov .ch>i{background:var(--blue);animation:layout7-grow .6s cubic-bezier(.2,.8,.2,1) both}
.d-layout-7.hov .ch>i:nth-child(2){animation-delay:.06s}
.d-layout-7.hov .ch>i:nth-child(3){animation-delay:.12s}
.d-layout-7.hov .ch>i:nth-child(4){animation-delay:.18s}
.d-layout-7.hov .ch>i:nth-child(5){animation-delay:.24s}
@keyframes layout7-grow{from{transform:scaleY(0)}to{transform:scaleY(1)}}
.d-layout-7 .tb{flex:1;background:#f2f4f6;display:flex;flex-direction:column;justify-content:space-around;padding:6px}
.d-layout-7 .tb .ln{height:4px}
.d-layout-7.hov .hl2{box-shadow:inset 0 0 0 1.5px var(--blue)}
.d-layout-7 .ch .lb{top:12px}
.d-layout-7.hov .tb{box-shadow:inset 0 0 0 1.5px var(--green)}
.d-layout-7 .tb .lb{background:var(--green)}
.d-layout-7 .k .lb{top:-2px;transform:translate(-50%,-100%) scale(.7)}
.d-layout-7.hov .k .lb{transform:translate(-50%,-30%) scale(1)}`
    },
    {
      ko: 'Z 패턴', en: 'Z-pattern layout', hint: 'hover',
      desc: '사람의 눈이 왼쪽 위에서 오른쪽, 대각선 아래, 다시 오른쪽으로 Z자처럼 움직이는 걸 이용한 배치예요. 글이 적은 랜딩 페이지에 잘 맞아요.',
      prompt: '시선이 Z자로 흐르는 랜딩 페이지 첫 화면을 만들어줘. ①왼쪽 위 로고, ②오른쪽 위 "시작하기" 버튼, ③가운데 대각선을 가로지르는 큰 이미지와 제목, ④오른쪽 아래 44px 높이의 파란 대표 버튼 순서로 배치해줘. 가장 중요한 행동 버튼이 시선의 끝점(④)에 오게 하고, 요소 사이 여백은 최소 32px로 넉넉히 잡아줘. 모바일에서는 ①→②→③→④ 순서 그대로 1열로 쌓아줘.',
      html: `<div class="pg zp"><div class="top"><i class="bk lgz"></i><i class="btn sm"></i></div><i class="bk img"></i><div class="bot"><div class="tx"><i class="ln"></i><i class="ln" style="width:70%"></i></div><i class="btn"></i></div><svg class="zz" viewBox="0 0 212 160" aria-hidden="true"><path d="M24 18 L188 18 L24 142 L188 142" fill="none" stroke="#3182f6" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg><b class="n n1">1</b><b class="n n2">2</b><b class="n n3">3</b><b class="n n4">4</b></div>`,
      css: wf('.d-layout-8') + `
.d-layout-8 .zp{justify-content:space-between}
.d-layout-8 .top,.d-layout-8 .bot{display:flex;justify-content:space-between;align-items:center}
.d-layout-8 .lgz{width:36px;height:14px;background:var(--sub2)}
.d-layout-8 .btn.sm{width:30px;height:10px}
.d-layout-8 .img{flex:1;margin:4px 20px;background:linear-gradient(150deg,#e5e8eb,#d1d6db)}
.d-layout-8 .tx{display:flex;flex-direction:column;gap:4px;width:90px}
.d-layout-8 .bot .btn{width:48px;height:16px;border-radius:8px}
.d-layout-8 .zz{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;stroke-dasharray:560;stroke-dashoffset:560;opacity:.9}
.d-layout-8.hov .zz{animation:layout8-draw 1.6s cubic-bezier(.45,0,.2,1) forwards}
@keyframes layout8-draw{to{stroke-dashoffset:0}}
.d-layout-8 .n{position:absolute;width:16px;height:16px;border-radius:50%;background:var(--blue);color:#fff;font-size:10px;display:grid;place-items:center;transform:scale(0);transition:transform .3s cubic-bezier(.3,1.6,.5,1)}
.d-layout-8 .n1{left:16px;top:10px}
.d-layout-8 .n2{left:180px;top:10px}
.d-layout-8 .n3{left:16px;top:134px}
.d-layout-8 .n4{left:180px;top:134px}
.d-layout-8.hov .n{transform:scale(1)}
.d-layout-8.hov .n2{transition-delay:.45s}
.d-layout-8.hov .n3{transition-delay:1s}
.d-layout-8.hov .n4{transition-delay:1.5s}`
    },
    {
      ko: '풀블리드', en: 'Full-bleed', hint: 'hover',
      desc: '본문은 가운데 좁은 폭에 두고, 사진이나 띠 배너만 화면 양 끝까지 꽉 채우는 배치예요. 긴 글 사이에 시원한 강조를 줄 때 써요.',
      prompt: '블로그 글 페이지에 풀블리드 이미지 구간을 만들어줘. 본문은 max-width 680px로 가운데 정렬하고, 중간의 대표 이미지만 width 100vw로 화면 좌우 끝까지 꽉 차게(높이 420px, object-fit cover) 해줘. 가로 스크롤이 생기지 않게 margin을 calc(50% - 50vw)로 처리해줘. 이미지 위아래 여백은 64px으로 하고, 이미지 아래 캡션은 다시 본문 폭으로 돌아오게 해줘.',
      html: `<div class="pg fb">${NAV}<div class="ct"><i class="ln" style="height:7px;width:70%;background:var(--ink2)"></i><i class="ln"></i><i class="ln" style="width:80%"></i></div><div class="bk band hl"><em class="lb">← 화면 끝까지 꽉 →</em></div><div class="ct"><i class="ln"></i><i class="ln" style="width:65%"></i></div><i class="gd g1"></i><i class="gd g2"></i></div>`,
      css: wf('.d-layout-9') + `
.d-layout-9 .fb{padding:8px 0}
.d-layout-9 .nav{padding:0 8px}
.d-layout-9 .ct{width:120px;margin:0 auto;display:flex;flex-direction:column;gap:5px}
.d-layout-9 .band{flex:1;border-radius:0;background:linear-gradient(120deg,#c9d6e3,#9fb3c8);margin:4px 0}
.d-layout-9.hov .band{background:linear-gradient(120deg,#9ec5ff,#3182f6)}
.d-layout-9.hov .band .lb{background:#fff;color:var(--blue)}
.d-layout-9 .gd{position:absolute;top:0;bottom:0;border-left:1.5px dashed var(--red);opacity:0;transition:opacity .3s}
.d-layout-9 .g1{left:calc(50% - 60px)}
.d-layout-9 .g2{left:calc(50% + 60px)}
.d-layout-9.hov .gd{opacity:.7}`
    },
  ]);

  /* ===================== 3) 간격 이름 ===================== */
  // 개발자 도구처럼 분홍(안쪽)/파랑(바깥) 반투명 영역과 px 이름표로 보여줘요.
  const PINK = 'rgba(240,68,82,.16)', BLUEA = 'rgba(49,130,246,.18)';
  const sp = s => `
${s}{flex-direction:column;gap:12px}
${s} .px{position:relative;display:inline-grid;font-size:10px;font-weight:800;line-height:1;padding:3px 6px;border-radius:5px;color:#fff;white-space:nowrap}
${s} .px span{grid-area:1/1;transition:opacity .25s}
${s} .px .v2{opacity:0}
${s}.hov .px .v1{opacity:0}
${s}.hov .px .v2{opacity:1}
${s} .pk{background:var(--red)}
${s} .bl{background:var(--blue)}
${s} .cap{margin:0;font-size:11px;font-weight:700;color:var(--ink2)}
${s} .cap b{color:var(--red)}
${s} .cap i{font-style:normal;color:var(--blue)}`;
  const PX = (cls, a, b) => `<em class="px ${cls}"><span class="v1">${a}</span><span class="v2">${b}</span></em>`;

  UX.items('spacing', [
    {
      ko: '패딩', en: 'Padding', hint: 'hover',
      desc: '테두리 안쪽에서 내용물까지 띄운 안쪽 여백이에요. 버튼이나 카드가 답답해 보이면 패딩을 늘리면 돼요.',
      prompt: '버튼과 카드의 패딩(안쪽 여백) 규칙을 정해서 적용해줘. 버튼은 위아래 12px, 좌우 20px, 카드는 사방 20px로 하고 모든 값은 4의 배수만 써줘. 글자 크기가 바뀌어도 비율이 유지되게 버튼 패딩은 em 단위(0.75em 1.25em)로 해줘. 디버그용으로 .debug 클래스가 붙으면 패딩 영역을 분홍 반투명 배경으로 표시해줘. 아이콘만 있는 버튼도 최소 44px 크기가 되도록 패딩을 맞춰줘.',
      html: `<div class="box"><div class="ct">버튼 글자</div>${PX('pk tag', '12px', '28px')}</div><p class="cap"><b>분홍</b> = 테두리 안쪽 여백</p>`,
      css: sp('.d-spacing-1') + `
.d-spacing-1 .box{position:relative;padding:12px;border-radius:14px;border:1.5px dashed var(--red);background:repeating-linear-gradient(45deg,${PINK} 0 4px,rgba(240,68,82,.08) 4px 8px);transition:padding .5s cubic-bezier(.2,.8,.2,1)}
.d-spacing-1.hov .box{padding:28px}
.d-spacing-1 .ct{background:var(--blue);color:#fff;font-weight:800;font-size:13px;padding:6px 12px;border-radius:6px;white-space:nowrap}
.d-spacing-1 .tag{position:absolute;left:50%;top:-9px;transform:translateX(-50%)}`
    },
    {
      ko: '마진', en: 'Margin', hint: 'hover',
      desc: '테두리 바깥에서 옆 요소와 벌려 놓는 바깥 여백이에요. 카드끼리 붙어 보이면 마진으로 떨어뜨려요.',
      prompt: '목록 카드 사이의 마진(바깥 여백)을 정리해줘. 카드끼리는 margin-bottom 12px, 섹션 제목 아래는 16px, 섹션끼리는 48px로 해줘. 위아래 마진이 겹쳐 사라지는 마진 상쇄가 생기지 않도록 부모를 flex column + gap으로 바꿔도 좋아. 마지막 카드에는 아래 마진을 없애줘(:last-child). 디버그용으로 마진 영역을 파랑 반투명으로 표시하는 .debug 스타일도 추가해줘.',
      html: `<div class="stk"><div class="cd"><i></i><b>카드 A</b></div><div class="mg">${PX('bl', '8px', '32px')}</div><div class="cd"><i></i><b>카드 B</b></div></div><p class="cap"><i>파랑</i> = 테두리 바깥 여백</p>`,
      css: sp('.d-spacing-2') + `
.d-spacing-2 .stk{width:170px;display:flex;flex-direction:column}
.d-spacing-2 .cd{display:flex;align-items:center;gap:8px;background:#fff;border-radius:12px;padding:12px;box-shadow:0 2px 8px rgba(0,0,0,.05);font-size:12px}
.d-spacing-2 .cd i{width:22px;height:22px;border-radius:7px;background:var(--blue-soft)}
.d-spacing-2 .mg{height:8px;display:flex;align-items:center;justify-content:center;background:repeating-linear-gradient(45deg,${BLUEA} 0 4px,rgba(49,130,246,.08) 4px 8px);border-left:1.5px solid var(--blue);border-right:1.5px solid var(--blue);transition:height .5s cubic-bezier(.2,.8,.2,1)}
.d-spacing-2.hov .mg{height:32px}
.d-spacing-2 .mg .px{transform:scale(.85)}`
    },
    {
      ko: '거터', en: 'Gutter', hint: 'hover',
      desc: '그리드의 열과 열 사이에 두는 일정한 틈이에요. 거터가 같아야 화면 전체가 줄 맞춰 정돈돼 보여요.',
      prompt: '12열 그리드 시스템을 만들고 거터(열 사이 간격)를 정해줘. 데스크톱은 거터 24px, 태블릿은 16px, 모바일은 12px로 CSS 변수 --gutter에 담아 grid의 column-gap에 써줘. 바깥 좌우 여백(margin)은 거터와 따로 데스크톱 32px, 모바일 16px로 둬. .show-grid 클래스를 붙이면 각 열을 분홍 반투명으로 겹쳐 보여주는 가이드도 넣어줘.',
      html: `<div class="gr"><i class="col"></i><i class="gt"></i><i class="col"></i><i class="gt"></i><i class="col"></i></div>${PX('pk', '거터 8px', '거터 24px')}`,
      css: sp('.d-spacing-3') + `
.d-spacing-3 .gr{display:flex;height:110px;width:190px;justify-content:center}
.d-spacing-3 .col{flex:1;border-radius:6px;background:var(--blue-soft);box-shadow:inset 0 0 0 1.5px rgba(49,130,246,.45);display:block}
.d-spacing-3 .gt{flex:none;width:8px;background:repeating-linear-gradient(45deg,${PINK} 0 4px,rgba(240,68,82,.06) 4px 8px);display:block;transition:width .5s cubic-bezier(.2,.8,.2,1)}
.d-spacing-3.hov .gt{width:24px}`
    },
    {
      ko: '줄 간격', en: 'Line height', hint: 'hover',
      desc: '글 한 줄과 다음 줄 사이의 높이예요. 본문은 글자 크기의 1.5배 정도로 넉넉해야 읽기 편해요.',
      prompt: '서비스 전체 타이포그래피의 줄 간격(line-height)을 정리해줘. 본문 16px은 line-height 1.6, 작은 설명 13px은 1.5, 큰 제목 32px 이상은 1.25로 좁혀줘. 단위 없는 숫자로 써서 상속될 때 깨지지 않게 하고, 한글 본문은 최대 폭을 40자(약 640px) 정도로 제한해줘. 버튼처럼 한 줄짜리 요소는 line-height 1로 두고 패딩으로 높이를 맞춰줘.',
      html: `<p class="tx">글 한 줄과 다음 줄 사이의 높이를 줄 간격이라고 불러요. 넉넉하면 읽기 편해요.</p>${PX('pk', 'line-height 1.3', 'line-height 2.0')}`,
      css: sp('.d-spacing-4') + `
.d-spacing-4 .tx{margin:0;width:180px;font-size:12px;font-weight:600;color:var(--ink);line-height:1.3;background:linear-gradient(${PINK} 50%,rgba(49,130,246,.1) 50%);background-size:100% 31.2px;padding:0 6px;border-left:2px solid var(--red);transition:line-height .6s cubic-bezier(.2,.8,.2,1),background-size .6s cubic-bezier(.2,.8,.2,1)}
.d-spacing-4.hov .tx{line-height:2;background-size:100% 48px}`
    },
    {
      ko: '자간', en: 'Letter spacing', hint: 'hover',
      desc: '글자와 글자 사이의 간격이에요. 큰 제목은 살짝 좁혀야 단단해 보이고, 작은 영문 라벨은 넓혀야 잘 읽혀요.',
      prompt: '타이포그래피의 자간(letter-spacing)을 크기별로 정리해줘. 32px 이상 큰 제목은 -0.03em, 본문 16px은 -0.01em, 11px 이하 영문 대문자 라벨은 +0.08em으로 넓혀줘. px 대신 em 단위로 써서 글자 크기가 바뀌어도 비율이 유지되게 해줘. 한글 본문에 0.1em 이상 넓은 자간은 쓰지 말아줘.',
      html: `<div class="w"><b class="big">디자인 자간</b><span class="lab">LABEL TEXT</span></div>${PX('pk', '-0.04em', '+0.25em')}`,
      css: sp('.d-spacing-5') + `
.d-spacing-5 .w{display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 16px;background:#fff;border-radius:14px;box-shadow:0 4px 16px rgba(0,0,0,.05)}
.d-spacing-5 .big{font-size:26px;font-weight:800;letter-spacing:-.04em;transition:letter-spacing .6s cubic-bezier(.2,.8,.2,1),color .4s}
.d-spacing-5 .lab{font-size:10px;font-weight:700;color:var(--sub);letter-spacing:0;transition:letter-spacing .6s cubic-bezier(.2,.8,.2,1)}
.d-spacing-5.hov .big{letter-spacing:.25em;color:var(--red)}
.d-spacing-5.hov .lab{letter-spacing:.3em}`
    },
    {
      ko: '섹션 간격', en: 'Section spacing', hint: 'hover',
      desc: '페이지에서 덩어리(섹션)와 덩어리 사이를 크게 띄우는 간격이에요. 안쪽 요소 간격보다 확실히 커야 묶음이 구분돼요.',
      prompt: '랜딩 페이지의 섹션 간격 규칙을 만들어줘. 섹션끼리는 위아래 96px(모바일 64px), 섹션 안의 제목과 내용 사이는 24px, 카드끼리는 16px로 해서 바깥 간격이 안쪽 간격보다 항상 크게 해줘. 값은 --space-section 같은 CSS 변수로 묶어줘. 배경색이 다른 섹션이 이어져도 간격이 두 배로 늘어나지 않게 padding으로 처리해줘.',
      html: `<div class="pg"><div class="sec"><i class="ln"></i><div class="in"><i class="bk"></i><i class="gap"></i><i class="bk"></i></div></div><div class="big">${PX('bl', '섹션 16px', '섹션 40px')}</div><div class="sec"><i class="ln"></i><div class="in"><i class="bk"></i><i class="gap"></i><i class="bk"></i></div></div></div><p class="cap"><b>요소 간격 6px</b> &lt; <i>섹션 간격</i></p>`,
      css: sp('.d-spacing-6') + `
.d-spacing-6{gap:8px}
.d-spacing-6 .pg{width:170px;background:#fff;border-radius:12px;padding:10px;box-shadow:0 4px 16px rgba(0,0,0,.05)}
.d-spacing-6 .sec{display:flex;flex-direction:column;gap:5px}
.d-spacing-6 .ln{display:block;width:60px;height:6px;border-radius:3px;background:var(--ink2)}
.d-spacing-6 .in{display:flex;height:28px}
.d-spacing-6 .bk{flex:1;display:block;background:var(--line);border-radius:5px}
.d-spacing-6 .gap{width:6px;display:block;background:${PINK}}
.d-spacing-6 .big{height:16px;margin:4px -10px;display:flex;align-items:center;justify-content:center;background:repeating-linear-gradient(45deg,${BLUEA} 0 4px,rgba(49,130,246,.08) 4px 8px);transition:height .5s cubic-bezier(.2,.8,.2,1)}
.d-spacing-6.hov .big{height:40px}
.d-spacing-6 .big .px{transform:scale(.85)}`
    },
    {
      ko: '컨테이너 폭', en: 'Container width', hint: 'hover',
      desc: '본문이 넓어질 수 있는 최대 너비예요. 큰 모니터에서도 글줄이 너무 길어지지 않게 가운데에 묶어둬요.',
      prompt: '페이지 공통 컨테이너를 만들어줘. width 100%에 max-width 1200px, margin 0 auto로 가운데 정렬하고 좌우 padding은 데스크톱 32px, 모바일 16px로 해줘. 긴 글 본문용으로 max-width 720px짜리 좁은 컨테이너도 따로 만들어줘. 화면이 아무리 넓어져도 내용 폭은 고정되고 양옆 여백만 늘어나게 해줘. .debug에서는 컨테이너 경계를 파란 점선으로 보여줘.',
      html: `<div class="br"><div class="top"><i></i><i></i><i></i></div><div class="vw"><i class="side"></i><div class="ct"><i class="ln" style="width:70%;height:6px;background:var(--ink2)"></i><i class="ln"></i><i class="ln" style="width:85%"></i><i class="bk"></i></div><i class="side"></i></div></div>${PX('bl', '창 넓이 160 · 내용 110', '창 넓이 236 · 내용 110')}`,
      css: sp('.d-spacing-7') + `
.d-spacing-7 .br{width:160px;height:130px;background:#fff;border-radius:10px;box-shadow:0 4px 16px rgba(0,0,0,.06);overflow:hidden;transition:width .7s cubic-bezier(.2,.8,.2,1)}
.d-spacing-7.hov .br{width:236px}
.d-spacing-7 .top{height:16px;background:#f2f4f6;display:flex;gap:4px;align-items:center;padding:0 7px}
.d-spacing-7 .top i{width:5px;height:5px;border-radius:50%;background:var(--sub2)}
.d-spacing-7 .vw{display:flex;height:114px}
.d-spacing-7 .side{flex:1;display:block;background:repeating-linear-gradient(45deg,${PINK} 0 4px,transparent 4px 8px)}
.d-spacing-7 .ct{width:110px;flex:none;padding:10px 8px;display:flex;flex-direction:column;gap:6px;box-shadow:inset 0 0 0 1.5px var(--blue);border-radius:2px}
.d-spacing-7 .ln{display:block;height:5px;border-radius:3px;background:#d1d6db}
.d-spacing-7 .bk{display:block;flex:1;border-radius:5px;background:var(--blue-soft)}`
    },
    {
      ko: '세이프 에어리어', en: 'Safe area', hint: 'hover',
      desc: '노치, 상태 표시줄, 홈 막대에 가려지지 않는 안전한 화면 영역이에요. 모바일 웹이나 앱에서 내용이 잘리지 않게 지켜줘요.',
      prompt: '모바일 화면에 세이프 에어리어를 적용해줘. viewport 메타에 viewport-fit=cover를 넣고, 상단 헤더는 padding-top: env(safe-area-inset-top), 하단 고정 버튼과 탭 바는 padding-bottom: calc(12px + env(safe-area-inset-bottom))으로 해줘. 배경색은 노치 뒤까지 꽉 채우되 글자와 버튼만 안전 영역 안에 두게 해줘. 가로 모드에서는 좌우 inset도 반영해줘.',
      html: `<div class="ph"><i class="notch"></i><i class="sa top">${PX('pk', '', '상단 47')}</i><div class="ct"><div class="hd">내 정보</div><i class="ln"></i><i class="ln" style="width:70%"></i><i class="ln" style="width:85%"></i></div><button class="cta" type="button">다음</button><i class="sa bot">${PX('pk', '', '하단 34')}</i><i class="home"></i></div><p class="cap"><span class="b1">적용 전 · 노치에 가려짐</span><span class="b2">적용 후 · 안전 영역 안으로</span></p>`,
      css: sp('.d-spacing-8') + `
.d-spacing-8{gap:8px}
.d-spacing-8 .ph{width:112px;height:162px;border-radius:20px;background:#fff;border:3px solid var(--ink);position:relative;overflow:hidden;display:flex;flex-direction:column}
.d-spacing-8 .notch{position:absolute;left:50%;top:5px;width:40px;height:11px;border-radius:8px;background:var(--ink);transform:translateX(-50%);z-index:4}
.d-spacing-8 .home{position:absolute;left:50%;bottom:4px;width:40px;height:3px;border-radius:2px;background:var(--ink);transform:translateX(-50%);z-index:4}
.d-spacing-8 .sa{position:absolute;left:0;right:0;height:0;display:flex;align-items:center;justify-content:flex-end;padding-right:3px;background:repeating-linear-gradient(45deg,${PINK} 0 4px,rgba(240,68,82,.05) 4px 8px);z-index:3;overflow:hidden;transition:height .5s cubic-bezier(.2,.8,.2,1)}
.d-spacing-8 .sa.top{top:0}
.d-spacing-8 .sa.bot{bottom:0}
.d-spacing-8 .sa .px{transform:scale(.8);transform-origin:right}
.d-spacing-8.hov .sa.top{height:24px}
.d-spacing-8.hov .sa.bot{height:14px}
.d-spacing-8 .ct{padding:4px 9px 0;display:flex;flex-direction:column;gap:5px;flex:1;transition:padding .5s cubic-bezier(.2,.8,.2,1)}
.d-spacing-8.hov .ct{padding-top:28px}
.d-spacing-8 .hd{font-size:13px;font-weight:800}
.d-spacing-8 .ln{display:block;height:5px;border-radius:3px;background:var(--line)}
.d-spacing-8 .cta{margin:0 8px 2px;border:0;border-radius:8px;background:var(--blue);color:#fff;font-size:11px;font-weight:700;padding:6px;transition:margin .5s cubic-bezier(.2,.8,.2,1)}
.d-spacing-8.hov .cta{margin-bottom:18px}
.d-spacing-8 .cap{display:grid}
.d-spacing-8 .cap span{grid-area:1/1;text-align:center;transition:opacity .3s}
.d-spacing-8 .b1{color:var(--red)}
.d-spacing-8 .b2{opacity:0;color:var(--blue)}
.d-spacing-8.hov .b1{opacity:0}
.d-spacing-8.hov .b2{opacity:1}`
    },
    {
      ko: '터치 영역', en: 'Touch target', hint: 'hover',
      desc: '아이콘 그림은 작아도 손가락으로 누를 수 있는 실제 범위는 넉넉해야 해요. 보통 가로세로 44px 이상으로 잡아요.',
      prompt: '아이콘 버튼의 터치 영역을 넓혀줘. 아이콘 그림은 20px 그대로 두고, 버튼 자체는 최소 44×44px(안드로이드는 48dp)이 되도록 padding으로 키워줘. 버튼끼리는 최소 8px 떨어뜨려 잘못 누르지 않게 해줘. 보이는 모양을 키울 수 없으면 ::before 가상 요소로 투명한 클릭 영역을 넓혀줘. 아이콘 버튼마다 aria-label을 꼭 넣어줘.',
      html: `<div class="cd"><span>알림 3개</span><button class="x" type="button" aria-label="닫기"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg><em class="hit">44×44</em></button></div><i class="fg"></i>${PX('pk', '아이콘 16px', '누르는 곳 44px')}`,
      css: sp('.d-spacing-9') + `
.d-spacing-9 .cd{width:180px;display:flex;align-items:center;justify-content:space-between;background:#fff;border-radius:14px;padding:6px 6px 6px 16px;box-shadow:0 4px 16px rgba(0,0,0,.06);font-size:13px;font-weight:700}
.d-spacing-9 .x{width:44px;height:44px;border:0;background:none;padding:0;display:grid;place-items:center;color:var(--ink2);position:relative;border-radius:10px}
.d-spacing-9 .x svg{width:16px;height:16px;position:relative;z-index:1}
.d-spacing-9 .hit{position:absolute;inset:0;border-radius:10px;border:1.5px dashed var(--red);background:${PINK};font-style:normal;font-size:9px;font-weight:800;color:var(--red);display:flex;align-items:flex-end;justify-content:center;padding-bottom:1px;opacity:0;transform:scale(.4);transition:opacity .3s,transform .4s cubic-bezier(.3,1.4,.5,1)}
.d-spacing-9.hov .hit{opacity:1;transform:scale(1)}
.d-spacing-9 .x.tap .hit{background:rgba(240,68,82,.4)}
.d-spacing-9 .fg{position:absolute;width:40px;height:40px;border-radius:50%;background:rgba(25,31,40,.15);border:1.5px solid rgba(25,31,40,.25);left:calc(50% + 70px);top:150px;opacity:0;pointer-events:none;transition:all .7s cubic-bezier(.2,.8,.2,1) .2s}
.d-spacing-9.hov .fg{opacity:1;left:calc(50% + 42px);top:71px}`,
      init(el) {
        const x = el.querySelector('.x');
        x.addEventListener('click', () => {
          x.classList.add('tap');
          setTimeout(() => x.classList.remove('tap'), 250);
        });
      }
    },
  ]);

  /* ===================== 4) 카드 모양 ===================== */
  const CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>';

  UX.items('cards', [
    {
      ko: '상품 카드', en: 'Product card', hint: 'hover',
      desc: '썸네일, 상품명, 가격을 한 덩어리로 묶은 쇼핑몰 기본 카드예요. 목록에서 눌러서 상세로 들어가게 해요.',
      prompt: '상품 목록에 쓸 상품 카드를 만들어줘. 위에 1:1 비율 썸네일(모서리 12px)과 오른쪽 위 찜 하트 버튼, 아래에 브랜드명(12px 회색), 상품명(14px, 2줄 넘으면 말줄임), 할인율(빨강)과 가격(굵게)을 차례로 놓아줘. 마우스를 올리면 200ms 동안 카드가 4px 떠오르고 그림자가 진해지며 이미지가 1.05배 확대되게 해줘. 하트를 누르면 빨갛게 채워지고 카드 이동은 막아줘. 이미지에는 alt를 넣어줘.',
      html: `<div class="cd"><div class="th"><span class="em" aria-hidden="true">👟</span><button class="hrt" type="button" aria-label="찜하기" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></button></div><div class="br">러닝랩</div><div class="nm">에어 쿠션 러닝화 데일리 화이트</div><div class="pr"><b class="dc">32%</b><b>59,000원</b></div></div>`,
      css: `
.d-cards-1 .cd{width:132px;background:#fff;border-radius:14px;padding:8px;box-shadow:0 2px 8px rgba(0,0,0,.05);transition:transform .25s cubic-bezier(.2,.8,.2,1),box-shadow .25s}
.d-cards-1.hov .cd{transform:translateY(-4px);box-shadow:0 12px 24px rgba(0,0,0,.1)}
.d-cards-1 .th{height:92px;border-radius:10px;background:linear-gradient(140deg,#ffe3c7,#ffb8b8);position:relative;overflow:hidden;display:grid;place-items:center}
.d-cards-1 .em{font-size:40px;transition:transform .35s cubic-bezier(.2,.8,.2,1)}
.d-cards-1.hov .em{transform:scale(1.12) rotate(-8deg)}
.d-cards-1 .hrt{position:absolute;right:5px;top:5px;width:26px;height:26px;border:0;border-radius:50%;background:rgba(255,255,255,.85);color:var(--sub);display:grid;place-items:center;padding:0;transition:transform .2s cubic-bezier(.3,1.6,.5,1)}
.d-cards-1 .hrt svg{width:15px;height:15px}
.d-cards-1 .hrt.on{color:var(--red);transform:scale(1.15)}
.d-cards-1 .hrt.on path{fill:currentColor}
.d-cards-1 .br{font-size:10px;color:var(--sub);margin-top:7px;font-weight:600}
.d-cards-1 .nm{font-size:12px;font-weight:600;line-height:1.35;margin-top:2px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.d-cards-1 .pr{display:flex;gap:4px;font-size:13px;margin-top:4px}
.d-cards-1 .dc{color:var(--red)}`,
      init(el) {
        const h = el.querySelector('.hrt');
        h.addEventListener('click', e => {
          e.stopPropagation();
          const on = h.classList.toggle('on');
          h.setAttribute('aria-pressed', String(on));
        });
      }
    },
    {
      ko: '리스트 카드', en: 'List card', hint: 'hover',
      desc: '왼쪽 아이콘, 가운데 제목과 설명, 오른쪽 화살표를 가로 한 줄로 놓은 카드예요. 적립금, 쿠폰, 설정처럼 항목을 훑어볼 때 써요.',
      prompt: '흰 카드 안에 리스트 카드 3줄을 만들어줘. 각 줄은 높이 56px로 왼쪽에 40px 둥근 아이콘, 가운데에 제목(15px 굵게)과 보조 정보(13px 회색)를 위아래로, 오른쪽 끝에 회색 > 화살표를 놓아줘. 줄 위에 마우스를 올리면 150ms 동안 배경이 #f2f4f6으로 바뀌고 화살표가 2px 오른쪽으로 움직이게 해줘. 줄 전체를 하나의 버튼으로 만들어 키보드로도 누를 수 있게 해줘.',
      html: `<div class="cd"><button class="r" type="button"><i class="ic" style="background:#e8f3ff;color:#3182f6">₩</i><span class="tx"><b>적립금</b><small>12,500원</small></span>${CHEV}</button><button class="r" type="button"><i class="ic" style="background:#e5f8ef;color:#03b26c">%</i><span class="tx"><b>쿠폰</b><small>3장 · 최대 20%</small></span>${CHEV}</button><button class="r" type="button"><i class="ic" style="background:#f0ecff;color:#7c5cff">★</i><span class="tx"><b>회원 등급</b><small>GOLD</small></span>${CHEV}</button></div>`,
      css: `
.d-cards-2 .cd{width:214px;background:#fff;border-radius:16px;padding:6px;box-shadow:0 4px 16px rgba(0,0,0,.06)}
.d-cards-2 .r{width:100%;display:flex;align-items:center;gap:10px;border:0;background:transparent;padding:8px;border-radius:10px;text-align:left;transition:background .15s}
.d-cards-2 .r:hover{background:#f2f4f6}
.d-cards-2 .ic{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:13px;flex:none}
.d-cards-2 .tx{flex:1;display:flex;flex-direction:column;gap:1px}
.d-cards-2 .tx b{font-size:13px}
.d-cards-2 .tx small{font-size:11px;color:var(--sub)}
.d-cards-2 .r svg{width:16px;height:16px;color:var(--sub2);transition:transform .15s,color .15s}
.d-cards-2 .r:hover svg{transform:translateX(2px);color:var(--ink2)}
.d-cards-2.hov .r{animation:cards2-in .4s cubic-bezier(.2,.8,.2,1) both}
.d-cards-2.hov .r:nth-child(2){animation-delay:.06s}
.d-cards-2.hov .r:nth-child(3){animation-delay:.12s}
@keyframes cards2-in{from{opacity:0;transform:translateX(-10px)}}`
    },
    {
      ko: '오버레이 카드', en: 'Overlay card', hint: 'hover',
      desc: '큰 이미지 위에 글자를 바로 얹은 카드예요. 아래쪽을 어둡게 깔아 글자가 읽히게 하고, 여행지나 콘텐츠 추천처럼 분위기가 중요할 때 써요.',
      prompt: '이미지 위에 글자를 얹는 오버레이 카드를 만들어줘. 카드는 3:4 비율, 모서리 16px이고 이미지가 꽉 차게 깔리게 해줘. 아래 50%에 투명→검정 60% 그라데이션을 깔고 그 위에 태그(11px), 제목(18px 흰색 굵게)을 놓아줘. 마우스를 올리면 400ms 동안 이미지가 1.08배 확대되고, 가격과 기간 한 줄이 아래에서 8px 올라오며 나타나게 해줘. 글자와 배경 대비가 4.5:1 이상이 되게 해줘.',
      html: `<div class="cd"><div class="img"><i class="sun"></i><i class="m1"></i><i class="m2"></i></div><div class="sc"></div><div class="tx"><span class="tg">여행</span><b>제주에서 보내는 느린 3일</b><small>2박 3일 · 189,000원부터</small></div></div>`,
      css: `
.d-cards-3 .cd{width:150px;height:184px;border-radius:16px;overflow:hidden;position:relative;box-shadow:0 6px 18px rgba(0,0,0,.12)}
.d-cards-3 .img{position:absolute;inset:0;background:linear-gradient(180deg,#ffb88c,#ff8a8a 45%,#7b6cd9);transition:transform .45s cubic-bezier(.2,.8,.2,1)}
.d-cards-3.hov .img{transform:scale(1.08)}
.d-cards-3 .sun{position:absolute;left:50%;top:44px;width:40px;height:40px;margin-left:-20px;border-radius:50%;background:#ffe9a8}
.d-cards-3 .m1{position:absolute;left:-20px;right:30px;bottom:40px;height:70px;background:#5b4fb0;clip-path:polygon(0 100%,40% 20%,70% 70%,100% 100%)}
.d-cards-3 .m2{position:absolute;left:40px;right:-20px;bottom:30px;height:60px;background:#3f3591;clip-path:polygon(0 100%,50% 10%,100% 100%)}
.d-cards-3 .sc{position:absolute;left:0;right:0;bottom:0;height:60%;background:linear-gradient(transparent,rgba(0,0,0,.65))}
.d-cards-3 .tx{position:absolute;left:12px;right:12px;bottom:12px;color:#fff;display:flex;flex-direction:column;gap:4px}
.d-cards-3 .tg{align-self:flex-start;font-size:10px;font-weight:700;padding:2px 7px;border-radius:99px;background:rgba(255,255,255,.25)}
.d-cards-3 .tx b{font-size:14px;line-height:1.3}
.d-cards-3 .tx small{font-size:11px;opacity:0;max-height:0;transform:translateY(8px);transition:all .35s cubic-bezier(.2,.8,.2,1)}
.d-cards-3.hov .tx small{opacity:.9;max-height:20px;transform:none}`
    },
    {
      ko: '가로 스크롤 카드', en: 'Horizontal scroll cards', hint: 'drag',
      desc: '카드를 옆으로 줄지어 놓고 좌우로 밀어서 넘겨 보는 형태예요. 다음 카드가 살짝 보여서 더 있다는 걸 알려주고, 추천 목록에 많이 써요.',
      prompt: '좌우로 넘겨 보는 가로 스크롤 카드 목록을 만들어줘. 카드는 폭 140px, 간격 12px로 한 줄에 놓고 overflow-x auto, scroll-snap-type x mandatory로 카드 단위로 딱 멈추게 해줘. 마지막에 보이는 카드가 절반쯤 잘려 보이게 해서 더 있다는 걸 알려줘. 데스크톱에서는 마우스로 끌어서 넘길 수 있게 pointer 이벤트를 붙이고, 끄는 중에는 카드 클릭이 눌리지 않게 해줘. 스크롤바는 숨기되 키보드 좌우 화살표로도 이동되게 해줘.',
      html: `<div class="wrap"><div class="hd"><b>오늘의 추천</b><span>전체보기</span></div><div class="sc" tabindex="0" aria-label="추천 상품 목록"><div class="c" style="--c1:#ffe3c7;--c2:#ffb8b8"><i>🍓</i><b>딸기 케이크</b><small>12,000원</small></div><div class="c" style="--c1:#d7f0ff;--c2:#a6d4ff"><i>🧊</i><b>아이스 라떼</b><small>4,500원</small></div><div class="c" style="--c1:#e3f7d9;--c2:#b4e3a1"><i>🥗</i><b>그린 샐러드</b><small>8,900원</small></div><div class="c" style="--c1:#efe5ff;--c2:#cdb8ff"><i>🍇</i><b>포도 주스</b><small>5,200원</small></div><div class="c" style="--c1:#fff3c4;--c2:#ffd96b"><i>🥐</i><b>크루아상</b><small>3,800원</small></div></div></div>`,
      css: `
.d-cards-4 .wrap{width:100%;max-width:260px;padding-left:14px}
.d-cards-4 .hd{display:flex;justify-content:space-between;align-items:baseline;padding-right:14px;margin-bottom:8px}
.d-cards-4 .hd b{font-size:14px}
.d-cards-4 .hd span{font-size:11px;color:var(--sub);font-weight:600}
.d-cards-4 .sc{display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding:2px 14px 8px 0;cursor:grab;outline:none}
.d-cards-4 .sc::-webkit-scrollbar{display:none}
.d-cards-4 .sc.drag{scroll-snap-type:none;cursor:grabbing}
.d-cards-4 .c{flex:none;width:96px;scroll-snap-align:start;background:#fff;border-radius:12px;padding:6px;box-shadow:0 2px 8px rgba(0,0,0,.06);display:flex;flex-direction:column;gap:2px}
.d-cards-4 .c i{height:70px;border-radius:8px;background:linear-gradient(140deg,var(--c1),var(--c2));display:grid;place-items:center;font-style:normal;font-size:28px;margin-bottom:4px;pointer-events:none}
.d-cards-4 .c b{font-size:12px}
.d-cards-4 .c small{font-size:11px;color:var(--ink2);font-weight:600}
.d-cards-4.hov .c{animation:cards4-nudge 1s cubic-bezier(.4,0,.2,1) .2s}
@keyframes cards4-nudge{40%{transform:translateX(-16px)}}`,
      init(el) {
        const sc = el.querySelector('.sc');
        let x0 = 0, s0 = 0, on = false;
        sc.addEventListener('pointerdown', e => {
          if (e.pointerType !== 'mouse') return;
          on = true; x0 = e.clientX; s0 = sc.scrollLeft;
          sc.setPointerCapture(e.pointerId);
          sc.classList.add('drag');
        });
        sc.addEventListener('pointermove', e => { if (on) sc.scrollLeft = s0 - (e.clientX - x0); });
        const up = () => {
          if (!on) return;
          on = false;
          const w = 104, target = Math.round(sc.scrollLeft / w) * w;
          sc.classList.remove('drag');
          sc.scrollTo({ left: target, behavior: 'smooth' });
        };
        sc.addEventListener('pointerup', up);
        sc.addEventListener('pointercancel', up);
        sc.addEventListener('keydown', e => {
          if (e.key === 'ArrowRight') sc.scrollBy({ left: 104, behavior: 'smooth' });
          if (e.key === 'ArrowLeft') sc.scrollBy({ left: -104, behavior: 'smooth' });
        });
      }
    },
    {
      ko: '펼침 카드', en: 'Expandable card', hint: 'click',
      desc: '평소엔 요약만 보여주다가 누르면 아래로 펼쳐져 자세한 내용이 나오는 카드예요. 주문 내역, FAQ처럼 정보가 긴 항목에 써요.',
      prompt: '누르면 펼쳐지는 펼침 카드를 만들어줘. 접힌 상태에는 아이콘, 제목(15px 굵게), 요약 한 줄(13px 회색), 오른쪽 아래 방향 화살표만 보여줘. 머리 부분을 누르면 300ms cubic-bezier(.2,.8,.2,1)로 높이가 늘어나며 상세 목록이 나오고 화살표가 180도 돌게 해줘. 다시 누르면 접혀. 머리는 button으로 만들고 aria-expanded와 aria-controls를 상태에 맞게 바꿔줘.',
      html: `<div class="cd"><button class="hd" type="button" aria-expanded="false"><i class="ic">📦</i><span class="tx"><b>주문 내역</b><small>3건 · 58,000원</small></span><svg class="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button><div class="bd"><div class="in"><p><span>무선 이어폰 케이스</span><b>19,000원</b></p><p><span>보조배터리 10000</span><b>29,000원</b></p><p><span>충전 케이블 2개</span><b>10,000원</b></p></div></div></div>`,
      css: `
.d-cards-5 .cd{width:214px;background:#fff;border-radius:16px;box-shadow:0 4px 16px rgba(0,0,0,.06);overflow:hidden}
.d-cards-5 .hd{width:100%;display:flex;align-items:center;gap:10px;border:0;background:#fff;padding:12px 14px;text-align:left}
.d-cards-5 .ic{width:34px;height:34px;border-radius:10px;background:#fff4e0;display:grid;place-items:center;font-style:normal;font-size:16px;flex:none}
.d-cards-5 .tx{flex:1;display:flex;flex-direction:column;gap:1px}
.d-cards-5 .tx b{font-size:14px}
.d-cards-5 .tx small{font-size:11px;color:var(--sub)}
.d-cards-5 .ar{width:18px;height:18px;color:var(--sub);transition:transform .3s cubic-bezier(.2,.8,.2,1)}
.d-cards-5.hov .ar{animation:cards5-bob 1s ease-in-out infinite}
@keyframes cards5-bob{50%{translate:0 2px}}
.d-cards-5 .bd{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s cubic-bezier(.2,.8,.2,1)}
.d-cards-5 .in{overflow:hidden;padding:0 14px}
.d-cards-5 .in p{display:flex;justify-content:space-between;margin:0;padding:7px 0;border-top:1px solid var(--line);font-size:12px}
.d-cards-5 .in p span{color:var(--ink2)}
.d-cards-5 .in p:last-child{margin-bottom:8px}
.d-cards-5 .cd.open .bd{grid-template-rows:1fr}
.d-cards-5 .cd.open .ar{transform:rotate(180deg)}`,
      init(el) {
        const cd = el.querySelector('.cd'), hd = el.querySelector('.hd');
        hd.addEventListener('click', () => {
          const o = cd.classList.toggle('open');
          hd.setAttribute('aria-expanded', String(o));
        });
      }
    },
    {
      ko: '스와이프 카드', en: 'Swipe cards', hint: 'drag',
      desc: '카드 더미에서 맨 위 카드를 좌우로 밀어 넘기는 방식이에요. 오른쪽은 좋아요, 왼쪽은 넘기기처럼 빠르게 고를 때 써요.',
      prompt: '틴더처럼 좌우로 밀어 넘기는 스와이프 카드 더미를 만들어줘. 카드 3장을 겹쳐 쌓고 뒤 카드는 0.95배, 8px 아래로 보이게 해줘. 맨 위 카드를 끌면 손가락을 따라 움직이며 이동 거리 ÷ 10 만큼 기울고, 오른쪽이면 초록 LIKE, 왼쪽이면 빨강 NOPE 도장이 점점 진해지게 해줘. 80px 이상 밀고 놓으면 350ms 동안 화면 밖으로 날아가고, 덜 밀면 제자리로 튕겨 돌아오게 해줘. 아래 ✕, ♥ 버튼으로도 같은 동작을 할 수 있게 해줘.',
      html: `<div class="stk"><div class="c" style="--c1:#a1c4fd;--c2:#c2e9fb"><b>하늘, 26</b><small>사진 · 여행</small><em class="like">LIKE</em><em class="nope">NOPE</em></div><div class="c" style="--c1:#fbc2eb;--c2:#a6c1ee"><b>보라, 28</b><small>음악 · 요리</small><em class="like">LIKE</em><em class="nope">NOPE</em></div><div class="c" style="--c1:#ffd3a5;--c2:#fd6585"><b>노을, 27</b><small>러닝 · 커피</small><em class="like">LIKE</em><em class="nope">NOPE</em></div></div><div class="bt"><button class="no" type="button" aria-label="넘기기">✕</button><button class="ok" type="button" aria-label="좋아요">♥</button></div>`,
      css: `
.d-cards-6{flex-direction:column;gap:10px}
.d-cards-6 .stk{width:124px;height:140px;position:relative;touch-action:none}
.d-cards-6 .c{position:absolute;inset:0;border-radius:16px;background:linear-gradient(160deg,var(--c1),var(--c2));box-shadow:0 6px 16px rgba(0,0,0,.12);display:flex;flex-direction:column;justify-content:flex-end;padding:12px;color:#fff;transform:scale(.9) translateY(16px);transition:transform .3s cubic-bezier(.2,.8,.2,1);cursor:grab}
.d-cards-6 .c:nth-last-child(2){transform:scale(.95) translateY(8px)}
.d-cards-6 .c:last-child{transform:none}
.d-cards-6 .c b{font-size:15px;text-shadow:0 1px 4px rgba(0,0,0,.2)}
.d-cards-6 .c small{font-size:11px;opacity:.9}
.d-cards-6 .c em{position:absolute;top:14px;font-style:normal;font-size:14px;font-weight:900;padding:2px 6px;border:2.5px solid;border-radius:6px;opacity:0;background:rgba(255,255,255,.8)}
.d-cards-6 .like{left:10px;color:var(--green);transform:rotate(-14deg)}
.d-cards-6 .nope{right:10px;color:var(--red);transform:rotate(14deg)}
.d-cards-6 .bt{display:flex;gap:16px}
.d-cards-6 .bt button{width:36px;height:36px;border-radius:50%;border:0;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.1);font-size:15px;font-weight:800;transition:transform .15s}
.d-cards-6 .bt button:active{transform:scale(.88)}
.d-cards-6 .no{color:var(--red)}
.d-cards-6 .ok{color:var(--green)}
.d-cards-6.hov:not(.used) .c:last-child{animation:cards6-wig 1.2s ease-in-out .2s}
@keyframes cards6-wig{25%{transform:translateX(-8px) rotate(-3deg)}60%{transform:translateX(8px) rotate(3deg)}}`,
      init(el) {
        const st = el.querySelector('.stk');
        const top = () => st.lastElementChild;
        const stamp = (c, x) => {
          c.querySelector('.like').style.opacity = Math.max(0, Math.min(1, x / 60));
          c.querySelector('.nope').style.opacity = Math.max(0, Math.min(1, -x / 60));
        };
        const put = (c, x, anim) => {
          c.style.transition = anim ? 'transform .35s cubic-bezier(.2,.8,.2,1)' : 'none';
          c.style.transform = `translateX(${x}px) rotate(${x / 10}deg)`;
          stamp(c, x);
        };
        let busy = false;
        const fly = dir => {
          if (busy) return;
          busy = true;
          el.classList.add('used');
          const c = top();
          c.style.animation = 'none';
          put(c, dir * 260, true);
          setTimeout(() => {
            c.style.transition = 'none';
            c.style.transform = '';
            stamp(c, 0);
            st.insertBefore(c, st.firstElementChild);
            void c.offsetWidth;
            c.style.transition = '';
            c.style.animation = '';
            busy = false;
          }, 360);
        };
        let x0 = 0, dx = 0, drag = false, card = null;
        st.addEventListener('pointerdown', e => {
          if (busy) return;
          card = top();
          if (!card.contains(e.target)) return;
          drag = true; x0 = e.clientX; dx = 0;
          el.classList.add('used');
          card.style.animation = 'none';
          st.setPointerCapture(e.pointerId);
        });
        st.addEventListener('pointermove', e => {
          if (!drag) return;
          dx = e.clientX - x0;
          put(card, dx, false);
        });
        const up = () => {
          if (!drag) return;
          drag = false;
          if (Math.abs(dx) > 70) fly(Math.sign(dx));
          else { put(card, 0, true); setTimeout(() => { card.style.transform = ''; card.style.transition = ''; card.style.animation = ''; }, 360); }
        };
        st.addEventListener('pointerup', up);
        st.addEventListener('pointercancel', up);
        el.querySelector('.no').addEventListener('click', () => fly(-1));
        el.querySelector('.ok').addEventListener('click', () => fly(1));
      },
      leave(el) { el.classList.remove('used'); }
    },
    {
      ko: '뒤집는 카드', en: 'Flip card', hint: 'hover',
      desc: '앞면과 뒷면이 있어서 마우스를 올리거나 누르면 3D로 휙 뒤집히는 카드예요. 퀴즈, 단어장, 요금제 상세처럼 숨은 정보를 보여줄 때 써요.',
      prompt: '3D로 뒤집히는 플립 카드를 만들어줘. 부모에 perspective 800px을 주고, 안쪽 요소를 transform-style preserve-3d로 앞면과 뒷면(rotateY 180deg)을 겹쳐 놓아줘. 두 면 모두 backface-visibility hidden으로 하고, 마우스를 올리거나 탭하면 600ms cubic-bezier(.4,.2,.2,1)로 Y축 180도 뒤집히게 해줘. 앞면은 흰 바탕 질문, 뒷면은 파란 바탕 답으로 해줘. prefers-reduced-motion이면 뒤집기 대신 페이드로 바꿔줘.',
      html: `<div class="sc"><div class="in"><div class="f fr"><span class="q">Q.</span><b>바텀시트가 뭘까요?</b><small>올려서 뒤집기</small></div><div class="f bk"><span class="q">A.</span><b>화면 아래에서 올라오는 패널</b><small>선택지나 상세를 보여줘요</small></div></div></div>`,
      css: `
.d-cards-7 .sc{width:160px;height:150px;perspective:800px}
.d-cards-7 .in{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .6s cubic-bezier(.4,.2,.2,1)}
.d-cards-7.hov .in{transform:rotateY(180deg)}
.d-cards-7 .f{position:absolute;inset:0;border-radius:16px;padding:16px;display:flex;flex-direction:column;justify-content:center;gap:6px;-webkit-backface-visibility:hidden;backface-visibility:hidden;box-shadow:0 8px 20px rgba(0,0,0,.08)}
.d-cards-7 .fr{background:#fff}
.d-cards-7 .bk{background:var(--blue);color:#fff;transform:rotateY(180deg)}
.d-cards-7 .q{font-size:20px;font-weight:900;color:var(--blue)}
.d-cards-7 .bk .q{color:#fff;opacity:.7}
.d-cards-7 .f b{font-size:15px;line-height:1.35}
.d-cards-7 .f small{font-size:11px;color:var(--sub);font-weight:600}
.d-cards-7 .bk small{color:rgba(255,255,255,.8)}`
    },
    {
      ko: '숫자 카드', en: 'Stat card', hint: 'hover',
      desc: '큰 숫자 하나와 이름, 지난번 대비 증감을 보여주는 카드예요. 대시보드나 마이페이지 위쪽에 핵심 지표를 모아둘 때 써요.',
      prompt: '대시보드용 숫자 카드(Stat card)를 만들어줘. 위에 지표 이름(13px 회색), 가운데 큰 숫자(28px 굵게, 천 단위 쉼표, tabular-nums), 아래에 지난달 대비 증감 배지(감소는 초록 ▼, 증가는 빨강 ▲)와 오른쪽에 작은 꺾은선 스파크라인을 놓아줘. 카드가 화면에 보이면 숫자가 0부터 900ms ease-out으로 올라가고 선이 왼쪽부터 그려지게 해줘. 숫자에는 aria-label로 최종값을 넣어줘.',
      html: `<div class="cd"><div class="lb">이번 달 반품 금액</div><div class="nm" aria-label="1,284,300원"><b class="v">1,284,300</b>원</div><div class="ft"><span class="dl">▼ 12% 지난달보다</span><svg class="sk" viewBox="0 0 60 24" aria-hidden="true"><path d="M2 6 L12 10 L22 7 L32 14 L42 12 L52 19 L58 17" fill="none" stroke="#03b26c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>`,
      css: `
.d-cards-8 .cd{width:200px;background:#fff;border-radius:16px;padding:16px;box-shadow:0 4px 16px rgba(0,0,0,.06);transition:transform .3s cubic-bezier(.2,.8,.2,1)}
.d-cards-8.hov .cd{transform:translateY(-3px)}
.d-cards-8 .lb{font-size:12px;color:var(--sub);font-weight:600}
.d-cards-8 .nm{font-size:13px;font-weight:700;margin:4px 0 10px}
.d-cards-8 .v{font-size:26px;font-weight:800;letter-spacing:-.03em;font-variant-numeric:tabular-nums;margin-right:2px}
.d-cards-8 .ft{display:flex;align-items:center;justify-content:space-between}
.d-cards-8 .dl{font-size:11px;font-weight:700;color:var(--green);background:#e5f8ef;padding:3px 7px;border-radius:6px}
.d-cards-8 .sk{width:60px;height:24px;stroke-dasharray:80;stroke-dashoffset:0}
.d-cards-8.hov .sk{animation:cards8-draw .9s ease-out}
@keyframes cards8-draw{from{stroke-dashoffset:80}to{stroke-dashoffset:0}}`,
      enter(el) {
        const v = el.querySelector('.v'), end = 1284300, t0 = performance.now(), dur = 900;
        cancelAnimationFrame(el._raf);
        const step = t => {
          const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
          v.textContent = Math.round(end * e).toLocaleString('ko-KR');
          if (p < 1) el._raf = requestAnimationFrame(step);
        };
        el._raf = requestAnimationFrame(step);
      },
      leave(el) {
        cancelAnimationFrame(el._raf);
        el.querySelector('.v').textContent = '1,284,300';
      }
    },
    {
      ko: '선택 카드', en: 'Selectable card', hint: 'click',
      desc: '여러 개 중 하나를 카드째로 눌러 고르는 방식이에요. 요금제, 배송 방법처럼 선택지마다 설명이 필요할 때 라디오 버튼 대신 써요.',
      prompt: '요금제를 고르는 선택 카드 3개를 세로로 만들어줘. 각 카드는 높이 56px, 모서리 12px, 왼쪽에 라디오 원, 가운데 플랜 이름(14px 굵게)과 월 가격(12px 회색)을 놓아줘. 카드를 누르면 테두리가 2px 파랑, 배경이 연파랑으로 바뀌고 라디오 안에 체크가 200ms 동안 튀어나오게 해줘. 하나만 고를 수 있게 하고, role="radiogroup"과 aria-checked, 방향키 이동을 지원해줘. 추천 플랜에는 작은 배지를 달아줘.',
      html: `<div class="grp" role="radiogroup" aria-label="요금제"><button class="op" type="button" role="radio" aria-checked="false"><i class="rd"></i><span><b>베이직</b><small>월 4,900원</small></span></button><button class="op on" type="button" role="radio" aria-checked="true"><i class="rd"></i><span><b>프로</b><small>월 9,900원</small></span><em>추천</em></button><button class="op" type="button" role="radio" aria-checked="false"><i class="rd"></i><span><b>팀</b><small>월 19,900원</small></span></button></div>`,
      css: `
.d-cards-9 .grp{width:204px;display:flex;flex-direction:column;gap:7px}
.d-cards-9 .op{display:flex;align-items:center;gap:10px;padding:10px 12px;border:0;border-radius:12px;background:#fff;box-shadow:inset 0 0 0 1.5px var(--line);text-align:left;position:relative;transition:box-shadow .2s,background .2s,transform .15s}
.d-cards-9 .op:hover{box-shadow:inset 0 0 0 1.5px var(--sub2)}
.d-cards-9 .op:active{transform:scale(.98)}
.d-cards-9 .op span{display:flex;flex-direction:column;gap:1px}
.d-cards-9 .op b{font-size:13px}
.d-cards-9 .op small{font-size:11px;color:var(--sub)}
.d-cards-9 .rd{width:18px;height:18px;border-radius:50%;box-shadow:inset 0 0 0 2px var(--sub2);position:relative;flex:none;transition:box-shadow .2s,background .2s}
.d-cards-9 .rd::after{content:'';position:absolute;left:6px;top:3px;width:4px;height:8px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg) scale(0);transition:transform .2s cubic-bezier(.3,1.6,.5,1)}
.d-cards-9 .op.on{background:var(--blue-soft);box-shadow:inset 0 0 0 2px var(--blue)}
.d-cards-9 .op.on .rd{background:var(--blue);box-shadow:none}
.d-cards-9 .op.on .rd::after{transform:rotate(45deg) scale(1)}
.d-cards-9 .op em{position:absolute;right:10px;top:50%;transform:translateY(-50%);font-style:normal;font-size:10px;font-weight:800;color:#fff;background:var(--blue);padding:2px 7px;border-radius:99px}`,
      init(el) {
        const ops = Array.from(el.querySelectorAll('.op'));
        const pick = o => ops.forEach(x => { const on = x === o; x.classList.toggle('on', on); x.setAttribute('aria-checked', String(on)); });
        ops.forEach((o, i) => {
          o.addEventListener('click', () => pick(o));
          o.addEventListener('keydown', e => {
            const d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
            if (!d) return;
            e.preventDefault();
            const n = ops[(i + d + ops.length) % ops.length];
            pick(n); n.focus();
          });
        });
      }
    },
  ]);

  /* ===================== 5) 메뉴 아이콘 ===================== */
  // 큰 아이콘 버튼 + 마우스를 올리면 그 아이콘이 보통 여는 것(서랍, 드롭다운, 앱 목록, 필터)이 나와요.
  const SV = inner => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="1.9" fill="currentColor" stroke="none"/>`;
  const IC = {
    ham: SV('<path class="l1" d="M4 6h16"/><path class="l2" d="M4 12h16"/><path class="l3" d="M4 18h16"/>'),
    kebab: SV(dot(12, 5) + dot(12, 12) + dot(12, 19)),
    meat: SV(dot(5, 12) + dot(12, 12) + dot(19, 12)),
    waffle: SV([5, 12, 19].map(y => [5, 12, 19].map(x => dot(x, y)).join('')).join('')),
    bento: SV([3.5, 10, 16.5].map(y => [3.5, 10, 16.5].map(x => `<rect x="${x}" y="${y}" width="4.5" height="4.5" rx="1.2" fill="currentColor" stroke="none"/>`).join('')).join('')),
    doner: SV('<path d="M4 6h16"/><path d="M4 12h11"/><path d="M4 18h6"/>'),
    veggie: SV('<path class="l1" d="M4 9h16"/><path class="l2" d="M4 15h16"/>'),
    stairs: SV('<path d="M4 6h8"/><path d="M8 12h8"/><path d="M12 18h8"/>'),
    sliders: SV('<path d="M4 7h16"/><path d="M4 17h16"/><circle class="k1" cx="9" cy="7" r="2.6" fill="#fff"/><circle class="k2" cx="15" cy="17" r="2.6" fill="#fff"/>'),
  };
  const mb = s => `
${s}{flex-direction:column;gap:6px}
${s} .win{width:220px;height:172px;background:#fff;border-radius:14px;box-shadow:0 4px 16px rgba(0,0,0,.06);position:relative;overflow:hidden}
${s} .bar{height:44px;display:flex;align-items:center;justify-content:space-between;gap:6px;padding:0 4px 0 12px;border-bottom:1px solid var(--line);position:relative}
${s} .bar b{font-size:13px;font-weight:800;flex:1}
${s} .ib{width:38px;height:38px;border:0;padding:0;border-radius:10px;background:transparent;color:var(--ink);display:grid;place-items:center;position:relative;z-index:8;flex:none;transition:background .2s,color .2s}
${s} .ib svg{width:24px;height:24px;overflow:visible}
${s} .ib path,${s} .ib circle{transition:transform .3s cubic-bezier(.2,.8,.2,1),stroke .3s}
${s}.hov .ib{background:var(--blue-soft);color:var(--blue)}
${s} .body{padding:10px 12px;display:flex;flex-direction:column;gap:8px}
${s} .ln{display:block;height:6px;border-radius:3px;background:var(--line)}
${s} .pop{position:absolute;z-index:7;background:#fff;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.16);opacity:0;transform:translateY(-6px) scale(.96);transform-origin:top right;pointer-events:none;transition:opacity .2s,transform .25s cubic-bezier(.2,.8,.2,1)}
${s}.hov .pop{opacity:1;transform:none;pointer-events:auto}
${s} .mi{display:flex;align-items:center;gap:8px;padding:7px 10px;font-size:12px;font-weight:600;border-radius:8px}
${s} .tag{font-size:11px;font-weight:700;color:var(--ink2);background:#fff;padding:4px 10px;border-radius:99px;box-shadow:0 2px 8px rgba(0,0,0,.05);transition:color .2s,background .2s}
${s}.hov .tag{background:var(--blue);color:#fff}`;
  const LINES = '<i class="ln" style="width:80%"></i><i class="ln" style="width:60%"></i><i class="ln" style="width:72%"></i><i class="ln" style="width:50%"></i>';

  UX.items('menu-icons', [
    {
      ko: '햄버거', en: 'Hamburger menu', hint: 'hover',
      desc: '같은 길이의 가로줄 세 개(≡) 아이콘이에요. 누르면 옆에서 서랍 메뉴가 나와 전체 메뉴를 보여주고, 모바일 웹에서 가장 흔히 써요.',
      prompt: '모바일 헤더 왼쪽에 햄버거 메뉴 버튼을 만들어줘. 아이콘은 길이 16px 가로줄 3개(굵기 2px, 간격 6px)이고 버튼 터치 영역은 44×44px로 해줘. 누르면 왼쪽에서 폭 280px 서랍 메뉴가 300ms cubic-bezier(.2,.8,.2,1)로 밀려 나오고 뒤에 검정 40% 딤이 깔리며, 아이콘 세 줄은 X로 바뀌게 해줘. 딤을 누르거나 ESC를 누르면 닫히고, aria-expanded와 포커스 가두기를 넣어줘.',
      html: `<div class="win"><div class="bar"><button class="ib" type="button" aria-label="메뉴 열기">${IC.ham}</button><b>쇼핑</b></div><div class="body">${LINES}</div><i class="dim"></i><nav class="dr"><div class="me"><i></i><b>오민석님</b></div><span class="mi on">홈</span><span class="mi">주문 내역</span><span class="mi">찜한 상품</span><span class="mi">설정</span></nav></div><span class="tag">누르면 → 옆에서 서랍 메뉴</span>`,
      css: mb('.d-menu-icons-1') + `
.d-menu-icons-1 .bar{padding:0 12px 0 4px}
.d-menu-icons-1 .bar b{flex:1}
.d-menu-icons-1 .l1{transform-origin:12px 6px}
.d-menu-icons-1 .l3{transform-origin:12px 18px}
.d-menu-icons-1.hov .l1{transform:translateY(6px) rotate(45deg)}
.d-menu-icons-1.hov .l2{transform:scaleX(0);transform-origin:12px 12px}
.d-menu-icons-1.hov .l3{transform:translateY(-6px) rotate(-45deg)}
.d-menu-icons-1.hov .ib{background:transparent}
.d-menu-icons-1 .dim{position:absolute;inset:0;background:rgba(0,0,0,.35);opacity:0;transition:opacity .3s;z-index:5}
.d-menu-icons-1.hov .dim{opacity:1}
.d-menu-icons-1 .dr{position:absolute;left:0;top:0;bottom:0;width:128px;background:#fff;z-index:6;padding:46px 6px 6px;display:flex;flex-direction:column;gap:1px;box-shadow:4px 0 16px rgba(0,0,0,.12);transform:translateX(-105%);transition:transform .35s cubic-bezier(.2,.8,.2,1)}
.d-menu-icons-1.hov .dr{transform:none}
.d-menu-icons-1 .me{display:flex;align-items:center;gap:6px;padding:0 8px 6px;font-size:11px}
.d-menu-icons-1 .me i{width:18px;height:18px;border-radius:50%;background:var(--blue-soft)}
.d-menu-icons-1 .mi{padding:5px 8px;font-size:11px}
.d-menu-icons-1 .mi.on{background:var(--blue-soft);color:var(--blue)}`
    },
    {
      ko: '케밥', en: 'Kebab menu', hint: 'hover',
      desc: '세로로 놓인 점 세 개(⋮) 아이콘이에요. 목록의 한 항목 옆에 붙어서, 그 항목만을 위한 수정, 공유, 삭제 같은 추가 메뉴를 열어요.',
      prompt: '파일 목록 각 줄 오른쪽 끝에 케밥 메뉴(세로 점 3개) 버튼을 만들어줘. 점은 지름 4px, 간격 3px이고 버튼은 36×36px로 해줘. 누르면 버튼 바로 아래 오른쪽 정렬로 폭 140px 드롭다운이 150ms 페이드+스케일로 열리고, 이름 바꾸기, 공유, 삭제(빨강) 3개 항목을 보여줘. 바깥을 누르거나 ESC로 닫히게 하고, 화면 아래에 공간이 없으면 위로 열리게 해줘. aria-haspopup="menu"를 넣어줘.',
      html: `<div class="win"><div class="bar"><b>내 파일</b></div><div class="rows"><div class="r act"><i class="fi" style="background:#ffe3e3">📄</i><span>기획서.pdf</span><button class="ib" type="button" aria-label="기획서 더보기" aria-haspopup="menu">${IC.kebab}</button></div><div class="r"><i class="fi" style="background:#e8f3ff">📝</i><span>회의록.docx</span><i class="sm">${IC.kebab}</i></div><div class="r"><i class="fi" style="background:#e5f8ef">🗂</i><span>사진 모음.zip</span><i class="sm">${IC.kebab}</i></div></div><div class="pop"><span class="mi">이름 바꾸기</span><span class="mi">공유하기</span><span class="mi del">삭제</span></div></div><span class="tag">누르면 → 이 항목만의 메뉴</span>`,
      css: mb('.d-menu-icons-2') + `
.d-menu-icons-2 .rows{padding:2px 4px 2px 10px}
.d-menu-icons-2 .r{display:flex;align-items:center;gap:8px;height:34px;font-size:12px;font-weight:600}
.d-menu-icons-2 .r span{flex:1}
.d-menu-icons-2 .fi{width:22px;height:22px;border-radius:6px;display:grid;place-items:center;font-style:normal;font-size:11px}
.d-menu-icons-2 .r:not(.act){opacity:.55}
.d-menu-icons-2 .ib{width:34px;height:34px}
.d-menu-icons-2 .ib svg{width:22px;height:22px}
.d-menu-icons-2 .sm{width:34px;display:grid;place-items:center;color:var(--sub)}
.d-menu-icons-2 .sm svg{width:18px;height:18px}
.d-menu-icons-2 .pop{right:8px;top:80px;width:112px;padding:4px}
.d-menu-icons-2 .del{color:var(--red)}
.d-menu-icons-2 .mi:hover{background:#f2f4f6}`
    },
    {
      ko: '미트볼', en: 'Meatballs menu', hint: 'hover',
      desc: '가로로 놓인 점 세 개(⋯) 아이콘이에요. 툴바나 카드 머리에 자리가 모자랄 때 남은 동작을 숨겨두는 "더보기" 버튼으로 써요.',
      prompt: '글쓰기 에디터 툴바에 미트볼 메뉴(가로 점 3개) 버튼을 만들어줘. 툴바에는 굵게, 기울임, 밑줄 버튼(각 32×32px)을 먼저 놓고, 폭이 모자라 들어가지 못한 링크, 이미지, 목록 버튼은 맨 끝 ⋯ 버튼 안에 숨겨줘. ⋯를 누르면 바로 아래에 가로로 늘어선 팝오버(모서리 12px, 그림자)가 200ms 동안 펼쳐지게 해줘. 툴바 폭에 따라 숨길 버튼 수가 자동으로 바뀌게 ResizeObserver를 써줘.',
      html: `<div class="win"><div class="bar"><b>새 메모</b></div><div class="tb"><span class="t"><b>B</b></span><span class="t"><i>I</i></span><span class="t"><u>U</u></span><i class="sep"></i><button class="ib" type="button" aria-label="도구 더보기">${IC.meat}</button></div><div class="pop">${SV('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>')}${SV('<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M21 16l-5-5-9 9"/>')}${SV('<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>')}</div><div class="body">${LINES}</div></div><span class="tag">누르면 → 숨겨둔 동작 더보기</span>`,
      css: mb('.d-menu-icons-3') + `
.d-menu-icons-3 .tb{display:flex;align-items:center;gap:4px;padding:6px 8px;border-bottom:1px solid var(--line)}
.d-menu-icons-3 .t{width:30px;height:30px;border-radius:8px;display:grid;place-items:center;font-size:14px;color:var(--ink2);background:#f2f4f6}
.d-menu-icons-3 .sep{flex:1}
.d-menu-icons-3 .ib{width:34px;height:34px}
.d-menu-icons-3 .body{padding-top:12px}
.d-menu-icons-3 .pop{right:8px;top:90px;display:flex;gap:4px;padding:6px}
.d-menu-icons-3 .pop svg{width:30px;height:30px;padding:6px;border-radius:8px;color:var(--ink2);background:#f2f4f6}
.d-menu-icons-3.hov .pop svg{animation:menuicons3-in .3s cubic-bezier(.2,.8,.2,1) both}
.d-menu-icons-3.hov .pop svg:nth-child(2){animation-delay:.05s}
.d-menu-icons-3.hov .pop svg:nth-child(3){animation-delay:.1s}
@keyframes menuicons3-in{from{opacity:0;transform:translateX(10px)}}`
    },
    {
      ko: '와플', en: 'Waffle menu', hint: 'hover',
      desc: '점 9개를 3×3으로 놓은 아이콘이에요. 누르면 같은 회사의 다른 앱 목록(앱 런처)이 나와서, 구글처럼 서비스 사이를 옮겨 다닐 때 써요.',
      prompt: '헤더 오른쪽에 와플 메뉴(3×3 점 9개) 버튼을 만들어줘. 점은 지름 4px, 간격 3px로 정사각형을 이루고 버튼은 40×40px로 해줘. 누르면 버튼 아래에 폭 280px 팝오버가 열리고 다른 서비스 9개를 3열 그리드(아이콘 40px + 이름 12px)로 보여줘. 각 앱은 마우스를 올리면 연회색 배경이 깔리고, 팝오버는 바깥 클릭과 ESC로 닫히게 해줘. 앱 목록은 role="menu"로 묶어줘.',
      html: `<div class="win"><div class="bar"><b>메일</b><button class="ib" type="button" aria-label="다른 앱 보기">${IC.waffle}</button></div><div class="body">${LINES}</div><div class="pop"><span class="ap"><i style="background:#3182f6">✉</i>메일</span><span class="ap"><i style="background:#03b26c">▦</i>캘린더</span><span class="ap"><i style="background:#ffc342">▲</i>드라이브</span><span class="ap"><i style="background:#f04452">▶</i>동영상</span><span class="ap"><i style="background:#7c5cff">◎</i>지도</span><span class="ap"><i style="background:#ff8a3d">✎</i>문서</span><span class="ap"><i style="background:#00b8d9">☁</i>사진</span><span class="ap"><i style="background:#4e5968">⚙</i>설정</span><span class="ap"><i style="background:#ff6fa5">♪</i>음악</span></div></div><span class="tag">누르면 → 다른 앱으로 이동(앱 런처)</span>`,
      css: mb('.d-menu-icons-4') + `
.d-menu-icons-4 .ib svg circle{transition:transform .3s cubic-bezier(.3,1.6,.5,1);transform-box:fill-box;transform-origin:center}
.d-menu-icons-4.hov .ib svg circle{transform:scale(1.15)}
.d-menu-icons-4 .pop{right:6px;top:42px;width:150px;padding:6px;display:grid;grid-template-columns:repeat(3,1fr);gap:2px}
.d-menu-icons-4 .ap{display:flex;flex-direction:column;align-items:center;gap:2px;font-size:10px;font-weight:600;padding:3px 0;border-radius:8px}
.d-menu-icons-4 .ap:hover{background:#f2f4f6}
.d-menu-icons-4 .ap i{width:20px;height:20px;border-radius:6px;color:#fff;font-style:normal;font-size:10px;display:grid;place-items:center}
.d-menu-icons-4.hov .ap{animation:menuicons4-pop .3s cubic-bezier(.3,1.5,.5,1) both}
.d-menu-icons-4.hov .ap:nth-child(3n+2){animation-delay:.04s}
.d-menu-icons-4.hov .ap:nth-child(3n){animation-delay:.08s}
@keyframes menuicons4-pop{from{opacity:0;transform:scale(.6)}}`
    },
    {
      ko: '벤토', en: 'Bento menu', hint: 'hover',
      desc: '작은 네모 9개를 3×3으로 놓은 아이콘이에요. 앱 안의 여러 기능이나 서비스를 타일 바둑판으로 한꺼번에 펼쳐 보여주는 "전체 보기"에 써요.',
      prompt: '앱 오른쪽 위에 벤토 메뉴(3×3 네모 9개) 버튼을 만들어줘. 네모는 4.5px, 모서리 1px로 채워 그리고 버튼은 40×40px로 해줘. 누르면 아래에서 전체 서비스 패널이 320ms cubic-bezier(.2,.8,.2,1)로 올라와 배송 조회, 쿠폰, 찜 같은 기능 6개를 3열 타일(아이콘 + 이름, 모서리 12px)로 보여줘. 타일은 40ms 간격으로 차례로 나타나게 하고, 닫기 버튼과 ESC로 닫히게 해줘.',
      html: `<div class="win"><div class="bar"><b>홈</b><button class="ib" type="button" aria-label="전체 서비스 보기">${IC.bento}</button></div><div class="body">${LINES}</div><div class="pnl"><b class="ph">전체 서비스</b><div class="gd"><span><i style="background:#e8f3ff;color:#3182f6">→</i>배송</span><span><i style="background:#e5f8ef;color:#03b26c">₩</i>결제</span><span><i style="background:#fff4d6;color:#e5a100">★</i>혜택</span><span><i style="background:#ffe9eb;color:#f04452">↗</i>신상품</span><span><i style="background:#f0ecff;color:#7c5cff">♡</i>찜</span><span><i style="background:#f2f4f6;color:#4e5968">%</i>쿠폰</span></div></div></div><span class="tag">누르면 → 전체 서비스 바로가기</span>`,
      css: mb('.d-menu-icons-5') + `
.d-menu-icons-5 .ib rect{transition:transform .3s cubic-bezier(.3,1.6,.5,1);transform-box:fill-box;transform-origin:center}
.d-menu-icons-5.hov .ib rect{transform:rotate(45deg) scale(.9)}
.d-menu-icons-5 .pnl{position:absolute;left:0;right:0;bottom:0;top:45px;background:#fff;z-index:6;padding:8px 10px;transform:translateY(105%);transition:transform .32s cubic-bezier(.2,.8,.2,1);box-shadow:0 -6px 16px rgba(0,0,0,.08)}
.d-menu-icons-5.hov .pnl{transform:none}
.d-menu-icons-5 .ph{font-size:12px;display:block;margin-bottom:6px}
.d-menu-icons-5 .gd{display:grid;grid-template-columns:repeat(3,1fr);gap:5px}
.d-menu-icons-5 .gd span{display:flex;align-items:center;gap:5px;font-size:11px;font-weight:700;background:#f9fafb;border-radius:10px;padding:6px}
.d-menu-icons-5 .gd i{width:18px;height:18px;border-radius:6px;font-style:normal;font-size:10px;font-weight:900;display:grid;place-items:center;flex:none}
.d-menu-icons-5.hov .gd span{animation:menuicons5-up .35s cubic-bezier(.2,.8,.2,1) both .15s}
.d-menu-icons-5.hov .gd span:nth-child(2){animation-delay:.19s}
.d-menu-icons-5.hov .gd span:nth-child(3){animation-delay:.23s}
.d-menu-icons-5.hov .gd span:nth-child(4){animation-delay:.27s}
.d-menu-icons-5.hov .gd span:nth-child(5){animation-delay:.31s}
.d-menu-icons-5.hov .gd span:nth-child(6){animation-delay:.35s}
@keyframes menuicons5-up{from{opacity:0;transform:translateY(8px)}}`
    },
    {
      ko: '도너', en: 'Döner menu', hint: 'hover',
      desc: '아래로 갈수록 짧아지는 가로줄 세 개 아이콘이에요. 케밥 고기 모양에서 이름이 왔고, 목록의 정렬이나 필터를 바꿀 때 써요.',
      prompt: '상품 목록 위에 도너 메뉴(아래로 갈수록 짧아지는 줄 3개: 16px, 11px, 6px) 정렬 버튼을 만들어줘. 버튼 옆에 현재 정렬 이름(예: 인기순)을 13px로 함께 보여줘. 누르면 아래로 드롭다운이 열려 인기순, 낮은 가격순, 최신순을 보여주고, 현재 선택에는 파란 체크를 붙여줘. 항목을 고르면 목록이 바로 다시 정렬되고 드롭다운이 닫히게 해줘. 선택 상태는 aria-checked로 알려줘.',
      html: `<div class="win"><div class="bar"><b>상품 4개</b><span class="cur">인기순</span><button class="ib" type="button" aria-label="정렬 바꾸기">${IC.doner}</button></div><div class="ls"></div><div class="pop" role="menu"><button class="mi" type="button" role="menuitemradio" data-k="pop" aria-checked="true">인기순</button><button class="mi" type="button" role="menuitemradio" data-k="low" aria-checked="false">낮은 가격순</button><button class="mi" type="button" role="menuitemradio" data-k="new" aria-checked="false">최신순</button></div></div><span class="tag">누르면 → 정렬·필터 바꾸기</span>`,
      css: mb('.d-menu-icons-6') + `
.d-menu-icons-6 .cur{font-size:11px;font-weight:700;color:var(--sub)}
.d-menu-icons-6.hov .ib path:nth-child(2){transform:scaleX(1.3)}
.d-menu-icons-6.hov .ib path:nth-child(3){transform:scaleX(1.9)}
.d-menu-icons-6 .ib path{transform-origin:4px 0}
.d-menu-icons-6 .ls{padding:4px 12px}
.d-menu-icons-6 .it{display:flex;align-items:center;gap:8px;height:25px;font-size:11px;font-weight:600;animation:menuicons6-in .3s cubic-bezier(.2,.8,.2,1) both}
.d-menu-icons-6 .it i{width:16px;height:16px;border-radius:5px;flex:none}
.d-menu-icons-6 .it span{flex:1}
.d-menu-icons-6 .it b{font-size:11px}
@keyframes menuicons6-in{from{opacity:0;transform:translateY(4px)}}
.d-menu-icons-6 .pop{right:6px;top:42px;width:116px;padding:4px;display:flex;flex-direction:column}
.d-menu-icons-6 .mi{border:0;background:none;text-align:left;justify-content:space-between}
.d-menu-icons-6 .mi:hover{background:#f2f4f6}
.d-menu-icons-6 .mi[aria-checked="true"]{color:var(--blue)}
.d-menu-icons-6 .mi[aria-checked="true"]::after{content:'✓';font-weight:900}`,
      init(el) {
        const data = [
          { n: '무선 이어폰', p: 89000, pop: 4, d: 2, c: '#e8f3ff' },
          { n: '보조배터리', p: 29000, pop: 3, d: 4, c: '#e5f8ef' },
          { n: '스마트 워치', p: 199000, pop: 2, d: 1, c: '#f0ecff' },
          { n: '충전 케이블', p: 9900, pop: 1, d: 3, c: '#fff4d6' },
        ];
        const ls = el.querySelector('.ls'), cur = el.querySelector('.cur'), mis = el.querySelectorAll('.mi');
        const draw = k => {
          const arr = data.slice().sort((a, b) => k === 'low' ? a.p - b.p : k === 'new' ? b.d - a.d : b.pop - a.pop);
          ls.innerHTML = arr.map((x, i) => `<div class="it" style="animation-delay:${i * 40}ms"><i style="background:${x.c}"></i><span>${x.n}</span><b>${x.p.toLocaleString('ko-KR')}원</b></div>`).join('');
        };
        draw('pop');
        mis.forEach(m => m.addEventListener('click', () => {
          mis.forEach(x => x.setAttribute('aria-checked', String(x === m)));
          cur.textContent = m.textContent;
          draw(m.dataset.k);
        }));
      }
    },
    {
      ko: '베지 버거', en: 'Veggie burger menu', hint: 'hover',
      desc: '가로줄이 두 개뿐인 햄버거 아이콘이에요. 군더더기 없는 브랜드 사이트에서 화면 전체를 덮는 큰 메뉴를 열 때 자주 써요.',
      prompt: '미니멀한 브랜드 사이트 헤더 오른쪽에 베지 버거 메뉴(가로줄 2개, 길이 20px, 간격 6px) 버튼을 만들어줘. 누르면 화면 전체를 덮는 검정 오버레이가 300ms 동안 페이드인되고, Work, About, Contact 링크(32px 굵게)가 80ms 간격으로 아래에서 20px 올라오며 나타나게 해줘. 두 줄은 회전해서 흰색 X가 되게 해줘. 열린 동안 페이지 스크롤을 막고 ESC로 닫히게 해줘.',
      html: `<div class="win"><div class="bar"><b class="logo">studio.</b><button class="ib" type="button" aria-label="메뉴 열기">${IC.veggie}</button></div><div class="hero"><i class="ln" style="width:70%;height:10px;background:var(--ink)"></i><i class="ln" style="width:50%;height:10px;background:var(--ink)"></i><i class="ln" style="width:40%;margin-top:4px"></i></div><nav class="ov"><span>Work</span><span>About</span><span>Contact</span></nav></div><span class="tag">누르면 → 화면을 덮는 전체 메뉴</span>`,
      css: mb('.d-menu-icons-7') + `
.d-menu-icons-7 .bar{border-bottom:0}
.d-menu-icons-7 .logo{font-size:14px;font-weight:900;letter-spacing:-.03em;position:relative;z-index:8;transition:color .3s}
.d-menu-icons-7 .l1{transform-origin:12px 9px}
.d-menu-icons-7 .l2{transform-origin:12px 15px}
.d-menu-icons-7.hov .ib{background:transparent;color:#fff}
.d-menu-icons-7.hov .logo{color:#fff}
.d-menu-icons-7.hov .l1{transform:translateY(3px) rotate(45deg)}
.d-menu-icons-7.hov .l2{transform:translateY(-3px) rotate(-45deg)}
.d-menu-icons-7 .hero{padding:16px 14px;display:flex;flex-direction:column;gap:6px}
.d-menu-icons-7 .ov{position:absolute;inset:0;background:var(--ink);z-index:7;padding:48px 16px 0;display:flex;flex-direction:column;gap:2px;opacity:0;pointer-events:none;transition:opacity .3s}
.d-menu-icons-7.hov .ov{opacity:1}
.d-menu-icons-7 .ov span{color:#fff;font-size:22px;font-weight:800;letter-spacing:-.03em;line-height:1.2;opacity:0;transform:translateY(16px);transition:opacity .35s,transform .45s cubic-bezier(.2,.8,.2,1)}
.d-menu-icons-7.hov .ov span{opacity:1;transform:none}
.d-menu-icons-7.hov .ov span:nth-child(1){transition-delay:.1s}
.d-menu-icons-7.hov .ov span:nth-child(2){transition-delay:.18s}
.d-menu-icons-7.hov .ov span:nth-child(3){transition-delay:.26s}`
    },
    {
      ko: '계단', en: 'Stairs menu', hint: 'hover',
      desc: '짧은 줄이 계단처럼 한 칸씩 들여쓰기된 아이콘이에요. 문서의 목차나 폴더처럼 위아래 단계가 있는 구조를 열어 볼 때 써요.',
      prompt: '긴 문서 페이지 오른쪽 위에 계단 메뉴(들여쓰기된 짧은 줄 3개) 버튼을 만들어줘. 누르면 오른쪽에서 폭 240px 목차 패널이 280ms 동안 밀려 들어오고, 제목 단계(h2, h3, h4)에 따라 12px씩 들여쓴 트리 목차를 보여줘. 지금 읽고 있는 위치의 항목은 파란 글자와 왼쪽 2px 막대로 표시하고, 항목을 누르면 해당 제목으로 부드럽게 스크롤해줘. 목차는 nav 요소에 aria-label="목차"로 감싸줘.',
      html: `<div class="win"><div class="bar"><b>시작 가이드</b><button class="ib" type="button" aria-label="목차 열기">${IC.stairs}</button></div><div class="body">${LINES}</div><nav class="toc" aria-label="목차"><b>목차</b><span class="l0">1. 시작하기</span><span class="l1">설치하기</span><span class="l2 on">맥에서 설치</span><span class="l2">윈도우에서 설치</span><span class="l0">2. 사용법</span></nav></div><span class="tag">누르면 → 목차·단계 구조</span>`,
      css: mb('.d-menu-icons-8') + `
.d-menu-icons-8 .ib path{transition:transform .35s cubic-bezier(.3,1.4,.5,1)}
.d-menu-icons-8.hov .ib path:nth-child(1){transform:translateX(2px)}
.d-menu-icons-8.hov .ib path:nth-child(3){transform:translateX(-2px)}
.d-menu-icons-8 .toc{position:absolute;right:0;top:45px;bottom:0;width:138px;background:#fff;z-index:6;padding:6px 8px;display:flex;flex-direction:column;gap:1px;box-shadow:-6px 0 16px rgba(0,0,0,.1);transform:translateX(105%);transition:transform .28s cubic-bezier(.2,.8,.2,1)}
.d-menu-icons-8.hov .toc{transform:none}
.d-menu-icons-8 .toc b{font-size:11px;color:var(--sub);margin-bottom:2px}
.d-menu-icons-8 .toc span{font-size:11px;font-weight:600;padding:2px 6px;border-left:2px solid transparent;color:var(--ink2);white-space:nowrap}
.d-menu-icons-8 .toc .l0{color:var(--ink);font-weight:800}
.d-menu-icons-8 .toc .l1{margin-left:10px}
.d-menu-icons-8 .toc .l2{margin-left:20px;border-left-color:var(--line)}
.d-menu-icons-8 .toc .on{color:var(--blue);border-left-color:var(--blue);background:var(--blue-soft)}`
    },
    {
      ko: '슬라이더', en: 'Sliders (filter) icon', hint: 'hover',
      desc: '손잡이가 달린 조절 막대 모양 아이콘이에요. 가격 범위, 옵션 같은 세부 조건을 고르는 필터 패널이나 설정을 열 때 써요.',
      prompt: '검색 결과 화면 오른쪽 위에 필터 버튼(손잡이 달린 가로 막대 2개 아이콘)을 만들어줘. 적용 중인 필터가 있으면 아이콘 오른쪽 위에 파란 점 배지(8px)를 달아줘. 누르면 아래에서 바텀시트가 300ms cubic-bezier(.2,.8,.2,1)로 올라와 가격 범위 슬라이더(손잡이 2개, 높이 4px 트랙)와 무료배송, 할인중 칩을 보여줘. 하단에 초기화와 적용 버튼을 두고, 슬라이더는 키보드 화살표로도 움직이게 해줘.',
      html: `<div class="win"><div class="bar"><b>검색 결과</b><button class="ib" type="button" aria-label="필터 열기">${IC.sliders}<i class="bd"></i></button></div><div class="body">${LINES}</div><i class="dim"></i><div class="sh"><i class="hd"></i><div class="row"><b>가격</b><span class="val">1만 ~ 5만원</span></div><div class="trk"><i class="fill"></i><i class="kn a"></i><i class="kn b"></i></div><div class="chips"><span class="on">무료배송</span><span>할인중</span><span>새상품</span></div></div></div><span class="tag">누르면 → 필터·세부 조정</span>`,
      css: mb('.d-menu-icons-9') + `
.d-menu-icons-9 .ib .bd{position:absolute;right:6px;top:6px;width:7px;height:7px;border-radius:50%;background:var(--blue);box-shadow:0 0 0 2px #fff}
.d-menu-icons-9 .ib circle{fill:#fff}
.d-menu-icons-9.hov .ib circle{fill:var(--blue-soft)}
.d-menu-icons-9.hov .k1{transform:translateX(6px)}
.d-menu-icons-9.hov .k2{transform:translateX(-6px)}
.d-menu-icons-9 .dim{position:absolute;inset:0;background:rgba(0,0,0,.3);opacity:0;z-index:5;transition:opacity .3s}
.d-menu-icons-9.hov .dim{opacity:1}
.d-menu-icons-9 .sh{position:absolute;left:0;right:0;bottom:0;height:96px;background:#fff;border-radius:14px 14px 0 0;z-index:6;padding:6px 14px 0;transform:translateY(105%);transition:transform .3s cubic-bezier(.2,.8,.2,1)}
.d-menu-icons-9.hov .sh{transform:none}
.d-menu-icons-9 .hd{display:block;width:28px;height:3px;border-radius:2px;background:var(--line);margin:0 auto 6px}
.d-menu-icons-9 .row{display:flex;justify-content:space-between;font-size:11px}
.d-menu-icons-9 .val{color:var(--blue);font-weight:700}
.d-menu-icons-9 .trk{position:relative;height:4px;border-radius:2px;background:var(--line);margin:12px 4px 14px}
.d-menu-icons-9 .fill{position:absolute;left:20%;right:30%;top:0;bottom:0;background:var(--blue);border-radius:2px;transition:left .8s cubic-bezier(.2,.8,.2,1) .3s,right .8s cubic-bezier(.2,.8,.2,1) .3s}
.d-menu-icons-9 .kn{position:absolute;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.3),inset 0 0 0 2px var(--blue);transition:left .8s cubic-bezier(.2,.8,.2,1) .3s}
.d-menu-icons-9 .kn.a{left:20%}
.d-menu-icons-9 .kn.b{left:70%}
.d-menu-icons-9.hov .fill{left:10%;right:45%}
.d-menu-icons-9.hov .kn.a{left:10%}
.d-menu-icons-9.hov .kn.b{left:55%}
.d-menu-icons-9 .chips{display:flex;gap:4px}
.d-menu-icons-9 .chips span{font-size:10px;font-weight:700;padding:3px 8px;border-radius:99px;background:#f2f4f6;color:var(--ink2)}
.d-menu-icons-9 .chips .on{background:var(--blue-soft);color:var(--blue)}`
    },
  ]);
})();
