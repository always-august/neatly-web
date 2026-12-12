/* 모션 · 움직임 곡선 · 화면 전환 · 텍스트 등장 · 스크롤 움직임 · 제스처 */
(function () {
  'use strict';

  /* ---------- 공통 도우미 ---------- */
  // css 안의 $ 는 데모 루트(.d-<id>-<n>)로, KF 는 keyframes 접두어(<id><n>)로 바뀌어요.
  function prep(id, arr) {
    arr.forEach(function (it, i) {
      var s = '.d-' + id + '-' + (i + 1), k = id.replace(/-/g, '') + (i + 1);
      it.css = (it.css || '').replace(/\$/g, s).replace(/KF/g, k);
    });
    return arr;
  }
  function q(el, s) { return el.querySelector(s); }
  function qa(el, s) { return Array.prototype.slice.call(el.querySelectorAll(s)); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function mix(a, b) { for (var k in b) a[k] = b[k]; return a; }
  // later/every 로 건 타이머와 tween 은 stopAll 한 번에 정리
  function later(el, fn, ms) { var t = setTimeout(fn, ms); (el._ts || (el._ts = [])).push(t); return t; }
  function every(el, fn, ms) { var t = setInterval(fn, ms); (el._ts || (el._ts = [])).push(t); return t; }
  function stopAll(el) {
    (el._ts || []).forEach(function (t) { clearTimeout(t); clearInterval(t); });
    el._ts = [];
    if (el._raf) cancelAnimationFrame(el._raf);
    el._raf = 0;
  }
  function loop(el, fn, period, first) {
    stopAll(el);
    later(el, function () { fn(); every(el, fn, period); }, first == null ? 150 : first);
  }
  function retrig(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
  function easeOut3(t) { return 1 - Math.pow(1 - t, 3); }
  function tween(el, ms, fn, done, ease) {
    if (el._raf) cancelAnimationFrame(el._raf);
    var t0 = 0;
    ease = ease || easeOut3;
    var step = function (ts) {
      if (!el.isConnected) return;
      if (!t0) t0 = ts;
      var t = Math.min(1, (ts - t0) / ms);
      fn(ease(t), t);
      if (t < 1) el._raf = requestAnimationFrame(step);
      else { el._raf = 0; if (done) done(); }
    };
    el._raf = requestAnimationFrame(step);
  }
  function relBox(el, node) {
    var r = el.getBoundingClientRect(), b = node.getBoundingClientRect();
    return { x: b.left - r.left, y: b.top - r.top, w: b.width, h: b.height };
  }
  function center(el, node) { var b = relBox(el, node); return { x: b.x + b.w / 2, y: b.y + b.h / 2 }; }

  // 곡선 함수
  function bez(x1, y1, x2, y2) {
    var A = function (a, b, t) { return 3 * a * t * (1 - t) * (1 - t) + 3 * b * t * t * (1 - t) + t * t * t; };
    return function (x) {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      var lo = 0, hi = 1, t = x;
      for (var i = 0; i < 28; i++) {
        var v = A(x1, x2, t);
        if (Math.abs(v - x) < 1e-5) break;
        if (v < x) lo = t; else hi = t;
        t = (lo + hi) / 2;
      }
      return A(y1, y2, t);
    };
  }
  function spring(k, c, secs) {
    var w0 = Math.sqrt(k), z = c / (2 * w0), wd = w0 * Math.sqrt(1 - z * z);
    return function (t) {
      if (t >= 1) return 1;
      var s = t * secs;
      return 1 - Math.exp(-z * w0 * s) * (Math.cos(wd * s) + (z * w0 / wd) * Math.sin(wd * s));
    };
  }
  function bounce(t) {
    var n = 7.5625, d = 2.75;
    if (t < 1 / d) return n * t * t;
    if (t < 2 / d) { t -= 1.5 / d; return n * t * t + .75; }
    if (t < 2.5 / d) { t -= 2.25 / d; return n * t * t + .9375; }
    t -= 2.625 / d;
    return n * t * t + .984375;
  }

  var SHD = 'box-shadow:0 2px 10px rgba(0,0,0,.05)';
  var BTN = '$ button{border:0;background:none;padding:0;margin:0;font:inherit;color:inherit;-webkit-tap-highlight-color:transparent}';
  var HEART = '<path d="M12 20.5l-1.4-1.3C5.4 14.6 2 11.5 2 7.7 2 4.6 4.4 2.2 7.5 2.2c1.7 0 3.4.8 4.5 2.1 1.1-1.3 2.8-2.1 4.5-2.1 3.1 0 5.5 2.4 5.5 5.5 0 3.8-3.4 6.9-8.6 11.5L12 20.5z"/>';
  var BACK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>';
  var CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>';
  var GRIP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01"/></svg>';

  // 미니 폰 공통
  var PHONE = BTN +
    '$ .ph{position:relative;width:150px;height:180px;border-radius:18px;background:#fff;box-shadow:0 4px 16px rgba(0,0,0,.06);overflow:hidden;isolation:isolate;cursor:pointer}' +
    '$ .scr{position:absolute;inset:0;background:#fff;display:flex;flex-direction:column}' +
    '$ .bar{height:32px;flex:none;display:flex;align-items:center;gap:3px;padding:0 10px;font-size:12px;font-weight:800;color:var(--ink);letter-spacing:-.02em}' +
    '$ .bar svg{width:14px;height:14px;margin-left:-3px;flex:none}' +
    '$ .rows{padding:0 10px;display:flex;flex-direction:column;gap:8px}' +
    '$ .row{display:flex;align-items:center;gap:8px}' +
    '$ .th{width:28px;height:28px;border-radius:8px;flex:none;display:block}' +
    '$ .row p{margin:0;flex:1;display:flex;flex-direction:column;gap:5px}' +
    '$ .row b,$ .row s,$ .txt b,$ .txt s{display:block;height:6px;border-radius:3px;background:var(--line)}' +
    '$ .row b{width:75%;background:#d5d8dc}' +
    '$ .row s{width:45%}' +
    '$ .hero{height:72px;margin:0 10px;border-radius:12px;flex:none}' +
    '$ .txt{padding:12px 10px;display:flex;flex-direction:column;gap:7px}' +
    '$ .txt b{width:60%;height:9px;background:#d5d8dc}' +
    '$ .txt .s2{width:55%}' +
    '$ .c0{background:linear-gradient(135deg,#b9e3ff,#50b4ff)}' +
    '$ .c1{background:linear-gradient(135deg,#d9d2ff,#8f86ff)}' +
    '$ .c2{background:linear-gradient(135deg,#bdf0d6,#2fc58a)}' +
    '$ .c3{background:linear-gradient(135deg,#ffe6a8,#ffb547)}';
  function rowsHTML(k, off) {
    var h = '<div class="rows">';
    for (var i = 0; i < k; i++) h += '<div class="row"><i class="th c' + ((i + (off || 0)) % 4) + '"></i><p><b></b><s></s></p></div>';
    return h + '</div>';
  }
  function listScr(title, k) { return '<div class="scr a"><div class="bar"><b>' + title + '</b></div>' + rowsHTML(k || 4) + '</div>'; }
  function detailScr(title, hero) {
    return '<div class="scr b"><div class="bar">' + BACK + '<b>' + title + '</b></div><div class="hero ' + (hero || 'c0') + '"></div><div class="txt"><b></b><s></s><s></s><s class="s2"></s></div></div>';
  }

  /* =========================================================
     1) 움직임 곡선 (easing)
     ========================================================= */
  function curveItem(o) {
    var over = o.over || 1;
    var X = function (t) { return 8 + t * 84; };
    var Y = function (v) { return 86 - v * 62 / over; };
    var d = '';
    for (var i = 0; i <= 120; i++) { var t = i / 120; d += (i ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(o.fn(t)).toFixed(1); }
    var y1 = Y(1).toFixed(1);
    var html =
      '<div class="cv"><div class="top"><svg class="g" viewBox="0 0 100 100" aria-hidden="true">' +
      '<path class="tg" d="M8 ' + y1 + 'H92"/><path class="ln" d="M8 86L92 ' + y1 + '"/><path class="ax" d="M8 8V86H92"/>' +
      '<path class="cu" d="' + d + '"/><circle class="dt" r="4.5" cx="8" cy="86"/></svg>' +
      '<div class="inf"><b>' + o.name + '</b><code>' + o.code + '</code><span>' + o.sub + '</span></div></div>' +
      '<div class="trk"><div class="ln0"><i class="gb"></i><em>linear</em></div>' +
      '<div class="ln1' + (o.wall ? ' wall' : '') + '"><i class="bl"></i>' + (o.over ? '<u class="mk"></u>' : '') + '<em>' + o.name + '</em></div></div></div>';
    var css =
      '$ .cv{width:240px;display:flex;flex-direction:column;gap:8px}' +
      '$ .top{display:flex;align-items:center;gap:12px;background:#fff;border-radius:16px;padding:8px 12px 8px 8px;' + SHD + '}' +
      '$ .g{width:88px;height:88px;flex:none;background:var(--bg);border-radius:12px;overflow:visible}' +
      '$ .ax{fill:none;stroke:var(--sub2);stroke-width:1.2}' +
      '$ .tg{fill:none;stroke:var(--sub2);stroke-width:1;stroke-dasharray:2 3}' +
      '$ .ln{fill:none;stroke:var(--sub2);stroke-width:1.4;stroke-dasharray:3 3}' +
      '$ .cu{fill:none;stroke:var(--blue);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}' +
      '$ .dt{fill:var(--blue);stroke:#fff;stroke-width:2}' +
      '$ .inf{display:flex;flex-direction:column;align-items:flex-start;gap:5px;min-width:0}' +
      '$ .inf b{font-size:15px;font-weight:800;letter-spacing:-.02em}' +
      '$ .inf code{font:600 10.5px/1.4 ui-monospace,SFMono-Regular,Menlo,monospace;color:#1f8fe0;background:var(--blue-soft);padding:3px 7px;border-radius:7px}' +
      '$ .inf span{font-size:10.5px;color:var(--sub);font-weight:600}' +
      '$ .trk{background:#fff;border-radius:16px;padding:10px 12px;display:flex;flex-direction:column;gap:7px;' + SHD + '}' +
      '$ .ln0,$ .ln1{position:relative;height:22px;border-radius:11px;background:var(--bg)}' +
      '$ .trk i{position:absolute;left:3px;top:3px;width:16px;height:16px;border-radius:50%;z-index:1;will-change:transform}' +
      '$ .gb{background:var(--sub2);opacity:.6}' +
      '$ .bl{background:var(--blue);box-shadow:0 2px 6px rgba(80,180,255,.5)}' +
      '$ .trk em{position:absolute;right:10px;top:0;line-height:22px;font-size:10px;font-style:normal;font-weight:700;color:var(--sub2)}' +
      '$ .ln1 em{color:var(--blue)}' +
      '$ .wall em{right:14px}' +
      '$ .wall:after{content:"";position:absolute;right:0;top:-3px;bottom:-3px;width:4px;border-radius:2px;background:var(--ink2)}' +
      '$ .mk{position:absolute;top:-3px;bottom:-3px;width:2px;margin-left:-1px;background:var(--blue);opacity:.4;border-radius:1px}';
    function W(el) { return q(el, '.ln1').clientWidth - 22 - (o.wall ? 4 : 0); }
    function reset(el) {
      q(el, '.bl').style.transform = '';
      q(el, '.gb').style.transform = '';
      var dt = q(el, '.dt');
      dt.setAttribute('cx', 8); dt.setAttribute('cy', 86);
    }
    function mark(el) { if (o.over) q(el, '.mk').style.left = (11 + W(el) / over) + 'px'; }
    return {
      ko: o.ko, en: o.en, hint: 'hover', desc: o.desc, prompt: o.prompt, html: html, css: css,
      init: mark,
      enter: function (el) {
        var bl = q(el, '.bl'), gb = q(el, '.gb'), dt = q(el, '.dt');
        mark(el);
        var run = function () {
          var w = W(el) / over;
          tween(el, o.dur, function (_, t) {
            var v = o.fn(t);
            bl.style.transform = 'translateX(' + (v * w).toFixed(1) + 'px)';
            gb.style.transform = 'translateX(' + (t * w).toFixed(1) + 'px)';
            dt.setAttribute('cx', X(t).toFixed(1));
            dt.setAttribute('cy', Y(v).toFixed(1));
          }, function () {
            later(el, function () { reset(el); later(el, run, 380); }, 900);
          }, function (t) { return t; });
        };
        stopAll(el);
        later(el, run, 200);
      },
      leave: function (el) { stopAll(el); reset(el); }
    };
  }

  UX.items('easing', prep('easing', [
    curveItem({
      ko: '이즈 인', en: 'Ease-in',
      name: 'Ease-in', code: 'cubic-bezier<br>(.4, 0, 1, 1)', sub: '데모는 1초로 느리게',
      fn: bez(.4, 0, 1, 1), dur: 1000,
      desc: '처음엔 느리게 출발해서 점점 빨라지는 곡선이에요. 화면에서 사라지거나 밖으로 나가는 요소에 써요.',
      prompt: '화면 밖으로 나가는 요소(닫히는 모달, 지워지는 카드)에 이즈 인 곡선을 적용해줘. transition-timing-function은 cubic-bezier(.4, 0, 1, 1), 시간은 200ms로 하고 transform과 opacity만 애니메이션해줘. 처음엔 천천히 출발해 끝에서 가장 빨라지게 해서 떠나는 느낌을 주고, 들어오는 요소에는 쓰지 말아줘. prefers-reduced-motion이 켜져 있으면 시간을 0ms로 줄여줘.'
    }),
    curveItem({
      ko: '이즈 아웃', en: 'Ease-out',
      name: 'Ease-out', code: 'cubic-bezier<br>(0, 0, .2, 1)', sub: '데모는 1초로 느리게',
      fn: bez(0, 0, .2, 1), dur: 1000,
      desc: '빠르게 출발해서 부드럽게 멈추는 곡선이에요. 화면에 들어오는 요소에 가장 많이 쓰는 기본값이에요.',
      prompt: '화면에 들어오는 요소(열리는 메뉴, 새로 생긴 카드, 토스트)에 이즈 아웃 곡선을 적용해줘. transition-timing-function은 cubic-bezier(0, 0, .2, 1), 시간은 250ms로 하고 translateY 8px→0과 opacity 0→1을 함께 움직여줘. 출발은 빠르게, 도착은 천천히 멈춰서 반응이 즉각적으로 느껴지게 해줘. 300ms를 넘기지 말고, prefers-reduced-motion이면 opacity만 바꿔줘.'
    }),
    curveItem({
      ko: '스프링', en: 'Spring',
      name: 'Spring', code: 'stiffness 180<br>damping 12', sub: '목표를 지나쳤다 돌아와요',
      fn: spring(180, 12, 1.2), dur: 1200, over: 1.3,
      desc: '목표 지점을 살짝 지나쳤다가 되돌아와 자리 잡는 탄성 있는 움직임이에요. 토글, 카드 등장처럼 손맛이 필요할 때 써요.',
      prompt: '버튼을 누르면 카드가 튀어나오는 스프링 애니메이션을 만들어줘. Framer Motion이면 type: spring, stiffness 180, damping 12, mass 1로, CSS만 쓴다면 cubic-bezier(.34, 1.56, .64, 1)에 450ms로 해줘. 목표보다 15~20% 지나쳤다가 되돌아와 멈추게 하고, scale 0.9→1과 translateY 16px→0을 함께 움직여줘. 애니메이션 도중 다시 누르면 현재 위치와 속도에서 이어서 움직이게 해줘.'
    }),
    curveItem({
      ko: '바운스', en: 'Bounce',
      name: 'Bounce', code: 'easeOutBounce<br>800ms', sub: '벽에 부딪혀 3번 튕겨요',
      fn: bounce, dur: 1200, wall: true,
      desc: '벽이나 바닥에 부딪힌 공처럼 몇 번 튕기다 멈추는 움직임이에요. 장난스러운 알림이나 떨어지는 아이콘에 가끔 써요.',
      prompt: '아이콘이 위에서 떨어져 바닥에 닿은 뒤 튕기는 바운스 애니메이션을 만들어줘. 전체 800ms 동안 3번 튕기고 튕겨 오르는 높이는 25% → 6% → 1.5%로 줄어들게 해줘(easeOutBounce 함수나 @keyframes 36/72/90/100% 구간). 바닥에 닿는 순간 scaleY 0.9로 살짝 찌그러지게 하고 반복 재생은 하지 말아줘. prefers-reduced-motion이면 바로 제자리에 나타나게 해줘.'
    }),
    {
      ko: '순차 등장', en: 'Stagger', hint: 'hover',
      desc: '여러 요소가 한꺼번에가 아니라 조금씩 시간차를 두고 차례로 나타나는 움직임이에요. 목록이나 카드 묶음이 열릴 때 써요.',
      prompt: '알림 목록이 열릴 때 항목이 위에서부터 하나씩 나타나는 순차 등장(stagger) 애니메이션을 만들어줘. 각 항목은 opacity 0→1, translateY 12px→0을 400ms cubic-bezier(.2, .8, .2, 1)로 움직이고, 항목마다 시작을 80ms씩 늦춰줘. 항목이 많아도 지연은 최대 400ms까지만 쌓이게 해서 전체가 늦어지지 않게 해줘. prefers-reduced-motion이면 한꺼번에 페이드만 해줘.',
      html: '<div class="cd"><div class="hd"><b>알림</b><span>80ms씩 늦게</span></div>' +
        [0, 80, 160, 240].map(function (ms, i) {
          return '<div class="rw" style="--i:' + i + '"><i class="c' + i + '"></i><p><b></b><s></s></p><em>+' + ms + 'ms</em></div>';
        }).join('') + '</div>',
      css: '$ .cd{width:240px;background:#fff;border-radius:16px;padding:12px 14px;' + SHD + '}' +
        '$ .hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}' +
        '$ .hd b{font-size:14px;font-weight:800}' +
        '$ .hd span{font-size:10.5px;color:#1f8fe0;font-weight:700;background:var(--blue-soft);padding:3px 8px;border-radius:99px}' +
        '$ .rw{display:flex;align-items:center;gap:9px;padding:5px 0}' +
        '$ .rw i{width:24px;height:24px;border-radius:50%;flex:none}' +
        '$ .c0{background:linear-gradient(135deg,#b9e3ff,#50b4ff)}$ .c1{background:linear-gradient(135deg,#d9d2ff,#8f86ff)}' +
        '$ .c2{background:linear-gradient(135deg,#bdf0d6,#2fc58a)}$ .c3{background:linear-gradient(135deg,#ffe6a8,#ffb547)}' +
        '$ .rw p{margin:0;flex:1;display:flex;flex-direction:column;gap:5px}' +
        '$ .rw b{display:block;height:7px;width:80%;border-radius:4px;background:#d5d8dc}' +
        '$ .rw s{display:block;height:6px;width:50%;border-radius:3px;background:var(--line)}' +
        '$ .rw em{font-style:normal;font-size:10px;font-weight:700;color:var(--sub2);font-variant-numeric:tabular-nums}' +
        '$.go .rw{animation:KF-in .5s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i) * 80ms)}' +
        '$.go .rw em{animation:KF-tag .5s ease both;animation-delay:calc(var(--i) * 80ms)}' +
        '@keyframes KF-in{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}' +
        '@keyframes KF-tag{from{color:var(--blue)}to{color:var(--sub2)}}',
      enter: function (el) { loop(el, function () { retrig(el, 'go'); }, 1900, 80); },
      leave: function (el) { stopAll(el); el.classList.remove('go'); }
    },
    {
      ko: '페이드', en: 'Fade', hint: 'hover',
      desc: '위치나 크기는 그대로 두고 투명도만 바꿔 서서히 나타나고 사라지게 해요. 가장 조용하고 무난한 전환이에요.',
      prompt: '이미지가 로드되면 부드럽게 나타나는 페이드 효과를 넣어줘. opacity 0→1을 300ms 동안 cubic-bezier(0, 0, .2, 1)로 바꾸고, 사라질 때는 200ms cubic-bezier(.4, 0, 1, 1)로 조금 더 빠르게 해줘. 위치나 크기는 바꾸지 말고 투명도만 바꿔줘. 이미지 로드에 실패하면 같은 크기의 회색 자리표시 박스를 대신 보여줘.',
      html: '<div class="wp"><div class="pc"><div class="im"><i class="sun"></i><i class="wv"></i></div><div class="cap"><b>제주 바다</b><span>사진 3장</span></div></div>' +
        '<div class="mt"><span>opacity</span><div class="br"><i></i></div><em>0 → 1</em></div></div>',
      css: '$ .wp{width:240px;display:flex;flex-direction:column;gap:8px}' +
        '$ .pc{background:#fff;border-radius:16px;overflow:hidden;' + SHD + '}' +
        '$ .im{position:relative;height:96px;background:linear-gradient(180deg,#d6efff,#7cc8ff 70%,#3aa4f0);overflow:hidden}' +
        '$ .sun{position:absolute;right:28px;top:16px;width:26px;height:26px;border-radius:50%;background:#fff3c4}' +
        '$ .wv{position:absolute;left:-10%;right:-10%;bottom:-18px;height:44px;border-radius:50%;background:#2f8fd8}' +
        '$ .cap{display:flex;justify-content:space-between;align-items:center;padding:10px 14px}' +
        '$ .cap b{font-size:13px;font-weight:800}$ .cap span{font-size:11px;color:var(--sub)}' +
        '$ .mt{display:flex;align-items:center;gap:8px;background:#fff;border-radius:12px;padding:8px 12px;font-size:10.5px;font-weight:700;color:var(--sub);' + SHD + '}' +
        '$ .br{flex:1;height:6px;border-radius:3px;background:var(--bg);overflow:hidden}' +
        '$ .br i{display:block;height:100%;background:var(--blue);border-radius:3px;transform-origin:0 50%}' +
        '$ .mt em{font-style:normal;color:#1f8fe0}' +
        '$.hov .pc{animation:KF-f 2.4s infinite}' +
        '$.hov .br i{animation:KF-m 2.4s infinite}' +
        '@keyframes KF-f{0%{opacity:0;animation-timing-function:cubic-bezier(0,0,.2,1)}20%{opacity:1}70%{opacity:1;animation-timing-function:cubic-bezier(.4,0,1,1)}83%,100%{opacity:0}}' +
        '@keyframes KF-m{0%{transform:scaleX(0);animation-timing-function:cubic-bezier(0,0,.2,1)}20%{transform:scaleX(1)}70%{transform:scaleX(1);animation-timing-function:cubic-bezier(.4,0,1,1)}83%,100%{transform:scaleX(0)}}'
    },
    {
      ko: '슬라이드', en: 'Slide', hint: 'hover',
      desc: '요소가 화면 가장자리에서 미끄러져 들어오고 나가는 움직임이에요. 사이드 패널, 서랍 메뉴, 토스트에 써요.',
      prompt: '오른쪽에서 밀려 들어오는 필터 패널을 슬라이드 애니메이션으로 만들어줘. 패널은 화면 너비의 80%(최대 360px)로 하고, 열릴 때 translateX(100%)→0을 320ms cubic-bezier(0, 0, .2, 1)로, 닫힐 때는 240ms cubic-bezier(.4, 0, 1, 1)로 움직여줘. 뒤에는 검정 40% 딤을 같은 시간 동안 페이드로 깔고, 딤을 누르거나 Esc를 누르면 닫히게 해줘.',
      html: '<div class="sc"><div class="bg"><b></b><s></s><s></s><b></b><s></s><s></s></div><div class="dim"></div>' +
        '<div class="pn"><b class="t">필터</b><div class="ch"><span class="on">전체</span><span>사진</span><span>영상</span><span>문서</span></div><div class="ok">적용하기</div></div></div>',
      css: '$ .sc{position:relative;width:240px;height:170px;background:#fff;border-radius:16px;overflow:hidden;' + SHD + '}' +
        '$ .bg{padding:16px;display:flex;flex-direction:column;gap:9px}' +
        '$ .bg b,$ .bg s{display:block;height:8px;border-radius:4px;background:#d5d8dc;width:55%}' +
        '$ .bg s{background:var(--line);width:85%;height:6px}' +
        '$ .dim{position:absolute;inset:0;background:rgba(0,0,0,.28)}' +
        '$ .pn{position:absolute;top:0;right:0;bottom:0;width:62%;background:#fff;box-shadow:-8px 0 20px rgba(0,0,0,.1);padding:16px 14px;display:flex;flex-direction:column;gap:10px}' +
        '$ .t{font-size:14px;font-weight:800}' +
        '$ .ch{display:flex;flex-wrap:wrap;gap:5px}' +
        '$ .ch span{font-size:10.5px;font-weight:700;padding:4px 8px;border-radius:99px;background:var(--bg);color:var(--ink2)}' +
        '$ .ch .on{background:var(--blue);color:#fff}' +
        '$ .ok{margin-top:auto;text-align:center;background:var(--blue);color:#fff;font-size:11.5px;font-weight:800;border-radius:10px;padding:8px}' +
        '$.hov .pn{animation:KF-s 2.6s infinite}' +
        '$.hov .dim{animation:KF-d 2.6s infinite}' +
        '@keyframes KF-s{0%{transform:translateX(105%);animation-timing-function:cubic-bezier(0,0,.2,1)}18%{transform:none}68%{transform:none;animation-timing-function:cubic-bezier(.4,0,1,1)}82%,100%{transform:translateX(105%)}}' +
        '@keyframes KF-d{0%{opacity:0}18%{opacity:1}68%{opacity:1}82%,100%{opacity:0}}'
    },
    {
      ko: '확대 전환', en: 'Scale / Zoom transition', hint: 'hover',
      desc: '요소가 작게 시작해 원래 크기로 커지며 나타나는 전환이에요. 팝오버나 메뉴가 버튼에서 튀어나오듯 열릴 때 써요.',
      prompt: '+ 버튼을 누르면 메뉴 팝오버가 버튼 위치에서 커지며 나타나는 확대 전환을 만들어줘. transform-origin을 버튼 쪽(오른쪽 아래)으로 두고 scale 0.85→1, opacity 0→1을 200ms cubic-bezier(.2, .8, .2, 1)로 해줘. 닫힐 때는 150ms 동안 scale 0.95로 줄며 사라지게 하고 버튼의 +는 45도 돌아 ×가 되게 해줘. 바깥을 누르거나 Esc를 누르면 닫히고 포커스는 버튼으로 돌려줘.',
      html: '<div class="sc"><div class="bg"><b></b><s></s><s></s><b></b><s></s></div>' +
        '<div class="pop"><div class="it"><i class="k0"></i>사진 올리기</div><div class="it"><i class="k1"></i>글쓰기</div><div class="it"><i class="k2"></i>투표 만들기</div></div>' +
        '<div class="fab"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></div></div>',
      css: '$ .sc{position:relative;width:240px;height:176px;background:#fff;border-radius:16px;overflow:hidden;' + SHD + '}' +
        '$ .bg{padding:16px;display:flex;flex-direction:column;gap:9px}' +
        '$ .bg b,$ .bg s{display:block;height:8px;border-radius:4px;background:#d5d8dc;width:50%}' +
        '$ .bg s{background:var(--line);width:80%;height:6px}' +
        '$ .pop{position:absolute;right:14px;bottom:62px;width:124px;background:#fff;border-radius:14px;padding:5px;box-shadow:0 8px 24px rgba(0,0,0,.14);transform-origin:100% 100%}' +
        '$ .it{display:flex;align-items:center;gap:8px;padding:6px 8px;font-size:11.5px;font-weight:700;border-radius:9px}' +
        '$ .it i{width:14px;height:14px;border-radius:5px}' +
        '$ .k0{background:var(--blue)}$ .k1{background:#8f86ff}$ .k2{background:#2fc58a}' +
        '$ .fab{position:absolute;right:14px;bottom:14px;width:40px;height:40px;border-radius:50%;background:var(--blue);color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(80,180,255,.45);transform:rotate(45deg)}' +
        '$ .fab svg{width:20px;height:20px}' +
        '$.hov .pop{animation:KF-p 2.4s infinite}' +
        '$.hov .fab{animation:KF-r 2.4s infinite}' +
        '@keyframes KF-p{0%,8%{opacity:0;transform:scale(.85);animation-timing-function:cubic-bezier(.2,.8,.2,1)}22%{opacity:1;transform:none}72%{opacity:1;transform:none;animation-timing-function:cubic-bezier(.4,0,1,1)}80%,100%{opacity:0;transform:scale(.95)}}' +
        '@keyframes KF-r{0%,8%{transform:none;animation-timing-function:cubic-bezier(.2,.8,.2,1)}22%{transform:rotate(45deg)}72%{transform:rotate(45deg);animation-timing-function:cubic-bezier(.4,0,1,1)}80%,100%{transform:none}}'
    },
    {
      ko: '공유 요소 전환', en: 'Shared element transition', hint: 'hover',
      desc: '누른 썸네일이 그대로 커지면서 상세 화면이 되는 전환이에요. 어디서 왔는지 눈으로 따라갈 수 있어 맥락이 끊기지 않아요.',
      prompt: '갤러리 썸네일을 누르면 그 썸네일이 그대로 커져서 상세 화면의 큰 이미지가 되는 공유 요소 전환을 만들어줘. FLIP 방식이나 View Transitions API의 view-transition-name으로 썸네일의 위치·크기·모서리(10px→16px)를 450ms cubic-bezier(.2, .8, .2, 1)로 이어주고, 제목과 설명은 150ms 늦게 페이드인해줘. 닫으면 같은 경로로 원래 썸네일 자리로 돌아가게 하고, 지원하지 않는 브라우저에서는 페이드로 대체해줘.',
      html: '<div class="gal"><div class="hd"><b>여행 앨범</b><span>눌러서 열기</span></div>' +
        '<div class="gr"><i class="t g0" data-k="0"></i><i class="t g1" data-k="1"></i><i class="t g2" data-k="2"></i></div>' +
        '<div class="ls"><b></b><s></s></div>' +
        '<div class="fx"><div class="fi"></div><div class="ft"><b>푸른 바다</b><span>2026.08 · 제주</span><s></s><s></s></div></div></div>',
      css: '$ .gal{position:relative;width:240px;height:180px;background:#fff;border-radius:16px;overflow:hidden;' + SHD + '}' +
        '$ .hd{display:flex;justify-content:space-between;align-items:baseline;padding:14px 16px 10px}' +
        '$ .hd b{font-size:14px;font-weight:800}$ .hd span{font-size:10.5px;color:var(--sub)}' +
        '$ .gr{display:flex;gap:10px;padding:0 16px}' +
        '$ .t{width:62px;height:62px;border-radius:10px;cursor:pointer;display:block}' +
        '$ .g0{background:linear-gradient(160deg,#c9ecff,#50b4ff 60%,#2b8fd8)}' +
        '$ .g1{background:linear-gradient(160deg,#ffe3b0,#ff9f6b)}' +
        '$ .g2{background:linear-gradient(160deg,#c9f2dc,#2fc58a)}' +
        '$ .ls{padding:14px 16px;display:flex;flex-direction:column;gap:7px}' +
        '$ .ls b,$ .ls s,$ .ft s{display:block;height:7px;border-radius:4px;background:var(--line);width:70%}' +
        '$ .ls s{width:45%}' +
        '$ .fx{position:absolute;left:0;top:0;width:0;height:0;border-radius:10px;overflow:hidden;background:#fff;visibility:hidden;z-index:2;cursor:pointer}' +
        '$ .fx.an{transition:left .45s cubic-bezier(.2,.8,.2,1),top .45s cubic-bezier(.2,.8,.2,1),width .45s cubic-bezier(.2,.8,.2,1),height .45s cubic-bezier(.2,.8,.2,1),border-radius .45s}' +
        '$ .fi{height:100%;transition:height .45s cubic-bezier(.2,.8,.2,1)}' +
        '$ .fx.op .fi{height:108px}' +
        '$ .ft{padding:10px 14px;display:flex;flex-direction:column;gap:4px;opacity:0;transform:translateY(8px);transition:opacity .15s,transform .15s}' +
        '$ .fx.op .ft{opacity:1;transform:none;transition:opacity .3s .15s,transform .35s cubic-bezier(.2,.8,.2,1) .15s}' +
        '$ .ft b{font-size:14px;font-weight:800}$ .ft span{font-size:10.5px;color:var(--sub);margin-bottom:3px}' +
        '$ .ft s{width:85%;height:6px}',
      init: function (el) {
        var fx = q(el, '.fx'), fi = q(el, '.fi');
        var rect = function (t) { return { l: t.offsetLeft, t: t.offsetTop, w: t.offsetWidth, h: t.offsetHeight }; };
        var put = function (r, rad) {
          fx.style.left = r.l + 'px'; fx.style.top = r.t + 'px';
          fx.style.width = r.w + 'px'; fx.style.height = r.h + 'px';
          fx.style.borderRadius = rad + 'px';
        };
        el._open = function (k) {
          if (el._cur != null) return;
          var t = qa(el, '.t')[k];
          el._cur = k;
          fi.className = 'fi g' + k;
          fx.classList.remove('an', 'op');
          put(rect(t), 10);
          fx.style.visibility = 'visible';
          t.style.visibility = 'hidden';
          void fx.offsetWidth;
          fx.classList.add('an', 'op');
          put({ l: 0, t: 0, w: el.querySelector('.gal').clientWidth, h: el.querySelector('.gal').clientHeight }, 16);
        };
        el._close = function () {
          if (el._cur == null) return;
          var k = el._cur, t = qa(el, '.t')[k];
          fx.classList.remove('op');
          put(rect(t), 10);
          clearTimeout(el._ct);
          el._ct = setTimeout(function () {
            fx.style.visibility = 'hidden';
            t.style.visibility = '';
            el._cur = null;
          }, 460);
        };
        qa(el, '.t').forEach(function (t) {
          t.addEventListener('click', function () { stopAll(el); el._open(+t.getAttribute('data-k')); });
        });
        fx.addEventListener('click', function () { stopAll(el); el._close(); });
      },
      enter: function (el) {
        el._k = 0;
        loop(el, function () {
          el._open(el._k % 3);
          later(el, function () { el._close(); el._k++; }, 1500);
        }, 2600, 300);
      },
      leave: function (el) { stopAll(el); el._close(); }
    }
  ]));

  /* =========================================================
     2) 화면 전환 (transition) — 미니 폰 두 화면
     ========================================================= */
  // 마우스를 올리면 A→B→A 를 반복, 클릭하면 직접 토글
  function phoneToggle(on, period) {
    on = on || 1500; period = period || 3000;
    return {
      init: function (el) {
        q(el, '.ph').addEventListener('click', function () { stopAll(el); el.classList.toggle('on'); });
      },
      enter: function (el) {
        loop(el, function () {
          el.classList.add('on');
          later(el, function () { el.classList.remove('on'); }, on);
        }, period, 350);
      },
      leave: function (el) { stopAll(el); el.classList.remove('on'); }
    };
  }

  UX.items('transition', prep('transition', [
    mix({
      ko: '푸시', en: 'Push', hint: 'hover',
      desc: '새 화면이 오른쪽에서 밀고 들어오고 이전 화면은 왼쪽으로 살짝 밀려나는 전환이에요. 목록에서 상세로 깊이 들어갈 때 써요.',
      prompt: '목록에서 항목을 누르면 상세 화면이 오른쪽에서 밀고 들어오는 푸시 전환을 만들어줘. 새 화면은 translateX(100%)→0, 이전 화면은 0→-30%로 함께 밀리며 밝기 94%로 살짝 어두워지게 하고, 둘 다 400ms cubic-bezier(.2, .8, .2, 1)로 움직여줘. 새 화면 왼쪽에는 옅은 그림자를 넣어 겹친 느낌을 주고, 뒤로 가기를 누르면 정확히 반대로 돌아가게 해줘. 브라우저 뒤로 가기(history)와도 연결해줘.',
      html: '<div class="ph">' + listScr('목록') + detailScr('상세') + '</div>',
      css: PHONE +
        '$ .a,$ .b{transition:transform .4s cubic-bezier(.2,.8,.2,1),filter .4s}' +
        '$ .b{transform:translateX(100%);box-shadow:-8px 0 18px rgba(0,0,0,.08)}' +
        '$.on .a{transform:translateX(-30%);filter:brightness(.94)}' +
        '$.on .b{transform:none}'
    }, phoneToggle()),
    mix({
      ko: '모달 등장', en: 'Modal present', hint: 'hover',
      desc: '새 화면이 아래에서 올라와 지금 화면을 덮는 전환이에요. 글쓰기, 설정처럼 잠깐 다녀오는 작업에 써요.',
      prompt: '글쓰기 버튼을 누르면 화면 아래에서 새 화면이 올라오는 모달 등장(modal present) 전환을 만들어줘. 모달은 위쪽 모서리 14px로 화면 위에서 10px 떨어진 곳까지 translateY(100%)→0으로 450ms cubic-bezier(.32, .72, 0, 1)로 올라오고, 뒤 화면은 scale 0.92로 줄며 어두워지게 해줘. 닫기(X)나 Esc를 누르면 아래로 내려가고, 열려 있는 동안 뒤 화면은 스크롤과 포커스가 막히게 해줘.',
      html: '<div class="ph">' + listScr('홈') +
        '<div class="scr b"><div class="bar"><b>새 글 쓰기</b><span class="x">' + CLOSE + '</span></div>' +
        '<div class="fd">제목</div><div class="fd tall">내용을 입력하세요</div><div class="ok">올리기</div></div></div>',
      css: PHONE +
        '$ .ph{background:#101317}' +
        '$ .a{transform-origin:50% 100%;transition:transform .45s cubic-bezier(.32,.72,0,1),border-radius .45s,filter .45s}' +
        '$ .b{top:10px;border-radius:14px 14px 0 0;transform:translateY(105%);transition:transform .45s cubic-bezier(.32,.72,0,1);box-shadow:0 -6px 20px rgba(0,0,0,.15)}' +
        '$ .x{margin-left:auto;display:flex;color:var(--sub)}' +
        '$ .fd{margin:0 10px 8px;padding:8px;border-radius:8px;background:var(--bg);font-size:10.5px;color:var(--sub2);font-weight:600}' +
        '$ .tall{height:52px}' +
        '$ .ok{margin:2px 10px;padding:8px;border-radius:9px;background:var(--blue);color:#fff;text-align:center;font-size:11px;font-weight:800}' +
        '$.on .a{transform:scale(.92);border-radius:14px;filter:brightness(.6)}' +
        '$.on .b{transform:none}'
    }, phoneToggle()),
    mix({
      ko: '페이드 스루', en: 'Fade through', hint: 'hover',
      desc: '앞 화면이 먼저 사라진 뒤 새 화면이 살짝 커지며 나타나는 전환이에요. 하단 탭처럼 서로 관계없는 화면을 오갈 때 써요.',
      prompt: '하단 탭처럼 서로 관련 없는 화면을 오갈 때 쓰는 페이드 스루 전환을 만들어줘. 나가는 화면은 120ms 동안 opacity 1→0(cubic-bezier(.4, 0, 1, 1))으로 먼저 사라지고, 그다음 들어오는 화면이 280ms 동안 opacity 0→1, scale 0.92→1(cubic-bezier(0, 0, .2, 1))로 나타나게 해줘. 두 화면이 동시에 겹쳐 보이지 않게 하고, prefers-reduced-motion이면 scale 없이 페이드만 해줘.',
      html: '<div class="ph"><div class="vw">' + listScr('홈') +
        '<div class="scr b"><div class="bar"><b>내 정보</b></div><div class="pf"><i class="av c1"></i><p><b></b><s></s></p></div>' +
        '<div class="tl"><i class="c0"></i><i class="c2"></i><i class="c3"></i><i class="c1"></i></div></div></div>' +
        '<div class="tb"><i class="t0"></i><i class="t1"></i><i class="t2"></i></div></div>',
      css: PHONE +
        '$ .vw{position:absolute;left:0;right:0;top:0;bottom:30px}' +
        '$ .a{transition:opacity .28s cubic-bezier(0,0,.2,1) .12s,transform .28s cubic-bezier(0,0,.2,1) .12s}' +
        '$ .b{opacity:0;transform:scale(.92);transition:opacity .12s cubic-bezier(.4,0,1,1),transform 0s .12s}' +
        '$.on .a{opacity:0;transform:scale(.92);transition:opacity .12s cubic-bezier(.4,0,1,1),transform 0s .12s}' +
        '$.on .b{opacity:1;transform:none;transition:opacity .28s cubic-bezier(0,0,.2,1) .12s,transform .28s cubic-bezier(0,0,.2,1) .12s}' +
        '$ .pf{display:flex;align-items:center;gap:8px;padding:2px 10px 10px}' +
        '$ .av{width:34px;height:34px;border-radius:50%;flex:none}' +
        '$ .pf p{margin:0;flex:1;display:flex;flex-direction:column;gap:5px}' +
        '$ .pf b,$ .pf s{display:block;height:7px;border-radius:4px;background:#d5d8dc;width:70%}$ .pf s{background:var(--line);width:45%}' +
        '$ .tl{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:0 10px}' +
        '$ .tl i{height:34px;border-radius:9px}' +
        '$ .tb{position:absolute;left:0;right:0;bottom:0;height:30px;border-top:1px solid var(--bg);display:flex;justify-content:space-around;align-items:center;background:#fff}' +
        '$ .tb i{width:14px;height:14px;border-radius:5px;background:var(--line);transition:background .2s}' +
        '$ .tb .t0{background:var(--blue)}' +
        '$.on .tb .t0{background:var(--line)}$.on .tb .t2{background:var(--blue)}'
    }, phoneToggle()),
    mix({
      ko: '공유 요소', en: 'Shared element', hint: 'hover',
      desc: '두 화면에 같은 요소가 있을 때 그 요소가 이어서 움직이며 화면이 바뀌는 전환이에요. 썸네일에서 상세로 갈 때 맥락을 이어줘요.',
      prompt: '목록의 썸네일을 누르면 그 이미지가 상세 화면 상단의 큰 이미지로 자연스럽게 커지는 공유 요소 전환을 만들어줘. 두 화면의 이미지에 같은 view-transition-name을 주거나 FLIP으로 위치·크기·모서리(8px→12px)를 450ms cubic-bezier(.2, .8, .2, 1)로 이어줘. 나머지 내용은 250ms 크로스페이드하고 본문은 10px 아래에서 올라오게 해줘. 뒤로 가면 원래 썸네일 자리로 돌아가게 하고, 지원하지 않는 브라우저에서는 일반 페이드로 대체해줘.',
      html: '<div class="ph">' + listScr('목록') + detailScr('상세') + '<i class="sh c0"></i></div>',
      css: PHONE +
        '$ .a,$ .b{transition:opacity .25s}' +
        '$ .b{opacity:0}' +
        '$ .b .hero{visibility:hidden}' +
        '$ .b .txt{transform:translateY(10px);transition:transform .45s cubic-bezier(.2,.8,.2,1)}' +
        '$ .sh{position:absolute;z-index:3;left:10px;top:32px;width:28px;height:28px;border-radius:8px;box-shadow:0 0 0 rgba(0,0,0,0);transition:left .45s cubic-bezier(.2,.8,.2,1),top .45s cubic-bezier(.2,.8,.2,1),width .45s cubic-bezier(.2,.8,.2,1),height .45s cubic-bezier(.2,.8,.2,1),border-radius .45s,box-shadow .45s}' +
        '$.on .a{opacity:0}$.on .b{opacity:1}$.on .b .txt{transform:none}' +
        '$.on .sh{width:130px;height:72px;border-radius:12px;box-shadow:0 6px 16px rgba(80,180,255,.3)}'
    }, phoneToggle()),
    mix({
      ko: '카드 확장', en: 'Card expand', hint: 'hover',
      desc: '카드가 그 자리에서 화면 가득 커지며 상세 화면으로 바뀌는 전환이에요. 피드의 카드를 열 때 어디서 왔는지 알려줘요.',
      prompt: '피드의 카드를 누르면 카드가 그 자리에서 화면 전체로 커지며 상세 화면이 되는 카드 확장(container transform) 전환을 만들어줘. 카드의 위치·크기·모서리(12px→0)를 450ms cubic-bezier(.2, .8, .2, 1)로 늘리고, 상단 이미지는 높이 46px→80px로 함께 커지게 해줘. 본문은 200ms 뒤에 페이드인하고, 닫기를 누르면 원래 카드 자리로 줄어들게 해줘. 확장되는 동안 뒤쪽 스크롤은 고정해줘.',
      html: '<div class="ph"><div class="scr a"><div class="bar"><b>오늘</b></div><div class="sp"></div>' + rowsHTML(2, 2) + '</div>' +
        '<div class="cx"><div class="ci c1"><span>' + BACK + '</span></div><div class="ct"><b>오늘의 추천 레시피</b><small>3분 읽기</small></div><div class="cb"><s></s><s></s><s></s><s class="s2"></s></div></div></div>',
      css: PHONE +
        '$ .sp{height:92px;flex:none}' +
        '$ .cx{position:absolute;z-index:2;left:10px;top:32px;width:130px;height:82px;border-radius:12px;background:#fff;overflow:hidden;box-shadow:0 3px 12px rgba(0,0,0,.1);transition:left .45s cubic-bezier(.2,.8,.2,1),top .45s cubic-bezier(.2,.8,.2,1),width .45s cubic-bezier(.2,.8,.2,1),height .45s cubic-bezier(.2,.8,.2,1),border-radius .45s,box-shadow .45s}' +
        '$ .ci{position:relative;height:46px;transition:height .45s cubic-bezier(.2,.8,.2,1)}' +
        '$ .ci span{position:absolute;left:8px;top:8px;width:20px;height:20px;border-radius:50%;background:rgba(255,255,255,.85);color:var(--ink);display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .2s}' +
        '$ .ci svg{width:12px;height:12px}' +
        '$ .ct{padding:6px 9px;display:flex;flex-direction:column;gap:1px}' +
        '$ .ct b{font-size:11px;font-weight:800;white-space:nowrap}$ .ct small{font-size:9.5px;color:var(--sub)}' +
        '$ .cb{padding:4px 9px;display:flex;flex-direction:column;gap:7px;opacity:0;transition:opacity .15s}' +
        '$ .cb s{display:block;height:6px;border-radius:3px;background:var(--line)}$ .cb .s2{width:60%}' +
        '$.on .cx{left:0;top:0;width:150px;height:180px;border-radius:0;box-shadow:none}' +
        '$.on .ci{height:80px}' +
        '$.on .ci span{opacity:1;transition:opacity .25s .25s}' +
        '$.on .cb{opacity:1;transition:opacity .3s .2s}'
    }, phoneToggle()),
    mix({
      ko: '줌', en: 'Zoom', hint: 'hover',
      desc: '누른 지점에서 새 화면이 확대되며 열리는 전환이에요. 앱 열기, 사진 크게 보기처럼 안으로 들어가는 느낌을 줄 때 써요.',
      prompt: '앱 아이콘이나 사진을 누르면 그 지점에서 새 화면이 확대되며 열리는 줌 전환을 만들어줘. 새 화면은 누른 요소의 중심을 transform-origin으로 삼아 scale 0.3→1, opacity 0→1로 400ms cubic-bezier(.2, .8, .2, 1)로 열리고, 뒤 화면은 scale 1→1.4로 커지며 300ms 동안 사라지게 해줘. 닫을 때는 같은 지점으로 줄어들며 돌아가고, prefers-reduced-motion이면 페이드만 해줘.',
      html: '<div class="ph"><div class="scr a"><div class="gd">' +
        [3, 1, 2, 0, 0, 3, 2, 1, 3].map(function (c, i) { return '<i class="c' + c + (i === 4 ? ' me' : '') + '"></i>'; }).join('') +
        '</div></div><div class="scr b c0"><small>지금 날씨</small><b>23°</b><span>맑고 바람이 적어요</span></div></div>',
      css: PHONE +
        '$ .gd{margin:auto;display:grid;grid-template-columns:repeat(3,32px);gap:14px}' +
        '$ .gd i{width:32px;height:32px;border-radius:9px}' +
        '$ .gd .me{box-shadow:0 0 0 3px rgba(80,180,255,.3)}' +
        '$ .a{transform-origin:50% 50%;transition:transform .4s cubic-bezier(.2,.8,.2,1),opacity .3s}' +
        '$ .b{transform-origin:50% 50%;opacity:0;transform:scale(.3);border-radius:18px;color:#fff;padding:22px 14px;transition:transform .4s cubic-bezier(.2,.8,.2,1),opacity .25s,border-radius .4s}' +
        '$ .b small{font-size:10.5px;font-weight:700;opacity:.85}$ .b b{font-size:40px;font-weight:800;letter-spacing:-.04em;margin:4px 0}$ .b span{font-size:10.5px;font-weight:600;opacity:.9}' +
        '$.on .a{transform:scale(1.4);opacity:0}' +
        '$.on .b{opacity:1;transform:none;border-radius:0}'
    }, phoneToggle()),
    mix({
      ko: '순차 등장', en: 'Staggered entrance', hint: 'hover',
      desc: '화면이 바뀐 뒤 안의 요소들이 차례로 올라오는 전환이에요. 대시보드나 카드 목록이 처음 열릴 때 시선을 순서대로 이끌어요.',
      prompt: '새 화면에 들어왔을 때 카드들이 한 번에 뜨지 않고 차례로 올라오는 순차 등장 전환을 만들어줘. 화면 전체는 200ms 페이드로 바꾸고, 안의 카드는 각각 opacity 0→1, translateY 14px→0, scale 0.96→1로 400ms cubic-bezier(.2, .8, .2, 1) 동안 움직이되 왼쪽 위부터 60ms씩 늦게 시작해줘. 처음 보이는 영역 밖의 카드는 지연 없이 바로 보이게 하고, 전체 지연은 최대 500ms를 넘지 않게 해줘.',
      html: '<div class="ph">' + listScr('카테고리') +
        '<div class="scr b"><div class="bar">' + BACK + '<b>추천</b></div><div class="gr">' +
        [0, 1, 2, 3, 2, 0].map(function (c, i) { return '<i class="c' + c + '" style="--i:' + i + '"></i>'; }).join('') + '</div></div></div>',
      css: PHONE +
        '$ .a,$ .b{transition:opacity .2s}' +
        '$ .b{opacity:0}' +
        '$ .gr{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:0 10px}' +
        '$ .gr i{height:40px;border-radius:10px;opacity:0;transform:translateY(14px) scale(.96);transition:opacity .2s,transform .2s}' +
        '$.on .a{opacity:0}$.on .b{opacity:1}' +
        '$.on .gr i{opacity:1;transform:none;transition:opacity .4s cubic-bezier(.2,.8,.2,1),transform .4s cubic-bezier(.2,.8,.2,1);transition-delay:calc(120ms + var(--i) * 60ms)}'
    }, phoneToggle(1700, 3200)),
    {
      ko: '탭 전환', en: 'Tab switch', hint: 'click',
      desc: '탭을 바꿀 때 누른 방향에 맞춰 내용이 옆으로 미끄러지며 바뀌는 전환이에요. 내가 어느 쪽으로 이동했는지 감각적으로 알려줘요.',
      prompt: '상단 탭을 바꿀 때 콘텐츠가 탭 방향에 맞춰 미끄러지며 바뀌는 탭 전환을 만들어줘. 오른쪽 탭으로 가면 새 콘텐츠가 오른쪽 30px에서, 왼쪽 탭으로 가면 왼쪽 30px에서 들어오며 opacity 0→1로 300ms cubic-bezier(.2, .8, .2, 1) 동안 크로스페이드해줘. 탭 아래 밑줄 표시기는 같은 시간에 선택한 탭으로 미끄러지게 하고, role=tablist로 만들어 좌우 화살표 키로도 탭을 바꿀 수 있게 해줘.',
      html: '<div class="ph"><div class="tabs" role="tablist"><button type="button" class="on">홈</button><button type="button">탐색</button><button type="button">MY</button><i class="ind"></i></div>' +
        '<div class="vw">' +
        '<div class="pg cur">' + rowsHTML(3) + '</div>' +
        '<div class="pg"><div class="gr"><i class="c1"></i><i class="c3"></i><i class="c2"></i><i class="c0"></i></div></div>' +
        '<div class="pg"><div class="pf"><i class="av c2"></i><b></b><s></s><span>프로필 편집</span></div></div>' +
        '</div></div>',
      css: PHONE +
        '$ .ph{cursor:default}' +
        '$ .tabs{position:relative;display:flex;height:34px;border-bottom:1px solid var(--bg)}' +
        '$ .tabs button{flex:1;font-size:11.5px;font-weight:800;color:var(--sub2);cursor:pointer;transition:color .2s}' +
        '$ .tabs button.on{color:var(--ink)}' +
        '$ .ind{position:absolute;bottom:-1px;left:0;width:33.333%;height:2px;padding:0 14px;background:var(--ink);background-clip:content-box;transition:transform .3s cubic-bezier(.2,.8,.2,1)}' +
        '$ .vw{position:absolute;left:0;right:0;top:44px;bottom:0}' +
        '$ .pg{position:absolute;inset:0;opacity:0;transform:translateX(30px);transition:transform .3s cubic-bezier(.2,.8,.2,1),opacity .3s;pointer-events:none}' +
        '$ .pg.l{transform:translateX(-30px)}' +
        '$ .pg.cur{opacity:1;transform:none}' +
        '$ .gr{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:0 10px}$ .gr i{height:48px;border-radius:10px}' +
        '$ .pf{display:flex;flex-direction:column;align-items:center;gap:6px;padding-top:4px}' +
        '$ .av{width:44px;height:44px;border-radius:50%}' +
        '$ .pf b,$ .pf s{display:block;height:7px;border-radius:4px;background:#d5d8dc;width:60px}$ .pf s{background:var(--line);width:40px}' +
        '$ .pf span{margin-top:6px;font-size:10px;font-weight:700;padding:5px 10px;border-radius:8px;background:var(--bg);color:var(--ink2)}',
      init: function (el) {
        var tabs = qa(el, '.tabs button'), pgs = qa(el, '.pg'), ind = q(el, '.ind');
        el._set = function (i) {
          el._i = i;
          tabs.forEach(function (b, k) { b.classList.toggle('on', k === i); b.setAttribute('aria-selected', k === i); });
          pgs.forEach(function (p, k) { p.classList.toggle('cur', k === i); p.classList.toggle('l', k < i); });
          ind.style.transform = 'translateX(' + i * 100 + '%)';
        };
        el._set(0);
        tabs.forEach(function (b, k) { b.addEventListener('click', function () { stopAll(el); el._set(k); }); });
      },
      enter: function (el) {
        var seq = [1, 2, 1, 0], n = 0;
        loop(el, function () { el._set(seq[n++ % 4]); }, 1200, 400);
      },
      leave: function (el) { stopAll(el); el._set(0); }
    },
    {
      ko: '시트 확장', en: 'Sheet expand', hint: 'drag',
      desc: '반쯤 올라온 바텀시트를 끌어 올리면 화면 전체로 펼쳐지는 전환이에요. 지도 위 목록처럼 배경을 보면서 더 볼 수 있게 할 때 써요.',
      prompt: '지도 화면 아래에 반쯤 올라와 있는 바텀시트를 위로 끌거나 누르면 전체 화면으로 펼쳐지는 시트 확장을 만들어줘. 시트는 화면 높이의 50%(중간)와 상단 여백 14px(전체) 두 지점에 스냅되고, 손을 놓을 때 속도가 0.4px/ms를 넘으면 그 방향으로, 아니면 가까운 지점으로 400ms cubic-bezier(.32, .72, 0, 1)로 붙게 해줘. 펼칠수록 뒤 지도에 최대 40% 검정 딤을 깔고, 손잡이는 버튼으로 만들어 Enter로도 펼치고 접을 수 있게 해줘.',
      html: '<div class="ph"><div class="map"><i class="rd r1"></i><i class="rd r2"></i><i class="pin p1"></i><i class="pin p2"></i><i class="pin p3"></i></div><div class="dim"></div>' +
        '<div class="sh"><div class="hd"><i></i></div><b class="tt">주변 카페 12곳</b>' + rowsHTML(4, 1) + '</div></div>',
      css: PHONE +
        '$ .ph{cursor:default}' +
        '$ .map{position:absolute;inset:0;background:#e8f2e9}' +
        '$ .rd{position:absolute;background:#fff}' +
        '$ .r1{left:-10px;right:-10px;top:40px;height:10px;transform:rotate(-12deg)}' +
        '$ .r2{top:-10px;bottom:-10px;left:88px;width:9px;transform:rotate(8deg)}' +
        '$ .pin{position:absolute;width:12px;height:12px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:var(--blue);border:2px solid #fff}' +
        '$ .p1{left:34px;top:22px}$ .p2{left:104px;top:56px}$ .p3{left:60px;top:70px;background:var(--red)}' +
        '$ .dim{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none}' +
        '$ .sh{position:absolute;left:0;right:0;top:0;height:180px;background:#fff;border-radius:16px 16px 0 0;box-shadow:0 -4px 16px rgba(0,0,0,.1);transform:translateY(90px);touch-action:none;cursor:grab}' +
        '$ .sh.an{transition:transform .4s cubic-bezier(.32,.72,0,1)}' +
        '$ .hd{height:16px;display:flex;align-items:center;justify-content:center}' +
        '$ .hd i{width:28px;height:4px;border-radius:2px;background:var(--line)}' +
        '$ .tt{display:block;font-size:12px;font-weight:800;padding:0 10px 8px}' +
        '$ .dim.an{transition:opacity .4s}',
      init: function (el) {
        var sh = q(el, '.sh'), dim = q(el, '.dim');
        var HALF = 90, FULL = 14;
        el._y = HALF;
        el._put = function (y, an) {
          el._y = y;
          sh.classList.toggle('an', !!an); dim.classList.toggle('an', !!an);
          sh.style.transform = 'translateY(' + y + 'px)';
          dim.style.opacity = (clamp((HALF - y) / (HALF - FULL), 0, 1) * .4).toFixed(3);
        };
        el._snap = function (full) { el._put(full ? FULL : HALF, true); };
        var y0, s0, ly, lt, v = 0, moved = 0;
        sh.addEventListener('pointerdown', function (e) {
          stopAll(el);
          sh.setPointerCapture(e.pointerId);
          y0 = e.clientY; s0 = el._y; ly = y0; lt = performance.now(); v = 0; moved = 0;
          el._drag = true;
        });
        sh.addEventListener('pointermove', function (e) {
          if (!el._drag) return;
          var y = s0 + e.clientY - y0;
          if (y < FULL) y = FULL - (FULL - y) * .3;
          if (y > HALF) y = HALF + (y - HALF) * .3;
          var now = performance.now();
          if (now - lt > 0) v = (e.clientY - ly) / (now - lt);
          ly = e.clientY; lt = now;
          moved = Math.max(moved, Math.abs(e.clientY - y0));
          el._put(y, false);
        });
        var up = function () {
          if (!el._drag) return;
          el._drag = false;
          if (moved < 4) return el._snap(el._y > (HALF + FULL) / 2);
          if (v < -.4) el._snap(true);
          else if (v > .4) el._snap(false);
          else el._snap(el._y < (HALF + FULL) / 2);
        };
        sh.addEventListener('pointerup', up);
        sh.addEventListener('pointercancel', up);
        el._put(HALF, false);
      },
      enter: function (el) {
        loop(el, function () {
          el._snap(true);
          later(el, function () { el._snap(false); }, 1400);
        }, 2800, 400);
      },
      leave: function (el) { stopAll(el); el._drag = false; el._snap(false); }
    }
  ]));

  /* =========================================================
     3) 텍스트 등장 (text-motion) — 마우스를 올릴 때마다 다시 재생
     ========================================================= */
  var TX = '$ .tx{width:240px;background:#fff;border-radius:16px;padding:20px 18px;' + SHD + ';cursor:pointer}' +
    '$ .tx small{display:block;font-size:11px;font-weight:800;color:#1f8fe0;margin-bottom:8px;letter-spacing:.02em}' +
    '$ .tx p{margin:0;font-size:21px;font-weight:800;letter-spacing:-.035em;line-height:1.35;color:var(--ink)}';
  // CSS 애니메이션만 쓰는 항목: 클릭하면 .hov 를 다시 붙여 재생
  function cssReplay(el) { q(el, '.tx').addEventListener('click', function () { retrig(el, 'hov'); }); }
  function jsReplay(start) {
    return {
      init: function (el) { q(el, '.tx').addEventListener('click', function () { start(el); }); },
      enter: function (el) { start(el); }
    };
  }
  function split(text, cls, unit) {
    var parts = unit === 'word' ? text.split(' ') : Array.from(text);
    return parts.map(function (ch, i) {
      if (ch === '\n') return '<br>';
      if (ch === ' ') return '<span class="' + cls + ' sp" style="--i:' + i + '">&nbsp;</span>';
      return '<span class="' + cls + '" style="--i:' + i + '">' + ch + '</span>' + (unit === 'word' ? ' ' : '');
    }).join('');
  }

  // 타이핑
  var TYPE_TEXT = '원하는 화면을 말로 설명해 보세요.';
  function typeStart(el) {
    stopAll(el);
    var t = q(el, '.t'), i = 0, chars = Array.from(TYPE_TEXT);
    t.textContent = '';
    el.classList.add('typing');
    var next = function () {
      i++;
      t.textContent = chars.slice(0, i).join('');
      if (i >= chars.length) { el.classList.remove('typing'); return; }
      var ch = chars[i - 1];
      later(el, next, /[.,?!]/.test(ch) ? 250 : 50 + Math.random() * 40);
    };
    later(el, next, 250);
  }
  // 카운트 업
  function countStart(el) {
    stopAll(el);
    var n = q(el, '.n'), pc = q(el, '.pc');
    var expo = function (t) { return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t); };
    tween(el, 1400, function (e) {
      n.textContent = Math.round(1284500 * e).toLocaleString('ko-KR');
      pc.textContent = '+' + (12.4 * e).toFixed(1) + '%';
    }, null, expo);
  }
  // 스크램블
  var POOL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*';
  function scrStart(el) {
    stopAll(el);
    var targets = [q(el, '.en'), q(el, '.ko')];
    var finals = targets.map(function (t) { return t.getAttribute('data-t'); });
    var t0 = performance.now();
    var frame = function () {
      if (!el.isConnected) return;
      var now = performance.now() - t0, done = true;
      targets.forEach(function (node, k) {
        var chars = Array.from(finals[k]), base = k ? 260 : 0, gap = k ? 85 : 45, html = '';
        chars.forEach(function (ch, i) {
          if (ch === ' ') { html += ' '; return; }
          if (now >= base + 180 + i * gap) { html += ch; return; }
          done = false;
          var r = k ? String.fromCharCode(0xAC00 + Math.floor(Math.random() * 11172)) : POOL[Math.floor(Math.random() * POOL.length)];
          html += '<i>' + r + '</i>';
        });
        node.innerHTML = html;
      });
      if (!done) later(el, frame, 45);
    };
    frame();
  }
  function scrEnd(el) {
    stopAll(el);
    [q(el, '.en'), q(el, '.ko')].forEach(function (t) { t.textContent = t.getAttribute('data-t'); });
  }

  UX.items('text-motion', prep('text-motion', [
    mix({
      ko: '타이핑', en: 'Typewriter', hint: 'hover',
      desc: '글자가 한 자씩 타이핑되듯 나타나는 효과예요. AI 답변이나 히어로 문구처럼 말을 거는 느낌을 줄 때 써요.',
      prompt: 'AI 답변이 한 글자씩 입력되는 타이핑 효과를 만들어줘. 글자마다 50~90ms 사이 무작위 간격으로 추가하고, 끝에는 폭 2px 파란 커서를 두어 입력 중엔 계속 보이다가 끝나면 1초 주기로 깜빡이게 해줘. 문장 부호(. , ?) 뒤에서는 250ms 쉬어 사람이 치는 느낌을 내줘. 스크린리더에는 전체 문장이 한 번에 읽히도록 원문은 aria-label로 넣고 타이핑되는 글자는 aria-hidden으로 처리해줘.',
      html: '<div class="tx"><small>AI 어시스턴트</small><p><span class="t">' + TYPE_TEXT + '</span><i class="cr"></i></p></div>',
      css: TX +
        '$ .tx p{min-height:57px}' +
        '$ .cr{display:inline-block;width:2px;height:1.05em;background:var(--blue);vertical-align:-.15em;margin-left:2px;animation:KF-bl 1s steps(1) infinite}' +
        '$.typing .cr{animation:none}' +
        '@keyframes KF-bl{50%{opacity:0}}',
      leave: function (el) { stopAll(el); el.classList.remove('typing'); q(el, '.t').textContent = TYPE_TEXT; }
    }, jsReplay(typeStart)),
    {
      ko: '페이드 업', en: 'Fade up', hint: 'hover',
      desc: '글자가 아래에서 살짝 떠오르며 서서히 나타나는 가장 기본적인 등장 효과예요. 라벨, 제목, 버튼 순서로 쓰면 깔끔해요.',
      prompt: '랜딩 히어로의 라벨, 제목, 버튼이 아래에서 위로 떠오르며 나타나는 페이드 업 효과를 만들어줘. 각 요소는 opacity 0→1, translateY 16px→0을 600ms cubic-bezier(.2, .8, .2, 1)로 움직이고, 요소마다 100ms씩 늦게 시작해줘. 화면에 처음 보일 때 한 번만 재생하고(IntersectionObserver, threshold 0.2), prefers-reduced-motion이면 이동 없이 바로 보이게 해줘.',
      html: '<div class="tx"><small class="f" style="--i:0">NEW</small><p class="f" style="--i:1">오늘부터 더 빠른<br>결제가 시작돼요</p><span class="bt f" style="--i:2">자세히 보기</span></div>',
      css: TX +
        '$ .bt{display:inline-block;margin-top:12px;background:var(--blue);color:#fff;font-size:11.5px;font-weight:800;padding:7px 12px;border-radius:9px}' +
        '$.hov .f{animation:KF-up .6s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i) * 100ms)}' +
        '@keyframes KF-up{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}',
      init: cssReplay
    },
    {
      ko: '글자 순차 등장', en: 'Per-letter stagger', hint: 'hover',
      desc: '글자가 하나씩 차례로 튀어 오르며 나타나는 효과예요. 짧은 인사말이나 브랜드 문구를 눈에 띄게 보여줄 때 써요.',
      prompt: '제목의 글자를 하나씩 span으로 나눠 왼쪽부터 차례로 튀어 오르게 하는 글자 순차 등장 효과를 만들어줘. 글자마다 opacity 0→1, translateY 0.5em→0, scale 0.7→1을 500ms cubic-bezier(.34, 1.56, .64, 1)로 움직이고 45ms씩 늦게 시작해줘. 공백은 너비를 유지하고, 스크린리더가 글자 단위로 끊어 읽지 않게 원문은 aria-label로, 글자 span에는 aria-hidden을 넣어줘.',
      html: '<div class="tx"><small>WELCOME</small><p aria-label="안녕하세요, 반가워요!">' + split('안녕하세요,\n반가워요!', 'ch') + '</p></div>',
      css: TX +
        '$ .tx p{font-size:26px}' +
        '$ .ch{display:inline-block}' +
        '$.hov .ch{animation:KF-l .5s cubic-bezier(.34,1.56,.64,1) both;animation-delay:calc(var(--i) * 45ms)}' +
        '@keyframes KF-l{from{opacity:0;transform:translateY(.5em) scale(.7)}to{opacity:1;transform:none}}',
      init: cssReplay
    },
    mix({
      ko: '카운트 업', en: 'Count up', hint: 'hover',
      desc: '숫자가 0부터 목표 값까지 빠르게 올라가는 효과예요. 금액이나 사용자 수처럼 성과를 강조하고 싶을 때 써요.',
      prompt: '대시보드의 금액이 0부터 목표 숫자까지 올라가는 카운트 업 효과를 만들어줘. 1,400ms 동안 easeOutExpo(처음 빠르고 끝에서 천천히)로 증가시키고, 천 단위 쉼표와 font-variant-numeric: tabular-nums로 숫자 폭이 흔들리지 않게 해줘. 화면에 보일 때 한 번만 재생하고, 스크린리더에는 최종 값만 읽히도록 aria-live 영역은 애니메이션이 끝난 뒤에 갱신해줘.',
      html: '<div class="tx"><small>이번 달 스토어 매출</small><p class="num"><span class="n">1,284,500</span><em>원</em></p><div class="up">지난달보다 <b class="pc">+12.4%</b></div></div>',
      css: TX +
        '$ .num{font-size:30px !important;font-variant-numeric:tabular-nums;letter-spacing:-.03em !important}' +
        '$ .num em{font-style:normal;font-size:18px;margin-left:2px}' +
        '$ .up{margin-top:8px;font-size:11.5px;color:var(--sub);font-weight:600}' +
        '$ .up b{color:var(--red);font-variant-numeric:tabular-nums}',
      leave: function (el) { stopAll(el); q(el, '.n').textContent = '1,284,500'; q(el, '.pc').textContent = '+12.4%'; }
    }, jsReplay(countStart)),
    mix({
      ko: '스크램블', en: 'Scramble / Decode', hint: 'hover',
      desc: '글자가 무작위로 마구 바뀌다가 하나씩 제자리를 찾는 효과예요. 기술적이거나 신비로운 느낌의 제목에 써요.',
      prompt: '제목이 무작위 글자로 빠르게 바뀌다가 왼쪽부터 한 글자씩 원래 글자로 고정되는 스크램블(디코드) 효과를 만들어줘. 45ms마다 아직 고정되지 않은 글자를 무작위 문자(A–Z, 0–9, #%&)로 바꾸고, 글자마다 70ms 간격으로 확정해서 전체가 약 1초 안에 끝나게 해줘. 아직 확정되지 않은 글자는 회색(#b0b8c1)으로 보여주고, 폭이 흔들리지 않게 고정폭 폰트를 써줘. 스크린리더에는 aria-label로 최종 문구만 읽히게 해줘.',
      html: '<div class="tx"><small class="en" data-t="NEW FEATURE">NEW FEATURE</small><p class="ko" data-t="새로운 기능 출시">새로운 기능 출시</p><div class="ln"></div></div>',
      css: TX +
        '$ .en{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.12em !important}' +
        '$ .ko{font-size:24px !important}' +
        '$ .tx i{font-style:normal;color:var(--sub2)}' +
        '$ .ln{margin-top:12px;height:6px;width:70%;border-radius:3px;background:var(--line)}',
      leave: scrEnd
    }, jsReplay(scrStart)),
    {
      ko: '마스크 리빌', en: 'Mask reveal', hint: 'hover',
      desc: '글자가 보이지 않는 선 아래에서 쓱 올라오며 드러나는 효과예요. 큰 제목을 고급스럽게 등장시킬 때 써요.',
      prompt: '큰 제목을 줄 단위로 나누고, 각 줄이 보이지 않는 선 아래에서 위로 밀려 올라오는 마스크 리빌 효과를 만들어줘. 줄마다 overflow:hidden인 감싸는 요소를 두고 안쪽 텍스트를 translateY(105%)→0으로 700ms cubic-bezier(.2, .8, .2, 1) 동안 움직이며 줄마다 120ms씩 늦게 시작해줘. 글자 아래가 잘리지 않게 줄 높이는 1.25 이상으로 잡고, prefers-reduced-motion이면 바로 보이게 해줘.',
      html: '<div class="tx"><p><span class="m"><span style="--i:0">생각을</span></span><span class="m"><span style="--i:1">화면으로</span></span><span class="m"><span class="bl" style="--i:2">바로 바꿔요</span></span></p></div>',
      css: TX +
        '$ .tx p{font-size:25px;line-height:1.3}' +
        '$ .m{display:block;overflow:hidden}' +
        '$ .m>span{display:block}' +
        '$ .bl{color:var(--blue)}' +
        '$.hov .m>span{animation:KF-up .7s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i) * 120ms)}' +
        '@keyframes KF-up{from{transform:translateY(105%)}to{transform:none}}',
      init: cssReplay
    },
    {
      ko: '하이라이트', en: 'Marker highlight', hint: 'hover',
      desc: '중요한 단어 위로 형광펜이 쓱 그어지는 효과예요. 문장 안에서 꼭 기억해야 할 한 곳만 강조할 때 써요.',
      prompt: '문장 속 핵심 단어에 형광펜을 긋듯 왼쪽에서 오른쪽으로 칠해지는 하이라이트 효과를 만들어줘. mark 요소에 노란색(#ffc342, 불투명도 60%) linear-gradient 배경을 글자 아래쪽 42% 높이로 깔고, background-size 너비를 0%→100%로 800ms cubic-bezier(.65, 0, .35, 1) 동안 늘려줘. 문단이 화면에 들어오고 250ms 뒤에 시작하고, 여러 줄에 걸쳐도 줄 순서대로 칠해지게 해줘.',
      html: '<div class="tx"><small>바이브코딩 팁</small><p>좋은 결과는<br><mark>정확한 이름</mark>에서<br>시작돼요</p></div>',
      css: TX +
        '$ mark{color:inherit;padding:0 2px;background:linear-gradient(rgba(255,195,66,.6),rgba(255,195,66,.6)) no-repeat 0 88%/100% 42%}' +
        '$.hov mark{animation:KF-hl .8s cubic-bezier(.65,0,.35,1) .25s both}' +
        '@keyframes KF-hl{from{background-size:0% 42%}to{background-size:100% 42%}}',
      init: cssReplay
    },
    {
      ko: '단어 교체', en: 'Rotating word', hint: 'hover',
      desc: '문장 속 한 단어만 위로 굴러가며 계속 바뀌는 효과예요. 서비스의 여러 장점을 한 줄로 보여주고 싶을 때 써요.',
      prompt: '\'화면을 ○○ 만들어요\' 문장에서 ○○ 자리 단어가 빠르게 → 쉽게 → 예쁘게 순서로 1.4초마다 위로 굴러가며 바뀌는 단어 교체 효과를 만들어줘. 단어 칸은 overflow:hidden으로 한 줄만 보이게 하고 translateY로 500ms cubic-bezier(.65, 0, .35, 1) 동안 올리며, 칸 너비도 다음 단어에 맞춰 400ms 동안 함께 바뀌게 해줘. 마지막 단어 뒤에는 첫 단어로 끊김 없이 이어지게 하고, 스크린리더가 반복해서 읽지 않게 aria-live="off"로 해줘.',
      html: '<div class="tx"><small>바이브코딩으로</small><p>화면을 <span class="slot"><span class="ws"><span>빠르게</span><span>쉽게</span><span>예쁘게</span><span>빠르게</span></span></span><br>만들어요</p></div>',
      css: TX +
        '$ .tx p{font-size:24px}' +
        '$ .slot{display:inline-block;height:1.35em;overflow:hidden;vertical-align:top;color:var(--blue);transition:width .4s cubic-bezier(.65,0,.35,1)}' +
        '$ .ws{display:block}' +
        '$ .ws.an{transition:transform .5s cubic-bezier(.65,0,.35,1)}' +
        '$ .ws span{display:block;width:max-content;height:1.35em}',
      init: function (el) {
        el._fit = function (i) {
          var s = qa(el, '.ws span')[i];
          q(el, '.slot').style.width = s.offsetWidth + 'px';
        };
        el._fit(0);
        q(el, '.tx').addEventListener('click', function () { el._step && el._step(); });
      },
      enter: function (el) {
        var ws = q(el, '.ws'), i = 0;
        el._step = function () {
          i++;
          ws.classList.add('an');
          ws.style.transform = 'translateY(' + (-1.35 * i) + 'em)';
          el._fit(i);
          if (i === 3) {
            later(el, function () {
              ws.classList.remove('an'); ws.style.transform = ''; i = 0;
            }, 520);
          }
        };
        loop(el, el._step, 1400, 500);
      },
      leave: function (el) {
        stopAll(el);
        var ws = q(el, '.ws');
        ws.classList.remove('an'); ws.style.transform = '';
        el._step = null;
        el._fit(0);
      }
    },
    {
      ko: '블러 인', en: 'Blur in', hint: 'hover',
      desc: '흐릿하던 글자가 초점이 맞듯 또렷해지며 나타나는 효과예요. 감성적인 브랜드 문구나 첫 화면 제목에 잘 어울려요.',
      prompt: '제목의 단어가 흐릿한 상태에서 또렷해지며 나타나는 블러 인 효과를 만들어줘. 단어마다 filter: blur(10px)→0, opacity 0→1, scale 1.04→1을 800ms cubic-bezier(.2, .8, .2, 1)로 바꾸고 단어마다 90ms씩 늦게 시작해줘. blur는 무거우니 will-change: filter는 애니메이션 중에만 붙였다가 떼고, 저사양 기기나 prefers-reduced-motion에서는 opacity 페이드로 대체해줘.',
      html: '<div class="tx"><small>BRAND STORY</small><p>' + split('흐릿하게 시작해서 또렷하게 끝나는 이야기', 'w', 'word') + '</p></div>',
      css: TX +
        '$ .tx p{font-size:23px}' +
        '$ .w{display:inline-block}' +
        '$.hov .w{animation:KF-b .8s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i) * 90ms)}' +
        '@keyframes KF-b{from{opacity:0;filter:blur(10px);transform:scale(1.04)}to{opacity:1;filter:blur(0);transform:none}}',
      init: cssReplay
    }
  ]));

  /* =========================================================
     4) 스크롤 움직임 (scroll-motion) — 데모 안의 작은 스크롤 박스
     ========================================================= */
  var SC = '$ .wr{position:relative;width:240px;height:190px;border-radius:16px;overflow:hidden;background:#fff;' + SHD + '}' +
    '$ .sc{position:relative;height:100%;overflow-y:auto;overflow-x:hidden;scrollbar-width:thin;scrollbar-color:var(--line) transparent}' +
    '$ .sc::-webkit-scrollbar{width:4px}' +
    '$ .sc::-webkit-scrollbar-thumb{background:var(--line);border-radius:2px}' +
    '$ .ttl{padding:16px 14px 10px;font-size:15px;font-weight:800;letter-spacing:-.02em}' +
    '$ .ttl small{display:block;font-size:10.5px;color:var(--sub);font-weight:600;margin-top:3px;letter-spacing:0}' +
    '$ .ps{padding:0 14px 14px;display:flex;flex-direction:column;gap:7px}' +
    '$ .ps b,$ .ps s{display:block;height:6px;border-radius:3px;background:var(--line)}' +
    '$ .ps b{height:9px;width:55%;background:#d5d8dc;margin-top:6px}' +
    '$ .ps .h{width:60%}' +
    '$ .c0{background:linear-gradient(135deg,#b9e3ff,#50b4ff)}' +
    '$ .c1{background:linear-gradient(135deg,#d9d2ff,#8f86ff)}' +
    '$ .c2{background:linear-gradient(135deg,#bdf0d6,#2fc58a)}' +
    '$ .c3{background:linear-gradient(135deg,#ffe6a8,#ffb547)}';
  function para(n) {
    var h = '<div class="ps">';
    for (var i = 0; i < n; i++) h += (i % 5 === 0 ? '<b></b>' : '') + '<s' + (i % 5 === 4 ? ' class="h"' : '') + '></s>';
    return h + '</div>';
  }
  function topIn(box, node) { return node.getBoundingClientRect().top - box.getBoundingClientRect().top; }

  // 마우스를 올리면 천천히 자동 스크롤, 사용자가 휠·드래그·터치하면 멈춤
  function autoScroll(el, box, speed) {
    stopAuto(el);
    var pos = box.scrollTop;
    var tick = function () {
      if (!el.isConnected || el._user) return;
      var max = box.scrollHeight - box.clientHeight;
      if (pos >= max - .5) {
        el._at = setTimeout(function () {
          if (el._user || !el.isConnected) return;
          // 기다리는 동안 내용이 늘었으면(무한 스크롤) 이어서 내려가기
          if (box.scrollHeight - box.clientHeight > pos + 2) { el._ar = requestAnimationFrame(tick); return; }
          box.scrollTo({ top: 0, behavior: 'smooth' });
          el._at = setTimeout(function () { pos = 0; el._ar = requestAnimationFrame(tick); }, 1100);
        }, 900);
        return;
      }
      pos = Math.min(max, pos + speed);
      box.scrollTop = pos;
      el._ar = requestAnimationFrame(tick);
    };
    el._at = setTimeout(function () { pos = box.scrollTop; el._ar = requestAnimationFrame(tick); }, 600);
  }
  function stopAuto(el) { clearTimeout(el._at); cancelAnimationFrame(el._ar); }

  function scrollItem(o) {
    return {
      ko: o.ko, en: o.en, hint: 'scroll', desc: o.desc, prompt: o.prompt,
      html: '<div class="wr">' + (o.over || '') + '<div class="sc">' + o.html + '</div></div>',
      css: SC + o.css,
      init: function (el) {
        var box = q(el, '.sc');
        var queued = false;
        el._upd = function () { if (o.update) o.update(el, box); };
        box.addEventListener('scroll', function () {
          if (queued) return;
          queued = true;
          requestAnimationFrame(function () { queued = false; el._upd(); });
        }, { passive: true });
        ['wheel', 'pointerdown', 'touchstart', 'keydown'].forEach(function (ev) {
          box.addEventListener(ev, function () { el._user = true; stopAuto(el); }, { passive: true });
        });
        if (o.setup) o.setup(el, box);
        el._upd();
      },
      enter: function (el) { el._user = false; autoScroll(el, q(el, '.sc'), o.speed || 1.1); },
      leave: function (el) {
        stopAuto(el); stopAll(el);
        var box = q(el, '.sc');
        if (o.reset) o.reset(el, box);
        box.scrollTop = 0;
        el._upd();
      }
    };
  }

  UX.items('scroll-motion', prep('scroll-motion', [
    scrollItem({
      ko: '페이드업', en: 'Fade up on scroll',
      desc: '스크롤을 내려 요소가 화면에 들어오는 순간 아래에서 떠오르며 나타나요. 긴 랜딩 페이지를 지루하지 않게 만들 때 써요.',
      prompt: '스크롤해서 요소가 화면에 들어올 때 아래에서 떠오르며 나타나는 스크롤 페이드업을 만들어줘. IntersectionObserver(threshold 0.15, rootMargin "0px 0px -10% 0px")로 감지해서 opacity 0→1, translateY 24px→0을 500ms cubic-bezier(.2, .8, .2, 1)로 재생하고, 한 번 나타난 요소는 다시 숨기지 않게 해줘. 같은 줄의 요소는 80ms씩 늦게 시작하고, prefers-reduced-motion이면 처음부터 보이게 해줘.',
      html: '<div class="ttl">새 소식<small>아래로 스크롤해 보세요</small></div>' +
        [0, 1, 2, 3, 0, 1, 2, 3].map(function (c) { return '<div class="it"><i class="c' + c + '"></i><p><b></b><s></s></p></div>'; }).join(''),
      css: '$ .it{display:flex;align-items:center;gap:10px;margin:0 12px 8px;padding:10px;border-radius:12px;background:var(--bg);opacity:0;transform:translateY(26px);transition:opacity .5s cubic-bezier(.2,.8,.2,1),transform .5s cubic-bezier(.2,.8,.2,1)}' +
        '$ .it.in{opacity:1;transform:none}' +
        '$ .it i{width:34px;height:34px;border-radius:10px;flex:none}' +
        '$ .it p{margin:0;flex:1;display:flex;flex-direction:column;gap:6px}' +
        '$ .it b,$ .it s{display:block;height:7px;border-radius:4px;background:#d5d8dc;width:75%}$ .it s{background:var(--line);width:45%}',
      update: function (el, box) {
        var h = box.clientHeight;
        qa(el, '.it').forEach(function (it) { it.classList.toggle('in', topIn(box, it) < h - 14); });
      }
    }),
    scrollItem({
      ko: '패럴랙스', en: 'Parallax',
      desc: '배경과 앞쪽 요소가 서로 다른 속도로 움직여 깊이감이 생기는 효과예요. 첫 화면 히어로를 입체적으로 보여줄 때 써요.',
      prompt: '히어로 영역에 해·먼 산·가까운 산·제목 4개 층을 겹쳐 스크롤 속도가 서로 다르게 움직이는 패럴랙스를 만들어줘. 스크롤 양을 s라 할 때 해는 translateY(s×0.8), 먼 산은 s×0.5, 가까운 산은 s×0.25, 제목은 s×0.6만큼 옮기고, 제목은 130px 동안 opacity 1→0으로 사라지게 해줘. scroll 이벤트는 requestAnimationFrame으로 묶어 transform만 바꾸고, prefers-reduced-motion이면 패럴랙스를 꺼줘.',
      html: '<div class="hero"><i class="sky"></i><i class="sun"></i>' +
        '<svg class="m1" viewBox="0 0 240 80" preserveAspectRatio="none"><path d="M0 80V46L36 22L74 44L118 12L166 42L204 24L240 38V80Z"/></svg>' +
        '<div class="ht"><b>여름 여행</b><span>천천히 내려 보세요</span></div>' +
        '<svg class="m2" viewBox="0 0 240 60" preserveAspectRatio="none"><path d="M0 60V40L46 18L96 42L150 16L198 38L240 26V60Z"/></svg></div>' +
        '<div class="ttl">1일차 · 협재 해변</div>' + para(14),
      css: '$ .hero{position:relative;height:190px;overflow:hidden}' +
        '$ .sky{position:absolute;inset:0;background:linear-gradient(180deg,#bfe4ff,#eef8ff)}' +
        '$ .sun{position:absolute;left:150px;top:28px;width:34px;height:34px;border-radius:50%;background:#ffd66b;box-shadow:0 0 0 8px rgba(255,214,107,.25)}' +
        '$ .m1{position:absolute;left:0;bottom:30px;width:100%;height:90px;fill:#8fd0ff}' +
        '$ .m2{position:absolute;left:0;bottom:-2px;width:100%;height:70px;fill:#2f9be6}' +
        '$ .ht{position:absolute;left:16px;top:36px}' +
        '$ .ht b{display:block;font-size:21px;font-weight:800;letter-spacing:-.03em}' +
        '$ .ht span{font-size:10.5px;color:var(--ink2);font-weight:600}' +
        '$ .sun,$ .m1,$ .m2,$ .ht{will-change:transform}',
      update: function (el, box) {
        var s = box.scrollTop;
        q(el, '.sun').style.transform = 'translateY(' + s * .8 + 'px)';
        q(el, '.m1').style.transform = 'translateY(' + s * .5 + 'px)';
        q(el, '.m2').style.transform = 'translateY(' + s * .25 + 'px)';
        var ht = q(el, '.ht');
        ht.style.transform = 'translateY(' + s * .6 + 'px)';
        ht.style.opacity = clamp(1 - s / 130, 0, 1);
      }
    }),
    scrollItem({
      ko: '스티키 헤더', en: 'Shrinking sticky header',
      desc: '스크롤을 내리면 큰 제목이 작은 상단 바로 줄어들며 위에 붙어 있는 헤더예요. 설정, 목록 화면에서 공간을 아낄 때 써요.',
      prompt: '스크롤을 내리면 큰 제목 헤더가 작은 상단 바로 줄어드는 스티키 헤더를 만들어줘. 헤더는 화면 위에 고정하고 스크롤 0~50px 구간에서 높이 66px→42px, 제목 20px→14px로 스크롤 양에 비례해 줄이며 부제목은 사라지게 해줘. 다 줄어들면 아래에 옅은 경계선(0 1px 0 #e5e8eb)을 넣고, 배경은 흰색 92%와 backdrop-filter blur(8px)로 내용이 비치게 해줘. 본문이 들썩이지 않게 본문 위 여백은 66px로 고정해줘.',
      over: '<div class="hd"><b>설정</b><span>계정과 알림을 관리해요</span></div>',
      html: '<div class="pad"></div>' +
        ['알림', '개인정보', '결제 수단', '화면 테마', '언어', '접근성', '도움말', '약관'].map(function (t, i) {
          return '<div class="li"><i class="c' + (i % 4) + '"></i><span>' + t + '</span>' + CHEV + '</div>';
        }).join(''),
      css: '$ .hd{position:absolute;left:0;right:0;top:0;z-index:2;height:66px;padding:0 14px;display:flex;flex-direction:column;justify-content:center;background:rgba(255,255,255,.92);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);transition:box-shadow .2s}' +
        '$ .hd.sd{box-shadow:0 1px 0 var(--line)}' +
        '$ .hd b{font-size:20px;font-weight:800;letter-spacing:-.03em;line-height:1.2}' +
        '$ .hd span{font-size:10.5px;color:var(--sub);font-weight:600;overflow:hidden;white-space:nowrap}' +
        '$ .pad{height:66px}' +
        '$ .li{display:flex;align-items:center;gap:10px;padding:10px 14px;font-size:12.5px;font-weight:700;border-bottom:1px solid var(--bg)}' +
        '$ .li i{width:22px;height:22px;border-radius:7px;flex:none}' +
        '$ .li svg{margin-left:auto;width:14px;height:14px;color:var(--sub2)}',
      update: function (el, box) {
        var p = clamp(box.scrollTop / 50, 0, 1), hd = q(el, '.hd'), sp = q(el, '.hd span');
        hd.style.height = (66 - 24 * p) + 'px';
        q(el, '.hd b').style.fontSize = (20 - 6 * p) + 'px';
        sp.style.opacity = clamp(1 - p * 1.6, 0, 1);
        sp.style.maxHeight = (16 * (1 - p)) + 'px';
        hd.classList.toggle('sd', p >= 1);
      }
    }),
    scrollItem({
      ko: '가로 스크롤', en: 'Horizontal scroll (pinned)',
      desc: '세로로 스크롤하는데 한 구간이 멈춰 서고 그 안의 카드가 옆으로 흘러가는 효과예요. 기능 소개나 포트폴리오 쇼케이스에 써요.',
      prompt: '세로로 스크롤하는 동안 특정 구간이 화면에 고정되고 그 안의 카드 줄이 가로로 흘러가는 가로 스크롤 섹션을 만들어줘. 바깥 섹션 높이를 화면 높이 + 가로 이동 거리로 잡고 안쪽은 position: sticky; top: 0으로 고정한 뒤, 섹션 진행률(0~1)에 맞춰 카드 줄을 translateX(-진행률 × 이동 거리)로 옮겨줘. 카드는 너비 150px, 간격 10px, 모서리 14px로 하고 아래 점 인디케이터로 위치를 보여줘. prefers-reduced-motion이면 일반 가로 스와이프 목록으로 바꿔줘.',
      html: '<div class="intro"><b>이번 주 추천</b><span>계속 내리면 옆으로 넘어가요 ↓</span></div>' +
        '<div class="pin"><div class="stk"><div class="row">' +
        ['제주', '부산', '강릉', '여수', '경주'].map(function (t, i) {
          return '<div class="cd c' + (i % 4) + '"><em>0' + (i + 1) + '</em><b>' + t + '</b></div>';
        }).join('') + '</div><div class="dots"><i></i><i></i><i></i><i></i><i></i></div></div></div>' +
        '<div class="intro out"><b>끝까지 봤어요</b><span>다시 위로 올려 보세요</span></div>',
      css: '$ .intro{height:110px;padding:22px 16px;display:flex;flex-direction:column;gap:4px}' +
        '$ .intro b{font-size:16px;font-weight:800;letter-spacing:-.02em}$ .intro span{font-size:11px;color:var(--sub);font-weight:600}' +
        '$ .out{height:120px}' +
        '$ .stk{position:sticky;top:0;height:190px;overflow:hidden;display:flex;flex-direction:column;justify-content:center;gap:14px;background:var(--bg)}' +
        '$ .row{display:flex;gap:10px;padding:0 16px;width:max-content;will-change:transform}' +
        '$ .cd{width:150px;height:116px;border-radius:14px;padding:12px;display:flex;flex-direction:column;justify-content:space-between;color:#fff}' +
        '$ .cd em{font-style:normal;font-size:11px;font-weight:800;opacity:.85}$ .cd b{font-size:18px;font-weight:800}' +
        '$ .dots{display:flex;gap:5px;justify-content:center}' +
        '$ .dots i{width:6px;height:6px;border-radius:3px;background:var(--sub2);transition:width .25s,background .25s}' +
        '$ .dots i.on{width:16px;background:var(--blue)}',
      setup: function (el, box) {
        var row = q(el, '.row');
        el._travel = Math.max(0, row.offsetWidth - box.clientWidth);
        q(el, '.pin').style.height = (box.clientHeight + el._travel) + 'px';
      },
      update: function (el, box) {
        var pin = q(el, '.pin'), tr = el._travel || 1;
        var p = clamp((box.scrollTop - pin.offsetTop) / tr, 0, 1);
        q(el, '.row').style.transform = 'translateX(' + (-p * tr).toFixed(1) + 'px)';
        var k = Math.round(p * 4);
        qa(el, '.dots i').forEach(function (d, i) { d.classList.toggle('on', i === k); });
      },
      speed: 1.6
    }),
    scrollItem({
      ko: '스케일 인', en: 'Scale in on scroll',
      desc: '스크롤로 화면 가운데에 다가올수록 이미지가 작게 시작해 꽉 차게 커지는 효과예요. 작품이나 제품 사진을 하나씩 보여줄 때 써요.',
      prompt: '스크롤로 이미지가 화면 가운데로 올라올수록 작게 시작해 원래 크기로 커지는 스케일 인 효과를 만들어줘. 이미지 중심이 화면 아래 끝에서 가운데까지 오는 동안 진행률 0→1에 맞춰 scale 0.78→1, 모서리 28px→12px, opacity 0.35→1로 바꿔줘. 위치 계산은 변형되지 않는 부모 요소 기준으로 하고 requestAnimationFrame으로 transform만 바꿔 버벅이지 않게 해줘. prefers-reduced-motion이면 처음부터 원래 크기로 보여줘.',
      html: '<div class="ttl">작업 갤러리<small>내려서 하나씩 확인해 보세요</small></div>' +
        [1, 0, 2, 3].map(function (c, i) { return '<div class="fg"><div class="im c' + c + '"><b>Project 0' + (i + 1) + '</b></div></div>'; }).join('') +
        '<div style="height:40px"></div>',
      css: '$ .fg{margin:0 14px 14px;height:130px}' +
        '$ .im{height:100%;border-radius:28px;display:flex;align-items:flex-end;padding:12px 14px;color:#fff;transform:scale(.78);opacity:.35;will-change:transform}' +
        '$ .im b{font-size:13px;font-weight:800}',
      update: function (el, box) {
        var h = box.clientHeight;
        qa(el, '.fg').forEach(function (f) {
          var c = topIn(box, f) + f.offsetHeight / 2;
          var p = clamp((h - c) / (h * .5), 0, 1);
          var im = f.firstChild;
          im.style.transform = 'scale(' + (.78 + .22 * p).toFixed(3) + ')';
          im.style.borderRadius = (28 - 16 * p).toFixed(1) + 'px';
          im.style.opacity = (.35 + .65 * p).toFixed(3);
        });
      }
    }),
    scrollItem({
      ko: '텍스트 리빌', en: 'Text reveal on scroll',
      desc: '스크롤을 내릴수록 흐린 문장이 한 단어씩 진하게 켜지는 효과예요. 브랜드 메시지를 천천히 곱씹게 하고 싶을 때 써요.',
      prompt: '긴 문장을 화면에 고정해 두고, 스크롤을 내릴수록 단어가 하나씩 진하게 켜지는 텍스트 리빌을 만들어줘. 단어를 span으로 나눠 기본 opacity 0.15로 두고, 섹션(높이 300vh, 안쪽 position: sticky) 진행률에 따라 앞 단어부터 opacity 1로 바꿔줘. 단어 하나가 켜지는 데 스크롤 한 칸 분량을 쓰고 그 사이는 선형으로 이어지게 해줘. 원문은 aria-label로 넣어 스크린리더가 한 번에 읽게 해줘.',
      html: '<div class="sec"><div class="stk"><p>' +
        '스크롤을 내리면 문장이 한 단어씩 또렷하게 켜지면서 천천히 읽혀요. 중요한 메시지에 오래 머물게 만들어요.'.split(' ').map(function (w) { return '<span>' + w + '</span>'; }).join(' ') +
        '</p></div></div><div class="ttl">다 읽었어요<small>다시 올려 보세요</small></div>' + para(5),
      css: '$ .sec{height:620px}' +
        '$ .stk{position:sticky;top:0;height:190px;display:flex;align-items:center;padding:0 18px}' +
        '$ .stk p{margin:0;font-size:18px;font-weight:800;line-height:1.5;letter-spacing:-.03em}' +
        '$ .stk span{opacity:.15;transition:opacity .1s linear}',
      update: function (el, box) {
        var sec = q(el, '.sec'), ws = qa(el, '.stk span');
        var p = clamp(box.scrollTop / (sec.offsetHeight - box.clientHeight), 0, 1);
        var lit = p * (ws.length + .5);
        ws.forEach(function (w, i) { w.style.opacity = (.15 + .85 * clamp(lit - i, 0, 1)).toFixed(3); });
      },
      speed: 1.3
    }),
    scrollItem({
      ko: '스태거', en: 'Stagger on scroll',
      desc: '스크롤로 들어온 요소들이 한꺼번에가 아니라 차례로 하나씩 나타나는 효과예요. 카드 그리드나 기능 목록에 리듬을 줄 때 써요.',
      prompt: '스크롤로 타일 줄이 화면에 들어오면 줄 안의 타일이 왼쪽부터 차례로 나타나는 스크롤 스태거를 만들어줘. 줄 단위로 IntersectionObserver(threshold 0.2)를 걸고, 타일은 opacity 0→1, translateY 20px→0, scale 0.9→1을 500ms cubic-bezier(.2, .8, .2, 1)로 움직이되 90ms씩 늦게 시작해줘. 한 줄에서 지연은 최대 3칸까지만 쌓이게 하고, prefers-reduced-motion이면 바로 보이게 해줘.',
      html: '<div class="ttl">카테고리<small>줄마다 차례로 나타나요</small></div>' +
        [0, 1, 2, 3, 4].map(function (g) {
          return '<div class="g">' + [0, 1, 2].map(function (i) { return '<i class="c' + ((g + i) % 4) + '" style="--i:' + i + '"></i>'; }).join('') + '</div>';
        }).join('') + '<div style="height:20px"></div>',
      css: '$ .g{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:0 12px;margin-bottom:8px}' +
        '$ .g i{height:64px;border-radius:12px;opacity:0;transform:translateY(20px) scale(.9);transition:opacity .25s,transform .25s}' +
        '$ .g.in i{opacity:1;transform:none;transition:opacity .5s cubic-bezier(.2,.8,.2,1),transform .5s cubic-bezier(.2,.8,.2,1);transition-delay:calc(var(--i) * 90ms)}',
      update: function (el, box) {
        var h = box.clientHeight;
        qa(el, '.g').forEach(function (g) { g.classList.toggle('in', topIn(box, g) < h - 16); });
      },
      speed: .9
    }),
    scrollItem({
      ko: '진행 바', en: 'Scroll progress bar',
      desc: '글을 얼마나 읽었는지 화면 위 얇은 막대가 차오르며 알려줘요. 블로그나 긴 문서에서 남은 분량을 보여줄 때 써요.',
      prompt: '긴 글 상단에 읽은 만큼 차오르는 스크롤 진행 바를 만들어줘. 화면 맨 위에 높이 4px 바를 고정하고, 진행률 = scrollTop ÷ (scrollHeight − clientHeight)로 계산해 브랜드 메인 색 채움을 transform: scaleX(진행률)로 늘려줘. 오른쪽 아래에는 42%처럼 작은 퍼센트 칩을 띄우고, 글이 화면보다 짧으면 바를 숨겨줘. role="progressbar"와 aria-valuenow도 함께 갱신해줘.',
      over: '<div class="pb" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div><div class="pc">0%</div>',
      html: '<div class="ttl">좋은 프롬프트 쓰는 법<small>5분 읽기 · 에디터 노트</small></div>' + para(34),
      css: '$ .pb{position:absolute;left:0;right:0;top:0;height:4px;background:var(--bg);z-index:3}' +
        '$ .pb i{display:block;height:100%;background:var(--blue);transform:scaleX(0);transform-origin:0 50%}' +
        '$ .pc{position:absolute;right:10px;bottom:10px;z-index:3;background:var(--ink);color:#fff;font-size:10.5px;font-weight:800;padding:4px 8px;border-radius:99px;font-variant-numeric:tabular-nums}',
      update: function (el, box) {
        var max = box.scrollHeight - box.clientHeight, p = max > 0 ? clamp(box.scrollTop / max, 0, 1) : 0;
        q(el, '.pb i').style.transform = 'scaleX(' + p.toFixed(4) + ')';
        q(el, '.pc').textContent = Math.round(p * 100) + '%';
        q(el, '.pb').setAttribute('aria-valuenow', Math.round(p * 100));
      },
      speed: 1.4
    }),
    scrollItem({
      ko: '무한 스크롤', en: 'Infinite scroll',
      desc: '목록 끝에 닿으면 다음 내용이 자동으로 이어 붙는 방식이에요. SNS 피드나 상품 목록처럼 끝없이 둘러보는 화면에 써요.',
      prompt: '피드 목록 끝에 다다르면 다음 항목을 자동으로 불러오는 무한 스크롤을 만들어줘. 목록 맨 아래에 감시용 요소를 두고 IntersectionObserver(rootMargin "0px 0px 200px 0px")로 끝에서 200px 전에 다음 20개를 요청해줘. 불러오는 동안 하단에 16px 회전 스피너와 불러오는 중 문구를 보여주고 중복 요청은 막아줘. 더 없으면 모두 봤어요를 표시하고, 실패하면 다시 시도 버튼을 보여줘.',
      html: '<div class="ttl">추천 피드</div><div class="lst"></div><div class="ld"><i></i><span>불러오는 중</span></div>',
      css: '$ .r{display:flex;align-items:center;gap:10px;padding:8px 14px}' +
        '$ .r.nw{animation:KF-in .45s cubic-bezier(.2,.8,.2,1) both}' +
        '$ .r i{width:30px;height:30px;border-radius:9px;flex:none}' +
        '$ .r p{margin:0;flex:1;display:flex;flex-direction:column;gap:6px}' +
        '$ .r b,$ .r s{display:block;height:7px;border-radius:4px;background:#d5d8dc}$ .r s{background:var(--line);width:50%}' +
        '$ .r em{font-style:normal;font-size:10px;color:var(--sub2);font-weight:700;font-variant-numeric:tabular-nums}' +
        '$ .ld{height:44px;display:flex;align-items:center;justify-content:center;gap:7px;font-size:11px;font-weight:700;color:var(--sub);opacity:0;transition:opacity .2s}' +
        '$ .ld.on,$ .ld.end{opacity:1}' +
        '$ .ld i{width:16px;height:16px;border-radius:50%;border:2px solid var(--line);border-top-color:var(--blue);animation:KF-sp .7s linear infinite}' +
        '$ .ld.end i{display:none}' +
        '@keyframes KF-sp{to{transform:rotate(360deg)}}' +
        '@keyframes KF-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}',
      setup: function (el) {
        el._add = function (k, anim) {
          var lst = q(el, '.lst'), h = '';
          for (var i = 0; i < k; i++) {
            var n = ++el._n;
            h += '<div class="r' + (anim ? ' nw' : '') + '" style="animation-delay:' + i * 50 + 'ms"><i class="c' + (n % 4) + '"></i><p><b style="width:' + (55 + (n * 37) % 35) + '%"></b><s></s></p><em>#' + n + '</em></div>';
          }
          lst.insertAdjacentHTML('beforeend', h);
        };
        el._n = 0;
        el._add(6);
      },
      update: function (el, box) {
        if (el._loading || el._n >= 36) return;
        if (box.scrollTop + box.clientHeight < box.scrollHeight - 30) return;
        var ld = q(el, '.ld');
        el._loading = true;
        ld.classList.add('on');
        later(el, function () {
          el._loading = false;
          ld.classList.remove('on');
          el._add(6, true);
          if (el._n >= 36) { ld.classList.add('end'); q(el, '.ld span').textContent = '모두 봤어요'; }
        }, 800);
      },
      reset: function (el) {
        el._loading = false;
        el._n = 0;
        q(el, '.lst').innerHTML = '';
        el._add(6);
        var ld = q(el, '.ld');
        ld.classList.remove('on', 'end');
        q(el, '.ld span').textContent = '불러오는 중';
      },
      speed: 1.4
    })
  ]));

  /* =========================================================
     5) 제스처 (gesture) — 마우스로 터치 흉내
     .fg = 내 손가락 위치 표시, .gh = 마우스만 올렸을 때 시범을 보여주는 손가락
     ========================================================= */
  var GS = PHONE +
    '$ .ph{cursor:none;touch-action:none}' +
    '$ .fg,$ .gh{position:absolute;left:0;top:0;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;pointer-events:none;opacity:0;z-index:25;transition:opacity .18s,transform .12s,background .12s}' +
    '$ .fg{background:rgba(80,180,255,.18);border:2px solid rgba(80,180,255,.6)}' +
    '$ .gh{background:rgba(255,255,255,.6);border:2px solid rgba(0,0,0,.32);box-shadow:0 2px 8px rgba(0,0,0,.15)}' +
    '$ .fg.on,$ .gh.on{opacity:1}' +
    '$ .fg.pr,$ .gh.pr{transform:scale(.78)}' +
    '$ .fg.pr{background:rgba(80,180,255,.38)}' +
    '$ .gh.pr{background:rgba(0,0,0,.16)}';

  function finger(el, ph) {
    var fg = document.createElement('i');
    fg.className = 'fg';
    el.appendChild(fg);
    var put = function (e) {
      var r = el.getBoundingClientRect();
      fg.style.left = (e.clientX - r.left) + 'px';
      fg.style.top = (e.clientY - r.top) + 'px';
    };
    ph.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { put(e); fg.classList.add('on'); } });
    ph.addEventListener('pointermove', put);
    ph.addEventListener('pointerleave', function (e) { if (!e.buttons) fg.classList.remove('on', 'pr'); });
    // 캡처 단계: 자식 핸들러보다 먼저 시범 재생을 멈춤
    ph.addEventListener('pointerdown', function (e) {
      put(e);
      fg.classList.add('on', 'pr');
      el._used = true;
      stopAll(el);
      ghOff(el);
    }, true);
    var up = function (e) { fg.classList.remove('pr'); if (e.pointerType !== 'mouse') fg.classList.remove('on'); };
    ph.addEventListener('pointerup', up);
    ph.addEventListener('pointercancel', up);
  }
  function ghAt(el, x, y, st) {
    var g = q(el, '.gh');
    if (!g) { g = document.createElement('i'); g.className = 'gh'; el.appendChild(g); }
    g.style.left = x + 'px'; g.style.top = y + 'px';
    g.classList.add('on');
    g.classList.toggle('pr', st === 'pr');
  }
  function ghOff(el) { var g = q(el, '.gh'); if (g) g.classList.remove('on', 'pr'); }

  function gItem(o) {
    return {
      ko: o.ko, en: o.en, hint: o.hint || 'drag', desc: o.desc, prompt: o.prompt, html: o.html,
      css: GS + o.css,
      init: function (el) {
        var ph = q(el, '.ph');
        if (!o.noFinger) finger(el, ph);
        o.setup(el, ph);
      },
      enter: function (el) {
        el._used = false;
        if (o.auto) loop(el, function () { if (!el._used) o.auto(el); }, o.period || 2600, 500);
      },
      leave: function (el) { stopAll(el); ghOff(el); if (o.reset) o.reset(el); }
    };
  }
  // 드래그 공통: 시작/이동/끝 + 마지막 속도(px/ms)
  function dragOn(node, h) {
    var on = false, x0, y0, lx, ly, lt, vx = 0, vy = 0;
    node.addEventListener('pointerdown', function (e) {
      if (h.can && !h.can(e)) return;
      on = true;
      try { node.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
      x0 = lx = e.clientX; y0 = ly = e.clientY; lt = performance.now(); vx = vy = 0;
      if (h.start) h.start(e);
    });
    node.addEventListener('pointermove', function (e) {
      if (!on) return;
      var now = performance.now(), dt = now - lt;
      if (dt > 0) { vx = (e.clientX - lx) / dt; vy = (e.clientY - ly) / dt; }
      lx = e.clientX; ly = e.clientY; lt = now;
      if (h.move) h.move(e.clientX - x0, e.clientY - y0, e);
    });
    var end = function (e) {
      if (!on) return;
      on = false;
      if (performance.now() - lt > 80) vx = vy = 0;
      if (h.end) h.end(e.clientX - x0, e.clientY - y0, vx, vy, e);
    };
    node.addEventListener('pointerup', end);
    node.addEventListener('pointercancel', end);
  }

  /* --- 1 탭 --- */
  function ripple(el, tp, x, y) {
    var w = tp.offsetWidth, h = tp.offsetHeight;
    var r = Math.sqrt(Math.pow(Math.max(x, w - x), 2) + Math.pow(Math.max(y, h - y), 2));
    var s = document.createElement('span');
    s.className = 'rp';
    s.style.cssText = 'left:' + (x - r) + 'px;top:' + (y - r) + 'px;width:' + 2 * r + 'px;height:' + 2 * r + 'px';
    tp.appendChild(s);
    setTimeout(function () { s.remove(); }, 650);
    el._n = (el._n || 0) + 1;
    q(el, '.cnt').textContent = el._n + '번 탭';
  }
  /* --- 2 길게 누르기 --- */
  function lpCancel(el) { clearTimeout(el._hold); q(el, '.rg').classList.remove('go'); }
  function lpClose(el) {
    q(el, '.mn').classList.remove('on');
    el.classList.remove('mo');
    qa(el, '.pt').forEach(function (p) { p.classList.remove('lift'); });
  }
  function lpOpen(el, pt) {
    var ph = q(el, '.ph'), mn = q(el, '.mn');
    pt.classList.add('lift');
    el.classList.add('mo');
    var top = pt.offsetTop + pt.offsetHeight + 6;
    if (top + 88 > ph.clientHeight) top = pt.offsetTop - 90;
    mn.style.top = top + 'px';
    mn.style.left = clamp(pt.offsetLeft + pt.offsetWidth / 2 - 46, 6, ph.clientWidth - 98) + 'px';
    mn.classList.add('on');
  }
  function lpHold(el, pt, x, y) {
    lpCancel(el); lpClose(el);
    var rg = q(el, '.rg');
    rg.style.left = x + 'px'; rg.style.top = y + 'px';
    void rg.offsetWidth;
    rg.classList.add('go');
    el._hold = setTimeout(function () { rg.classList.remove('go'); lpOpen(el, pt); }, 500);
  }
  /* --- 3 스와이프 --- */
  function swSet(el, dx, anim) {
    var tr = q(el, '.tr'), W = q(el, '.vp').clientWidth;
    tr.classList.toggle('dr', !anim);
    tr.style.transform = 'translateX(' + (-el._i * W + dx) + 'px)';
  }
  function swGo(el, i) {
    el._i = clamp(i, 0, 2);
    swSet(el, 0, true);
    qa(el, '.dots i').forEach(function (d, k) { d.classList.toggle('on', k === el._i); });
  }
  function swRub(el, dx) { return (el._i === 0 && dx > 0) || (el._i === 2 && dx < 0) ? dx * .35 : dx; }
  function swEnd(el, dx, v) {
    var n = el._i;
    if (dx < -40 || v < -.3) n++;
    else if (dx > 40 || v > .3) n--;
    swGo(el, n);
  }
  /* --- 4 밀어서 삭제 --- */
  var MAILS = [['하루마켓', '이번 주 신상품 소식이 도착했어요'], ['디자인팀', '금요일 리뷰 자료 공유드려요'], ['택배', '오늘 18시 전에 도착 예정'], ['하루마켓', '주문하신 상품이 출고됐어요'], ['캘린더', '내일 오전 10시 회의']];
  function sdFill(el) {
    var lst = q(el, '.lst');
    el._m = el._m || 0;
    lst.innerHTML = '';
    for (var i = 0; i < 3; i++) sdAdd(el);
  }
  function sdAdd(el) {
    var m = MAILS[el._m++ % MAILS.length];
    var rw = document.createElement('div');
    rw.className = 'rw';
    rw.innerHTML = '<div class="del">삭제</div><div class="fr"><i class="c' + (el._m % 4) + '"></i><p><b>' + m[0] + '</b><s>' + m[1] + '</s></p></div>';
    q(el, '.lst').appendChild(rw);
    var fr = q(rw, '.fr');
    rw._x = 0;
    dragOn(fr, {
      start: function () {
        qa(el, '.rw').forEach(function (o) { if (o !== rw) sdPut(o, 0, true); });
        fr.classList.add('dr');
      },
      move: function (dx) {
        var x = rw._x + dx;
        if (x > 0) x = x * .2;
        sdPut(rw, Math.max(x, -200), false, true);
      },
      end: function (dx, dy, vx) {
        fr.classList.remove('dr');
        var x = rw._x + dx;
        if (Math.abs(dx) < 4 && rw._x < 0) return sdPut(rw, 0, true);
        if (x < -140) sdKill(el, rw);
        else if (x < -40 || vx < -.4) sdPut(rw, -64, true);
        else sdPut(rw, 0, true);
      }
    });
    q(rw, '.del').addEventListener('click', function () { sdKill(el, rw); });
  }
  function sdPut(rw, x, anim, temp) {
    var fr = q(rw, '.fr');
    fr.classList.toggle('dr', !anim);
    fr.style.transform = 'translateX(' + x + 'px)';
    if (!temp) rw._x = x;
  }
  function sdKill(el, rw) {
    if (rw._dead) return;
    rw._dead = true;
    sdPut(rw, -rw.offsetWidth, true);
    setTimeout(function () { rw.classList.add('gone'); }, 180);
    setTimeout(function () {
      rw.remove();
      if (el.isConnected && qa(el, '.rw').length < 3) sdAdd(el);
    }, 520);
  }
  /* --- 5 드래그 정렬 --- */
  var STEP = 36;
  function roLay(el) {
    el._ord.forEach(function (id, p) {
      if (id === el._drag) return;
      el._its[id].style.transform = 'translateY(' + p * STEP + 'px)';
    });
  }
  function roStart(el, id) { if (el._drag != null) roEnd(el); el._drag = id; el._p0 = el._ord.indexOf(id); el._its[id].classList.add('lift'); }
  function roMove(el, dy) {
    var id = el._drag;
    if (id == null) return;
    var y = clamp(el._p0 * STEP + dy, -6, 3 * STEP + 6);
    el._its[id].style.transform = 'translateY(' + y + 'px) scale(1.03)';
    var np = clamp(Math.round(y / STEP), 0, 3), cp = el._ord.indexOf(id);
    if (np !== cp) { el._ord.splice(cp, 1); el._ord.splice(np, 0, id); roLay(el); }
  }
  function roEnd(el) {
    var id = el._drag;
    if (id == null) return;
    el._its[id].classList.remove('lift');
    el._drag = null;
    roLay(el);
  }
  /* --- 6 핀치 --- */
  function pzSet(el, s) {
    el._s = clamp(s, 1, 3);
    q(el, '.zm').style.transform = 'scale(' + el._s.toFixed(3) + ')';
    q(el, '.zv').textContent = el._s.toFixed(1) + 'x';
  }
  /* --- 7 두 번 탭 --- */
  function dtLike(el, x, y) {
    var pic = q(el, '.pic');
    var h = document.createElement('div');
    h.className = 'bh';
    h.style.left = x + 'px'; h.style.top = y + 'px';
    h.innerHTML = '<svg viewBox="0 0 24 24">' + HEART + '</svg><i class="ring"></i>';
    pic.appendChild(h);
    setTimeout(function () { h.remove(); }, 950);
    var act = q(el, '.act');
    act.classList.add('on');
    retrig(act, 'bump');
    q(el, '.lc').textContent = '129';
  }
  /* --- 8 당겨서 새로고침 --- */
  function prPull(el, dy) {
    if (el._busy) return;
    var d = Math.min(90, Math.max(0, dy) * .55);
    el._d = d;
    var lst = q(el, '.lst'), ind = q(el, '.ind'), k = Math.min(1, d / 56);
    lst.classList.add('dr');
    lst.style.transform = 'translateY(' + d + 'px)';
    ind.style.opacity = Math.min(1, d / 28);
    q(el, '.ind circle').style.strokeDashoffset = (50.3 * (1 - k * .85)).toFixed(1);
    q(el, '.ind svg').style.transform = 'rotate(' + (d * 5) + 'deg)';
    ind.classList.toggle('ready', d >= 56);
    q(el, '.ind span').textContent = d >= 56 ? '놓으면 새로고침' : '당겨서 새로고침';
  }
  function prRelease(el) {
    if (el._busy) return;
    var lst = q(el, '.lst'), ind = q(el, '.ind');
    lst.classList.remove('dr');
    if (el._d >= 56) {
      el._busy = true;
      lst.style.transform = 'translateY(44px)';
      ind.classList.add('spin');
      q(el, '.ind span').textContent = '새로 불러오는 중';
      el._pt = setTimeout(function () {
        var rows = q(el, '.rows');
        el._k = (el._k || 0) + 1;
        rows.insertAdjacentHTML('afterbegin', '<div class="row nw"><i class="th c' + (el._k % 4) + '"></i><p><b></b><s></s></p></div>');
        if (rows.children.length > 4) rows.lastChild.remove();
        lst.style.transform = '';
        ind.classList.remove('spin', 'ready');
        ind.style.opacity = 0;
        el._busy = false;
      }, 1000);
    } else {
      lst.style.transform = '';
      ind.style.opacity = 0;
    }
    el._d = 0;
  }
  /* --- 9 가장자리 스와이프 --- */
  function esSet(el, x, anim) {
    var a = q(el, '.a'), b = q(el, '.b'), W = q(el, '.ph').clientWidth, k = clamp(x / W, 0, 1);
    a.classList.toggle('dr', !anim); b.classList.toggle('dr', !anim);
    b.style.transform = 'translateX(' + x + 'px)';
    a.style.transform = 'translateX(' + (-30 * (1 - k)).toFixed(2) + '%)';
    q(el, '.shade').style.opacity = (1 - k).toFixed(3);
  }
  function esBack(el) { esSet(el, q(el, '.ph').clientWidth + 12, true); el._shown = false; el.classList.add('back'); }
  function esPush(el) { esSet(el, 0, true); el._shown = true; el.classList.remove('back'); }

  UX.items('gesture', prep('gesture', [
    gItem({
      ko: '탭', en: 'Tap', hint: 'click',
      desc: '손가락으로 짧게 누르는 가장 기본 제스처예요. 누른 자리에서 물결이 퍼져 눌렸다는 걸 바로 알려줘요.',
      prompt: '버튼과 목록 항목을 누른 지점에서 물결이 퍼지는 탭 피드백(ripple)을 만들어줘. pointerdown 위치를 중심으로 원이 scale 0→1로 퍼지며 opacity 0.3→0으로 550ms cubic-bezier(.2, .8, .2, 1) 동안 사라지게 하고, 원 지름은 요소의 가장 먼 모서리까지 닿도록 계산해줘. 누르는 동안 요소는 scale 0.97로 살짝 눌리게 하고, 터치 영역은 최소 44×44px로 잡아줘.',
      html: '<div class="ph"><div class="bar"><b>탭</b><em class="cnt">눌러 보세요</em></div>' +
        '<div class="tp big">결제하기</div>' +
        '<div class="tp row li"><i class="th c1"></i><p><b></b><s></s></p></div>' +
        '<div class="tp row li"><i class="th c2"></i><p><b></b><s></s></p></div></div>',
      css: '$ .bar em{margin-left:auto;font-style:normal;font-size:10.5px;color:var(--blue);font-weight:700}' +
        '$ .tp{position:relative;overflow:hidden;margin:0 10px 6px;border-radius:12px;transition:transform .15s}' +
        '$ .tp.dn{transform:scale(.97)}' +
        '$ .big{height:46px;background:var(--blue);color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;margin-bottom:8px}' +
        '$ .li{padding:6px;background:var(--bg)}' +
        '$ .rp{position:absolute;border-radius:50%;background:rgba(80,180,255,.3);pointer-events:none;transform:scale(0);animation:KF-rp .55s cubic-bezier(.2,.8,.2,1) forwards}' +
        '$ .big .rp{background:rgba(255,255,255,.5)}' +
        '@keyframes KF-rp{from{transform:scale(0);opacity:1}to{transform:scale(1);opacity:0}}',
      setup: function (el, ph) {
        qa(ph, '.tp').forEach(function (tp) {
          tp.addEventListener('pointerdown', function (e) {
            var b = tp.getBoundingClientRect();
            ripple(el, tp, e.clientX - b.left, e.clientY - b.top);
            tp.classList.add('dn');
          });
          ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (t) { tp.addEventListener(t, function () { tp.classList.remove('dn'); }); });
        });
      },
      auto: function (el) {
        var tp = q(el, '.big'), c = center(el, tp);
        ghAt(el, c.x + 10, c.y + 4, 'on');
        later(el, function () { ghAt(el, c.x + 10, c.y + 4, 'pr'); tp.classList.add('dn'); ripple(el, tp, tp.offsetWidth / 2 + 10, tp.offsetHeight / 2 + 4); }, 250);
        later(el, function () { ghAt(el, c.x + 10, c.y + 4, 'on'); tp.classList.remove('dn'); }, 420);
        later(el, function () { ghOff(el); }, 900);
      },
      period: 1600,
      reset: function (el) { el._n = 0; q(el, '.cnt').textContent = '눌러 보세요'; }
    }),
    gItem({
      ko: '길게 누르기', en: 'Long press', hint: 'click',
      desc: '손가락을 떼지 않고 잠시 누르고 있으면 숨은 메뉴가 나타나는 제스처예요. 복사, 삭제 같은 부가 기능을 꺼낼 때 써요.',
      prompt: '사진을 0.5초 이상 길게 누르면 컨텍스트 메뉴가 뜨는 길게 누르기(long press) 제스처를 만들어줘. 누르는 동안 손가락 주변에 지름 44px 링이 500ms 동안 선형으로 차오르고, 다 차면 사진이 scale 1.05로 떠오르며 복사·공유·삭제 메뉴가 사진 아래에 나타나게 해줘. 500ms 전에 손을 떼거나 10px 이상 움직이면 취소하고, 키보드에서는 Shift+F10이나 메뉴 키로 같은 메뉴를 열 수 있게 해줘.',
      html: '<div class="ph"><div class="bar"><b>사진</b></div><div class="gp"><i class="pt c0"></i><i class="pt c3"></i><i class="pt c2"></i><i class="pt c1"></i></div>' +
        '<div class="scrim"></div><div class="mn"><span>복사</span><span>공유</span><span class="rd">삭제</span></div></div>' +
        '<svg class="rg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20"/></svg>',
      css: '$ .gp{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:0 10px}' +
        '$ .pt{display:block;height:58px;border-radius:10px;position:relative;transition:transform .25s cubic-bezier(.2,.8,.2,1),box-shadow .25s}' +
        '$ .pt.lift{transform:scale(1.05);box-shadow:0 8px 20px rgba(0,0,0,.2);z-index:3}' +
        '$ .scrim{position:absolute;inset:0;background:rgba(0,0,0,.28);opacity:0;transition:opacity .2s;pointer-events:none;z-index:2}' +
        '$.mo .scrim{opacity:1}' +
        '$ .mn{position:absolute;z-index:5;width:92px;background:#fff;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.18);padding:4px;opacity:0;transform:scale(.9);transform-origin:50% 0;pointer-events:none;transition:opacity .16s,transform .22s cubic-bezier(.2,.8,.2,1)}' +
        '$ .mn.on{opacity:1;transform:none;pointer-events:auto}' +
        '$ .mn span{display:block;padding:6px 8px;font-size:11.5px;font-weight:700;border-radius:8px}' +
        '$ .mn span:hover{background:var(--bg)}' +
        '$ .mn .rd{color:var(--red)}' +
        '$ .rg{position:absolute;left:0;top:0;width:48px;height:48px;margin:-24px 0 0 -24px;pointer-events:none;opacity:0;z-index:24;transform:rotate(-90deg)}' +
        '$ .rg circle{fill:none;stroke:var(--blue);stroke-width:4;stroke-linecap:round;stroke-dasharray:125.7;stroke-dashoffset:125.7}' +
        '$ .rg.go{opacity:1}' +
        '$ .rg.go circle{stroke-dashoffset:0;transition:stroke-dashoffset .5s linear}',
      setup: function (el, ph) {
        var sx, sy;
        qa(ph, '.pt').forEach(function (pt) {
          pt.addEventListener('pointerdown', function (e) {
            if (q(el, '.mn.on')) return;
            var r = el.getBoundingClientRect();
            sx = e.clientX; sy = e.clientY;
            lpHold(el, pt, e.clientX - r.left, e.clientY - r.top);
          });
          pt.addEventListener('pointermove', function (e) {
            if (Math.abs(e.clientX - sx) > 10 || Math.abs(e.clientY - sy) > 10) lpCancel(el);
          });
          pt.addEventListener('pointerup', function () { lpCancel(el); });
          pt.addEventListener('pointerleave', function () { lpCancel(el); });
        });
        ph.addEventListener('pointerdown', function (e) {
          if (q(el, '.mn.on') && !e.target.closest('.mn')) lpClose(el);
        }, true);
        qa(ph, '.mn span').forEach(function (s) { s.addEventListener('click', function () { lpClose(el); }); });
      },
      auto: function (el) {
        var pt = q(el, '.pt'), c = center(el, pt);
        ghAt(el, c.x, c.y, 'on');
        later(el, function () { ghAt(el, c.x, c.y, 'pr'); lpHold(el, pt, c.x, c.y); }, 250);
        later(el, function () { ghAt(el, c.x, c.y, 'on'); }, 1300);
        later(el, function () { ghOff(el); }, 1500);
        later(el, function () { lpClose(el); }, 2500);
      },
      period: 3200,
      reset: function (el) { lpCancel(el); lpClose(el); }
    }),
    gItem({
      ko: '스와이프', en: 'Swipe',
      desc: '손가락으로 옆으로 밀어 다음 카드로 넘기는 제스처예요. 배너, 사진 넘기기처럼 같은 크기의 콘텐츠를 볼 때 써요.',
      prompt: '카드 이미지를 좌우로 밀어 넘기는 스와이프 캐러셀을 만들어줘. 드래그하는 동안 카드가 손가락을 그대로 따라오고, 손을 뗄 때 이동 거리가 40px 이상이거나 속도가 0.3px/ms를 넘으면 다음·이전 카드로, 아니면 제자리로 350ms cubic-bezier(.2, .8, .2, 1)로 붙게 해줘. 처음과 마지막 카드에서는 35%만 따라오는 고무줄 저항을 주고, 아래 점 인디케이터와 좌우 화살표 키도 지원해줘.',
      html: '<div class="ph"><div class="bar"><b>추천</b></div><div class="vp"><div class="tr">' +
        '<div class="sl c0"><em>01</em><b>여름 특가</b></div><div class="sl c1"><em>02</em><b>새로 나온 기능</b></div><div class="sl c2"><em>03</em><b>친구 초대 혜택</b></div>' +
        '</div></div><div class="dots"><i class="on"></i><i></i><i></i></div><div class="ps"><s></s><s></s></div></div>',
      css: '$ .vp{margin:0 10px;height:100px;border-radius:12px;overflow:hidden}' +
        '$ .tr{display:flex;height:100%;transition:transform .35s cubic-bezier(.2,.8,.2,1)}' +
        '$ .tr.dr{transition:none}' +
        '$ .sl{flex:none;width:100%;height:100%;padding:10px 12px;color:#fff;display:flex;flex-direction:column;justify-content:space-between}' +
        '$ .sl em{font-style:normal;font-size:10px;font-weight:800;opacity:.85}$ .sl b{font-size:14px;font-weight:800}' +
        '$ .dots{display:flex;justify-content:center;gap:4px;margin:9px 0}' +
        '$ .dots i{width:6px;height:6px;border-radius:3px;background:var(--line);transition:width .25s,background .25s}' +
        '$ .dots i.on{width:14px;background:var(--blue)}' +
        '$ .ps{padding:0 10px;display:flex;flex-direction:column;gap:6px}' +
        '$ .ps s{display:block;height:6px;border-radius:3px;background:var(--line)}$ .ps s+s{width:60%}',
      setup: function (el, ph) {
        el._i = 0;
        var vp = q(el, '.vp');
        dragOn(vp, {
          move: function (dx) { swSet(el, swRub(el, dx), false); },
          end: function (dx, dy, vx) { swEnd(el, dx, vx); }
        });
      },
      auto: function (el) {
        var vp = q(el, '.vp'), b = relBox(el, vp);
        if (el._i === 2) el._dir = 1;
        if (el._i === 0) el._dir = -1;
        var dir = el._dir || -1, sx = b.x + b.w * (dir < 0 ? .78 : .22), y = b.y + b.h / 2;
        ghAt(el, sx, y, 'on');
        later(el, function () {
          ghAt(el, sx, y, 'pr');
          tween(el, 420, function (e) {
            var dx = dir * b.w * .5 * e;
            ghAt(el, sx + dx, y, 'pr');
            swSet(el, dx, false);
          }, function () {
            swEnd(el, dir * b.w * .5, 0);
            ghAt(el, sx + dir * b.w * .5, y, 'on');
            later(el, function () { ghOff(el); }, 250);
          }, function (t) { return t; });
        }, 200);
      },
      period: 2000,
      reset: function (el) { swGo(el, 0); }
    }),
    gItem({
      ko: '밀어서 삭제', en: 'Swipe to delete',
      desc: '목록 한 줄을 왼쪽으로 밀면 숨은 삭제 버튼이 나타나는 제스처예요. 메일, 알림처럼 빨리 정리해야 하는 목록에 써요.',
      prompt: '목록 항목을 왼쪽으로 밀면 뒤에 숨은 빨간 삭제 버튼이 드러나는 밀어서 삭제(swipe to delete)를 만들어줘. 40px 이상 밀고 놓으면 64px 너비의 삭제 버튼이 보이는 상태로 멈추고, 140px 이상 밀면 바로 삭제되며 항목이 왼쪽으로 빠진 뒤 높이가 250ms 동안 0으로 접히게 해줘. 한 번에 하나만 열려 있게 하고, 삭제 직후 되돌리기 토스트를 5초간 보여줘. 스와이프가 어려운 사용자를 위해 항목 메뉴에도 삭제를 넣어줘.',
      html: '<div class="ph"><div class="bar"><b>메일</b><em>왼쪽으로 밀기</em></div><div class="lst"></div></div>',
      css: '$ .bar em{margin-left:auto;font-style:normal;font-size:10px;color:var(--sub);font-weight:600}' +
        '$ .lst{display:flex;flex-direction:column}' +
        '$ .rw{position:relative;height:46px;flex:none;overflow:hidden;transition:height .25s cubic-bezier(.2,.8,.2,1),opacity .25s}' +
        '$ .rw.gone{height:0;opacity:0}' +
        '$ .del{position:absolute;inset:0;background:var(--red);color:#fff;font-size:11.5px;font-weight:800;display:flex;align-items:center;justify-content:flex-end;padding-right:16px}' +
        '$ .fr{position:absolute;inset:0;background:#fff;display:flex;align-items:center;gap:8px;padding:0 10px;border-bottom:1px solid var(--bg);transition:transform .3s cubic-bezier(.2,.8,.2,1)}' +
        '$ .fr.dr{transition:none}' +
        '$ .fr i{width:26px;height:26px;border-radius:50%;flex:none}' +
        '$ .fr p{margin:0;min-width:0;display:flex;flex-direction:column;gap:2px}' +
        '$ .fr b{font-size:11.5px;font-weight:800}' +
        '$ .fr s{text-decoration:none;font-size:10px;color:var(--sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      setup: function (el) { sdFill(el); },
      auto: function (el) {
        var rw = q(el, '.rw');
        if (!rw) return;
        var b = relBox(el, rw), sx = b.x + b.w - 26, y = b.y + b.h / 2;
        ghAt(el, sx, y, 'on');
        later(el, function () {
          ghAt(el, sx, y, 'pr');
          tween(el, 450, function (e) {
            ghAt(el, sx - 80 * e, y, 'pr');
            sdPut(rw, -80 * e, false, true);
          }, function () {
            sdPut(rw, -64, true);
            ghAt(el, sx - 80, y, 'on');
            later(el, function () { ghOff(el); }, 250);
            later(el, function () { sdPut(rw, 0, true); }, 1300);
          });
        }, 200);
      },
      period: 2600,
      reset: function (el) { el._m = 0; sdFill(el); }
    }),
    gItem({
      ko: '드래그', en: 'Drag to reorder',
      desc: '항목을 잡아 끌어서 원하는 자리에 놓아 순서를 바꾸는 제스처예요. 할 일, 즐겨찾기처럼 순서가 중요한 목록에 써요.',
      prompt: '할 일 목록의 항목을 잡아 위아래로 끌어 순서를 바꾸는 드래그 정렬을 만들어줘. 잡은 항목은 scale 1.03과 그림자(0 8px 20px rgba(0,0,0,.14))로 떠오르게 하고, 다른 항목의 중간선을 넘으면 그 항목이 250ms cubic-bezier(.2, .8, .2, 1)로 자리를 비켜주게 해줘. 놓으면 가장 가까운 칸에 붙고, 드래그는 오른쪽 손잡이(⋮⋮)에서 시작되게 해줘. 키보드로는 스페이스로 잡고 화살표로 옮길 수 있게 하고 바뀐 순서를 aria-live로 알려줘.',
      html: '<div class="ph"><div class="bar"><b>오늘 할 일</b></div><div class="lst">' +
        ['커피 사기', '택배 보내기', '엄마께 전화', '저녁 운동'].map(function (t, i) {
          return '<div class="it" data-k="' + i + '"><i class="dot c' + i + '"></i><span>' + t + '</span>' + GRIP + '</div>';
        }).join('') + '</div></div>',
      css: '$ .lst{position:relative;margin:0 10px;height:144px}' +
        '$ .it{position:absolute;left:0;right:0;top:0;height:30px;border-radius:10px;background:var(--bg);display:flex;align-items:center;gap:8px;padding:0 6px 0 10px;font-size:11.5px;font-weight:700;transition:transform .25s cubic-bezier(.2,.8,.2,1),box-shadow .2s,background .2s}' +
        '$ .it .dot{width:8px;height:8px;border-radius:50%;flex:none}' +
        '$ .it svg{margin-left:auto;width:14px;height:14px;color:var(--sub2)}' +
        '$ .it.lift{transition:box-shadow .2s,background .2s;box-shadow:0 8px 20px rgba(0,0,0,.14);background:#fff;z-index:3}',
      setup: function (el) {
        el._its = qa(el, '.it');
        el._ord = [0, 1, 2, 3];
        el._drag = null;
        roLay(el);
        el._its.forEach(function (it, id) {
          dragOn(it, {
            start: function () { roStart(el, id); },
            move: function (dx, dy) { roMove(el, dy); },
            end: function () { roEnd(el); }
          });
        });
      },
      auto: function (el) {
        var id = el._ord[0], it = el._its[id], c = center(el, it);
        ghAt(el, c.x + 40, c.y, 'on');
        later(el, function () {
          ghAt(el, c.x + 40, c.y, 'pr');
          roStart(el, id);
          tween(el, 750, function (e) {
            ghAt(el, c.x + 40, c.y + 72 * e, 'pr');
            roMove(el, 72 * e);
          }, function () {
            roEnd(el);
            ghAt(el, c.x + 40, c.y + 72, 'on');
            later(el, function () { ghOff(el); }, 250);
          }, bez(.4, 0, .2, 1));
        }, 250);
      },
      period: 2600,
      reset: function (el) { roEnd(el); el._ord = [0, 1, 2, 3]; roLay(el); }
    }),
    gItem({
      ko: '핀치', en: 'Pinch to zoom', hint: 'hover', noFinger: true,
      desc: '두 손가락을 벌리거나 모아 화면을 확대·축소하는 제스처예요. 데모에서는 마우스 휠이나 +/− 버튼으로 해 볼 수 있어요.',
      prompt: '사진 뷰어에서 두 손가락을 벌리거나 모아 확대·축소하는 핀치 줌을 만들어줘. 두 터치 포인트 사이 거리 변화 비율만큼 scale을 1~3배 사이로 바꾸고, 확대 중심은 두 손가락의 가운데 지점으로 잡아줘. 데스크톱에서는 Ctrl+휠(트랙패드 핀치)과 +/− 버튼으로 0.5배씩 조절하고, 1배보다 작게 줄이면 손을 놓을 때 200ms 동안 1배로 돌아가게 해줘. 확대 상태에서는 한 손가락으로 이동하고, 두 번 탭하면 원래 크기로 돌아가게 해줘.',
      html: '<div class="ph"><div class="bar"><b>사진</b><span class="zv">1.0x</span></div>' +
        '<div class="vw"><div class="zm"><i class="sun"></i><svg viewBox="0 0 130 104" preserveAspectRatio="none"><path d="M0 104V70L30 46L58 66L92 34L130 62V104Z" fill="#8fd0ff"/><path d="M0 104V84L40 66L80 86L130 70V104Z" fill="#2f9be6"/></svg></div>' +
        '<i class="f1"></i><i class="f2"></i></div>' +
        '<div class="zc"><button type="button" class="mi" aria-label="축소">−</button><button type="button" class="pl" aria-label="확대">+</button></div></div>',
      css: '$ .ph{cursor:zoom-in}' +
        '$ .zv{margin-left:auto;font-size:10.5px;color:var(--blue);font-weight:800;font-variant-numeric:tabular-nums}' +
        '$ .vw{position:relative;margin:0 10px;height:104px;border-radius:12px;overflow:hidden;touch-action:none}' +
        '$ .zm{position:absolute;inset:0;background:linear-gradient(180deg,#cfeaff,#f2f9ff);transition:transform .2s cubic-bezier(.2,.8,.2,1)}' +
        '$ .zm svg{position:absolute;inset:0;width:100%;height:100%}' +
        '$ .sun{position:absolute;left:84px;top:16px;width:18px;height:18px;border-radius:50%;background:#ffd66b}' +
        '$ .f1,$ .f2{position:absolute;left:50%;top:50%;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;background:rgba(255,255,255,.6);border:2px solid rgba(0,0,0,.3);opacity:0;pointer-events:none}' +
        '$ .zc{display:flex;justify-content:center;gap:10px;margin-top:10px}' +
        '$ .zc button{width:28px;height:28px;border-radius:50%;background:var(--bg);font-size:16px;font-weight:700;line-height:28px;cursor:pointer;color:var(--ink)}' +
        '$ .zc button:active{background:var(--line)}' +
        '$.hov:not(.used) .zm{animation:KF-z 2.6s cubic-bezier(.45,0,.25,1) infinite}' +
        '$.hov:not(.used) .f1{animation:KF-a 2.6s cubic-bezier(.45,0,.25,1) infinite}' +
        '$.hov:not(.used) .f2{animation:KF-b 2.6s cubic-bezier(.45,0,.25,1) infinite}' +
        '@keyframes KF-z{0%,12%{transform:scale(1)}55%,72%{transform:scale(1.8)}100%{transform:scale(1)}}' +
        '@keyframes KF-a{0%{opacity:0;transform:translate(-8px,-6px)}10%{opacity:1;transform:translate(-8px,-6px)}55%{opacity:1;transform:translate(-34px,-26px)}65%,100%{opacity:0;transform:translate(-34px,-26px)}}' +
        '@keyframes KF-b{0%{opacity:0;transform:translate(8px,6px)}10%{opacity:1;transform:translate(8px,6px)}55%{opacity:1;transform:translate(34px,26px)}65%,100%{opacity:0;transform:translate(34px,26px)}}',
      setup: function (el, ph) {
        el._s = 1;
        var vw = q(el, '.vw'), use = function () { el.classList.add('used'); };
        vw.addEventListener('wheel', function (e) {
          e.preventDefault();
          use();
          pzSet(el, el._s * Math.exp(-e.deltaY * .0025));
        }, { passive: false });
        q(el, '.pl').addEventListener('click', function () { use(); pzSet(el, el._s + .5); });
        q(el, '.mi').addEventListener('click', function () { use(); pzSet(el, el._s - .5); });
        vw.addEventListener('dblclick', function () { use(); pzSet(el, 1); });
        // 실제 터치 두 손가락
        var pts = {}, d0 = 0, s0 = 1;
        var dist = function () {
          var k = Object.keys(pts);
          if (k.length < 2) return 0;
          var a = pts[k[0]], b = pts[k[1]];
          return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2));
        };
        vw.addEventListener('pointerdown', function (e) {
          if (e.pointerType === 'mouse') return;
          pts[e.pointerId] = { x: e.clientX, y: e.clientY };
          if (Object.keys(pts).length === 2) { use(); d0 = dist(); s0 = el._s; }
        });
        vw.addEventListener('pointermove', function (e) {
          if (!pts[e.pointerId]) return;
          pts[e.pointerId] = { x: e.clientX, y: e.clientY };
          if (d0) pzSet(el, s0 * dist() / d0);
        });
        var up = function (e) { delete pts[e.pointerId]; if (Object.keys(pts).length < 2) d0 = 0; };
        vw.addEventListener('pointerup', up);
        vw.addEventListener('pointercancel', up);
      },
      reset: function (el) { el.classList.remove('used'); pzSet(el, 1); }
    }),
    gItem({
      ko: '두 번 탭', en: 'Double tap', hint: 'click',
      desc: '같은 곳을 빠르게 두 번 누르는 제스처예요. 사진에 좋아요를 누르거나 화면을 확대할 때 써요.',
      prompt: '사진을 빠르게 두 번 탭하면 하트가 터지며 좋아요가 눌리는 더블 탭 제스처를 만들어줘. 두 탭 사이 간격이 300ms 이내, 거리가 30px 이내일 때만 인식하고, 탭한 위치에 56px 하트가 scale 0→1.25→1로 튀어나왔다가 900ms 안에 위로 떠오르며 사라지게 해줘. 동시에 아래 하트 아이콘은 빨강(#f04452)으로 채워지며 살짝 튀게 하고, 이미 좋아요 상태면 취소하지 말고 하트 애니메이션만 다시 보여줘. 하트 버튼으로도 같은 동작을 할 수 있게 해줘.',
      html: '<div class="ph"><div class="bar"><b>피드</b></div><div class="pic"><i class="sun"></i><span class="tip">두 번 탭해 보세요</span></div>' +
        '<div class="act"><svg viewBox="0 0 24 24">' + HEART + '</svg><span>좋아요 <b class="lc">128</b>개</span></div></div>',
      css: '$ .pic{position:relative;margin:0 10px;height:100px;border-radius:12px;overflow:hidden;background:linear-gradient(160deg,#ffd9a8,#ff8a7a 70%,#f2647a)}' +
        '$ .pic .sun{position:absolute;left:22px;top:18px;width:26px;height:26px;border-radius:50%;background:rgba(255,255,255,.75)}' +
        '$ .tip{position:absolute;left:0;right:0;bottom:7px;text-align:center;font-size:10px;font-weight:700;color:rgba(255,255,255,.9)}' +
        '$ .bh{position:absolute;width:0;height:0;pointer-events:none}' +
        '$ .bh svg{position:absolute;left:-28px;top:-28px;width:56px;height:56px;fill:#fff;filter:drop-shadow(0 4px 10px rgba(240,68,82,.5));animation:KF-pop .9s cubic-bezier(.2,.8,.2,1) forwards}' +
        '$ .ring{position:absolute;left:-35px;top:-35px;width:70px;height:70px;border-radius:50%;border:3px solid #fff;animation:KF-ring .6s ease-out forwards}' +
        '@keyframes KF-pop{0%{transform:scale(0) rotate(-12deg);opacity:0}15%{transform:scale(1.25) rotate(0);opacity:1}30%{transform:scale(.95)}45%{transform:scale(1)}75%{transform:translateY(-6px);opacity:1}100%{transform:translateY(-30px) scale(.8);opacity:0}}' +
        '@keyframes KF-ring{from{transform:scale(.3);opacity:.9}to{transform:scale(1.4);opacity:0}}' +
        '$ .act{display:flex;align-items:center;gap:6px;padding:10px 12px;font-size:11.5px;color:var(--ink2);font-weight:600}' +
        '$ .act svg{width:20px;height:20px;fill:none;stroke:var(--ink);stroke-width:2;transition:fill .2s,stroke .2s;cursor:none}' +
        '$ .act.on svg{fill:var(--red);stroke:var(--red)}' +
        '$ .act.bump svg{animation:KF-bump .45s cubic-bezier(.34,1.56,.64,1)}' +
        '@keyframes KF-bump{40%{transform:scale(1.35)}}',
      setup: function (el, ph) {
        var pic = q(el, '.pic'), last = 0, lx = 0, ly = 0;
        pic.addEventListener('pointerup', function (e) {
          var now = performance.now(), b = pic.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top;
          if (now - last < 300 && Math.abs(x - lx) < 30 && Math.abs(y - ly) < 30) { dtLike(el, x, y); last = 0; return; }
          last = now; lx = x; ly = y;
        });
        q(el, '.act svg').addEventListener('pointerdown', function () {
          var act = q(el, '.act');
          if (act.classList.contains('on')) { act.classList.remove('on'); q(el, '.lc').textContent = '128'; }
          else { act.classList.add('on'); retrig(act, 'bump'); q(el, '.lc').textContent = '129'; }
        });
      },
      auto: function (el) {
        var pic = q(el, '.pic'), c = center(el, pic);
        ghAt(el, c.x, c.y, 'on');
        later(el, function () { ghAt(el, c.x, c.y, 'pr'); }, 200);
        later(el, function () { ghAt(el, c.x, c.y, 'on'); }, 280);
        later(el, function () { ghAt(el, c.x, c.y, 'pr'); }, 380);
        later(el, function () { ghAt(el, c.x, c.y, 'on'); dtLike(el, pic.offsetWidth / 2, pic.offsetHeight / 2); }, 460);
        later(el, function () { ghOff(el); }, 900);
      },
      period: 2200,
      reset: function (el) { q(el, '.act').classList.remove('on'); q(el, '.lc').textContent = '128'; }
    }),
    gItem({
      ko: '당겨서 새로고침', en: 'Pull to refresh',
      desc: '목록 맨 위에서 화면을 아래로 끌어내렸다 놓으면 새 내용을 불러오는 제스처예요. 피드, 메일함에서 최신 내용을 볼 때 써요.',
      prompt: '목록 맨 위에서 아래로 당기면 새로고침되는 당겨서 새로고침(pull to refresh)을 만들어줘. 스크롤이 0일 때만 동작하고, 당긴 거리의 55%만 목록이 따라오게 해서 저항감을 주고 최대 90px까지만 내려가게 해줘. 56px을 넘기면 안내 문구가 놓으면 새로고침으로 바뀌고, 놓으면 44px 위치에 멈춰 스피너가 돌다가 새 항목을 맨 위에 넣고 300ms cubic-bezier(.2, .8, .2, 1)로 제자리로 돌아가게 해줘. 데스크톱 사용자를 위해 새로고침 버튼도 따로 둬줘.',
      html: '<div class="ph"><div class="bar"><b>피드</b></div>' +
        '<div class="ind"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/></svg><span>당겨서 새로고침</span></div>' +
        '<div class="lst">' + rowsHTML(4) + '</div></div>',
      css: '$ .bar{position:relative;z-index:2;background:#fff}' +
        '$ .ind{position:absolute;left:0;right:0;top:34px;height:40px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;opacity:0}' +
        '$ .ind svg{width:20px;height:20px}' +
        '$ .ind circle{fill:none;stroke:var(--sub2);stroke-width:2.5;stroke-linecap:round;stroke-dasharray:50.3;stroke-dashoffset:50.3;transition:stroke .2s}' +
        '$ .ind.ready circle,$ .ind.spin circle{stroke:var(--blue)}' +
        '$ .ind.spin svg{animation:KF-sp .7s linear infinite}' +
        '$ .ind span{font-size:9.5px;font-weight:700;color:var(--sub)}' +
        '$ .lst{position:relative;z-index:1;background:#fff;padding-top:2px;height:150px;transition:transform .3s cubic-bezier(.2,.8,.2,1)}' +
        '$ .lst.dr{transition:none}' +
        '$ .row.nw{border-radius:8px;animation:KF-nw 1.4s ease-out}' +
        '@keyframes KF-sp{to{transform:rotate(360deg)}}' +
        '@keyframes KF-nw{0%{opacity:0;transform:translateY(-8px);background:var(--blue-soft)}25%{opacity:1;transform:none;background:var(--blue-soft)}100%{background:rgba(255,255,255,0)}}',
      setup: function (el) {
        el._d = 0;
        dragOn(q(el, '.lst'), {
          can: function () { return !el._busy; },
          move: function (dx, dy) { prPull(el, dy); },
          end: function () { prRelease(el); }
        });
      },
      auto: function (el) {
        if (el._busy) return;
        var lst = q(el, '.lst'), b = relBox(el, lst), x = b.x + b.w / 2, y = b.y + 22;
        ghAt(el, x, y, 'on');
        later(el, function () {
          ghAt(el, x, y, 'pr');
          tween(el, 650, function (e) {
            ghAt(el, x, y + 64 * e, 'pr');
            prPull(el, 120 * e);
          }, function () {
            ghAt(el, x, y + 64, 'on');
            prRelease(el);
            later(el, function () { ghOff(el); }, 250);
          });
        }, 200);
      },
      period: 3000,
      reset: function (el) {
        clearTimeout(el._pt);
        el._busy = false; el._d = 0;
        var lst = q(el, '.lst'), ind = q(el, '.ind');
        lst.classList.remove('dr'); lst.style.transform = '';
        ind.classList.remove('spin', 'ready'); ind.style.opacity = 0;
      }
    }),
    gItem({
      ko: '가장자리 스와이프', en: 'Edge swipe back',
      desc: '화면 왼쪽 끝에서 오른쪽으로 쓸어 이전 화면으로 돌아가는 제스처예요. 뒤로 가기 버튼까지 손이 닿지 않을 때 편해요.',
      prompt: '상세 화면 왼쪽 가장자리 24px 안에서 시작한 드래그로 이전 화면으로 돌아가는 가장자리 스와이프(edge swipe back)를 만들어줘. 드래그하는 동안 현재 화면은 손가락을 따라 오른쪽으로 밀리고, 뒤 화면은 -30% 위치에서 0으로 따라 들어오며 검정 10% 어둡기가 걷히게 해줘. 화면 너비의 40% 이상 밀거나 속도가 0.5px/ms를 넘으면 300ms cubic-bezier(.2, .8, .2, 1)로 뒤로 가기를 마치고, 아니면 제자리로 돌려줘. 가장자리가 아닌 곳의 가로 드래그는 무시하고, 뒤로 가기 버튼도 항상 함께 둬줘.',
      html: '<div class="ph">' + listScr('메일함') + '<i class="shade"></i>' + detailScr('메일 보기', 'c1') + '<i class="edge"></i></div>',
      css: '$ .a,$ .b{transition:transform .3s cubic-bezier(.2,.8,.2,1)}' +
        '$ .a.dr,$ .b.dr{transition:none}' +
        '$ .a{transform:translateX(-30%)}' +
        '$ .shade{position:absolute;inset:0;background:rgba(0,0,0,.1);pointer-events:none;transition:opacity .3s}' +
        '$ .b{box-shadow:-8px 0 18px rgba(0,0,0,.1)}' +
        '$ .edge{position:absolute;left:0;top:0;bottom:0;width:14px;z-index:4;pointer-events:none;background:linear-gradient(90deg,rgba(80,180,255,.45),rgba(80,180,255,0));opacity:0}' +
        '$.hov .edge{animation:KF-e 1.6s ease-in-out infinite}' +
        '$.back .edge{display:none}' +
        '$.nudge .b{animation:KF-n .45s cubic-bezier(.2,.8,.2,1)}' +
        '@keyframes KF-e{50%{opacity:1}}' +
        '@keyframes KF-n{35%{transform:translateX(10px)}}',
      setup: function (el, ph) {
        el._shown = true;
        var dragging = false, W = function () { return ph.clientWidth; };
        dragOn(ph, {
          can: function (e) {
            var x = e.clientX - ph.getBoundingClientRect().left;
            if (!el._shown) {
              if (e.target.closest('.a .row')) esPush(el);
              return false;
            }
            if (x < 24) { dragging = true; return true; }
            if (e.target.closest('.b .bar svg')) { esBack(el); return false; }
            retrig(el, 'nudge');
            return false;
          },
          move: function (dx) { if (dragging) esSet(el, Math.max(0, dx), false); },
          end: function (dx, dy, vx) {
            if (!dragging) return;
            dragging = false;
            if (dx > W() * .4 || vx > .5) esBack(el); else esPush(el);
          }
        });
      },
      auto: function (el) {
        var ph = q(el, '.ph'), b = relBox(el, ph);
        if (!el._shown) {
          var row = q(el, '.a .row'), c = center(el, row);
          ghAt(el, c.x, c.y, 'on');
          later(el, function () { ghAt(el, c.x, c.y, 'pr'); }, 200);
          later(el, function () { ghAt(el, c.x, c.y, 'on'); esPush(el); }, 320);
          later(el, function () { ghOff(el); }, 700);
          return;
        }
        var sx = b.x + 6, y = b.y + b.h * .55;
        ghAt(el, sx, y, 'on');
        later(el, function () {
          ghAt(el, sx, y, 'pr');
          tween(el, 550, function (e) {
            ghAt(el, sx + 90 * e, y, 'pr');
            esSet(el, 90 * e, false);
          }, function () {
            esBack(el);
            ghAt(el, sx + 90, y, 'on');
            later(el, function () { ghOff(el); }, 250);
          }, bez(.4, 0, .2, 1));
        }, 250);
      },
      period: 2000,
      reset: function (el) { esPush(el); el.classList.remove('nudge'); }
    })
  ]));
})();
