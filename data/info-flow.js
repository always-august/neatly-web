/* 정보·흐름: 인디케이터, 숫자 그래프, 지도 화면, 화면 이동, 로그인 방식, 공유 */
(function () {
  const $ = (el, s) => el.querySelector(s);
  const $$ = (el, s) => Array.prototype.slice.call(el.querySelectorAll(s));
  const ic = (d, s) => `<svg width="${s || 18}" height="${s || 18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const I = {
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    left: '<path d="M15 5l-7 7 7 7"/>',
    right: '<path d="M9 5l7 7-7 7"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    home: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    share: '<path d="M12 3v12"/><path d="M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
    send: '<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/>',
    fwd: '<path d="M15 5l6 6-6 6"/><path d="M21 11H10a6 6 0 0 0-6 6v2"/>',
    repost: '<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>',
    heart: '<path d="M12 20s-7-4.4-9-8.6C1.6 8.3 3.6 5 7 5c2 0 3.3 1.1 5 3 1.7-1.9 3-3 5-3 3.4 0 5.4 3.3 4 6.4C19 15.6 12 20 12 20z"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m10.8 12.2 9.2-9.2"/><path d="m17 6 3 3"/><path d="m14 9 2 2"/>',
    locate: '<path d="M3 11l18-8-8 18-2-8z"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
    poll: '<path d="M6 20V10M12 20V4M18 20v-6"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2.5"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M21 14v7h-7"/>',
    down: '<path d="M12 4v12"/><path d="m7 11 5 5 5-5"/><path d="M5 20h14"/>',
    dots: '<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
    finger: '<path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M2 12a10 10 0 0 1 18-6"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M9 6.8a6 6 0 0 1 9 5.2v2"/>',
  };
  /* 타이머: 호버 동안만 도는 것(el._ts)과 클릭 흐름용(UX.after) */
  const later = (el, fn, ms) => { (el._ts = el._ts || []).push(setTimeout(fn, ms)); };
  const loop = (el, fn, ms) => { (el._ts = el._ts || []).push(setInterval(fn, ms)); };
  const stop = (el) => { (el._ts || []).forEach(t => { clearTimeout(t); clearInterval(t); }); el._ts = []; if (el._raf) cancelAnimationFrame(el._raf); };
  const tween = (el, ms, fn, ease) => {
    if (el._raf) cancelAnimationFrame(el._raf);
    const t0 = performance.now(); ease = ease || (t => 1 - Math.pow(1 - t, 3));
    const step = (now) => { const t = Math.min(1, (now - t0) / ms); fn(ease(t)); if (t < 1) el._raf = requestAnimationFrame(step); };
    el._raf = requestAnimationFrame(step);
  };
  const won = (n) => n.toLocaleString('ko-KR');
  /* 공통 CSS 조각 */
  const phone = (s, w, h) => `${s} .ph{position:relative;width:${w || 160}px;height:${h || 182}px;border-radius:18px;background:#fff;box-shadow:0 4px 16px rgba(0,0,0,.06);overflow:hidden}`;
  const card = (s, w) => `${s} .bx{position:relative;width:92%;max-width:${w || 240}px;background:#fff;border-radius:14px;box-shadow:0 2px 10px rgba(0,0,0,.05);padding:14px}`;
  const btnReset = (s) => `${s} button{border:0;background:none;padding:0;font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}`;
  const tipCss = (s) => `${s} .tip{position:absolute;left:0;top:0;z-index:5;transform:translate(-50%,calc(-100% - 6px));background:var(--ink);color:#fff;font-size:11px;font-weight:700;padding:4px 7px;border-radius:6px;white-space:nowrap;pointer-events:none;opacity:0;transition:opacity .15s} ${s} .tip.on{opacity:1}`;
  const toastCss = (s) => `${s} .tst{position:absolute;left:50%;bottom:12px;z-index:9;transform:translate(-50%,12px);background:rgba(25,31,40,.92);color:#fff;font-size:11px;font-weight:600;padding:7px 11px;border-radius:9px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .2s,transform .25s cubic-bezier(.22,1,.36,1)} ${s} .tst.on{opacity:1;transform:translate(-50%,0)}`;
  const toast = (el, msg) => {
    const t = $(el, '.tst'); if (!t) return;
    t.textContent = msg; t.classList.add('on');
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 1500);
  };
  /* 데이터 툴팁: [data-tip] 요소에 올리면 그 위에 말풍선 */
  const tipper = (el, wrapSel) => {
    const w = $(el, wrapSel || '.bx'), tip = $(el, '.tip');
    const show = (t) => {
      const a = w.getBoundingClientRect(), an = t.querySelector('[data-anchor]') || t, b = an.getBoundingClientRect();
      tip.textContent = t.getAttribute('data-tip');
      tip.style.left = (b.left - a.left + b.width / 2) + 'px';
      tip.style.top = (b.top - a.top) + 'px';
      tip.classList.add('on');
    };
    w.addEventListener('pointerover', e => { const t = e.target.closest && e.target.closest('[data-tip]'); if (t && w.contains(t)) show(t); });
    w.addEventListener('pointerout', e => {
      const r = e.relatedTarget; const t = r && r.closest && r.closest('[data-tip]');
      if (!t || !w.contains(t)) tip.classList.remove('on');
    });
  };
  /* 결정적 난수 */
  const rng = (seed) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  /* 가짜 지도 */
  const MAP = `<i class="pk" style="left:52px;top:62px;width:112px;height:74px"></i>
    <i class="pk" style="left:236px;top:244px;width:70px;height:46px"></i>
    <i class="wt" style="left:300px;top:196px;width:190px;height:58px;transform:rotate(-14deg)"></i>
    <i class="bk" style="left:136px;top:96px;width:60px;height:52px"></i>
    <i class="bk" style="left:228px;top:96px;width:68px;height:52px"></i>
    <i class="bk" style="left:136px;top:184px;width:60px;height:38px"></i>
    <i class="bk" style="left:228px;top:184px;width:68px;height:38px"></i>
    <i class="bk" style="left:330px;top:96px;width:60px;height:52px"></i>
    <i class="bk" style="left:40px;top:184px;width:68px;height:38px"></i>
    <i class="st" style="left:0;top:82px;width:420px;height:6px"></i>
    <i class="st" style="left:0;top:232px;width:420px;height:6px"></i>
    <i class="st" style="left:120px;top:0;width:6px;height:320px"></i>
    <i class="st" style="left:310px;top:0;width:6px;height:320px"></i>
    <i class="rd" style="left:-60px;top:250px;width:560px;height:8px;transform:rotate(-24deg)"></i>
    <i class="rd" style="left:0;top:160px;width:420px;height:12px"></i>
    <i class="rd" style="left:205px;top:0;width:11px;height:320px"></i>`;
  const mapCss = (s) => `${s}{background:#e9efe5} ${s} .map{position:absolute;left:50%;top:50%;width:420px;height:320px;margin:-160px 0 0 -210px;background:#e9efe5;touch-action:none} ${s} .map>i{position:absolute;display:block} ${s} .pk{background:#cfe6c6;border-radius:12px} ${s} .wt{background:#c9def2;border-radius:30px} ${s} .bk{background:#f3f4ef;border-radius:5px} ${s} .rd{background:#fff;box-shadow:0 0 0 1px #dde3d8} ${s} .st{background:#fafbf8}`;
  /* 지도 드래그 */
  const dragMap = (el, map, o) => {
    let sx = 0, sy = 0, bx = 0, by = 0, on = false, moved = 0;
    map._x = o.x || 0; map._y = o.y || 0;
    const set = () => { map.style.transform = `translate(${map._x}px,${map._y}px)`; };
    set();
    map.addEventListener('pointerdown', e => {
      if (e.target.closest('button')) return;
      on = true; moved = 0; sx = e.clientX; sy = e.clientY; bx = map._x; by = map._y;
      map.setPointerCapture(e.pointerId); map.style.transition = 'none'; map.style.cursor = 'grabbing';
      o.start && o.start();
    });
    map.addEventListener('pointermove', e => {
      if (!on) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      moved = Math.max(moved, Math.abs(dx) + Math.abs(dy));
      map._x = Math.max(-130, Math.min(130, bx + dx)); map._y = Math.max(-90, Math.min(90, by + dy)); set();
    });
    const end = () => { if (!on) return; on = false; map.style.cursor = ''; o.end && o.end(moved); };
    map.addEventListener('pointerup', end); map.addEventListener('pointercancel', end);
    return (x, y) => { map.style.transition = 'transform .6s cubic-bezier(.22,1,.36,1)'; map._x = x; map._y = y; set(); };
  };

  /* ================= 인디케이터 ================= */
  const STORY = [
    { bg: 'linear-gradient(160deg,#ffb36b,#f0627e)', cap: '☕ 오늘의 원두' },
    { bg: 'linear-gradient(160deg,#6fb4ff,#7c5cff)', cap: '🧁 새로 나온 디저트' },
    { bg: 'linear-gradient(160deg,#4fd1a5,#2a9d8f)', cap: '🌿 테라스 오픈' },
  ];
  const TABROWS = [
    [['구매 적립 · 린넨 셔츠', '+2,900', 1], ['주문 사용', '-3,000', 0], ['쿠폰 교환', '-5,000', 0]],
    [['구매 적립 · 린넨 셔츠', '+2,900', 1], ['리뷰 작성', '+500', 1], ['가입 축하', '+3,000', 1]],
    [['주문 사용', '-3,000', 0], ['쿠폰 교환', '-5,000', 0], ['배송비 결제', '-2,500', 0]],
  ];

  UX.items('indicator', [
    {
      ko: '프로그레스 바', en: 'Progress bar', hint: 'hover',
      desc: '작업이 얼마나 진행됐는지 가로 막대로 보여줘요. 업로드나 설치처럼 끝이 정해진 작업에 써요.',
      prompt: '파일 업로드 상태를 보여주는 프로그레스 바를 만들어줘. 위쪽 줄에 작업 이름(13px 굵게)과 퍼센트(파랑)를 양끝 정렬하고, 그 아래 높이 8px·모서리 4px인 회색 트랙 안에 파란 채움 막대를 넣어줘. 채움 너비는 300ms cubic-bezier(.22,1,.36,1)로 부드럽게 늘어나고, 100%가 되면 막대와 숫자를 초록으로 바꾸고 "완료"로 표시해줘. 아래에 남은 용량과 예상 시간을 11px 회색으로 적고, role="progressbar"와 aria-valuenow를 갱신해줘.',
      html: `<div class="bx" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="18"><div class="top"><b class="t">사진 올리는 중</b><span class="p">18%</span></div><div class="tr"><i class="f"></i></div><div class="s">3.2MB 중 0.6MB · 약 12초 남음</div></div>`,
      css: card('.d-indicator-1', 230) + ` .d-indicator-1 .bx{padding:18px 16px}
        .d-indicator-1 .top{display:flex;justify-content:space-between;align-items:baseline}
        .d-indicator-1 .t{font-size:13px;font-weight:700}
        .d-indicator-1 .p{font-size:15px;font-weight:800;color:var(--blue);font-variant-numeric:tabular-nums;transition:color .3s}
        .d-indicator-1 .tr{height:8px;border-radius:4px;background:var(--bg);margin:10px 0 8px;overflow:hidden}
        .d-indicator-1 .f{display:block;height:100%;width:18%;border-radius:4px;background:var(--blue);transition:width .3s cubic-bezier(.22,1,.36,1),background .3s}
        .d-indicator-1 .s{font-size:11px;color:var(--sub)}
        .d-indicator-1 .done .p{color:var(--green)} .d-indicator-1 .done .f{background:var(--green)}`,
      init(el) {
        el._set = (p) => {
          const bx = $(el, '.bx');
          $(el, '.f').style.width = p + '%'; bx.setAttribute('aria-valuenow', Math.round(p));
          $(el, '.p').textContent = p >= 100 ? '완료' : Math.round(p) + '%';
          bx.classList.toggle('done', p >= 100);
          $(el, '.t').textContent = p >= 100 ? '업로드 완료' : '사진 올리는 중';
          $(el, '.s').textContent = p >= 100 ? '3.2MB 모두 올렸어요' : `3.2MB 중 ${(3.2 * p / 100).toFixed(1)}MB · 약 ${Math.max(1, Math.ceil((100 - p) / 7))}초 남음`;
        };
      },
      enter(el) {
        let p = 0; el._set(0);
        loop(el, () => { p = Math.min(100, p + 1 + Math.random() * 5); el._set(p); if (p >= 100) stop(el); }, 110);
      },
      leave(el) { stop(el); el._set(18); },
    },
    {
      ko: '스텝 인디케이터', en: 'Step indicator', hint: 'click',
      desc: '여러 단계로 나뉜 과정에서 지금 몇 번째 단계인지 알려줘요. 회원가입, 결제처럼 순서가 있는 흐름에 써요.',
      prompt: '회원가입 흐름 위에 놓을 스텝 인디케이터를 만들어줘. 지름 24px 원 4개(정보·인증·결제·완료)를 가로로 놓고 사이를 2px 선으로 이어줘. 지난 단계는 파란 원에 체크, 현재 단계는 파란 원에 4px 연파랑 링, 남은 단계는 회색 숫자로 보여줘. "다음"을 누르면 연결선이 왼쪽부터 400ms 동안 파랗게 차오르고, 아래 안내 문구도 단계에 맞게 바뀌게 해줘. 현재 단계에 aria-current="step"을 달아줘.',
      html: `<div class="bx"><div class="steps">
        <div class="st"><i>1</i><span>정보</span></div><b class="ln"></b>
        <div class="st"><i>2</i><span>인증</span></div><b class="ln"></b>
        <div class="st"><i>3</i><span>결제</span></div><b class="ln"></b>
        <div class="st"><i>4</i><span>완료</span></div></div>
        <div class="cap"></div>
        <div class="btns"><button class="pv">이전</button><button class="nx">다음</button></div></div>`,
      css: card('.d-indicator-2') + btnReset('.d-indicator-2') + ` .d-indicator-2 .bx{padding:16px 14px}
        .d-indicator-2 .steps{display:flex;align-items:flex-start}
        .d-indicator-2 .st{display:flex;flex-direction:column;align-items:center;gap:5px;width:30px}
        .d-indicator-2 .st i{width:24px;height:24px;border-radius:50%;background:var(--bg);color:var(--sub);font-style:normal;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;transition:background .3s,color .3s,box-shadow .3s}
        .d-indicator-2 .st span{font-size:10px;color:var(--sub);font-weight:600;transition:color .3s}
        .d-indicator-2 .st.on i,.d-indicator-2 .st.done i{background:var(--blue);color:#fff}
        .d-indicator-2 .st.on i{box-shadow:0 0 0 4px var(--blue-soft)}
        .d-indicator-2 .st.on span{color:var(--ink)}
        .d-indicator-2 .ln{flex:1;height:2px;background:var(--line);margin-top:11px;position:relative;overflow:hidden}
        .d-indicator-2 .ln::after{content:'';position:absolute;inset:0;background:var(--blue);transform:scaleX(0);transform-origin:left;transition:transform .4s cubic-bezier(.65,0,.35,1)}
        .d-indicator-2 .ln.on::after{transform:scaleX(1)}
        .d-indicator-2 .cap{font-size:12px;color:var(--ink2);text-align:center;margin:16px 0 12px;font-weight:600}
        .d-indicator-2 .btns{display:flex;gap:6px}
        .d-indicator-2 .btns button{flex:1;height:32px;border-radius:9px;font-size:12px;font-weight:700}
        .d-indicator-2 .pv{background:var(--bg);color:var(--ink2)} .d-indicator-2 .pv:disabled{opacity:.4}
        .d-indicator-2 .nx{background:var(--blue);color:#fff}`,
      init(el) {
        const caps = ['1단계 · 기본 정보를 입력해요', '2단계 · 휴대폰으로 인증해요', '3단계 · 결제 수단을 골라요', '가입이 끝났어요 🎉'];
        let cur = 0;
        const render = () => {
          $$(el, '.st').forEach((s, i) => {
            s.className = 'st' + (i < cur ? ' done' : i === cur ? ' on' : '');
            s.querySelector('i').innerHTML = i < cur ? ic(I.check, 13) : String(i + 1);
            if (i === cur) s.setAttribute('aria-current', 'step'); else s.removeAttribute('aria-current');
          });
          $$(el, '.ln').forEach((l, i) => l.classList.toggle('on', i < cur));
          $(el, '.cap').textContent = caps[cur];
          $(el, '.pv').disabled = cur === 0;
          $(el, '.nx').textContent = cur === 3 ? '처음으로' : '다음';
        };
        $(el, '.nx').addEventListener('click', () => { cur = cur === 3 ? 0 : cur + 1; render(); });
        $(el, '.pv').addEventListener('click', () => { cur = Math.max(0, cur - 1); render(); });
        render();
      },
    },
    {
      ko: '페이지 인디케이터', en: 'Page dots', hint: 'click',
      desc: '넘겨 보는 화면이 몇 장이고 지금 몇 번째인지 점으로 알려줘요. 배너 캐러셀이나 온보딩에 써요.',
      prompt: '배너 캐러셀 아래에 페이지 인디케이터 점을 만들어줘. 점은 6px 원으로 6px 간격을 두고, 현재 페이지 점만 너비 18px 파란 알약 모양으로 늘어나게 해줘(300ms). 점을 누르면 슬라이드가 450ms cubic-bezier(.22,1,.36,1)로 해당 장으로 넘어가고, 마우스를 올려 둔 동안엔 1.8초마다 자동으로 넘어가게 해줘. 각 점은 "3번째 배너로 이동" 같은 aria-label이 있는 버튼으로 만들어줘.',
      html: `<div class="bx"><div class="vp"><div class="tr">
        <div class="sl" style="background:linear-gradient(135deg,#3182f6,#7c5cff)"><b>이번 주 혜택</b><span>최대 30% 할인</span></div>
        <div class="sl" style="background:linear-gradient(135deg,#ff8a5b,#f04452)"><b>첫 구매 쿠폰</b><span>5,000원 바로 지급</span></div>
        <div class="sl" style="background:linear-gradient(135deg,#03b26c,#2fc6b0)"><b>친구 초대</b><span>둘 다 포인트 받기</span></div>
        <div class="sl" style="background:linear-gradient(135deg,#ffc342,#ff9f2e)"><b>출석 체크</b><span>7일 연속 보너스</span></div>
        </div></div><div class="dots"><button aria-label="1번째 배너로 이동"></button><button aria-label="2번째 배너로 이동"></button><button aria-label="3번째 배너로 이동"></button><button aria-label="4번째 배너로 이동"></button></div></div>`,
      css: btnReset('.d-indicator-3') + ` .d-indicator-3 .bx{width:88%;max-width:230px}
        .d-indicator-3 .vp{height:124px;border-radius:14px;overflow:hidden;box-shadow:0 4px 14px rgba(0,0,0,.08)}
        .d-indicator-3 .tr{display:flex;height:100%;transition:transform .45s cubic-bezier(.22,1,.36,1)}
        .d-indicator-3 .sl{flex:0 0 100%;color:#fff;padding:16px;display:flex;flex-direction:column;justify-content:flex-end;gap:3px}
        .d-indicator-3 .sl b{font-size:16px;font-weight:800}
        .d-indicator-3 .sl span{font-size:11px;opacity:.9}
        .d-indicator-3 .dots{display:flex;justify-content:center;gap:6px;margin-top:14px}
        .d-indicator-3 .dots button{width:6px;height:6px;border-radius:3px;background:var(--sub2);transition:width .3s cubic-bezier(.22,1,.36,1),background .3s}
        .d-indicator-3 .dots button.on{width:18px;background:var(--blue)}`,
      init(el) {
        el._i = 0;
        el._go = (i) => {
          el._i = i; $(el, '.tr').style.transform = `translateX(${-i * 100}%)`;
          $$(el, '.dots button').forEach((d, k) => { d.classList.toggle('on', k === i); d.setAttribute('aria-current', k === i ? 'true' : 'false'); });
        };
        $$(el, '.dots button').forEach((d, k) => d.addEventListener('click', () => { el._go(k); }));
        el._go(0);
      },
      enter(el) { loop(el, () => el._go((el._i + 1) % 4), 1800); },
      leave(el) { stop(el); },
    },
    {
      ko: '스토리바', en: 'Story bar', hint: 'auto',
      desc: '스토리 맨 위에 장 수만큼 나뉜 막대가 차오르며 남은 시간을 보여줘요. 자동으로 넘어가는 짧은 콘텐츠에 써요.',
      prompt: '인스타그램 스토리 같은 상단 스토리바를 만들어줘. 화면 위 8px 여백 안에 이야기 개수만큼 높이 2.5px 막대를 3px 간격으로 나누어 놓고, 지난 막대는 흰색, 남은 막대는 35% 흰색으로 칠해줘. 현재 막대는 2.5초 동안 linear로 차오르고 다 차면 다음 장으로 넘어가게 해줘. 화면 왼쪽 40%를 누르면 이전, 오른쪽을 누르면 다음 장으로 가고, 꾹 누르는 동안은 일시정지해줘.',
      html: `<div class="ph"><div class="pic"></div><div class="bars"><i><b></b></i><i><b></b></i><i><b></b></i></div>
        <div class="who"><span class="av"></span><b>today.cafe</b><em>2시간</em></div><span class="cap"></span>
        <button class="l" aria-label="이전 스토리"></button><button class="r" aria-label="다음 스토리"></button></div>`,
      css: phone('.d-indicator-4', 128) + btnReset('.d-indicator-4') + ` .d-indicator-4 .ph{background:#222}
        .d-indicator-4 .pic{position:absolute;inset:0;transition:background .4s}
        .d-indicator-4 .bars{position:absolute;top:8px;left:8px;right:8px;display:flex;gap:3px;z-index:2}
        .d-indicator-4 .bars i{flex:1;height:2.5px;border-radius:2px;background:rgba(255,255,255,.35);overflow:hidden}
        .d-indicator-4 .bars b{display:block;height:100%;width:0;background:#fff}
        .d-indicator-4 .who{position:absolute;top:17px;left:8px;display:flex;align-items:center;gap:5px;color:#fff;font-size:10px;z-index:2}
        .d-indicator-4 .av{width:18px;height:18px;border-radius:50%;background:linear-gradient(135deg,#ffd36b,#ff7b9c);border:1.5px solid #fff}
        .d-indicator-4 .who em{font-style:normal;opacity:.75}
        .d-indicator-4 .cap{position:absolute;left:10px;bottom:14px;color:#fff;font-size:12px;font-weight:800;z-index:2}
        .d-indicator-4 .l,.d-indicator-4 .r{position:absolute;top:0;bottom:0;z-index:3}
        .d-indicator-4 .l{left:0;width:40%} .d-indicator-4 .r{right:0;width:60%}`,
      init(el) {
        el._idx = 0; el._p = 0.45;
        el._draw = () => {
          $$(el, '.bars b').forEach((b, k) => { b.style.width = (k < el._idx ? 100 : k === el._idx ? el._p * 100 : 0) + '%'; });
          $(el, '.pic').style.background = STORY[el._idx].bg; $(el, '.cap').textContent = STORY[el._idx].cap;
        };
        $(el, '.r').addEventListener('click', () => { el._idx = (el._idx + 1) % 3; el._p = 0; el._draw(); });
        $(el, '.l').addEventListener('click', () => { el._idx = Math.max(0, el._idx - (el._p < .2 ? 1 : 0)); el._p = 0; el._draw(); });
        const ph = $(el, '.ph');
        ph.addEventListener('pointerdown', () => { el._hold = true; });
        ph.addEventListener('pointerup', () => { el._hold = false; });
        ph.addEventListener('pointerleave', () => { el._hold = false; });
        el._draw();
      },
      enter(el) {
        el._idx = 0; el._p = 0; el._draw();
        loop(el, () => {
          if (el._hold) return;
          el._p += 40 / 2500;
          if (el._p >= 1) { el._idx = (el._idx + 1) % 3; el._p = 0; }
          el._draw();
        }, 40);
      },
      leave(el) { stop(el); el._idx = 0; el._p = 0.45; el._draw(); },
    },
    {
      ko: '스크롤 진행 바', en: 'Scroll progress bar', hint: 'scroll',
      desc: '긴 글을 얼마나 읽었는지 화면 위 얇은 막대로 보여줘요. 블로그 글이나 약관처럼 긴 본문에 써요.',
      prompt: '긴 글 화면 맨 위에 붙는 스크롤 진행 바를 만들어줘. 헤더 바로 아래에 높이 3px 회색 트랙을 두고, 스크롤 비율(scrollTop ÷ (scrollHeight − clientHeight))만큼 파란 막대가 왼쪽부터 차오르게 해줘. 오른쪽 위에는 읽은 퍼센트를 12px 파랑으로 같이 보여주고, 끝까지 내리면 "다 읽었어요"로 바꿔줘. scroll 이벤트는 requestAnimationFrame으로 묶어 처리하고, 헤더는 position: sticky로 고정해줘.',
      html: `<div class="bx"><div class="hd"><b>읽는 중</b><span class="pc">0%</span></div><div class="pb"><i></i></div><div class="sc">
        <h4>하루 10분, 습관 만들기</h4>
        <p>새 습관은 크게 시작할수록 오래가지 못해요. 처음엔 하루 10분처럼 아주 작게 정해 보세요.</p>
        <p>같은 시간, 같은 장소에서 반복하면 뇌가 그 행동을 자동으로 기억하기 시작해요.</p>
        <p>달력에 체크하거나 앱으로 기록하면 이어 온 날짜가 눈에 보여서 끊기 아까워져요.</p>
        <p>하루 빠졌다고 포기하지 마세요. 이틀 연속으로 빠지지 않는 것만 지켜도 충분해요.</p>
        <p>한 달이 지나면 10분을 15분으로 조금만 늘려 보세요. 그렇게 습관이 자라요.</p></div></div>`,
      css: ` .d-indicator-5 .bx{width:92%;max-width:240px;height:180px;background:#fff;border-radius:14px;box-shadow:0 2px 10px rgba(0,0,0,.05);overflow:hidden;display:flex;flex-direction:column}
        .d-indicator-5 .hd{display:flex;justify-content:space-between;align-items:center;padding:10px 12px 8px;font-size:12px}
        .d-indicator-5 .pc{color:var(--blue);font-weight:800;font-variant-numeric:tabular-nums}
        .d-indicator-5 .pb{height:3px;background:var(--bg)}
        .d-indicator-5 .pb i{display:block;height:100%;width:0;background:var(--blue);transition:width .08s linear}
        .d-indicator-5 .sc{flex:1;overflow-y:auto;padding:10px 12px 14px;font-size:12px;line-height:1.6;color:var(--ink2);scrollbar-width:none}
        .d-indicator-5 .sc::-webkit-scrollbar{display:none}
        .d-indicator-5 h4{margin:0 0 6px;font-size:14px;color:var(--ink)}
        .d-indicator-5 p{margin:0 0 8px}`,
      init(el) {
        const sc = $(el, '.sc');
        sc.addEventListener('scroll', () => {
          const r = Math.min(1, sc.scrollTop / Math.max(1, sc.scrollHeight - sc.clientHeight));
          $(el, '.pb i').style.width = (r * 100) + '%';
          $(el, '.pc').textContent = r > .99 ? '다 읽었어요 ✓' : Math.round(r * 100) + '%';
        });
      },
    },
    {
      ko: '원형 진행률', en: 'Circular progress', hint: 'hover',
      desc: '목표 대비 얼마나 왔는지 동그란 링과 숫자로 보여줘요. 걸음 수, 무료배송까지 남은 금액처럼 한 가지 수치에 써요.',
      prompt: '걸음 수 목표를 보여주는 원형 진행률을 만들어줘. 지름 110px, 두께 10px인 원 두 개를 겹쳐 아래는 회색 트랙, 위는 파란 진행선(stroke-linecap: round)으로 그리고 12시 방향에서 시계방향으로 차오르게 해줘. 가운데에는 퍼센트를 28px 굵게, 아래에 "7,500 / 10,000보"를 12px 회색으로 놓아줘. 화면에 들어오면 0에서 75%까지 1.2초 ease-out으로 숫자와 링이 함께 올라가게 하고, role="progressbar"로 값을 읽어주게 해줘.',
      html: `<div class="bx" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="75"><div class="rg"><svg width="110" height="110" viewBox="0 0 110 110"><circle cx="55" cy="55" r="46" class="bgc"/><circle cx="55" cy="55" r="46" class="fg" pathLength="100"/></svg><div class="num"><b>75</b><span>%</span></div></div><div class="lb">오늘 걸음 목표</div><div class="sub">7,500 / 10,000보</div></div>`,
      css: ` .d-indicator-6 .bx{display:flex;flex-direction:column;align-items:center}
        .d-indicator-6 .rg{position:relative;width:110px;height:110px}
        .d-indicator-6 svg{transform:rotate(-90deg)}
        .d-indicator-6 circle{fill:none;stroke-width:10}
        .d-indicator-6 .bgc{stroke:#e5e8eb}
        .d-indicator-6 .fg{stroke:var(--blue);stroke-linecap:round;stroke-dasharray:100;stroke-dashoffset:25}
        .d-indicator-6 .num{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
        .d-indicator-6 .num b{font-size:28px;font-weight:800;font-variant-numeric:tabular-nums;letter-spacing:-.03em}
        .d-indicator-6 .num span{font-size:13px;font-weight:700;color:var(--sub);margin:8px 0 0 1px}
        .d-indicator-6 .lb{font-size:13px;font-weight:700;margin-top:12px}
        .d-indicator-6 .sub{font-size:12px;color:var(--sub);margin-top:2px}`,
      init(el) {
        el._set = (p) => {
          $(el, '.fg').style.strokeDashoffset = 100 - p; $(el, '.num b').textContent = Math.round(p);
          $(el, '.sub').textContent = won(Math.round(p * 100)) + ' / 10,000보'; $(el, '.bx').setAttribute('aria-valuenow', Math.round(p));
        };
      },
      enter(el) { el._set(0); tween(el, 1200, t => el._set(75 * t)); },
      leave(el) { stop(el); el._set(75); },
    },
    {
      ko: '강도 표시기', en: 'Password strength meter', hint: 'type',
      desc: '입력한 비밀번호가 얼마나 안전한지 막대 색과 문구로 바로 알려줘요. 회원가입이나 비밀번호 변경 화면에 써요.',
      prompt: '비밀번호 입력칸 아래에 강도 표시기를 만들어줘. 높이 4px 막대 4칸을 4px 간격으로 놓고, 점수(8자 이상·숫자·특수문자·12자 이상 또는 대소문자 섞기 각 1점)만큼 칸을 채워줘. 1점은 빨강 "약해요", 2점은 노랑 "보통이에요", 3~4점은 초록 "강해요"로 막대 색과 문구를 200ms 동안 바꿔줘. 아래에 조건 3개를 체크 목록으로 두고 만족하면 초록 체크로 바꿔주고, 문구는 aria-live="polite"로 읽어줘.',
      html: `<div class="bx"><label>비밀번호</label><div class="fd"><input type="password" placeholder="8자 이상 입력해 주세요" autocomplete="new-password" spellcheck="false"><button class="eye" type="button">보기</button></div>
        <div class="mt"><i></i><i></i><i></i><i></i></div><div class="lv" aria-live="polite">비밀번호를 입력해 주세요</div>
        <ul><li data-r="0">8자 이상</li><li data-r="1">숫자</li><li data-r="2">특수문자</li></ul></div>`,
      css: card('.d-indicator-7') + btnReset('.d-indicator-7') + `
        .d-indicator-7 label{font-size:11px;font-weight:700;color:var(--ink2)}
        .d-indicator-7 .fd{display:flex;align-items:center;border:1.5px solid var(--line);border-radius:10px;margin-top:6px;padding:0 4px 0 10px;transition:border-color .2s}
        .d-indicator-7 .fd:focus-within{border-color:var(--blue)}
        .d-indicator-7 input{-webkit-user-select:text;user-select:text;flex:1;min-width:0;border:0;outline:0;height:34px;font:inherit;font-size:13px;background:none;color:var(--ink)}
        .d-indicator-7 .eye{font-size:11px;font-weight:700;color:var(--sub);padding:5px 7px;border-radius:6px}
        .d-indicator-7 .mt{display:flex;gap:4px;margin-top:10px}
        .d-indicator-7 .mt i{flex:1;height:4px;border-radius:2px;background:var(--line);transition:background .2s}
        .d-indicator-7 .lv{font-size:12px;font-weight:700;color:var(--sub);margin-top:7px;transition:color .2s}
        .d-indicator-7 ul{list-style:none;margin:8px 0 0;padding:0;display:flex;gap:10px}
        .d-indicator-7 li{font-size:11px;color:var(--sub);display:flex;align-items:center;gap:3px;transition:color .2s}
        .d-indicator-7 li::before{content:'';width:5px;height:5px;border-radius:50%;background:var(--sub2)}
        .d-indicator-7 li.ok{color:var(--green);font-weight:700}
        .d-indicator-7 li.ok::before{width:8px;height:4px;border-radius:0;background:none;border-left:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(-45deg) translateY(-1px)}`,
      init(el) {
        const inp = $(el, 'input');
        const LV = [['비밀번호를 입력해 주세요', 'var(--sub)'], ['약해요', 'var(--red)'], ['보통이에요', '#f5a300'], ['강해요', 'var(--green)'], ['아주 강해요', 'var(--green)']];
        inp.addEventListener('input', () => {
          const v = inp.value;
          const r = [v.length >= 8, /\d/.test(v), /[^A-Za-z0-9]/.test(v)];
          let s = r.filter(Boolean).length + ((v.length >= 12 || (/[a-z]/.test(v) && /[A-Z]/.test(v))) ? 1 : 0);
          if (v && s === 0) s = 1;
          const lv = v ? LV[s] : LV[0];
          $$(el, '.mt i').forEach((m, k) => { m.style.background = k < s && v ? lv[1] : ''; });
          const t = $(el, '.lv'); t.textContent = lv[0]; t.style.color = lv[1];
          $$(el, 'li').forEach((li, k) => li.classList.toggle('ok', r[k]));
        });
        $(el, '.eye').addEventListener('click', (e) => { const sh = inp.type === 'password'; inp.type = sh ? 'text' : 'password'; e.currentTarget.textContent = sh ? '숨기기' : '보기'; });
      },
    },
    {
      ko: '탭 인디케이터', en: 'Tab indicator', hint: 'click',
      desc: '선택된 탭 아래 밑줄이 미끄러지듯 따라와서 지금 보는 탭을 알려줘요. 같은 화면 안에서 목록을 나눠 볼 때 써요.',
      prompt: '적립금 내역 화면 위에 탭 인디케이터를 만들어줘. 탭 3개(전체·적립·사용)를 같은 너비로 놓고, 선택된 탭 글자는 13px 굵은 검정, 나머지는 회색으로 해줘. 아래 2.5px 밑줄이 선택한 탭으로 350ms cubic-bezier(.65,0,.35,1)로 미끄러지며 위치와 너비를 함께 바꾸게 해줘. 탭을 바꾸면 아래 목록도 그 조건으로 바뀌고, role="tablist"/"tab"과 aria-selected, 좌우 방향키 이동을 넣어줘.',
      html: `<div class="bx"><div class="tabs" role="tablist"><button role="tab" class="on" aria-selected="true">전체</button><button role="tab" aria-selected="false">적립</button><button role="tab" aria-selected="false">사용</button><i class="ul"></i></div><div class="list" role="tabpanel"></div></div>`,
      css: card('.d-indicator-8') + btnReset('.d-indicator-8') + ` .d-indicator-8 .bx{padding:6px 14px 10px}
        .d-indicator-8 .tabs{position:relative;display:flex;border-bottom:1px solid var(--line)}
        .d-indicator-8 .tabs button{flex:1;height:38px;font-size:13px;font-weight:600;color:var(--sub);transition:color .25s}
        .d-indicator-8 .tabs button.on{color:var(--ink);font-weight:800}
        .d-indicator-8 .ul{position:absolute;bottom:-1px;left:0;width:33.333%;height:2.5px;transition:transform .35s cubic-bezier(.65,0,.35,1)}
        .d-indicator-8 .ul::after{content:'';position:absolute;left:14px;right:14px;top:0;bottom:0;border-radius:2px;background:var(--ink)}
        .d-indicator-8 .list{padding-top:4px}
        .d-indicator-8 .row{display:flex;justify-content:space-between;align-items:center;padding:8px 2px;font-size:12px;animation:indicator8-in .3s cubic-bezier(.22,1,.36,1) both}
        .d-indicator-8 .row b{font-weight:700} .d-indicator-8 .row b.p{color:var(--blue)}
        .d-indicator-8 .row span{color:var(--ink2)}
        @keyframes indicator8-in{from{opacity:0;transform:translateY(4px)}}`,
      init(el) {
        const tabs = $$(el, '.tabs button');
        const go = (i, focus) => {
          tabs.forEach((t, k) => { t.classList.toggle('on', k === i); t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; });
          $(el, '.ul').style.transform = `translateX(${i * 100}%)`;
          $(el, '.list').innerHTML = TABROWS[i].map((r, k) => `<div class="row" style="animation-delay:${k * 40}ms"><span>${r[0]}</span><b class="${r[2] ? 'p' : ''}">${r[1]}원</b></div>`).join('');
          if (focus) tabs[i].focus();
        };
        tabs.forEach((t, k) => {
          t.addEventListener('click', () => go(k));
          t.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go((k + 1) % 3, 1); if (e.key === 'ArrowLeft') go((k + 2) % 3, 1); });
        });
        go(0);
      },
    },
    {
      ko: '홈 인디케이터', en: 'Home indicator', hint: 'hover',
      desc: '아이폰 화면 맨 아래 가로 막대예요. 위로 쓸어 올리면 홈으로 간다는 걸 알려주는 제스처 손잡이예요.',
      prompt: '모바일 웹 화면 하단에 아이폰 홈 인디케이터 영역을 고려해 줘. 화면 맨 아래 가운데에 너비 134pt·높이 5pt·모서리 3pt 막대가 놓이니, 하단 버튼과 탭바는 padding-bottom: env(safe-area-inset-bottom)로 34pt 이상 띄워줘. 이 막대를 위로 쓸어 올리면 앱이 아래 가운데로 줄어들며 홈으로 가는 동작을 400ms 애니메이션으로 보여줘. 하단 고정 요소가 막대와 겹치지 않는지 꼭 확인해줘.',
      html: `<div class="ph"><div class="home">${['#3182f6', '#03b26c', '#ffc342', '#f04452', '#7c5cff', '#ff8a5b', '#2fc6b0', '#4e5968', '#6fa8ff', '#ff7b9c', '#03b26c', '#3182f6'].map(c => `<span style="background:${c}"></span>`).join('')}</div>
        <div class="app"><b>메모</b><i style="width:80%"></i><i style="width:64%"></i><i style="width:72%"></i><i style="width:50%"></i></div><div class="bar"></div><div class="fg"></div></div>`,
      css: phone('.d-indicator-9', 128) + ` .d-indicator-9 .ph{border-radius:22px;background:linear-gradient(160deg,#8fb8ff,#b49cff)}
        .d-indicator-9 .home{position:absolute;inset:26px 14px auto;display:grid;grid-template-columns:repeat(4,1fr);gap:12px 10px}
        .d-indicator-9 .home span{aspect-ratio:1;border-radius:7px;box-shadow:0 2px 4px rgba(0,0,0,.08)}
        .d-indicator-9 .app{position:absolute;inset:0;background:#fff;border-radius:22px;padding:28px 14px;display:flex;flex-direction:column;gap:9px;transform-origin:50% 100%}
        .d-indicator-9 .app b{font-size:15px;font-weight:800;margin-bottom:4px}
        .d-indicator-9 .app i{display:block;height:6px;border-radius:3px;background:var(--bg)}
        .d-indicator-9 .bar{position:absolute;left:50%;bottom:6px;width:46px;height:4px;margin-left:-23px;border-radius:2px;background:var(--ink)}
        .d-indicator-9 .fg{position:absolute;left:50%;bottom:0;width:22px;height:22px;margin-left:-11px;border-radius:50%;background:rgba(25,31,40,.22);border:2px solid #fff;opacity:0}
        .d-indicator-9.hov .fg{animation:indicator9-fg 2.8s cubic-bezier(.4,0,.2,1) infinite}
        .d-indicator-9.hov .app{animation:indicator9-app 2.8s cubic-bezier(.4,0,.2,1) infinite}
        .d-indicator-9.hov .bar{animation:indicator9-bar 2.8s cubic-bezier(.4,0,.2,1) infinite}
        @keyframes indicator9-fg{0%{opacity:0;transform:translateY(0)}10%{opacity:1;transform:translateY(0)}40%{opacity:1;transform:translateY(-70px)}48%,100%{opacity:0;transform:translateY(-70px)}}
        @keyframes indicator9-app{0%,12%{transform:none;opacity:1;border-radius:22px}46%{transform:translateY(-30px) scale(.32);opacity:1;border-radius:40px}54%,88%{transform:translateY(-34px) scale(.2);opacity:0}100%{transform:none;opacity:1}}
        @keyframes indicator9-bar{0%,10%{transform:none;background:var(--ink)}40%{transform:translateY(-8px);background:var(--ink)}52%,88%{transform:none;background:#fff}100%{background:var(--ink)}}`,
    },
  ]);

  /* ================= 숫자 그래프 ================= */
  const BAR = [['월', 120], ['화', 180], ['수', 90], ['목', 220], ['금', 300], ['토', 260], ['일', 150]];
  const LINE = [32, 45, 38, 60, 52, 74, 68, 88];
  const LX = (i) => 10 + i * 28.5, LY = (v) => 104 - v;
  const LPATH = LINE.map((v, i) => `${i ? 'L' : 'M'}${LX(i)} ${LY(v)}`).join(' ');
  const DONUT = [['상의', 42, 'var(--blue)', 54], ['하의', 28, 'var(--violet)', 36], ['아우터', 18, '#2fc6b0', 23], ['잡화', 12, 'var(--sub2)', 15]];
  const SPARK = [
    ['티셔츠', '1,284개', '+12%', 1, [20, 22, 21, 24, 23, 26, 25, 28, 27, 30]],
    ['머그컵', '742개', '-6%', 0, [28, 27, 29, 26, 27, 25, 26, 24, 25, 23]],
    ['에코백', '512개', '+3%', 1, [22, 23, 22, 22, 24, 23, 25, 24, 24, 25]],
  ];
  const sparkPts = (a) => { const mn = Math.min.apply(null, a), mx = Math.max.apply(null, a); return a.map((v, i) => [i * (78 / (a.length - 1)) + 1, 25 - (v - mn) / (mx - mn || 1) * 22]); };
  const RINGS = [['이동', 76, 'var(--red)', 48, '380/500kcal'], ['운동', 54, 'var(--green)', 36, '16/30분'], ['서기', 90, 'var(--blue)', 24, '9/10시간']];
  const HEAT = (() => {
    const r = rng(7), d0 = new Date(2026, 7, 31); let out = '', total = 0;
    for (let c = 0; c < 15; c++) for (let w = 0; w < 7; w++) {
      const x = r(); const lv = x < .3 ? 0 : x < .55 ? 1 : x < .75 ? 2 : x < .9 ? 3 : 4;
      const n = [0, 1, 3, 5, 8][lv] + (lv ? Math.floor(r() * 2) : 0); total += n;
      const d = new Date(d0.getTime() + (c * 7 + w) * 864e5);
      out += `<i class="l${lv}" style="grid-column:${c + 1};grid-row:${w + 1};animation-delay:${c * 35}ms" data-tip="${d.getMonth() + 1}월 ${d.getDate()}일 · ${n ? '기록 ' + n + '개' : '기록 없음'}"></i>`;
    }
    return { html: out, total };
  })();
  const STACK = [['8월', [42, 18, 6]], ['9월', [38, 22, 9]], ['10월', [51, 20, 7]], ['11월', [46, 27, 12]], ['12월', [58, 24, 10]]];
  const SNAME = ['자사몰', '네이버', '인스타'], SCOL = ['var(--blue)', '#86b6fb', '#c9b8ff'];

  UX.items('chart', [
    {
      ko: '막대 그래프', en: 'Bar chart', hint: 'hover',
      desc: '항목별 크기를 막대 높이로 비교해요. 요일별 방문자, 월별 매출처럼 몇 개 안 되는 값을 나란히 볼 때 써요.',
      prompt: '요일별 방문자 수를 보여주는 막대 그래프를 만들어줘. 막대 7개를 8px 간격으로 놓고 너비는 최대 20px, 위쪽 모서리만 5px 둥글게 해줘. 평소엔 연파랑, 최댓값과 마우스를 올린 막대는 파랑으로 칠하고, 올린 막대 위에 "금 300명" 말풍선 툴팁을 띄워줘. 처음 보일 때 막대가 아래에서 위로 700ms 동안 60ms씩 차례로 자라게 해줘(cubic-bezier(.34,1.56,.64,1)). 각 막대에 aria-label로 요일과 값을 넣어줘.',
      html: `<div class="bx"><div class="hd"><b>이번 주 방문자</b><span>1,320명</span></div><div class="ch">${BAR.map((b, i) => `<div class="col${b[1] === 300 ? ' mx' : ''}" data-tip="${b[0]} ${b[1]}명" aria-label="${b[0]}요일 ${b[1]}명"><i data-anchor style="height:${b[1] / 3}px;animation-delay:${i * 60}ms"></i><span>${b[0]}</span></div>`).join('')}</div><div class="tip"></div></div>`,
      css: card('.d-chart-1') + tipCss('.d-chart-1') + `
        .d-chart-1 .hd{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px}
        .d-chart-1 .hd b{font-size:13px} .d-chart-1 .hd span{font-size:15px;font-weight:800;color:var(--blue)}
        .d-chart-1 .ch{display:flex;align-items:flex-end;gap:8px;height:122px}
        .d-chart-1 .col{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:5px;height:100%;cursor:default}
        .d-chart-1 .col i{display:block;width:100%;max-width:20px;border-radius:5px 5px 2px 2px;background:#cfe2fd;transform-origin:bottom;transition:background .2s}
        .d-chart-1 .col.mx i,.d-chart-1 .col:hover i{background:var(--blue)}
        .d-chart-1 .col span{font-size:10px;color:var(--sub);font-weight:600}
        .d-chart-1.hov .col i{animation:chart1-grow .7s cubic-bezier(.34,1.56,.64,1) both}
        @keyframes chart1-grow{from{transform:scaleY(0)}}`,
      init(el) { tipper(el); },
    },
    {
      ko: '선 그래프', en: 'Line chart', hint: 'hover',
      desc: '시간에 따라 값이 어떻게 오르내렸는지 선으로 이어 보여줘요. 월별 매출이나 체중 변화처럼 흐름을 볼 때 써요.',
      prompt: '월별 매출 추이를 보여주는 선 그래프를 만들어줘. 점 8개를 2.5px 파란 선으로 잇고, 선 아래는 파랑 20%에서 0%로 흐려지는 그라데이션 영역을 깔아줘. 처음 보일 때 선이 왼쪽에서 오른쪽으로 1.2초 동안 그려지고(stroke-dashoffset), 점은 120ms 간격으로 하나씩 나타나게 해줘. 점에 마우스를 올리면 지름 7px→10px로 커지면서 "9월 52백만" 툴팁을 띄워줘. 차트 전체에 요약 aria-label을 넣어줘.',
      html: `<div class="bx" aria-label="5월부터 12월까지 매출이 32에서 88백만 원으로 늘었어요"><div class="hd"><b>월별 매출</b><span>+175%</span></div><div class="pl"><svg width="220" height="110" viewBox="0 0 220 110"><defs><linearGradient id="chart2g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3182f6" stop-opacity=".2"/><stop offset="1" stop-color="#3182f6" stop-opacity="0"/></linearGradient></defs>
        <path d="M10 104H210M10 70H210M10 36H210" stroke="#eef0f2" stroke-width="1"/>
        <path class="ar" d="${LPATH} L${LX(7)} 106 L10 106Z" fill="url(#chart2g)"/><path class="ln" d="${LPATH}" pathLength="1"/></svg>
        ${LINE.map((v, i) => `<b class="pt" style="left:${LX(i)}px;top:${LY(v)}px;animation-delay:${200 + i * 120}ms" data-tip="${i + 5}월 ${v}백만"><i data-anchor></i></b>`).join('')}</div>
        <div class="xs">${LINE.map((v, i) => `<span>${i + 5}월</span>`).join('')}</div><div class="tip"></div></div>`,
      css: card('.d-chart-2') + tipCss('.d-chart-2') + ` .d-chart-2 .bx{padding:12px 10px}
        .d-chart-2 .hd{display:flex;justify-content:space-between;align-items:baseline;padding:0 4px 4px}
        .d-chart-2 .hd b{font-size:13px} .d-chart-2 .hd span{font-size:13px;font-weight:800;color:var(--red)}
        .d-chart-2 .pl{position:relative;width:220px;height:110px;margin:0 auto}
        .d-chart-2 .ln{fill:none;stroke:var(--blue);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1}
        .d-chart-2 .pt{position:absolute;width:16px;height:16px;margin:-8px 0 0 -8px;display:flex;align-items:center;justify-content:center;cursor:default}
        .d-chart-2 .pt i{width:7px;height:7px;border-radius:50%;background:#fff;border:2px solid var(--blue);transition:transform .15s}
        .d-chart-2 .pt:hover i{transform:scale(1.45);background:var(--blue)}
        .d-chart-2 .xs{display:flex;justify-content:space-between;width:228px;margin:2px auto 0;font-size:9.5px;color:var(--sub)}
        .d-chart-2 .xs span{width:28px;text-align:center}
        .d-chart-2.hov .ln{animation:chart2-draw 1.2s cubic-bezier(.4,0,.2,1) both}
        .d-chart-2.hov .ar{animation:chart2-fade .8s .6s both}
        .d-chart-2.hov .pt{animation:chart2-pop .35s cubic-bezier(.34,1.56,.64,1) both}
        @keyframes chart2-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
        @keyframes chart2-fade{from{opacity:0}}
        @keyframes chart2-pop{from{transform:scale(0)}}`,
      init(el) { tipper(el); },
    },
    {
      ko: '도넛 차트', en: 'Donut chart', hint: 'hover',
      desc: '전체에서 각 항목이 차지하는 비율을 고리 조각으로 보여줘요. 카테고리별 매출처럼 합이 100%인 데이터에 써요.',
      prompt: '카테고리별 매출 비중을 보여주는 도넛 차트를 만들어줘. 지름 110px, 두께 14px 고리를 상의·하의·아우터·잡화 4조각으로 나누고 조각 사이에 1.5% 틈을 줘. 가운데에는 "총 매출 128만원"을 놓고, 조각에 마우스를 올리면 그 조각만 두께 18px로 두꺼워지며 가운데 글자가 "상의 42%"로 바뀌게 해줘. 처음 보일 때 조각이 12시 방향부터 800ms 동안 차례로 채워지고, 오른쪽에는 색 점과 이름·퍼센트 범례를 둬줘.',
      html: `<div class="bx"><div class="dn"><svg width="110" height="110" viewBox="0 0 110 110">${(() => { let c = 0; return DONUT.map((d, i) => { const s = `<circle cx="55" cy="55" r="42" pathLength="100" stroke="${d[2]}" stroke-dasharray="${d[1] - 1.5} ${101.5 - d[1]}" stroke-dashoffset="${-c}" data-i="${i}" style="animation-delay:${i * 180}ms"/>`; c += d[1]; return s; }).join(''); })()}</svg><div class="ct"><span>총 매출</span><b>128만원</b></div></div>
        <ul>${DONUT.map((d, i) => `<li data-i="${i}"><i style="background:${d[2]}"></i>${d[0]}<b>${d[1]}%</b></li>`).join('')}</ul></div>`,
      css: card('.d-chart-3', 250) + ` .d-chart-3 .bx{display:flex;align-items:center;gap:14px;padding:16px 14px}
        .d-chart-3 .dn{position:relative;width:110px;height:110px;flex:none}
        .d-chart-3 svg{transform:rotate(-90deg)}
        .d-chart-3 circle{fill:none;stroke-width:14;transition:stroke-width .2s,opacity .2s;cursor:default}
        .d-chart-3 .dim circle{opacity:.35} .d-chart-3 .dim circle.on{opacity:1;stroke-width:18}
        .d-chart-3 .ct{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none}
        .d-chart-3 .ct span{font-size:10px;color:var(--sub);font-weight:600}
        .d-chart-3 .ct b{font-size:15px;font-weight:800;letter-spacing:-.02em}
        .d-chart-3 ul{list-style:none;margin:0;padding:0;flex:1;display:flex;flex-direction:column;gap:7px}
        .d-chart-3 li{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--ink2);transition:opacity .2s}
        .d-chart-3 li i{width:8px;height:8px;border-radius:3px}
        .d-chart-3 li b{margin-left:auto;color:var(--ink)}
        .d-chart-3 .dim li{opacity:.4} .d-chart-3 .dim li.on{opacity:1}
        .d-chart-3.hov circle{animation:chart3-in .8s cubic-bezier(.22,1,.36,1) both}
        @keyframes chart3-in{from{stroke-dasharray:0 100}}`,
      init(el) {
        const bx = $(el, '.bx');
        const set = (i) => {
          bx.classList.toggle('dim', i != null);
          $$(el, 'circle,li').forEach(n => n.classList.toggle('on', n.getAttribute('data-i') === String(i)));
          $(el, '.ct span').textContent = i == null ? '총 매출' : DONUT[i][0];
          $(el, '.ct b').textContent = i == null ? '128만원' : DONUT[i][1] + '% · ' + DONUT[i][3] + '만';
        };
        $$(el, 'circle,li').forEach(n => { n.addEventListener('pointerenter', () => set(+n.getAttribute('data-i'))); n.addEventListener('pointerleave', () => set(null)); });
      },
    },
    {
      ko: '스파크라인', en: 'Sparkline', hint: 'hover',
      desc: '축과 눈금 없이 글자 옆에 붙는 아주 작은 선 그래프예요. 목록 한 줄마다 최근 흐름만 살짝 보여줄 때 써요.',
      prompt: '상품별 판매량 목록 각 줄에 붙일 스파크라인을 만들어줘. 왼쪽에 상품명(13px 굵게), 가운데에 80×28px 크기의 축 없는 1.5px 선 그래프, 오른쪽에 판매 수량과 증감률을 놓아줘. 오르면 빨강, 내리면 파랑(한국식)으로 선과 증감률을 같이 칠해줘. 선 위에 마우스를 움직이면 가장 가까운 점에 4px 점과 작은 툴팁이 따라다니게 하고, 처음 보일 때 선이 900ms 동안 그려지게 해줘. 그래프에는 "최근 10일 상승" 같은 aria-label을 붙여줘.',
      html: `<div class="bx">${SPARK.map((s, k) => { const p = sparkPts(s[4]); const col = s[3] ? 'var(--red)' : 'var(--blue)'; return `<div class="rw"><b class="nm">${s[0]}</b><div class="sp" data-k="${k}" aria-label="최근 10일 ${s[3] ? '상승' : '하락'}"><svg width="80" height="28" viewBox="0 0 80 28"><polyline points="${p.map(q => q.join(',')).join(' ')}" pathLength="1" stroke="${col}" style="animation-delay:${k * 150}ms"/><circle r="3" fill="${col}" cx="${p[9][0]}" cy="${p[9][1]}"/></svg></div><div class="vl"><b>${s[1]}</b><span style="color:${col}">${s[2]}</span></div></div>`; }).join('')}<div class="tip"></div></div>`,
      css: card('.d-chart-4', 250) + tipCss('.d-chart-4') + ` .d-chart-4 .bx{padding:6px 14px}
        .d-chart-4 .rw{display:flex;align-items:center;gap:10px;padding:11px 0;border-bottom:1px solid var(--bg)}
        .d-chart-4 .rw:nth-child(3){border-bottom:0}
        .d-chart-4 .nm{font-size:13px;width:48px}
        .d-chart-4 .sp{flex:1;display:flex;justify-content:center;cursor:crosshair}
        .d-chart-4 polyline{fill:none;stroke-width:1.5;stroke-linejoin:round;stroke-linecap:round;stroke-dasharray:1}
        .d-chart-4 .vl{text-align:right;display:flex;flex-direction:column;font-variant-numeric:tabular-nums}
        .d-chart-4 .vl b{font-size:12px} .d-chart-4 .vl span{font-size:11px;font-weight:700}
        .d-chart-4.hov polyline{animation:chart4-draw .9s cubic-bezier(.4,0,.2,1) both}
        @keyframes chart4-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}`,
      init(el) {
        const bx = $(el, '.bx'), tip = $(el, '.tip');
        $$(el, '.sp').forEach(sp => {
          const k = +sp.getAttribute('data-k'), s = SPARK[k], p = sparkPts(s[4]), dot = sp.querySelector('circle'), svg = sp.querySelector('svg');
          const reset = () => { dot.setAttribute('cx', p[9][0]); dot.setAttribute('cy', p[9][1]); tip.classList.remove('on'); };
          sp.addEventListener('pointermove', e => {
            const r = svg.getBoundingClientRect(), a = bx.getBoundingClientRect();
            const i = Math.max(0, Math.min(9, Math.round((e.clientX - r.left) / r.width * 9)));
            dot.setAttribute('cx', p[i][0]); dot.setAttribute('cy', p[i][1]);
            tip.textContent = `${i === 9 ? '오늘' : (9 - i) + '일 전'} · ${s[4][i]}`;
            tip.style.left = (r.left - a.left + p[i][0]) + 'px'; tip.style.top = (r.top - a.top + p[i][1] - 2) + 'px'; tip.classList.add('on');
          });
          sp.addEventListener('pointerleave', reset);
        });
      },
    },
    {
      ko: '게이지', en: 'Gauge', hint: 'hover',
      desc: '반원 눈금 위 바늘로 값이 범위 안 어디쯤인지 보여줘요. 멤버십 점수, 속도, 배터리처럼 최소와 최대가 있는 값에 써요.',
      prompt: '회원 멤버십 점수를 보여주는 반원 게이지를 만들어줘. 너비 200px 반원에 두께 14px 회색 트랙을 깔고, 0~1000점 중 현재 점수만큼 왼쪽부터 파란 호를 채워줘. 가운데 아래에서 바늘이 점수 위치를 가리키고, 처음 보일 때 바늘과 호가 0에서 820점까지 1.4초 동안 살짝 튕기듯(easeOutBack) 올라가며 숫자도 함께 세어 올라가게 해줘. 아래에 "상위 12%"를 파란 알약 배지로 붙이고, role="meter"와 aria-valuenow를 넣어줘.',
      html: `<div class="bx" role="meter" aria-valuemin="0" aria-valuemax="1000" aria-valuenow="820"><svg width="200" height="112" viewBox="0 0 200 112"><path class="tk" d="M20 100A80 80 0 0 1 180 100" pathLength="100"/><path class="fl" d="M20 100A80 80 0 0 1 180 100" pathLength="100"/><g class="nd"><line x1="100" y1="100" x2="100" y2="42"/><circle cx="100" cy="100" r="6"/></g><text x="16" y="111">0</text><text x="184" y="111" text-anchor="end">1000</text></svg>
        <div class="sc"><span>멤버십 점수</span><b>820</b><em>상위 12%</em></div></div>`,
      css: card('.d-chart-5', 230) + ` .d-chart-5 .bx{display:flex;flex-direction:column;align-items:center;padding:14px 12px 12px}
        .d-chart-5 path{fill:none;stroke-width:14;stroke-linecap:round}
        .d-chart-5 .tk{stroke:var(--bg)} .d-chart-5 .fl{stroke:var(--blue);stroke-dasharray:100;stroke-dashoffset:18}
        .d-chart-5 .nd{transform-origin:100px 100px;transform:rotate(57.6deg)}
        .d-chart-5 .nd line{stroke:var(--ink);stroke-width:3;stroke-linecap:round} .d-chart-5 .nd circle{fill:var(--ink)}
        .d-chart-5 text{font-size:9px;fill:var(--sub)}
        .d-chart-5 .sc{display:flex;align-items:center;gap:6px;margin-top:4px}
        .d-chart-5 .sc span{font-size:11px;color:var(--sub);font-weight:600}
        .d-chart-5 .sc b{font-size:22px;font-weight:800;font-variant-numeric:tabular-nums;letter-spacing:-.03em}
        .d-chart-5 .sc em{font-style:normal;font-size:10px;font-weight:700;color:var(--blue);background:var(--blue-soft);padding:3px 7px;border-radius:99px}`,
      init(el) {
        el._set = (v) => {
          $(el, '.fl').style.strokeDashoffset = 100 - Math.max(0, Math.min(100, v / 10));
          $(el, '.nd').style.transform = `rotate(${-90 + v / 1000 * 180}deg)`;
          $(el, '.sc b').textContent = Math.round(Math.max(0, v)); $(el, '.bx').setAttribute('aria-valuenow', Math.round(v));
        };
        el._set(820);
      },
      enter(el) { el._set(0); tween(el, 1400, t => el._set(820 * t), t => { const c = 1.4; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); }); },
      leave(el) { stop(el); el._set(820); },
    },
    {
      ko: '진행 링', en: 'Progress ring', hint: 'hover',
      desc: '목표 여러 개의 달성률을 겹친 고리로 한 번에 보여줘요. 운동 기록처럼 하루 목표가 몇 가지일 때 써요.',
      prompt: '하루 활동 목표를 보여주는 진행 링을 만들어줘. 반지름 48·36·24px인 고리 3개를 두께 10px로 겹치고, 이동(빨강)·운동(초록)·서기(파랑) 색을 각각 20% 투명도 트랙 위에 칠해줘. 처음 보일 때 바깥 고리부터 150ms 간격으로 900ms 동안 채워지게 하고, 고리에 마우스를 올리면 "이동 380/500kcal" 툴팁과 함께 오른쪽 범례 줄이 강조되게 해줘. 범례에는 색 점·이름·퍼센트를 넣고 색만으로 구분되지 않게 이름을 꼭 함께 써줘.',
      html: `<div class="bx"><div class="rg"><svg width="120" height="120" viewBox="0 0 120 120">${RINGS.map((r, i) => `<circle class="tr" cx="60" cy="60" r="${r[3]}" stroke="${r[2]}"/><circle class="fg" cx="60" cy="60" r="${r[3]}" stroke="${r[2]}" pathLength="100" stroke-dasharray="${r[1]} 100" data-i="${i}" data-tip="${r[0]} ${r[4]}" style="animation-delay:${i * 150}ms"/>`).join('')}</svg></div>
        <ul>${RINGS.map((r, i) => `<li data-i="${i}"><i style="background:${r[2]}"></i><span>${r[0]}</span><b>${r[1]}%</b></li>`).join('')}</ul><div class="tip"></div></div>`,
      css: card('.d-chart-6', 250) + tipCss('.d-chart-6') + ` .d-chart-6 .bx{display:flex;align-items:center;gap:12px;padding:14px 12px}
        .d-chart-6 svg{transform:rotate(-90deg);display:block}
        .d-chart-6 circle{fill:none;stroke-width:10}
        .d-chart-6 .tr{opacity:.18}
        .d-chart-6 .fg{stroke-linecap:round;cursor:default;transition:stroke-width .2s}
        .d-chart-6 .fg:hover{stroke-width:12}
        .d-chart-6 ul{list-style:none;margin:0;padding:0;flex:1;display:flex;flex-direction:column;gap:8px}
        .d-chart-6 li{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--ink2);padding:3px 5px;border-radius:7px;transition:background .2s}
        .d-chart-6 li i{width:8px;height:8px;border-radius:50%}
        .d-chart-6 li b{margin-left:auto;color:var(--ink);font-size:13px}
        .d-chart-6 li.on{background:var(--bg)}
        .d-chart-6.hov .fg{animation:chart6-in .9s cubic-bezier(.22,1,.36,1) both}
        @keyframes chart6-in{from{stroke-dasharray:0 100}}`,
      init(el) {
        tipper(el);
        $$(el, '.fg').forEach(c => {
          const li = $(el, `li[data-i="${c.getAttribute('data-i')}"]`);
          c.addEventListener('pointerenter', () => li.classList.add('on')); c.addEventListener('pointerleave', () => li.classList.remove('on'));
        });
      },
    },
    {
      ko: '히트맵', en: 'Heatmap', hint: 'hover',
      desc: '날짜별 칸의 색 진하기로 얼마나 자주 했는지 보여줘요. 깃허브 잔디처럼 꾸준함이나 활동량을 한눈에 볼 때 써요.',
      prompt: '깃허브 잔디 같은 활동 히트맵을 만들어줘. 가로 15주 × 세로 7요일 격자에 11px 정사각형 칸을 3px 간격으로 놓고 모서리는 3px로 해줘. 기록 수에 따라 0~4단계로 나눠 회색, 연파랑에서 진파랑까지 5단계 색을 칠하고, 칸에 올리면 "9월 3일 · 기록 4개" 툴팁을 띄워줘. 처음 보일 때 왼쪽 열부터 35ms 간격으로 칸이 톡톡 나타나게 하고, 아래에 "적음 □□□□□ 많음" 범례를 달아줘.',
      html: `<div class="bx"><div class="hd"><b>최근 15주</b><span>기록 ${HEAT.total}개</span></div><div class="gr">${HEAT.html}</div><div class="lg">적음<i class="l0"></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i>많음</div><div class="tip"></div></div>`,
      css: card('.d-chart-7', 250) + tipCss('.d-chart-7') + ` .d-chart-7 .bx{padding:12px}
        .d-chart-7 .hd{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:9px}
        .d-chart-7 .hd b{font-size:13px} .d-chart-7 .hd span{font-size:12px;font-weight:700;color:var(--blue)}
        .d-chart-7 .gr{display:grid;grid-template-columns:repeat(15,11px);grid-template-rows:repeat(7,11px);gap:3px;justify-content:center}
        .d-chart-7 .gr i{border-radius:3px;cursor:default;transition:transform .12s}
        .d-chart-7 .gr i:hover{transform:scale(1.3);outline:1.5px solid var(--ink);outline-offset:-1px}
        .d-chart-7 .l0{background:#eceef1} .d-chart-7 .l1{background:#cfe1fd} .d-chart-7 .l2{background:#93bdf9} .d-chart-7 .l3{background:#5a9af5} .d-chart-7 .l4{background:#1b64da}
        .d-chart-7 .lg{display:flex;align-items:center;justify-content:flex-end;gap:3px;font-size:10px;color:var(--sub);margin-top:9px}
        .d-chart-7 .lg i{width:9px;height:9px;border-radius:2px}
        .d-chart-7.hov .gr i{animation:chart7-in .35s cubic-bezier(.34,1.56,.64,1) both}
        @keyframes chart7-in{from{transform:scale(0);opacity:0}}`,
      init(el) { tipper(el); },
    },
    {
      ko: 'KPI 카드', en: 'KPI card', hint: 'click',
      desc: '가장 중요한 숫자 하나를 크게 보여주고 지난 기간보다 얼마나 변했는지 붙여줘요. 대시보드 맨 위 요약 칸에 써요.',
      prompt: '대시보드 맨 위에 놓을 KPI 카드를 만들어줘. 왼쪽 위에 지표 이름(12px 회색), 오른쪽 위에 "주/월" 세그먼트 토글을 두고, 가운데에 값을 26px 굵게 크게 보여줘. 값 아래에 증감률 배지를 붙이는데 상승은 빨강 ▲, 하락은 파랑 ▼(한국식)로 하고 "지난달보다"를 덧붙여줘. 기간을 바꾸면 숫자가 600ms 동안 세어 올라가고, 맨 아래 7칸 미니 막대에 올리면 그날 값을 툴팁으로 보여줘. 숫자는 tabular-nums로 흔들리지 않게 해줘.',
      html: `<div class="bx"><div class="hd"><span>매출</span><div class="sg"><button>주</button><button class="on">월</button></div></div><b class="v">₩12,480,000</b><div class="dl"><em>▲ 12.4%</em><span>지난달보다</span></div><div class="mb"></div><div class="tip"></div></div>`,
      css: card('.d-chart-8', 230) + tipCss('.d-chart-8') + btnReset('.d-chart-8') + ` .d-chart-8 .bx{padding:14px 16px}
        .d-chart-8 .hd{display:flex;justify-content:space-between;align-items:center}
        .d-chart-8 .hd>span{font-size:12px;color:var(--sub);font-weight:700}
        .d-chart-8 .sg{display:flex;background:var(--bg);border-radius:8px;padding:2px}
        .d-chart-8 .sg button{font-size:11px;font-weight:700;color:var(--sub);padding:3px 9px;border-radius:6px;transition:background .2s,color .2s}
        .d-chart-8 .sg button.on{background:#fff;color:var(--ink);box-shadow:0 1px 3px rgba(0,0,0,.08)}
        .d-chart-8 .v{display:block;font-size:26px;font-weight:800;letter-spacing:-.03em;margin-top:8px;font-variant-numeric:tabular-nums}
        .d-chart-8 .dl{display:flex;align-items:center;gap:6px;margin-top:4px;font-size:11px;color:var(--sub)}
        .d-chart-8 .dl em{font-style:normal;font-weight:800;padding:2px 6px;border-radius:6px;color:var(--red);background:#ffeef0}
        .d-chart-8 .dl em.dn{color:var(--blue);background:var(--blue-soft)}
        .d-chart-8 .mb{display:flex;align-items:flex-end;gap:5px;height:40px;margin-top:12px}
        .d-chart-8 .mb i{flex:1;border-radius:3px;background:#dbe8fd;transition:height .5s cubic-bezier(.22,1,.36,1),background .2s;cursor:default}
        .d-chart-8 .mb i:last-child,.d-chart-8 .mb i:hover{background:var(--blue)}`,
      init(el) {
        const D = {
          월: { v: 12480000, d: '▲ 12.4%', up: 1, t: '지난달보다', bars: [62, 70, 58, 80, 76, 88, 100], lb: ['6월', '7월', '8월', '9월', '10월', '11월', '12월'] },
          주: { v: 2910000, d: '▼ 3.1%', up: 0, t: '지난주보다', bars: [80, 64, 90, 72, 100, 84, 70], lb: ['월', '화', '수', '목', '금', '토', '일'] },
        };
        let cur = '월', from = 12480000;
        const mb = $(el, '.mb');
        mb.innerHTML = '<i></i>'.repeat(7);
        const show = (k, anim) => {
          const d = D[k];
          $$(el, '.sg button').forEach(b => b.classList.toggle('on', b.textContent === k));
          const em = $(el, '.dl em'); em.textContent = d.d; em.classList.toggle('dn', !d.up); $(el, '.dl span').textContent = d.t;
          $$(mb, 'i').forEach((b, i) => { b.style.height = d.bars[i] + '%'; b.setAttribute('data-tip', `${d.lb[i]} ₩${won(Math.round(d.v * d.bars[i] / 100 / (k === '월' ? 1 : 7) / 1000) * 1000)}`); });
          const a = anim ? from : d.v;
          tween(el, anim ? 600 : 1, t => { $(el, '.v').textContent = '₩' + won(Math.round((a + (d.v - a) * t) / 1000) * 1000); });
          from = d.v; cur = k;
        };
        $$(el, '.sg button').forEach(b => b.addEventListener('click', () => { if (b.textContent !== cur) show(b.textContent, true); }));
        show('월'); tipper(el);
        el._count = () => { from = 0; show(cur, true); };
      },
      enter(el) { el._count(); },
    },
    {
      ko: '누적 막대', en: 'Stacked bar', hint: 'click',
      desc: '막대 하나를 여러 색 조각으로 쌓아 합계와 구성을 함께 보여줘요. 채널별 월 매출처럼 쪼개 보고 싶은 합계에 써요.',
      prompt: '월별 채널별 매출을 보여주는 누적 막대 그래프를 만들어줘. 막대 5개(너비 최대 26px, 위 모서리 6px)를 자사몰·네이버·인스타 3조각으로 아래부터 쌓고, 막대 위에는 합계를 11px로 적어줘. 조각에 마우스를 올리면 "11월 네이버 27만" 툴팁을 띄우고, 위쪽 범례를 누르면 그 항목이 꺼지면서 나머지 조각이 400ms cubic-bezier(.22,1,.36,1)로 다시 쌓이게 해줘. 범례는 aria-pressed 토글 버튼으로 만들어줘.',
      html: `<div class="bx"><div class="lg">${SNAME.map((n, i) => `<button class="on" data-s="${i}" aria-pressed="true"><i style="background:${SCOL[i]}"></i>${n}</button>`).join('')}</div>
        <div class="ch">${STACK.map(m => `<div class="col"><span class="tt"></span><div class="stk">${m[1].map((v, i) => `<i style="background:${SCOL[i]}" data-tip="${m[0]} ${SNAME[i]} ${v}만"></i>`).join('')}</div><span class="mo">${m[0]}</span></div>`).join('')}</div><div class="tip"></div></div>`,
      css: card('.d-chart-9') + tipCss('.d-chart-9') + btnReset('.d-chart-9') + ` .d-chart-9 .bx{padding:12px 14px}
        .d-chart-9 .lg{display:flex;gap:4px;margin-bottom:6px}
        .d-chart-9 .lg button{display:flex;align-items:center;gap:4px;font-size:11px;font-weight:700;color:var(--sub);padding:4px 7px;border-radius:7px;background:var(--bg);transition:opacity .2s}
        .d-chart-9 .lg button.on{color:var(--ink2)} .d-chart-9 .lg button:not(.on){opacity:.45;text-decoration:line-through}
        .d-chart-9 .lg i{width:8px;height:8px;border-radius:2px}
        .d-chart-9 .ch{display:flex;gap:10px;height:132px}
        .d-chart-9 .col{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end}
        .d-chart-9 .tt{font-size:10px;font-weight:700;color:var(--ink2);margin-bottom:3px;font-variant-numeric:tabular-nums}
        .d-chart-9 .stk{width:100%;max-width:26px;display:flex;flex-direction:column-reverse;border-radius:6px 6px 2px 2px;overflow:hidden;transform-origin:bottom}
        .d-chart-9 .stk i{display:block;height:0;transition:height .4s cubic-bezier(.22,1,.36,1),filter .15s;cursor:default}
        .d-chart-9 .stk i:hover{filter:brightness(.88)}
        .d-chart-9 .mo{font-size:10px;color:var(--sub);margin-top:5px;font-weight:600}
        .d-chart-9.hov .stk{animation:chart9-grow .6s cubic-bezier(.22,1,.36,1) both}
        .d-chart-9.hov .col:nth-child(2) .stk{animation-delay:60ms} .d-chart-9.hov .col:nth-child(3) .stk{animation-delay:120ms} .d-chart-9.hov .col:nth-child(4) .stk{animation-delay:180ms} .d-chart-9.hov .col:nth-child(5) .stk{animation-delay:240ms}
        @keyframes chart9-grow{from{transform:scaleY(0)}}`,
      init(el) {
        const vis = [1, 1, 1];
        const render = () => {
          const tot = STACK.map(m => m[1].reduce((a, v, i) => a + (vis[i] ? v : 0), 0));
          const mx = Math.max.apply(null, tot) || 1;
          $$(el, '.col').forEach((c, k) => {
            $$(c, '.stk i').forEach((s, i) => { s.style.height = (vis[i] ? STACK[k][1][i] / mx * 96 : 0) + 'px'; });
            c.querySelector('.tt').textContent = tot[k] + '만';
          });
        };
        $$(el, '.lg button').forEach(b => b.addEventListener('click', () => {
          const i = +b.getAttribute('data-s');
          if (vis[i] && vis.filter(Boolean).length === 1) return;
          vis[i] = vis[i] ? 0 : 1; b.classList.toggle('on', !!vis[i]); b.setAttribute('aria-pressed', !!vis[i]); render();
        }));
        render(); tipper(el);
      },
    },
  ]);

  /* ================= 지도 화면 ================= */
  const pinCss = (s) => `${s} .pin{position:absolute;width:0;height:0}
    ${s} .pn{position:absolute;left:-11px;top:-30px;width:22px;height:30px}
    ${s} .hd{width:22px;height:22px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:var(--red);box-shadow:-1px 2px 4px rgba(0,0,0,.2);border:2px solid #fff;box-sizing:border-box}
    ${s} .hd::after{content:'';position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;background:#fff}
    ${s} .sh{position:absolute;left:-6px;top:-3px;width:12px;height:5px;border-radius:50%;background:rgba(0,0,0,.2)}`;
  const PRICES = [
    { x: 150, y: 110, p: '12만', n: '성수동 감성 원룸', r: '4.8', g: 'linear-gradient(135deg,#ffb36b,#f0627e)' },
    { x: 262, y: 104, p: '9.8만', n: '서울숲 뷰 스튜디오', r: '4.6', g: 'linear-gradient(135deg,#6fb4ff,#7c5cff)' },
    { x: 186, y: 192, p: '15만', n: '뚝섬 한강 투룸', r: '4.9', g: 'linear-gradient(135deg,#4fd1a5,#2a9d8f)' },
    { x: 296, y: 176, p: '8.5만', n: '건대 역세권 원룸', r: '4.5', g: 'linear-gradient(135deg,#ffd36b,#ff9f2e)' },
    { x: 108, y: 180, p: '11만', n: '왕십리 복층 하우스', r: '4.7', g: 'linear-gradient(135deg,#c9b8ff,#7c5cff)' },
  ];
  const CAFES = [['블루보틀 성수', '320m · ★4.7', '#6fb4ff'], ['어니언 성수', '450m · ★4.6', '#ffb36b'], ['대림창고', '610m · ★4.5', '#4fd1a5'], ['카페 포제', '780m · ★4.8', '#c9b8ff'], ['로우키', '900m · ★4.4', '#ffd36b']];
  const RPINS = [[150, 120], [262, 128], [184, 210], [286, 196], [120, 160], [240, 86], [330, 150], [96, 230], [210, 250], [340, 230], [160, 70]];

  UX.items('map', [
    {
      ko: '핀', en: 'Map pin', hint: 'hover',
      desc: '지도 위 특정 장소를 물방울 모양 표시로 콕 찍어 보여줘요. 가게 위치나 검색 결과를 지도에 올릴 때 써요.',
      prompt: '지도 위에 장소를 표시하는 핀을 만들어줘. 22px 물방울 모양(원의 한 모서리만 뾰족, 흰 테두리 2px)에 가운데 흰 점을 넣고, 핀 끝 아래에 12×5px 타원 그림자를 깔아줘. 처음 보일 때 핀이 위에서 떨어져 바닥에 튕기며 꽂히게 하고(550ms, cubic-bezier(.34,1.56,.64,1), 핀마다 100ms 간격), 선택된 핀만 파랑으로 크게 보여 위에 장소 이름 말풍선을 띄워줘. 핀 버튼에는 장소명 aria-label을 넣어줘.',
      html: `<div class="map">${MAP}
        <div class="pin" style="left:150px;top:118px;--d:120ms"><b class="sh"></b><div class="pn"><div class="hd"></div></div></div>
        <div class="pin" style="left:290px;top:196px;--d:240ms"><b class="sh"></b><div class="pn"><div class="hd"></div></div></div>
        <div class="pin" style="left:128px;top:214px;--d:360ms"><b class="sh"></b><div class="pn"><div class="hd"></div></div></div>
        <div class="pin mn" style="left:214px;top:150px;--d:0ms"><b class="sh"></b><div class="pn"><div class="hd"></div></div><span class="lb">성수 카페 <em>★4.8</em></span></div></div>`,
      css: mapCss('.d-map-1') + pinCss('.d-map-1') + `
        .d-map-1 .mn .pn{left:-15px;top:-40px;width:30px;height:40px} .d-map-1 .mn .hd{width:30px;height:30px;background:var(--blue)}
        .d-map-1 .mn .hd::after{width:9px;height:9px;margin:-4.5px 0 0 -4.5px}
        .d-map-1 .lb{position:absolute;left:0;bottom:46px;transform:translateX(-50%);background:#fff;padding:5px 9px;border-radius:8px;font-size:11px;font-weight:800;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,.12)}
        .d-map-1 .lb em{font-style:normal;color:var(--sub);font-weight:600;margin-left:2px}
        .d-map-1.hov .pn{animation:map1-drop .55s var(--d) cubic-bezier(.34,1.56,.64,1) both}
        .d-map-1.hov .sh{animation:map1-sh .55s var(--d) cubic-bezier(.34,1.56,.64,1) both}
        .d-map-1.hov .lb{animation:map1-lb .3s calc(var(--d) + 650ms) cubic-bezier(.22,1,.36,1) both}
        @keyframes map1-drop{0%{transform:translateY(-130px);opacity:0}30%{opacity:1}}
        @keyframes map1-sh{0%{transform:scale(0);opacity:0}}
        @keyframes map1-lb{from{opacity:0;transform:translate(-50%,6px)}}`,
    },
    {
      ko: '클러스터', en: 'Marker cluster', hint: 'click',
      desc: '가까이 모인 핀 여러 개를 숫자 동그라미 하나로 묶어 보여줘요. 핀이 많아 지도가 어지러울 때 써요.',
      prompt: '지도에서 가까운 핀들을 묶어 보여주는 클러스터를 만들어줘. 묶인 핀 개수를 지름 36px 파란 원 안에 흰 숫자(14px 굵게)로 쓰고, 바깥에 6px 반투명 파랑 링을 둘러줘. 클러스터를 누르면 원이 작아져 사라지면서 안의 핀들이 원래 자리로 400ms cubic-bezier(.34,1.56,.64,1)로 40ms 간격 퍼져 나가게 해줘. 위쪽에 "다시 묶기" 칩을 띄워 되돌릴 수 있게 하고, 클러스터 버튼에 "핀 5개, 눌러서 펼치기" aria-label을 넣어줘.',
      html: `<div class="map">${MAP}
        <div class="cl" style="left:160px;top:124px">${[[-30, -18], [24, -24], [-8, 26], [34, 14], [-36, 16]].map((p, i) => `<i class="cp" style="--x:${p[0]}px;--y:${p[1]}px;transition-delay:${i * 40}ms"></i>`).join('')}<button class="cb" aria-label="핀 5개, 눌러서 펼치기">5</button></div>
        <div class="cl" style="left:272px;top:196px">${[[-26, -20], [28, -12], [-14, 24], [20, 26]].map((p, i) => `<i class="cp" style="--x:${p[0]}px;--y:${p[1]}px;transition-delay:${i * 40}ms"></i>`).join('')}<button class="cb" aria-label="핀 4개, 눌러서 펼치기">4</button></div></div>
        <button class="rg">${ic(I.refresh, 12)}다시 묶기</button>`,
      css: mapCss('.d-map-2') + btnReset('.d-map-2') + `
        .d-map-2 .cl{position:absolute;width:0;height:0}
        .d-map-2 .cb{position:absolute;left:-18px;top:-18px;width:36px;height:36px;border-radius:50%;background:var(--blue);color:#fff;font-size:14px;font-weight:800;box-shadow:0 0 0 6px rgba(49,130,246,.25),0 3px 8px rgba(0,0,0,.15);transition:transform .3s cubic-bezier(.22,1,.36,1),opacity .25s}
        .d-map-2 .cb:hover{transform:scale(1.08)}
        .d-map-2.hov .cl:not(.open) .cb{animation:map2-pulse 1.6s ease-in-out infinite}
        .d-map-2 .cp{position:absolute;left:-7px;top:-7px;width:14px;height:14px;border-radius:50%;background:var(--red);border:2.5px solid #fff;box-shadow:0 2px 4px rgba(0,0,0,.2);transform:scale(0);opacity:0;transition:transform .4s cubic-bezier(.34,1.56,.64,1),opacity .2s}
        .d-map-2 .open .cp{transform:translate(var(--x),var(--y)) scale(1);opacity:1}
        .d-map-2 .open .cb{transform:scale(.3);opacity:0;pointer-events:none}
        .d-map-2 .rg{position:absolute;top:12px;left:50%;transform:translate(-50%,-50px);display:flex;align-items:center;gap:4px;background:#fff;font-size:11px;font-weight:700;color:var(--ink2);padding:6px 11px;border-radius:99px;box-shadow:0 2px 8px rgba(0,0,0,.12);transition:transform .35s cubic-bezier(.22,1,.36,1);z-index:3}
        .d-map-2 .rg.on{transform:translate(-50%,0)}
        @keyframes map2-pulse{50%{box-shadow:0 0 0 10px rgba(49,130,246,.12),0 3px 8px rgba(0,0,0,.15)}}`,
      init(el) {
        const sync = () => $(el, '.rg').classList.toggle('on', !!$(el, '.cl.open'));
        $$(el, '.cb').forEach(b => b.addEventListener('click', () => { b.parentNode.classList.add('open'); sync(); }));
        $(el, '.rg').addEventListener('click', () => { $$(el, '.cl').forEach(c => c.classList.remove('open')); sync(); });
      },
    },
    {
      ko: '내 위치 점', en: 'My location dot', hint: 'hover',
      desc: '지금 내가 있는 곳을 파란 점과 퍼지는 물결로 보여줘요. 부채꼴은 휴대폰이 향한 방향이에요. 길찾기, 배달 앱에 써요.',
      prompt: '지도에 현재 위치를 보여주는 내 위치 점을 만들어줘. 지름 16px 파란 점에 3px 흰 테두리와 그림자를 주고, 뒤에서 같은 크기의 연파랑 원이 1.8초마다 4배로 퍼지며 사라지게 해줘. 점 위쪽으로 60° 부채꼴(파랑 35%→투명 그라데이션)을 붙여 기기가 향한 방향을 보여주고, 방향이 바뀌면 transform rotate를 300ms로 부드럽게 돌려줘. 위치 정확도가 낮으면 반경 원을 연하게 크게 그려주고, 위치 권한이 없을 때 안내 문구를 보여줘.',
      html: `<div class="map">${MAP}<div class="me"><i class="ac"></i><i class="cn"></i><i class="ha"></i><i class="dt"></i></div></div><div class="chip"><i></i>내 위치 · 정확도 12m</div>`,
      css: mapCss('.d-map-3') + `
        .d-map-3 .me{position:absolute;left:210px;top:160px;width:0;height:0}
        .d-map-3 .me i{position:absolute;display:block;border-radius:50%}
        .d-map-3 .ac{left:-40px;top:-40px;width:80px;height:80px;background:rgba(49,130,246,.08);border:1px solid rgba(49,130,246,.2)}
        .d-map-3 .cn{left:-34px;top:-34px;width:68px;height:68px;background:conic-gradient(from -30deg,rgba(49,130,246,.4) 0 60deg,transparent 60deg);-webkit-mask:radial-gradient(circle,#000 15%,transparent 70%);mask:radial-gradient(circle,#000 15%,transparent 70%);transform:rotate(20deg);transition:transform .3s}
        .d-map-3 .ha{left:-8px;top:-8px;width:16px;height:16px;background:rgba(49,130,246,.35)}
        .d-map-3 .dt{left:-8px;top:-8px;width:16px;height:16px;background:var(--blue);border:3px solid #fff;box-sizing:border-box;box-shadow:0 1px 4px rgba(0,0,0,.25)}
        .d-map-3.hov .ha{animation:map3-pulse 1.8s cubic-bezier(.22,1,.36,1) infinite}
        .d-map-3.hov .cn{animation:map3-turn 3.6s ease-in-out infinite}
        .d-map-3 .chip{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);display:flex;align-items:center;gap:6px;background:#fff;font-size:11px;font-weight:700;padding:6px 11px;border-radius:99px;box-shadow:0 2px 8px rgba(0,0,0,.1);white-space:nowrap}
        .d-map-3 .chip i{width:7px;height:7px;border-radius:50%;background:var(--blue)}
        @keyframes map3-pulse{0%{transform:scale(1);opacity:.9}100%{transform:scale(4);opacity:0}}
        @keyframes map3-turn{0%,100%{transform:rotate(20deg)}35%{transform:rotate(-40deg)}70%{transform:rotate(75deg)}}`,
    },
    {
      ko: '경로선', en: 'Route line', hint: 'hover',
      desc: '출발지에서 도착지까지 갈 길을 굵은 선으로 이어 보여줘요. 길찾기, 택시 호출, 배달 추적 화면에 써요.',
      prompt: '길찾기 결과를 보여주는 경로선을 만들어줘. 지도 위 SVG path로 도로를 따라 6px 파란 선을 그리고, 그 아래에 10px 흰 선을 깔아 테두리처럼 보이게 해줘(stroke-linejoin: round). 출발지는 흰 테두리 파란 원, 도착지는 핀으로 표시하고, 처음 보일 때 선이 출발지부터 1.6초 cubic-bezier(.65,0,.35,1)로 그려지면서 작은 점이 같은 속도로 따라가게 해줘. 다 그려지면 위쪽에 "18분 · 4.2km" 칩을 띄우고, 경로 요약은 텍스트로도 제공해줘.',
      html: `<div class="map">${MAP}<svg class="rt" width="420" height="320" viewBox="0 0 420 320"><path class="cs" d="M123 236 L123 166 L210 166 L210 85 L313 85"/><path class="ln" d="M123 236 L123 166 L210 166 L210 85 L313 85" pathLength="1"/></svg>
        <i class="car"></i><i class="st0"></i><div class="pin"><b class="sh"></b><div class="pn"><div class="hd"></div></div></div></div><div class="eta"><b>18분</b> · 4.2km · 신호 6개</div>`,
      css: mapCss('.d-map-4') + pinCss('.d-map-4') + `
        .d-map-4 .rt{position:absolute;left:0;top:0;overflow:visible}
        .d-map-4 .rt path{fill:none;stroke-linecap:round;stroke-linejoin:round}
        .d-map-4 .cs{stroke:#fff;stroke-width:10} .d-map-4 .ln{stroke:var(--blue);stroke-width:6;stroke-dasharray:1}
        .d-map-4 .st0{position:absolute;left:116px;top:229px;width:14px;height:14px;border-radius:50%;background:#fff;border:4px solid var(--blue);box-sizing:border-box}
        .d-map-4 .pin{left:313px;top:85px}
        .d-map-4 .car{position:absolute;left:0;top:0;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:#fff;border:3px solid var(--ink);box-sizing:border-box;offset-path:path('M123 236 L123 166 L210 166 L210 85 L313 85');offset-distance:100%;offset-rotate:0deg;opacity:0}
        .d-map-4 .eta{position:absolute;top:12px;left:12px;background:#fff;font-size:11px;color:var(--ink2);padding:7px 11px;border-radius:10px;box-shadow:0 2px 8px rgba(0,0,0,.1)}
        .d-map-4 .eta b{color:var(--blue);font-size:13px}
        .d-map-4.hov .ln{animation:map4-draw 1.6s cubic-bezier(.65,0,.35,1) both}
        .d-map-4.hov .car{animation:map4-car 1.6s cubic-bezier(.65,0,.35,1) both}
        .d-map-4.hov .eta{animation:map4-eta .35s 1.5s cubic-bezier(.22,1,.36,1) both}
        @keyframes map4-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
        @keyframes map4-car{0%{offset-distance:0%;opacity:1}95%{opacity:1}100%{offset-distance:100%;opacity:0}}
        @keyframes map4-eta{from{opacity:0;transform:translateY(-8px)}}`,
    },
    {
      ko: '가격 마커', en: 'Price marker', hint: 'click',
      desc: '핀 대신 가격을 적은 말풍선을 지도에 올려 바로 비교하게 해줘요. 숙소, 부동산, 중고거래 지도에 써요.',
      prompt: '숙소 지도에 쓸 가격 마커를 만들어줘. 흰 알약(높이 24px, 좌우 9px 패딩, 아래 꼬리 6px)에 가격을 11px 굵게 쓰고 옅은 그림자를 줘. 마커를 누르면 파란 배경·흰 글자로 바뀌며 1.12배 커지고 맨 앞으로 올라오게 하고(200ms), 아래에서 숙소 카드(썸네일 44px·이름·평점·1박 가격)가 300ms 동안 올라오게 해줘. 한 번 본 마커는 글자를 회색으로 바꿔 구분하고, 지도 빈 곳을 누르면 선택을 풀어줘.',
      html: `<div class="map">${MAP}${PRICES.map((p, i) => `<button class="mk" style="left:${p.x}px;top:${p.y}px" data-i="${i}">${p.p}</button>`).join('')}</div>
        <div class="cd"><i class="th"></i><div><b class="nm"></b><span class="rt"></span></div><em class="pr"></em></div>`,
      css: mapCss('.d-map-5') + btnReset('.d-map-5') + `
        .d-map-5 .mk{position:absolute;height:24px;padding:0 9px;transform:translate(-50%,-100%);background:#fff;border-radius:99px;font-size:11px;font-weight:800;color:var(--ink);box-shadow:0 2px 6px rgba(0,0,0,.18);transition:transform .2s cubic-bezier(.22,1,.36,1),background .2s,color .2s;z-index:1}
        .d-map-5 .mk::after{content:'';position:absolute;left:50%;bottom:-5px;width:8px;height:8px;margin-left:-4px;background:inherit;transform:rotate(45deg);border-radius:1px}
        .d-map-5 .mk:hover{transform:translate(-50%,-100%) scale(1.06)}
        .d-map-5 .mk.seen{color:var(--sub)}
        .d-map-5 .mk.on{background:var(--blue);color:#fff;transform:translate(-50%,-100%) scale(1.12);z-index:3}
        .d-map-5 .cd{position:absolute;left:10px;right:10px;bottom:10px;display:flex;align-items:center;gap:10px;background:#fff;border-radius:14px;padding:9px;box-shadow:0 4px 16px rgba(0,0,0,.12);transform:translateY(130%);transition:transform .3s cubic-bezier(.22,1,.36,1);z-index:4}
        .d-map-5 .cd.on{transform:none}
        .d-map-5 .th{width:44px;height:44px;border-radius:10px;flex:none}
        .d-map-5 .cd div{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
        .d-map-5 .nm{font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis} .d-map-5 .rt{font-size:11px;color:var(--sub)}
        .d-map-5 .pr{font-style:normal;font-size:13px;font-weight:800;color:var(--blue);white-space:nowrap}`,
      init(el) {
        const cd = $(el, '.cd'), map = $(el, '.map');
        map.style.transform = 'translateY(-22px)';
        $$(el, '.mk').forEach(m => m.addEventListener('click', (e) => {
          e.stopPropagation();
          const p = PRICES[+m.getAttribute('data-i')];
          $$(el, '.mk.on').forEach(o => { o.classList.remove('on'); o.classList.add('seen'); });
          m.classList.add('on');
          $(el, '.th').style.background = p.g; $(el, '.nm').textContent = p.n; $(el, '.rt').textContent = '★' + p.r + ' · 후기 ' + (40 + p.x % 90) + '개'; $(el, '.pr').textContent = '1박 ' + p.p;
          cd.classList.add('on');
        }));
        map.addEventListener('click', () => { $$(el, '.mk.on').forEach(o => { o.classList.remove('on'); o.classList.add('seen'); }); cd.classList.remove('on'); });
      },
    },
    {
      ko: '지도 시트', en: 'Map bottom sheet', hint: 'drag',
      desc: '지도 아래에서 끌어올리는 목록 판이에요. 지도를 보면서 결과 목록도 함께 훑어볼 때 써요.',
      prompt: '지도 화면 아래에 붙는 지도 시트를 만들어줘. 위 모서리 16px 흰 시트에 36×4px 손잡이와 "주변 카페 24곳" 제목을 두고, 닫힘(높이 64px)·절반(50%)·전체(90%) 세 단계에 스냅되게 해줘. 손잡이를 끌면 손가락을 그대로 따라오고, 놓으면 가까운 단계로 350ms cubic-bezier(.22,1,.36,1)로 붙게 하고, 빠르게 튕기면 다음 단계로 넘어가게 해줘. 시트가 올라오면 지도에 20% 어둠을 깔고, 손잡이는 키보드로도 단계를 바꿀 수 있는 버튼으로 만들어줘.',
      html: `<div class="map">${MAP}${CAFES.map((c, i) => `<i class="dot" style="left:${[150, 250, 190, 290, 120][i]}px;top:${[110, 120, 190, 200, 170][i]}px"></i>`).join('')}</div><div class="dim"></div>
        <div class="sh"><button class="grab" aria-label="목록 크기 바꾸기"><i></i><b>주변 카페 24곳</b><span>거리순</span></button><div class="ls">${CAFES.map(c => `<div class="it"><i style="background:${c[2]}"></i><div><b>${c[0]}</b><span>${c[1]}</span></div></div>`).join('')}</div></div>`,
      css: mapCss('.d-map-6') + btnReset('.d-map-6') + `
        .d-map-6 .dot{position:absolute;width:14px;height:14px;margin:-7px;border-radius:50%;background:var(--red);border:2.5px solid #fff;box-sizing:border-box;box-shadow:0 2px 4px rgba(0,0,0,.2)}
        .d-map-6 .dim{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;transition:opacity .3s}
        .d-map-6 .sh{position:absolute;left:0;right:0;bottom:0;height:196px;background:#fff;border-radius:16px 16px 0 0;box-shadow:0 -4px 16px rgba(0,0,0,.1);transition:transform .35s cubic-bezier(.22,1,.36,1);z-index:3}
        .d-map-6 .grab{display:block;width:100%;padding:8px 16px 8px;text-align:left;touch-action:none;cursor:grab}
        .d-map-6 .grab i{display:block;width:36px;height:4px;border-radius:2px;background:var(--line);margin:0 auto 8px}
        .d-map-6 .grab b{font-size:14px;font-weight:800}
        .d-map-6 .grab span{float:right;font-size:11px;color:var(--sub);margin-top:2px}
        .d-map-6 .ls{padding:0 16px}
        .d-map-6 .it{display:flex;align-items:center;gap:10px;padding:6px 0}
        .d-map-6 .it>i{width:30px;height:30px;border-radius:8px;opacity:.8}
        .d-map-6 .it div{display:flex;flex-direction:column} .d-map-6 .it b{font-size:12px} .d-map-6 .it span{font-size:10.5px;color:var(--sub)}`,
      init(el) {
        const sh = $(el, '.sh'), g = $(el, '.grab'), dim = $(el, '.dim');
        const H = 196, SN = [52, 112, 190];
        let vis = SN[0], k = 0, sy = 0, sv = 0, on = false, lastY = 0, lastT = 0, vel = 0, moved = 0;
        const set = (v, anim) => {
          vis = Math.max(40, Math.min(H, v)); sh.style.transition = anim ? '' : 'none';
          sh.style.transform = `translateY(${H - vis}px)`; dim.style.opacity = ((vis - SN[0]) / (SN[2] - SN[0])) * .2;
        };
        set(SN[0], true);
        g.addEventListener('pointerdown', e => { on = true; moved = 0; sy = lastY = e.clientY; sv = vis; lastT = performance.now(); vel = 0; g.setPointerCapture(e.pointerId); });
        g.addEventListener('pointermove', e => {
          if (!on) return; const now = performance.now();
          vel = (lastY - e.clientY) / Math.max(1, now - lastT); lastY = e.clientY; lastT = now;
          moved = Math.max(moved, Math.abs(e.clientY - sy)); set(sv + (sy - e.clientY));
        });
        const end = () => {
          if (!on) return; on = false;
          if (moved < 4) { k = (k + 1) % 3; }
          else if (Math.abs(vel) > .5) { k = Math.max(0, Math.min(2, k + (vel > 0 ? 1 : -1))); if (SN[k] < vis && vel > 0) k = Math.min(2, k + 1); }
          else { k = SN.reduce((b, s, i) => Math.abs(s - vis) < Math.abs(SN[b] - vis) ? i : b, 0); }
          set(SN[k], true);
        };
        g.addEventListener('pointerup', end); g.addEventListener('pointercancel', end);
        g.addEventListener('keydown', e => { if (e.key === 'ArrowUp') { k = Math.min(2, k + 1); set(SN[k], true); e.preventDefault(); } if (e.key === 'ArrowDown') { k = Math.max(0, k - 1); set(SN[k], true); e.preventDefault(); } });
      },
    },
    {
      ko: '내 위치 버튼', en: 'Locate me button', hint: 'click',
      desc: '지도를 이리저리 옮겼다가 누르면 내 위치로 돌아오는 동그란 버튼이에요. 지도 앱 오른쪽 아래에 늘 있어요.',
      prompt: '지도 오른쪽 아래에 내 위치 버튼을 만들어줘. 지름 40px 흰 원형 버튼(그림자 0 2px 8px 12%)에 내비게이션 화살표 아이콘을 넣고, 지도를 손으로 옮긴 상태에선 회색, 내 위치를 따라가는 중엔 파랑으로 바꿔줘. 누르면 지도가 600ms cubic-bezier(.22,1,.36,1)로 내 위치를 화면 가운데로 옮기고, 위치를 가져오는 동안 아이콘이 살짝 깜빡이게 해줘. 위치 권한이 거부되면 "설정에서 위치 권한을 켜 주세요" 안내를 보여주고 aria-label="내 위치로 이동"을 넣어줘.',
      html: `<div class="map">${MAP}<div class="me"><i class="ha"></i><i class="dt"></i></div></div><div class="tip2">지도를 끌어 옮겨 보세요</div><button class="lc" aria-label="내 위치로 이동">${ic(I.locate, 18)}</button>`,
      css: mapCss('.d-map-7') + btnReset('.d-map-7') + `
        .d-map-7 .map{cursor:grab}
        .d-map-7 .me{position:absolute;left:210px;top:160px}
        .d-map-7 .me i{position:absolute;border-radius:50%}
        .d-map-7 .ha{left:-20px;top:-20px;width:40px;height:40px;background:rgba(49,130,246,.15)}
        .d-map-7 .dt{left:-8px;top:-8px;width:16px;height:16px;background:var(--blue);border:3px solid #fff;box-sizing:border-box;box-shadow:0 1px 4px rgba(0,0,0,.25)}
        .d-map-7 .lc{position:absolute;right:12px;bottom:12px;width:40px;height:40px;border-radius:50%;background:#fff;color:var(--sub);box-shadow:0 2px 8px rgba(0,0,0,.12);display:flex;align-items:center;justify-content:center;transition:color .2s,transform .15s;z-index:3}
        .d-map-7 .lc:active{transform:scale(.92)}
        .d-map-7 .lc.on{color:var(--blue)} .d-map-7 .lc.on svg{fill:var(--blue)}
        .d-map-7 .lc.ld svg{animation:map7-blink .5s ease-in-out 2}
        .d-map-7 .tip2{position:absolute;left:12px;bottom:20px;font-size:11px;font-weight:700;color:var(--ink2);background:rgba(255,255,255,.9);padding:5px 9px;border-radius:8px;pointer-events:none;transition:opacity .3s}
        @keyframes map7-blink{50%{opacity:.3}}`,
      init(el) {
        const lc = $(el, '.lc');
        const go = dragMap(el, $(el, '.map'), { x: -78, y: 44, start: () => lc.classList.remove('on') });
        lc.addEventListener('click', () => {
          lc.classList.add('ld'); $(el, '.tip2').style.opacity = 0;
          UX.after(() => { lc.classList.remove('ld'); lc.classList.add('on'); go(0, 0); }, 450);
        });
      },
    },
    {
      ko: '이 지역 재검색', en: 'Search this area', hint: 'drag',
      desc: '지도를 옮기면 위쪽에 뜨는 버튼으로, 누르면 지금 보이는 곳 기준으로 다시 찾아줘요. 맛집·숙소 지도에 써요.',
      prompt: '지도 검색 화면에 "이 지역 재검색" 버튼을 만들어줘. 평소엔 숨겨 두었다가 지도를 12px 넘게 끌어 옮기면 화면 위 12px 지점에 흰 알약 버튼(높이 30px, 새로고침 아이콘 + 12px 굵은 파랑 글씨)이 300ms 동안 내려오게 해줘. 누르면 버튼 안에 스피너를 돌리며 "찾는 중"으로 바꾸고, 결과가 오면 기존 핀은 사라지고 새 핀이 지금 보이는 영역 안에 톡톡 나타나게 한 뒤 버튼을 다시 숨겨줘. 검색 실패 시 "다시 시도" 문구를 보여줘.',
      html: `<div class="map">${MAP}<div class="pins"></div></div><button class="re">${ic(I.refresh, 13)}<span>이 지역 재검색</span></button><div class="cnt">이 근처 결과 <b>5</b>곳</div>`,
      css: mapCss('.d-map-8') + btnReset('.d-map-8') + `
        .d-map-8 .map{cursor:grab}
        .d-map-8 .pins i{position:absolute;width:14px;height:14px;margin:-7px;border-radius:50%;background:var(--red);border:2.5px solid #fff;box-sizing:border-box;box-shadow:0 2px 4px rgba(0,0,0,.2);animation:map8-pop .35s cubic-bezier(.34,1.56,.64,1) both}
        .d-map-8 .pins.old i{transition:opacity .2s,transform .2s;opacity:0;transform:scale(.4)}
        .d-map-8 .re{position:absolute;top:12px;left:50%;height:30px;padding:0 13px;display:flex;align-items:center;gap:5px;background:#fff;color:var(--blue);font-size:12px;font-weight:800;border-radius:99px;box-shadow:0 2px 10px rgba(0,0,0,.14);transform:translate(-50%,-56px);transition:transform .3s cubic-bezier(.22,1,.36,1);z-index:3;white-space:nowrap}
        .d-map-8 .re.on{transform:translate(-50%,0)}
        .d-map-8 .re.ld svg{animation:map8-spin .7s linear infinite}
        .d-map-8 .cnt{position:absolute;left:12px;bottom:12px;background:#fff;font-size:11px;color:var(--ink2);padding:6px 10px;border-radius:9px;box-shadow:0 2px 8px rgba(0,0,0,.1);pointer-events:none}
        .d-map-8 .cnt b{color:var(--blue)}
        @keyframes map8-pop{from{transform:scale(0)}}
        @keyframes map8-spin{to{transform:rotate(360deg)}}`,
      init(el) {
        const map = $(el, '.map'), re = $(el, '.re'), pins = $(el, '.pins');
        const r = rng(3);
        const fill = (cx, cy) => {
          const n = 3 + Math.floor(r() * 4);
          pins.className = 'pins';
          pins.innerHTML = Array.from({ length: n }, (_, i) => `<i style="left:${cx - 90 + r() * 180}px;top:${cy - 55 + r() * 110}px;animation-delay:${i * 70}ms"></i>`).join('');
          $(el, '.cnt b').textContent = n;
        };
        fill(210, 160);
        dragMap(el, map, { end: (m) => { if (m > 12 && !re.classList.contains('ld')) re.classList.add('on'); } });
        re.addEventListener('click', () => {
          if (re.classList.contains('ld')) return;
          re.classList.add('ld'); $(el, '.re span').textContent = '찾는 중'; pins.classList.add('old');
          UX.after(() => {
            fill(210 - map._x, 160 - map._y);
            re.classList.remove('ld', 'on'); UX.after(() => { $(el, '.re span').textContent = '이 지역 재검색'; }, 300);
          }, 700);
        });
      },
    },
    {
      ko: '반경 원', en: 'Radius circle', hint: 'drag',
      desc: '내 위치를 중심으로 반투명 원을 그려 검색 범위를 보여줘요. 반경 몇 km 안 가게 찾기, 배달 가능 지역에 써요.',
      prompt: '지도 검색 범위를 정하는 반경 원을 만들어줘. 중심 핀을 기준으로 파랑 12% 채움과 2px 파란 테두리 원을 그리고, 아래 흰 카드에 슬라이더(0.5~2km, 0.1 단위)와 "반경 1.0km · 가게 5곳" 문구를 둬줘. 슬라이더를 움직이면 원 지름이 150ms 동안 따라 바뀌고, 원 안의 가게 점은 파랑, 밖은 회색으로 즉시 바뀌며 개수도 갱신되게 해줘. 슬라이더에는 aria-valuetext로 "1.2킬로미터"처럼 읽히게 해줘.',
      html: `<div class="map">${MAP}<div class="rc"></div>${RPINS.map(p => `<i class="sp" style="left:${p[0]}px;top:${p[1]}px"></i>`).join('')}<i class="ct"></i></div>
        <div class="pn"><div class="tx"><b>반경 <span class="km">1.0</span>km</b><span>가게 <em class="n">0</em>곳</span></div><input type="range" min="0.5" max="2" step="0.1" value="1" aria-label="검색 반경"></div>`,
      css: mapCss('.d-map-9') + `
        .d-map-9 .map{transform:translateY(-28px)}
        .d-map-9 .rc{position:absolute;left:210px;top:160px;width:80px;height:80px;transform:translate(-50%,-50%);border-radius:50%;background:rgba(49,130,246,.12);border:2px solid var(--blue);transition:width .15s,height .15s}
        .d-map-9 .ct{position:absolute;left:204px;top:154px;width:12px;height:12px;border-radius:50%;background:var(--blue);border:2.5px solid #fff;box-sizing:border-box;box-shadow:0 1px 4px rgba(0,0,0,.25)}
        .d-map-9 .sp{position:absolute;width:9px;height:9px;margin:-4.5px;border-radius:50%;background:var(--sub2);border:1.5px solid #fff;transition:background .15s,transform .15s}
        .d-map-9 .sp.in{background:var(--blue);transform:scale(1.2)}
        .d-map-9 .pn{position:absolute;left:10px;right:10px;bottom:10px;background:#fff;border-radius:14px;padding:10px 14px 8px;box-shadow:0 4px 16px rgba(0,0,0,.1)}
        .d-map-9 .tx{display:flex;justify-content:space-between;align-items:baseline;font-size:12px}
        .d-map-9 .tx b{font-size:13px} .d-map-9 .km{color:var(--blue)} .d-map-9 .tx>span{color:var(--sub)} .d-map-9 .n{font-style:normal;font-weight:800;color:var(--ink)}
        .d-map-9 input{width:100%;margin:6px 0 0;accent-color:var(--blue);cursor:pointer}`,
      init(el) {
        const inp = $(el, 'input');
        const upd = () => {
          const km = +inp.value, rpx = km * 42;
          const rc = $(el, '.rc'); rc.style.width = rc.style.height = rpx * 2 + 'px';
          let n = 0;
          $$(el, '.sp').forEach((s, i) => { const p = RPINS[i]; const inn = Math.hypot(p[0] - 210, p[1] - 160) <= rpx; s.classList.toggle('in', inn); if (inn) n++; });
          $(el, '.km').textContent = km.toFixed(1); $(el, '.n').textContent = n; inp.setAttribute('aria-valuetext', km.toFixed(1) + '킬로미터');
        };
        inp.addEventListener('input', upd); upd();
      },
    },
  ]);

  /* ================= 화면 이동 ================= */
  const BTABS = [['홈', I.home], ['검색', I.search], ['알림', I.bell], ['내 정보', I.user]];
  const TTABS = [
    ['추천', [['겨울 니트 가디건', '39,000원', '#ffb36b'], ['캐시미어 머플러', '29,900원', '#c9b8ff']]],
    ['랭킹', [['1위 기모 조거팬츠', '24,900원', '#6fb4ff'], ['2위 숏패딩', '89,000원', '#4fd1a5']]],
    ['신상', [['코듀로이 셔츠', '45,000원', '#ffd36b'], ['울 블렌드 코트', '159,000원', '#ff7b9c']]],
    ['세일', [['양털 슬리퍼 50%', '12,450원', '#86b6fb'], ['니트 비니 40%', '9,900원', '#ffb36b']]],
  ];
  const TREE = { 홈: { 패션: { 여성: { 원피스: 0, 니트: 0, 코트: 0 }, 남성: { 셔츠: 0, 바지: 0 } }, 가전: { TV: 0, 냉장고: 0 }, 식품: { 과일: 0, 간식: 0 } } };
  const POSTS = ['12월 이벤트 당첨자 발표', '앱 업데이트 안내 (v3.2)', '연말 배송 일정 안내', '개인정보 처리방침 변경', '서버 점검 안내', '신규 회원 혜택 정리', '자주 묻는 질문 모음'];
  const FEED = ['☕ 오늘의 커피 추천', '📚 이번 주 베스트셀러', '🎬 주말에 볼 영화', '🍜 동네 맛집 소식', '🏃 아침 러닝 코스', '🎧 출근길 플레이리스트', '🌿 반려식물 키우기', '🛒 장보기 꿀팁'];

  UX.items('navigation', [
    {
      ko: '하단 탭바', en: 'Bottom tab bar', hint: 'click',
      desc: '앱 맨 아래에 고정된 아이콘 메뉴로, 가장 중요한 화면 3~5개를 오가게 해줘요. 대부분의 모바일 앱 기본 이동 방식이에요.',
      prompt: '모바일 앱 하단 탭바를 만들어줘. 화면 맨 아래에 높이 56px 흰 바를 고정하고 위에 1px 구분선을 두고, 홈·검색·알림·내 정보 4개 탭을 같은 너비로 놓아줘. 각 탭은 24px 아이콘 위에 10px 이름을 두고, 선택된 탭은 파랑, 나머지는 회색으로 해줘. 탭을 누르면 아이콘이 250ms 동안 살짝 튀어오르고, 알림 탭에는 빨간 숫자 배지를 달아 확인하면 사라지게 해줘. 아래쪽은 safe-area만큼 띄우고 aria-current="page"를 넣어줘.',
      html: `<div class="ph"><div class="ct"><b class="ti">홈</b><div class="bl"><i></i><i></i><i></i></div></div><nav class="tb">${BTABS.map((t, i) => `<button class="${i ? '' : 'on'}" data-i="${i}">${ic(t[1], 18)}<span>${t[0]}</span>${i === 2 ? '<em>3</em>' : ''}</button>`).join('')}</nav></div>`,
      css: phone('.d-navigation-1') + btnReset('.d-navigation-1') + `
        .d-navigation-1 .ct{padding:18px 14px}
        .d-navigation-1 .ti{display:block;font-size:17px;font-weight:800;margin-bottom:10px}
        .d-navigation-1 .bl{display:grid;gap:7px}
        .d-navigation-1 .bl i{height:24px;border-radius:7px;background:var(--bg)}
        .d-navigation-1 .bl i:first-child{height:40px;background:var(--blue-soft)}
        .d-navigation-1 .ct.sw{animation:navigation1-in .3s cubic-bezier(.22,1,.36,1)}
        .d-navigation-1 .tb{position:absolute;left:0;right:0;bottom:0;height:46px;display:flex;border-top:1px solid var(--line);background:#fff}
        .d-navigation-1 .tb button{position:relative;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;color:var(--sub2);transition:color .2s}
        .d-navigation-1 .tb span{font-size:9px;font-weight:700}
        .d-navigation-1 .tb button.on{color:var(--blue)}
        .d-navigation-1 .tb button.on svg{animation:navigation1-pop .25s cubic-bezier(.34,1.56,.64,1)}
        .d-navigation-1 .tb em{position:absolute;top:4px;left:50%;margin-left:3px;min-width:14px;height:14px;border-radius:7px;background:var(--red);color:#fff;font-style:normal;font-size:9px;font-weight:800;display:flex;align-items:center;justify-content:center;border:1.5px solid #fff}
        @keyframes navigation1-pop{40%{transform:translateY(-3px) scale(1.15)}}
        @keyframes navigation1-in{from{opacity:0;transform:translateY(6px)}}`,
      init(el) {
        $$(el, '.tb button').forEach(b => b.addEventListener('click', () => {
          const i = +b.getAttribute('data-i');
          $$(el, '.tb button').forEach(x => { x.classList.toggle('on', x === b); if (x === b) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); });
          if (i === 2) { const em = b.querySelector('em'); if (em) em.remove(); }
          const ct = $(el, '.ct'); $(el, '.ti').textContent = BTABS[i][0];
          ct.classList.remove('sw'); void ct.offsetWidth; ct.classList.add('sw');
        }));
      },
    },
    {
      ko: '상단 탭', en: 'Top tabs', hint: 'click',
      desc: '화면 위쪽 탭을 눌러 같은 주제의 하위 목록을 옆으로 넘겨 봐요. 쇼핑 카테고리나 뉴스 섹션처럼 나란한 목록에 써요.',
      prompt: '쇼핑 홈 상단 탭을 만들어줘. 추천·랭킹·신상·세일 탭을 가로로 놓고(14px, 좌우 패딩 12px), 선택된 탭은 굵은 검정과 2px 밑줄로 표시해줘. 탭을 누르거나 아래 콘텐츠를 좌우로 40px 넘게 밀면 밑줄과 콘텐츠가 함께 300ms cubic-bezier(.22,1,.36,1)로 옆으로 넘어가게 해줘. 탭이 많아지면 가로 스크롤되면서 선택된 탭이 가운데로 오게 하고, role="tablist"와 aria-selected를 넣어줘.',
      html: `<div class="bx"><div class="tabs" role="tablist">${TTABS.map((t, i) => `<button role="tab" aria-selected="${!i}" class="${i ? '' : 'on'}">${t[0]}</button>`).join('')}<i class="ul"></i></div>
        <div class="vp"><div class="tr">${TTABS.map(t => `<div class="pg">${t[1].map(p => `<div class="it"><i style="background:${p[2]}"></i><div><span>${p[0]}</span><b>${p[1]}</b></div></div>`).join('')}</div>`).join('')}</div></div></div>`,
      css: card('.d-navigation-2') + btnReset('.d-navigation-2') + ` .d-navigation-2 .bx{padding:4px 0 10px;overflow:hidden}
        .d-navigation-2 .tabs{position:relative;display:flex;padding:0 8px;border-bottom:1px solid var(--line)}
        .d-navigation-2 .tabs button{padding:10px 10px;font-size:13px;font-weight:600;color:var(--sub);transition:color .2s}
        .d-navigation-2 .tabs button.on{color:var(--ink);font-weight:800}
        .d-navigation-2 .ul{position:absolute;bottom:-1px;left:0;height:2px;background:var(--ink);border-radius:2px;transition:transform .3s cubic-bezier(.22,1,.36,1),width .3s cubic-bezier(.22,1,.36,1)}
        .d-navigation-2 .vp{overflow:hidden;touch-action:pan-y;cursor:grab}
        .d-navigation-2 .tr{display:flex;transition:transform .3s cubic-bezier(.22,1,.36,1)}
        .d-navigation-2 .pg{flex:0 0 100%;padding:8px 14px 0;display:flex;flex-direction:column;gap:8px}
        .d-navigation-2 .it{display:flex;align-items:center;gap:10px}
        .d-navigation-2 .it>i{width:44px;height:44px;border-radius:10px;opacity:.85}
        .d-navigation-2 .it div{display:flex;flex-direction:column;gap:2px}
        .d-navigation-2 .it span{font-size:12px;color:var(--ink2)} .d-navigation-2 .it b{font-size:13px}`,
      init(el) {
        const tabs = $$(el, '.tabs button'), tr = $(el, '.tr'), vp = $(el, '.vp');
        let cur = 0;
        const go = (i) => {
          cur = i; const b = tabs[i];
          tabs.forEach((t, k) => { t.classList.toggle('on', k === i); t.setAttribute('aria-selected', k === i); });
          const u = $(el, '.ul'); u.style.width = (b.offsetWidth - 16) + 'px'; u.style.transform = `translateX(${b.offsetLeft + 8}px)`;
          tr.style.transition = ''; tr.style.transform = `translateX(${-i * 100}%)`;
        };
        tabs.forEach((t, k) => t.addEventListener('click', () => go(k)));
        let sx = 0, on = false, dx = 0;
        vp.addEventListener('pointerdown', e => { on = true; sx = e.clientX; dx = 0; vp.setPointerCapture(e.pointerId); tr.style.transition = 'none'; });
        vp.addEventListener('pointermove', e => { if (!on) return; dx = e.clientX - sx; tr.style.transform = `translateX(calc(${-cur * 100}% + ${dx * .8}px))`; });
        const end = () => { if (!on) return; on = false; go(dx < -40 ? Math.min(3, cur + 1) : dx > 40 ? Math.max(0, cur - 1) : cur); };
        vp.addEventListener('pointerup', end); vp.addEventListener('pointercancel', end);
        requestAnimationFrame(() => go(0));
      },
      enter(el) { const b = $(el, '.tabs button.on'); if (b) b.click(); },
    },
    {
      ko: '드로어', en: 'Navigation drawer', hint: 'click',
      desc: '햄버거 버튼을 누르면 왼쪽에서 메뉴 판이 밀려 나와요. 메뉴가 많아 탭바에 다 못 넣을 때 써요.',
      prompt: '왼쪽에서 열리는 내비게이션 드로어를 만들어줘. 헤더 왼쪽 햄버거 버튼을 누르면 화면 너비 75%의 흰 패널이 350ms cubic-bezier(.32,.72,0,1)로 밀려 나오고, 뒤에는 35% 검정 딤을 깔아줘. 패널 위쪽엔 프로필(아바타 32px·이름), 아래엔 메뉴 5개를 높이 36px로 놓고 현재 메뉴는 연파랑 배경으로 강조해줘. 딤을 누르거나 Esc를 누르면 닫히고, 열려 있는 동안 포커스가 패널 안에만 머물게 해줘.',
      html: `<div class="ph"><div class="hd"><button class="mn" aria-label="메뉴 열기" aria-expanded="false">${ic(I.menu, 18)}</button><b class="ti">받은편지함</b></div>
        <div class="ls">${['하루마켓 · 12월 쿠폰 도착', '오민석 · 주말 일정 공유', '하루마켓 · 배송 안내', '스터디 · 3주차 자료'].map(t => `<div class="ml"><i></i><span>${t}</span></div>`).join('')}</div>
        <div class="sc"></div><nav class="dr"><div class="pf"><i></i><div><b>오민석</b><span>hello@example.com</span></div></div>${['받은편지함', '보낸편지함', '임시보관함', '휴지통', '설정'].map((t, i) => `<button class="${i ? '' : 'on'}">${t}</button>`).join('')}</nav></div>`,
      css: phone('.d-navigation-3') + btnReset('.d-navigation-3') + `
        .d-navigation-3 .hd{display:flex;align-items:center;gap:8px;padding:12px 10px 8px}
        .d-navigation-3 .mn{width:28px;height:28px;border-radius:8px;display:flex;align-items:center;justify-content:center;color:var(--ink)}
        .d-navigation-3 .mn:hover{background:var(--bg)}
        .d-navigation-3 .ti{font-size:14px;font-weight:800}
        .d-navigation-3 .ml{display:flex;align-items:center;gap:8px;padding:6px 12px;font-size:11px;color:var(--ink2)}
        .d-navigation-3 .ml i{width:22px;height:22px;border-radius:50%;background:var(--bg);flex:none}
        .d-navigation-3 .sc{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;transition:opacity .35s}
        .d-navigation-3 .dr{position:absolute;top:0;bottom:0;left:0;width:75%;background:#fff;padding:10px 8px;transform:translateX(-102%);transition:transform .35s cubic-bezier(.32,.72,0,1);box-shadow:4px 0 16px rgba(0,0,0,.12);display:flex;flex-direction:column;gap:2px}
        .d-navigation-3 .pf{display:flex;align-items:center;gap:8px;padding:0 6px 8px;border-bottom:1px solid var(--line);margin-bottom:4px}
        .d-navigation-3 .pf>i{width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#6fb4ff,#7c5cff);flex:none}
        .d-navigation-3 .pf div{display:flex;flex-direction:column;min-width:0} .d-navigation-3 .pf b{font-size:12px} .d-navigation-3 .pf span{font-size:9px;color:var(--sub);overflow:hidden;text-overflow:ellipsis}
        .d-navigation-3 .dr button{text-align:left;font-size:11px;font-weight:600;color:var(--ink2);padding:3px 8px;border-radius:8px}
        .d-navigation-3 .dr button.on{background:var(--blue-soft);color:var(--blue);font-weight:800}
        .d-navigation-3 .open .sc{opacity:.35;pointer-events:auto}
        .d-navigation-3 .open .dr{transform:none}`,
      init(el) {
        const ph = $(el, '.ph'), mn = $(el, '.mn');
        const set = (o) => { ph.classList.toggle('open', o); mn.setAttribute('aria-expanded', o); };
        mn.addEventListener('click', () => set(true));
        $(el, '.sc').addEventListener('click', () => set(false));
        $$(el, '.dr button').forEach(b => b.addEventListener('click', () => {
          $$(el, '.dr button').forEach(x => x.classList.toggle('on', x === b)); $(el, '.ti').textContent = b.textContent; UX.after(() => set(false), 180);
        }));
        ph.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
      },
    },
    {
      ko: '브레드크럼', en: 'Breadcrumb', hint: 'click',
      desc: '홈 › 패션 › 여성처럼 지금 위치까지 지나온 경로를 한 줄로 보여줘요. 단계가 깊은 쇼핑몰이나 문서 사이트에 써요.',
      prompt: '쇼핑몰 카테고리 화면 위에 브레드크럼을 만들어줘. "홈 › 패션 › 여성 › 원피스"처럼 상위 경로를 12px 회색 링크로, 현재 위치는 굵은 검정 텍스트로 놓고 사이에 10px 꺾쇠 아이콘을 넣어줘. 경로가 4단계를 넘으면 가운데를 "…"로 접고 누르면 펼쳐지게 해줘. 링크에 올리면 밑줄이 생기고, 누르면 그 단계로 바로 이동해줘. nav에 aria-label="현재 위치"를 달고 마지막 항목에 aria-current="page"를 넣어줘.',
      html: `<div class="bx"><nav class="bc" aria-label="현재 위치"></nav><b class="ti"></b><div class="ch"></div></div>`,
      css: card('.d-navigation-4') + btnReset('.d-navigation-4') + ` .d-navigation-4 .bx{padding:14px;min-height:150px}
        .d-navigation-4 .bc{display:flex;align-items:center;flex-wrap:wrap;gap:2px;font-size:12px;min-height:18px}
        .d-navigation-4 .bc button{color:var(--sub);font-weight:600;padding:1px 2px;border-radius:4px}
        .d-navigation-4 .bc button:hover{color:var(--ink2);text-decoration:underline;text-underline-offset:2px}
        .d-navigation-4 .bc svg{color:var(--sub2)}
        .d-navigation-4 .bc b{font-weight:800;color:var(--ink);padding:1px 2px}
        .d-navigation-4 .ti{display:block;font-size:18px;font-weight:800;margin:10px 0 10px;animation:navigation4-in .3s cubic-bezier(.22,1,.36,1)}
        .d-navigation-4 .ch{display:flex;flex-wrap:wrap;gap:6px}
        .d-navigation-4 .ch button{font-size:12px;font-weight:700;color:var(--ink2);background:var(--bg);padding:7px 11px;border-radius:99px;transition:background .15s}
        .d-navigation-4 .ch button:hover{background:var(--line)}
        .d-navigation-4 .ch span{font-size:12px;color:var(--sub)}
        @keyframes navigation4-in{from{opacity:0;transform:translateX(6px)}}`,
      init(el) {
        let path = ['홈', '패션', '여성'], expand = false;
        const node = () => path.reduce((n, k) => n[k], TREE);
        const sep = ic(I.right, 10);
        const render = () => {
          const items = path.map((p, i) => i === path.length - 1 ? `<b aria-current="page">${p}</b>` : `<button data-i="${i}">${p}</button>`);
          let shown = items;
          if (path.length > 3 && !expand) shown = [items[0], '<button class="el" aria-label="경로 펼치기">…</button>'].concat(items.slice(-2));
          $(el, '.bc').innerHTML = shown.join(sep);
          const t = $(el, '.ti'); t.textContent = path[path.length - 1]; t.style.animation = 'none'; void t.offsetWidth; t.style.animation = '';
          const n = node();
          $(el, '.ch').innerHTML = n ? Object.keys(n).map(k => `<button data-k="${k}">${k}</button>`).join('') : `<span>상품 ${24 + path.join('').length * 3}개를 보고 있어요</span>`;
        };
        el.addEventListener('click', e => {
          const b = e.target.closest('button'); if (!b) return;
          if (b.classList.contains('el')) { expand = true; render(); return; }
          if (b.hasAttribute('data-i')) { path = path.slice(0, +b.getAttribute('data-i') + 1); expand = false; render(); }
          if (b.hasAttribute('data-k')) { path = path.concat(b.getAttribute('data-k')); expand = false; render(); }
        });
        render();
      },
    },
    {
      ko: '고정 헤더', en: 'Sticky header', hint: 'scroll',
      desc: '스크롤해도 화면 위에 붙어 있는 머리 영역이에요. 큰 제목이 작아지며 붙어서 지금 어디인지 계속 알려줘요.',
      prompt: '목록 화면에 고정 헤더를 만들어줘. 맨 위엔 22px 큰 제목을 두고, 스크롤이 30px을 넘으면 높이 40px 상단 바에 14px 작은 제목이 200ms 페이드로 나타나며 아래에 1px 구분선과 옅은 그림자가 생기게 해줘. 큰 제목 아래의 필터 칩 줄은 position: sticky; top: 40px로 상단 바 바로 밑에 붙게 해줘. 스크롤 처리는 IntersectionObserver로 하고, 고정 영역 때문에 본문 첫 줄이 가려지지 않게 scroll-padding-top을 줘.',
      html: `<div class="ph"><div class="bar"><b>알림</b></div><div class="sc"><b class="big">알림</b><div class="chips"><span class="on">전체</span><span>주문</span><span>혜택</span><span>보안</span></div>
        ${['주문 결제 32,000원', '12월 혜택이 도착했어요', '새 기기에서 로그인', '적립금 500원 적립', '배송이 시작됐어요', '찜한 상품 할인 중', '린넨 셔츠 재입고', '보안 설정 점검', '쿠폰이 곧 사라져요'].map((t, i) => `<div class="rw"><i style="background:${['#e8f3ff', '#fff4e0', '#ffeef0', '#e6f8f0'][i % 4]}"></i><div><b>${t}</b><span>${i + 1}시간 전</span></div></div>`).join('')}</div></div>`,
      css: phone('.d-navigation-5') + `
        .d-navigation-5 .bar{position:absolute;top:0;left:0;right:0;height:38px;display:flex;align-items:center;justify-content:center;background:#fff;z-index:3;transition:box-shadow .2s}
        .d-navigation-5 .bar b{font-size:13px;font-weight:800;opacity:0;transform:translateY(4px);transition:opacity .2s,transform .2s}
        .d-navigation-5 .bar.on{box-shadow:0 1px 0 var(--line),0 4px 10px rgba(0,0,0,.05)}
        .d-navigation-5 .bar.on b{opacity:1;transform:none}
        .d-navigation-5 .sc{position:absolute;inset:0;overflow-y:auto;padding-top:38px;scrollbar-width:none}
        .d-navigation-5 .sc::-webkit-scrollbar{display:none}
        .d-navigation-5 .big{display:block;font-size:22px;font-weight:800;padding:0 12px 6px;transform-origin:left;transition:opacity .15s}
        .d-navigation-5 .chips{position:sticky;top:38px;z-index:2;display:flex;gap:4px;padding:6px 10px;background:#fff}
        .d-navigation-5 .chips span{font-size:10px;font-weight:700;padding:4px 8px;border-radius:99px;background:var(--bg);color:var(--ink2)}
        .d-navigation-5 .chips span.on{background:var(--ink);color:#fff}
        .d-navigation-5 .rw{display:flex;align-items:center;gap:8px;padding:7px 12px}
        .d-navigation-5 .rw>i{width:26px;height:26px;border-radius:8px;flex:none}
        .d-navigation-5 .rw div{display:flex;flex-direction:column;min-width:0}
        .d-navigation-5 .rw b{font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis} .d-navigation-5 .rw span{font-size:9.5px;color:var(--sub)}`,
      init(el) {
        const sc = $(el, '.sc'), big = $(el, '.big'), bar = $(el, '.bar');
        sc.addEventListener('scroll', () => {
          const y = sc.scrollTop;
          bar.classList.toggle('on', y > 30);
          big.style.transform = `scale(${Math.max(.8, 1 - y / 150)})`; big.style.opacity = Math.max(0, 1 - y / 40);
        });
      },
    },
    {
      ko: '플로팅 버튼', en: 'Floating action button', hint: 'click',
      desc: '화면 오른쪽 아래에 떠 있는 동그란 주요 버튼이에요. 누르면 글쓰기처럼 가장 자주 하는 행동들이 펼쳐져요.',
      prompt: '목록 화면에 플로팅 버튼(FAB)을 만들어줘. 오른쪽 아래 16px 띄운 곳에 지름 48px 파란 원형 버튼과 + 아이콘을 두고 그림자 0 6px 16px 파랑 35%를 줘. 누르면 + 가 300ms 동안 45° 돌아 ×가 되고, 뒤에 40% 어두운 딤이 깔리며 위로 작은 버튼 3개(글쓰기·사진·투표, 지름 36px)와 이름표가 50ms 간격으로 아래에서 올라오게 해줘. 딤이나 ×를 누르면 역순으로 닫히고, aria-expanded로 열림 상태를 알려줘.',
      html: `<div class="ph"><div class="ls">${[0, 1, 2, 3, 4].map(i => `<div class="rw"><i></i><div><b style="width:${[70, 55, 80, 62, 48][i]}%"></b><span style="width:${[40, 52, 35, 46, 38][i]}%"></span></div></div>`).join('')}</div><div class="sc"></div>
        <div class="acts">${[['글쓰기', I.pen], ['사진', I.image], ['투표', I.poll]].map((a, i) => `<button class="ac" style="--i:${2 - i}"><span>${a[0]}</span><i>${ic(a[1], 15)}</i></button>`).join('')}</div>
        <button class="fab" aria-label="만들기" aria-expanded="false">${ic(I.plus, 22)}</button><div class="tst"></div></div>`,
      css: phone('.d-navigation-6') + btnReset('.d-navigation-6') + toastCss('.d-navigation-6') + `
        .d-navigation-6 .ls{padding:10px 12px}
        .d-navigation-6 .rw{display:flex;align-items:center;gap:8px;padding:6px 0}
        .d-navigation-6 .rw>i{width:28px;height:28px;border-radius:50%;background:var(--bg);flex:none}
        .d-navigation-6 .rw div{flex:1;display:flex;flex-direction:column;gap:4px}
        .d-navigation-6 .rw b,.d-navigation-6 .rw span{display:block;height:6px;border-radius:3px;background:var(--line)} .d-navigation-6 .rw span{background:var(--bg)}
        .d-navigation-6 .sc{position:absolute;inset:0;background:rgba(25,31,40,.4);opacity:0;pointer-events:none;transition:opacity .25s}
        .d-navigation-6 .fab{position:absolute;right:12px;bottom:12px;width:44px;height:44px;border-radius:50%;background:var(--blue);color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 16px rgba(49,130,246,.35);z-index:3}
        .d-navigation-6 .fab svg{transition:transform .3s cubic-bezier(.22,1,.36,1)}
        .d-navigation-6 .acts{position:absolute;right:16px;bottom:64px;display:flex;flex-direction:column;align-items:flex-end;gap:8px;z-index:3;pointer-events:none}
        .d-navigation-6 .ac{display:flex;align-items:center;gap:7px;opacity:0;transform:translateY(12px) scale(.8);transition:opacity .2s calc(var(--i) * 50ms),transform .3s calc(var(--i) * 50ms) cubic-bezier(.34,1.56,.64,1)}
        .d-navigation-6 .ac span{font-size:11px;font-weight:700;color:#fff}
        .d-navigation-6 .ac i{width:34px;height:34px;border-radius:50%;background:#fff;color:var(--blue);display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,.15)}
        .d-navigation-6 .open .sc{opacity:1;pointer-events:auto}
        .d-navigation-6 .open .fab svg{transform:rotate(45deg)}
        .d-navigation-6 .open .acts{pointer-events:auto}
        .d-navigation-6 .open .ac{opacity:1;transform:none}
        .d-navigation-6 .ac:hover i{background:var(--blue-soft)}`,
      init(el) {
        const ph = $(el, '.ph'), fab = $(el, '.fab');
        const set = (o) => { ph.classList.toggle('open', o); fab.setAttribute('aria-expanded', o); };
        fab.addEventListener('click', () => set(!ph.classList.contains('open')));
        $(el, '.sc').addEventListener('click', () => set(false));
        $$(el, '.ac').forEach(a => a.addEventListener('click', () => { set(false); toast(el, a.textContent + ' 화면을 열어요'); }));
      },
    },
    {
      ko: '페이지네이션', en: 'Pagination', hint: 'click',
      desc: '긴 목록을 여러 쪽으로 나누고 번호를 눌러 이동하게 해줘요. 게시판, 검색 결과처럼 위치를 기억해야 하는 목록에 써요.',
      prompt: '게시판 목록 아래에 페이지네이션을 만들어줘. 이전·다음 화살표와 페이지 번호를 28×28px, 모서리 8px 버튼으로 4px 간격으로 놓고, 현재 페이지는 파란 배경 흰 글씨로 표시해줘. 전체가 12쪽이면 "1 … 4 5 6 … 12"처럼 현재 앞뒤 1쪽과 처음·끝만 보여주고 나머지는 말줄임으로 접어줘. 번호를 누르면 목록이 200ms 페이드로 바뀌고, 첫·마지막 쪽에서는 화살표를 비활성화해줘. 현재 번호에 aria-current="page"를 넣어줘.',
      html: `<div class="bx"><div class="ls"></div><nav class="pg" aria-label="페이지"></nav></div>`,
      css: card('.d-navigation-7', 250) + btnReset('.d-navigation-7') + ` .d-navigation-7 .bx{padding:10px 12px 12px}
        .d-navigation-7 .ls{min-height:108px}
        .d-navigation-7 .rw{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 2px;border-bottom:1px solid var(--bg);font-size:12px;animation:navigation7-in .25s ease both}
        .d-navigation-7 .rw span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600} .d-navigation-7 .rw em{font-style:normal;color:var(--sub);font-size:10px;flex:none}
        .d-navigation-7 .pg{display:flex;justify-content:center;gap:3px;margin-top:10px}
        .d-navigation-7 .pg button,.d-navigation-7 .pg span{width:25px;height:25px;border-radius:8px;font-size:12px;font-weight:700;color:var(--ink2);display:flex;align-items:center;justify-content:center;font-variant-numeric:tabular-nums}
        .d-navigation-7 .pg span{color:var(--sub2)}
        .d-navigation-7 .pg button:hover{background:var(--bg)}
        .d-navigation-7 .pg button.on{background:var(--blue);color:#fff}
        .d-navigation-7 .pg button:disabled{opacity:.3;pointer-events:none}
        @keyframes navigation7-in{from{opacity:0}}`,
      init(el) {
        let p = 1; const N = 12;
        const render = () => {
          $(el, '.ls').innerHTML = [0, 1, 2].map(k => { const n = (N - p) * 3 + (3 - k); return `<div class="rw" style="animation-delay:${k * 30}ms"><span>${POSTS[(p * 3 + k) % POSTS.length]}</span><em>#${n}</em></div>`; }).join('');
          const set = new Set([1, N, p - 1, p, p + 1].filter(x => x >= 1 && x <= N));
          const arr = Array.from(set).sort((a, b) => a - b);
          let h = `<button data-p="${p - 1}" aria-label="이전 페이지" ${p === 1 ? 'disabled' : ''}>${ic(I.left, 14)}</button>`;
          arr.forEach((x, i) => {
            if (i && x - arr[i - 1] > 1) h += '<span>…</span>';
            h += `<button data-p="${x}" class="${x === p ? 'on' : ''}" ${x === p ? 'aria-current="page"' : ''}>${x}</button>`;
          });
          h += `<button data-p="${p + 1}" aria-label="다음 페이지" ${p === N ? 'disabled' : ''}>${ic(I.right, 14)}</button>`;
          $(el, '.pg').innerHTML = h;
        };
        $(el, '.pg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; p = +b.getAttribute('data-p'); render(); });
        render();
      },
    },
    {
      ko: '무한 스크롤', en: 'Infinite scroll', hint: 'scroll',
      desc: '목록 끝에 닿으면 다음 내용을 알아서 불러와 계속 이어 보여줘요. SNS 피드처럼 끝없이 훑어보는 목록에 써요.',
      prompt: '피드 목록에 무한 스크롤을 만들어줘. 목록 맨 아래에 감시용 요소를 두고 IntersectionObserver(rootMargin 200px)로 보이기 시작하면 다음 10개를 불러와 붙여줘. 불러오는 동안엔 18px 스피너와 "불러오는 중"을, 새 항목은 250ms 동안 아래에서 6px 올라오며 나타나게 해줘. 중복 요청을 막는 loading 플래그를 두고, 더 없으면 "모든 소식을 봤어요"를 보여주고, 실패하면 "다시 시도" 버튼을 띄워줘.',
      html: `<div class="ph"><div class="sc"><div class="hd">피드 <span class="cn">6</span></div><div class="ls"></div><div class="ft"><i class="sp"></i><span>불러오는 중</span></div></div></div>`,
      css: phone('.d-navigation-8') + `
        .d-navigation-8 .sc{position:absolute;inset:0;overflow-y:auto;scrollbar-width:none}
        .d-navigation-8 .sc::-webkit-scrollbar{display:none}
        .d-navigation-8 .hd{position:sticky;top:0;background:rgba(255,255,255,.94);font-size:13px;font-weight:800;padding:10px 12px 8px;z-index:2}
        .d-navigation-8 .hd span{font-size:10px;color:var(--blue);background:var(--blue-soft);padding:2px 6px;border-radius:99px;margin-left:3px}
        .d-navigation-8 .rw{display:flex;align-items:center;gap:8px;padding:7px 12px;animation:navigation8-in .25s cubic-bezier(.22,1,.36,1) both}
        .d-navigation-8 .rw>i{width:30px;height:30px;border-radius:8px;flex:none}
        .d-navigation-8 .rw div{display:flex;flex-direction:column;min-width:0}
        .d-navigation-8 .rw b{font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis} .d-navigation-8 .rw span{font-size:9.5px;color:var(--sub)}
        .d-navigation-8 .ft{display:flex;align-items:center;justify-content:center;gap:6px;padding:10px 0 14px;font-size:10px;color:var(--sub);font-weight:600}
        .d-navigation-8 .sp{width:14px;height:14px;border-radius:50%;border:2px solid var(--line);border-top-color:var(--blue);animation:navigation8-spin .7s linear infinite}
        .d-navigation-8 .ft.end .sp{display:none}
        @keyframes navigation8-in{from{opacity:0;transform:translateY(6px)}}
        @keyframes navigation8-spin{to{transform:rotate(360deg)}}`,
      init(el) {
        const sc = $(el, '.sc'), ls = $(el, '.ls'), ft = $(el, '.ft');
        const cols = ['#e8f3ff', '#fff4e0', '#f0ecff', '#e6f8f0', '#ffeef0'];
        const add = (k) => { let h = ''; for (let i = 0; i < k; i++) { const n = ls.children.length + i; h += `<div class="rw" style="animation-delay:${i * 50}ms"><i style="background:${cols[n % 5]}"></i><div><b>${FEED[n % FEED.length]}</b><span>#${n + 1} · ${n + 2}분 전</span></div></div>`; } ls.insertAdjacentHTML('beforeend', h); $(el, '.cn').textContent = ls.children.length; };
        el._reset = () => { ls.innerHTML = ''; add(6); el._loads = 0; el._busy = false; ft.className = 'ft'; ft.querySelector('span').textContent = '불러오는 중'; sc.scrollTop = 0; };
        sc.addEventListener('scroll', () => {
          if (el._busy || el._loads >= 3) return;
          if (sc.scrollTop + sc.clientHeight > sc.scrollHeight - 24) {
            el._busy = true;
            UX.after(() => {
              add(5); el._loads++; el._busy = false;
              if (el._loads >= 3) { ft.className = 'ft end'; ft.querySelector('span').textContent = '모든 소식을 봤어요 ✓'; }
            }, 700);
          }
        });
        el._reset();
      },
      leave(el) { el._reset(); },
    },
    {
      ko: '뒤로 가기', en: 'Back button', hint: 'click',
      desc: '상세 화면 왼쪽 위의 꺾쇠 버튼으로 바로 전 화면으로 돌아가요. 목록에서 상세로 들어가는 모든 흐름에 써요.',
      prompt: '목록→상세 이동에 뒤로 가기 버튼을 만들어줘. 상세 화면 헤더 왼쪽에 44×44px 터치 영역을 가진 꺾쇠(‹) 아이콘 버튼을 두고 가운데에 제목을 놓아줘. 목록 항목을 누르면 상세가 오른쪽에서 350ms cubic-bezier(.32,.72,0,1)로 밀려 들어오고 목록은 왼쪽으로 30% 밀리며 살짝 어두워지게, 뒤로 가기를 누르면 정확히 반대로 움직이게 해줘. 브라우저 history와 연결해 기기 뒤로 가기도 같게 동작하고, 버튼에 aria-label="뒤로 가기"를 넣어줘.',
      html: `<div class="ph"><div class="s1"><div class="hd"><b>설정</b></div>${[['알림', '#ffeef0', '푸시, 문자, 이메일 알림을 골라요'], ['개인정보', '#e8f3ff', '내 정보와 보안을 관리해요'], ['화면', '#f0ecff', '다크 모드, 글자 크기를 바꿔요'], ['결제', '#e6f8f0', '카드와 배송지를 관리해요']].map(r => `<button class="it" data-d="${r[2]}" data-c="${r[1]}"><i style="background:${r[1]}"></i><span>${r[0]}</span>${ic(I.right, 13)}</button>`).join('')}<i class="sh"></i></div>
        <div class="s2"><div class="hd"><button class="bk" aria-label="뒤로 가기">${ic(I.left, 18)}</button><b class="t2"></b></div><div class="dt"><i class="hero"></i><p></p><div class="tg"><span>켜짐</span><i></i></div></div></div></div>`,
      css: phone('.d-navigation-9') + btnReset('.d-navigation-9') + `
        .d-navigation-9 .s1,.d-navigation-9 .s2{position:absolute;inset:0;background:#fff;transition:transform .35s cubic-bezier(.32,.72,0,1)}
        .d-navigation-9 .s2{transform:translateX(100%);box-shadow:-6px 0 16px rgba(0,0,0,.08)}
        .d-navigation-9 .hd{height:40px;display:flex;align-items:center;justify-content:center;position:relative;font-size:13px;font-weight:800}
        .d-navigation-9 .s1 .hd{justify-content:flex-start;padding:0 12px;font-size:16px}
        .d-navigation-9 .bk{position:absolute;left:2px;top:2px;width:36px;height:36px;display:flex;align-items:center;justify-content:center;border-radius:10px;color:var(--ink)}
        .d-navigation-9 .bk:hover{background:var(--bg)}
        .d-navigation-9 .it{width:100%;display:flex;align-items:center;gap:8px;padding:6px 12px;font-size:12px;font-weight:700;text-align:left;color:var(--ink)}
        .d-navigation-9 .it:hover{background:var(--bg)}
        .d-navigation-9 .it>i{width:24px;height:24px;border-radius:7px;flex:none}
        .d-navigation-9 .it span{flex:1} .d-navigation-9 .it svg{color:var(--sub2)}
        .d-navigation-9 .s1 .sh{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;transition:opacity .35s}
        .d-navigation-9 .dt{padding:4px 14px}
        .d-navigation-9 .hero{display:block;height:54px;border-radius:12px;margin-bottom:10px}
        .d-navigation-9 .dt p{margin:0 0 12px;font-size:11px;color:var(--ink2);line-height:1.5}
        .d-navigation-9 .tg{display:flex;justify-content:space-between;align-items:center;font-size:11px;font-weight:700}
        .d-navigation-9 .tg i{width:30px;height:18px;border-radius:9px;background:var(--blue);position:relative}
        .d-navigation-9 .tg i::after{content:'';position:absolute;right:2px;top:2px;width:14px;height:14px;border-radius:50%;background:#fff}
        .d-navigation-9 .push .s1{transform:translateX(-30%)} .d-navigation-9 .push .s1 .sh{opacity:.12}
        .d-navigation-9 .push .s2{transform:none}`,
      init(el) {
        const ph = $(el, '.ph');
        $$(el, '.it').forEach(b => b.addEventListener('click', () => {
          $(el, '.t2').textContent = b.querySelector('span').textContent; $(el, '.dt p').textContent = b.getAttribute('data-d'); $(el, '.hero').style.background = b.getAttribute('data-c');
          ph.classList.add('push');
        }));
        $(el, '.bk').addEventListener('click', () => ph.classList.remove('push'));
      },
    },
  ]);

  /* ================= 로그인 방식 ================= */
  const QR = (() => {
    const r = rng(11), N = 21; let rects = '';
    const finder = (x, y) => x < 7 && y < 7 || x >= N - 7 && y < 7 || x < 7 && y >= N - 7;
    const fv = (x, y) => { const fx = x >= N - 7 ? x - (N - 7) : x, fy = y >= N - 7 ? y - (N - 7) : y; const d = Math.max(Math.abs(fx - 3), Math.abs(fy - 3)); return d !== 2 && d !== 4; };
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const on = finder(x, y) ? fv(x, y) : (x === 7 || y === 7 || x === N - 8 || y === N - 8) && (x < 8 || y < 8) ? false : r() < .48;
      if (on) rects += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    }
    return `<svg width="66" height="66" viewBox="0 0 21 21" shape-rendering="crispEdges" fill="#191f28">${rects}</svg>`;
  })();
  const FACE = '<path d="M7 3H5a2 2 0 0 0-2 2v2M17 3h2a2 2 0 0 1 2 2v2M7 21H5a2 2 0 0 1-2-2v-2M17 21h2a2 2 0 0 0 2-2v-2"/><path d="M9 9v1M15 9v1M12 9v4h-1"/><path d="M9 16c1.6 1.3 4.4 1.3 6 0"/>';

  UX.items('login', [
    {
      ko: '소셜 로그인', en: 'Social login (SSO)', hint: 'click',
      desc: '카카오, 네이버, 애플, 구글처럼 이미 쓰는 계정으로 한 번에 로그인하게 해줘요. 가입 단계를 줄이고 싶을 때 써요.',
      prompt: '로그인 화면에 소셜 로그인 버튼 묶음을 만들어줘. 높이 44px, 모서리 10px 버튼 4개를 8px 간격으로 세로로 쌓고 카카오(#FEE500 배경·검정 글씨), 네이버(#03C75A·흰 글씨), Apple(검정·흰 글씨), Google(흰 배경·1px 회색 테두리) 순서로 각 브랜드 가이드의 공식 로고를 왼쪽에 넣어줘. 누르면 버튼 안에 스피너와 "연결 중"이 뜨고 다른 버튼은 비활성화되게 해줘. 마지막으로 쓴 방법에는 "최근 사용" 말풍선을 붙이고, 팝업이 막히면 리다이렉트 방식으로 넘어가게 해줘.',
      html: `<div class="bx"><div class="fm"><b class="ti">3초 만에 시작하기</b>
        <button class="sso" style="background:#fee500;color:#191919" data-n="카카오">카카오로 시작하기<em>최근 사용</em></button>
        <button class="sso" style="background:#03c75a;color:#fff" data-n="네이버">네이버로 시작하기</button>
        <button class="sso" style="background:#111;color:#fff" data-n="Apple">Apple로 계속하기</button>
        <button class="sso" style="background:#fff;color:#191f28;box-shadow:inset 0 0 0 1px #dadce0" data-n="Google">Google로 계속하기</button></div>
        <div class="ok"><i>${ic(I.check, 22)}</i><b></b><span>잠시 후 홈으로 이동해요</span></div></div>`,
      css: card('.d-login-1', 230) + btnReset('.d-login-1') + ` .d-login-1 .bx{padding:14px}
        .d-login-1 .ti{display:block;text-align:center;font-size:14px;font-weight:800;margin-bottom:10px}
        .d-login-1 .sso{position:relative;display:flex;align-items:center;justify-content:center;gap:6px;width:100%;height:29px;border-radius:9px;font-size:12px;font-weight:700;margin-top:5px;transition:transform .12s,opacity .2s}
        .d-login-1 .sso:active{transform:scale(.97)}
        .d-login-1 .sso:disabled{opacity:.4}
        .d-login-1 .sso.ld{opacity:1}
        .d-login-1 .sso .sp{width:12px;height:12px;border-radius:50%;border:2px solid currentColor;border-right-color:transparent;animation:login1-spin .7s linear infinite}
        .d-login-1 .sso em{position:absolute;right:6px;top:-8px;font-style:normal;font-size:9px;font-weight:800;color:#fff;background:var(--ink);padding:2px 6px;border-radius:6px}
        .d-login-1 .ok{position:absolute;inset:0;border-radius:14px;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;opacity:0;pointer-events:none;transition:opacity .25s}
        .d-login-1 .ok i{width:44px;height:44px;border-radius:50%;background:var(--green);color:#fff;display:flex;align-items:center;justify-content:center;transform:scale(.5);transition:transform .4s cubic-bezier(.34,1.56,.64,1)}
        .d-login-1 .ok b{font-size:13px} .d-login-1 .ok span{font-size:11px;color:var(--sub)}
        .d-login-1 .done .ok{opacity:1} .d-login-1 .done .ok i{transform:none}
        @keyframes login1-spin{to{transform:rotate(360deg)}}`,
      init(el) {
        const bx = $(el, '.bx'), bs = $$(el, '.sso');
        bs.forEach(b => b.addEventListener('click', () => {
          const n = b.getAttribute('data-n'), keep = b.innerHTML;
          bs.forEach(x => { x.disabled = x !== b; }); b.classList.add('ld'); b.innerHTML = '<i class="sp"></i>연결 중';
          UX.after(() => {
            $(el, '.ok b').textContent = n + ' 계정으로 로그인했어요'; bx.classList.add('done');
            UX.after(() => { bx.classList.remove('done'); b.innerHTML = keep; b.classList.remove('ld'); bs.forEach(x => { x.disabled = false; }); }, 1800);
          }, 900);
        }));
      },
    },
    {
      ko: '인증번호 칸', en: 'OTP input', hint: 'type',
      desc: '문자로 받은 인증번호를 한 칸에 한 숫자씩 넣는 입력칸이에요. 숫자를 치면 다음 칸으로 알아서 넘어가요.',
      prompt: '휴대폰 인증용 6자리 인증번호 입력칸(OTP)을 만들어줘. 32×40px 칸 6개를 6px 간격으로 놓고 숫자는 18px 굵게, 포커스된 칸은 파란 2px 테두리로 보여줘. 숫자를 입력하면 다음 칸으로 자동 이동, 빈 칸에서 백스페이스를 누르면 앞 칸으로 돌아가고, 6자리를 붙여넣으면 한 번에 채워줘. 위에 3분 타이머를 두고 다 채우면 자동으로 확인해 초록 테두리와 "인증됐어요"를 보여줘. inputmode="numeric"과 autocomplete="one-time-code"를 꼭 넣어줘.',
      html: `<div class="bx"><b class="ti">인증번호 6자리를 입력해 주세요</b><div class="sb">010-****-1234로 보냈어요 · <em class="tm">03:00</em></div>
        <div class="otp">${[0, 1, 2, 3, 4, 5].map(i => `<input inputmode="numeric" ${i ? '' : 'autocomplete="one-time-code"'} maxlength="1" aria-label="인증번호 ${i + 1}번째 자리">`).join('')}</div>
        <div class="ms" aria-live="polite">숫자를 입력해 보세요</div><button class="rs">다시 받기</button></div>`,
      css: card('.d-login-2', 250) + btnReset('.d-login-2') + ` .d-login-2 .bx{padding:16px 12px;text-align:center}
        .d-login-2 .ti{font-size:13px;font-weight:800}
        .d-login-2 .sb{font-size:11px;color:var(--sub);margin-top:4px} .d-login-2 .tm{font-style:normal;color:var(--red);font-weight:700;font-variant-numeric:tabular-nums}
        .d-login-2 .otp{display:flex;justify-content:center;gap:6px;margin-top:14px}
        .d-login-2 input{-webkit-user-select:text;user-select:text;width:30px;height:40px;border:1.5px solid var(--line);border-radius:9px;text-align:center;font:inherit;font-size:18px;font-weight:800;color:var(--ink);outline:0;padding:0;background:#fff;caret-color:var(--blue);transition:border-color .15s,box-shadow .15s,background .2s}
        .d-login-2 input:focus{border-color:var(--blue);box-shadow:0 0 0 3px var(--blue-soft)}
        .d-login-2 input.f{background:var(--bg)}
        .d-login-2 .ok input{border-color:var(--green);background:#e6f8f0;box-shadow:none}
        .d-login-2 .ms{font-size:11px;color:var(--sub);margin-top:10px;font-weight:600;min-height:14px}
        .d-login-2 .ok .ms{color:var(--green)}
        .d-login-2 .rs{font-size:11px;color:var(--ink2);text-decoration:underline;text-underline-offset:2px;margin-top:6px}`,
      init(el) {
        const ins = $$(el, 'input'), bx = $(el, '.bx'), ms = $(el, '.ms');
        const check = () => {
          const v = ins.map(i => i.value).join('');
          ins.forEach(i => i.classList.toggle('f', !!i.value));
          if (v.length === 6) {
            ms.textContent = '확인하는 중…';
            UX.after(() => { bx.classList.add('ok'); ms.textContent = '인증됐어요 ✓'; ins.forEach(i => i.blur()); }, 500);
          } else { bx.classList.remove('ok'); ms.textContent = v ? `${6 - v.length}자리 남았어요` : '숫자를 입력해 보세요'; }
        };
        const fill = (from, s) => { s.split('').slice(0, 6 - from).forEach((c, k) => { ins[from + k].value = c; }); ins[Math.min(5, from + s.length)].focus(); check(); };
        ins.forEach((inp, i) => {
          inp.addEventListener('input', () => { const d = inp.value.replace(/\D/g, ''); inp.value = ''; if (d) fill(i, d); else check(); });
          inp.addEventListener('keydown', e => {
            if (e.key === 'Backspace' && !inp.value && i) { ins[i - 1].value = ''; ins[i - 1].focus(); check(); e.preventDefault(); }
            if (e.key === 'ArrowLeft' && i) ins[i - 1].focus();
            if (e.key === 'ArrowRight' && i < 5) ins[i + 1].focus();
          });
          inp.addEventListener('paste', e => { const d = (e.clipboardData.getData('text') || '').replace(/\D/g, ''); if (d) { e.preventDefault(); fill(i, d); } });
          inp.addEventListener('focus', () => inp.select());
        });
        $(el, '.rs').addEventListener('click', () => { ins.forEach(i => { i.value = ''; }); el._sec = 180; check(); ins[0].focus(); });
        el._sec = 180;
      },
      enter(el) {
        loop(el, () => { el._sec = Math.max(0, el._sec - 1); $(el, '.tm').textContent = `0${Math.floor(el._sec / 60)}:${String(el._sec % 60).padStart(2, '0')}`; }, 1000);
      },
      leave(el) { stop(el); },
    },
    {
      ko: '매직 링크', en: 'Magic link', hint: 'click',
      desc: '비밀번호 없이 이메일로 받은 링크를 누르면 바로 로그인돼요. 비밀번호를 외우기 싫어하는 사용자가 많은 서비스에 써요.',
      prompt: '비밀번호 없는 매직 링크 로그인을 만들어줘. 이메일 입력칸(높이 40px)과 "로그인 링크 받기" 파란 버튼을 두고, 형식이 틀리면 칸을 빨갛게 바꾸고 좌우로 3번 흔들어줘(300ms). 보내면 봉투 아이콘이 위로 날아가는 600ms 애니메이션과 함께 "메일함을 확인해 주세요" 화면으로 바꾸고, 30초 뒤에 다시 보낼 수 있는 카운트다운 버튼을 둬줘. 링크는 15분 뒤 만료되고 한 번만 쓸 수 있다고 안내해줘.',
      html: `<div class="bx"><div class="a"><b class="ti">이메일로 로그인</b><span class="sb">비밀번호 없이 링크 하나로 들어와요</span><input type="email" value="hello@example.com" aria-label="이메일" spellcheck="false"><button class="go">로그인 링크 받기</button></div>
        <div class="b"><i class="env">${ic(I.mail, 26)}</i><b>메일함을 확인해 주세요</b><span class="to"></span><button class="re" disabled>다시 보내기 (30)</button></div>
        <div class="c"><i>${ic(I.check, 22)}</i><b>로그인됐어요</b></div></div>
        <button class="nt"><i>${ic(I.mail, 14)}</i><div><b>로그인 링크가 도착했어요</b><span>눌러서 바로 로그인하기</span></div></button>`,
      css: card('.d-login-3', 230) + btnReset('.d-login-3') + ` .d-login-3 .bx{height:156px;padding:16px;overflow:hidden}
        .d-login-3 .a,.d-login-3 .b,.d-login-3 .c{position:absolute;inset:0;padding:16px;display:flex;flex-direction:column;transition:opacity .3s,transform .3s cubic-bezier(.22,1,.36,1)}
        .d-login-3 .b,.d-login-3 .c{align-items:center;justify-content:center;text-align:center;opacity:0;transform:translateX(20px);pointer-events:none}
        .d-login-3 .ti{font-size:14px;font-weight:800} .d-login-3 .sb{font-size:11px;color:var(--sub);margin:3px 0 10px}
        .d-login-3 input{-webkit-user-select:text;user-select:text;height:36px;border:1.5px solid var(--line);border-radius:9px;padding:0 10px;font:inherit;font-size:12px;outline:0;color:var(--ink)}
        .d-login-3 input:focus{border-color:var(--blue)}
        .d-login-3 input.er{border-color:var(--red);animation:login3-shake .3s}
        .d-login-3 .go{height:36px;border-radius:9px;background:var(--blue);color:#fff;font-size:12px;font-weight:700;margin-top:8px}
        .d-login-3 .env{width:46px;height:46px;border-radius:50%;background:var(--blue-soft);color:var(--blue);display:flex;align-items:center;justify-content:center;margin-bottom:8px}
        .d-login-3 .b b,.d-login-3 .c b{font-size:13px} .d-login-3 .to{font-size:11px;color:var(--sub);margin:3px 0 8px}
        .d-login-3 .re{font-size:11px;font-weight:700;color:var(--blue)} .d-login-3 .re:disabled{color:var(--sub2)}
        .d-login-3 .c i{width:44px;height:44px;border-radius:50%;background:var(--green);color:#fff;display:flex;align-items:center;justify-content:center;margin-bottom:8px}
        .d-login-3 .s1 .a{opacity:0;transform:translateX(-20px);pointer-events:none}
        .d-login-3 .s1 .b{opacity:1;transform:none;pointer-events:auto}
        .d-login-3 .s1 .env svg{animation:login3-fly .6s cubic-bezier(.22,1,.36,1)}
        .d-login-3 .s2 .a{opacity:0;pointer-events:none} .d-login-3 .s2 .c{opacity:1;transform:none}
        .d-login-3 .nt{position:absolute;top:10px;left:50%;width:220px;margin-left:-110px;display:flex;align-items:center;gap:8px;text-align:left;background:rgba(255,255,255,.96);border-radius:12px;padding:8px 10px;box-shadow:0 6px 20px rgba(0,0,0,.15);transform:translateY(-80px);transition:transform .4s cubic-bezier(.22,1,.36,1);z-index:4}
        .d-login-3 .nt.on{transform:none}
        .d-login-3 .nt i{width:26px;height:26px;border-radius:7px;background:var(--blue);color:#fff;display:flex;align-items:center;justify-content:center;flex:none}
        .d-login-3 .nt div{display:flex;flex-direction:column} .d-login-3 .nt b{font-size:11px} .d-login-3 .nt span{font-size:10px;color:var(--sub)}
        @keyframes login3-shake{25%{transform:translateX(-4px)}50%{transform:translateX(4px)}75%{transform:translateX(-2px)}}
        @keyframes login3-fly{0%{transform:translate(-8px,10px) scale(.7);opacity:0}60%{transform:translate(3px,-3px)}100%{transform:none}}`,
      init(el) {
        const bx = $(el, '.bx'), inp = $(el, 'input'), nt = $(el, '.nt'), re = $(el, '.re');
        let sec = 30, t = null;
        const send = () => {
          if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(inp.value)) { inp.classList.remove('er'); void inp.offsetWidth; inp.classList.add('er'); return; }
          inp.classList.remove('er'); $(el, '.to').textContent = inp.value + '로 보냈어요';
          bx.className = 'bx s1'; sec = 30; re.disabled = true; re.textContent = '다시 보내기 (30)';
          clearInterval(t); t = UX.every(() => { sec--; re.textContent = sec > 0 ? `다시 보내기 (${sec})` : '다시 보내기'; re.disabled = sec > 0; if (sec <= 0) clearInterval(t); }, 1000);
          UX.after(() => nt.classList.add('on'), 1600);
        };
        $(el, '.go').addEventListener('click', send);
        inp.addEventListener('keydown', e => { if (e.key === 'Enter') send(); });
        re.addEventListener('click', send);
        nt.addEventListener('click', () => {
          nt.classList.remove('on'); clearInterval(t); bx.className = 'bx s2';
          UX.after(() => { bx.className = 'bx'; }, 2000);
        });
      },
    },
    {
      ko: '패스키', en: 'Passkey', hint: 'click',
      desc: '비밀번호 대신 기기에 저장된 열쇠와 얼굴·지문 확인으로 로그인해요. 피싱에 강해서 요즘 많은 서비스가 도입하고 있어요.',
      prompt: '로그인 화면에 패스키 로그인을 만들어줘. "패스키로 로그인" 파란 버튼(높이 40px, 열쇠 아이콘)을 맨 위에 두고 아래에 "다른 방법으로 로그인" 텍스트 링크를 놓아줘. 누르면 WebAuthn navigator.credentials.get()을 호출하고, 브라우저 확인 창이 뜨는 동안 버튼에 스피너를 보여줘. 성공하면 초록 체크와 함께 600ms 뒤 홈으로 이동하고, 사용자가 취소하거나 기기가 패스키를 지원하지 않으면 비밀번호 로그인으로 자연스럽게 안내해줘. 입력칸에는 autocomplete="username webauthn"을 넣어줘.',
      html: `<div class="bx"><div class="ac"><i class="av"></i><div><b>다시 오셨네요</b><span>hello@example.com</span></div></div><button class="pk">${ic(I.key, 16)}패스키로 로그인</button><button class="ot">다른 방법으로 로그인</button>
        <div class="ok"><i>${ic(I.check, 22)}</i><b>로그인됐어요</b></div></div>
        <div class="sh"><b>패스키로 로그인할까요?</b><div class="row"><i>${ic(I.key, 16)}</i><div><b>hello@example.com</b><span>이 기기에 저장된 패스키</span></div></div><div class="fx"><i class="fc">${ic(FACE, 30)}</i><span>Face ID로 확인 중</span></div><div class="bt"><button class="cc">취소</button><button class="cf">계속</button></div></div>`,
      css: card('.d-login-4', 230) + btnReset('.d-login-4') + ` .d-login-4 .bx{padding:16px;display:flex;flex-direction:column;overflow:hidden}
        .d-login-4 .ac{display:flex;align-items:center;gap:10px;margin-bottom:14px}
        .d-login-4 .av{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#6fb4ff,#7c5cff);flex:none}
        .d-login-4 .ac div{display:flex;flex-direction:column} .d-login-4 .ac b{font-size:14px} .d-login-4 .ac span{font-size:11px;color:var(--sub)}
        .d-login-4 .pk{height:40px;border-radius:10px;background:var(--blue);color:#fff;font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:6px;transition:transform .12s}
        .d-login-4 .pk:active{transform:scale(.97)}
        .d-login-4 .ot{font-size:11px;color:var(--sub);margin-top:10px;font-weight:600}
        .d-login-4 .ok{position:absolute;inset:0;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;opacity:0;pointer-events:none;transition:opacity .25s}
        .d-login-4 .ok i{width:44px;height:44px;border-radius:50%;background:var(--green);color:#fff;display:flex;align-items:center;justify-content:center}
        .d-login-4 .ok b{font-size:13px}
        .d-login-4 .done .ok{opacity:1}
        .d-login-4 .sh{position:absolute;left:8px;right:8px;bottom:8px;background:#fff;border-radius:16px;padding:12px 14px;box-shadow:0 -2px 24px rgba(0,0,0,.18);transform:translateY(120%);transition:transform .35s cubic-bezier(.32,.72,0,1);z-index:5}
        .d-login-4 .sh.on{transform:none}
        .d-login-4 .sh>b{font-size:13px;display:block;text-align:center;margin-bottom:8px}
        .d-login-4 .row{display:flex;align-items:center;gap:8px;background:var(--bg);border-radius:10px;padding:8px}
        .d-login-4 .row i{width:28px;height:28px;border-radius:8px;background:#fff;color:var(--ink2);display:flex;align-items:center;justify-content:center}
        .d-login-4 .row div{display:flex;flex-direction:column} .d-login-4 .row b{font-size:11px} .d-login-4 .row span{font-size:10px;color:var(--sub)}
        .d-login-4 .fx{display:none;flex-direction:column;align-items:center;gap:4px;padding:6px 0 2px;font-size:11px;color:var(--ink2);font-weight:600}
        .d-login-4 .fc{color:var(--blue);animation:login4-pulse .9s ease-in-out infinite}
        .d-login-4 .sh.scan .fx{display:flex} .d-login-4 .sh.scan .row,.d-login-4 .sh.scan .bt{display:none}
        .d-login-4 .bt{display:flex;gap:6px;margin-top:10px}
        .d-login-4 .bt button{flex:1;height:32px;border-radius:9px;font-size:12px;font-weight:700}
        .d-login-4 .cc{background:var(--bg);color:var(--ink2)} .d-login-4 .cf{background:var(--blue);color:#fff}
        @keyframes login4-pulse{50%{transform:scale(1.12);opacity:.6}}`,
      init(el) {
        const sh = $(el, '.sh'), bx = $(el, '.bx');
        $(el, '.pk').addEventListener('click', () => { sh.className = 'sh on'; });
        $(el, '.cc').addEventListener('click', () => { sh.className = 'sh'; });
        $(el, '.cf').addEventListener('click', () => {
          sh.className = 'sh on scan';
          UX.after(() => { sh.className = 'sh'; bx.classList.add('done'); UX.after(() => bx.classList.remove('done'), 1800); }, 1100);
        });
        $(el, '.ot').addEventListener('click', () => { $(el, '.ot').textContent = '비밀번호로 로그인 →'; });
      },
    },
    {
      ko: '얼굴 인식', en: 'Face ID', hint: 'hover',
      desc: '카메라로 얼굴을 비춰 본인인지 확인하고 로그인하거나 결제를 승인해요. 비밀번호 대신 빠르게 확인할 때 써요.',
      prompt: '앱 잠금 해제용 얼굴 인식 화면을 만들어줘. 가운데에 96px 정사각형 프레임을 네 모서리 꺾쇠(두께 3px, 모서리 반경 14px)로 그리고 안에 얼굴 아이콘을 놓아줘. 확인 중엔 파란 스캔선이 위아래로 1.2초 동안 오가고, 성공하면 꺾쇠가 초록으로 바뀌며 얼굴이 체크 아이콘으로 400ms cubic-bezier(.34,1.56,.64,1)로 바뀌게 해줘. 실패하면 좌우로 흔들고 "다시 시도" 버튼과 함께 "비밀번호로 열기" 대체 수단을 꼭 보여줘.',
      html: `<div class="bx"><div class="fr"><i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i><span class="fc">${ic(FACE.replace(/<path d="M7 3[^>]*>/, ''), 46)}</span><span class="ck">${ic(I.check, 40)}</span><b class="ln"></b></div><b class="tx">얼굴을 화면에 맞춰 주세요</b><span class="alt">비밀번호로 열기</span></div>`,
      css: ` .d-login-5 .bx{display:flex;flex-direction:column;align-items:center}
        .d-login-5 .fr{position:relative;width:96px;height:96px;display:flex;align-items:center;justify-content:center;overflow:hidden}
        .d-login-5 .fr>i{position:absolute;width:26px;height:26px;border:3px solid var(--ink2);transition:border-color .3s}
        .d-login-5 .c1{left:0;top:0;border-right:0!important;border-bottom:0!important;border-radius:14px 0 0 0}
        .d-login-5 .c2{right:0;top:0;border-left:0!important;border-bottom:0!important;border-radius:0 14px 0 0}
        .d-login-5 .c3{left:0;bottom:0;border-right:0!important;border-top:0!important;border-radius:0 0 0 14px}
        .d-login-5 .c4{right:0;bottom:0;border-left:0!important;border-top:0!important;border-radius:0 0 14px 0}
        .d-login-5 .fc,.d-login-5 .ck{position:absolute;display:flex;transition:transform .4s cubic-bezier(.34,1.56,.64,1),opacity .25s}
        .d-login-5 .fc{color:var(--ink2)}
        .d-login-5 .ck{color:var(--green);opacity:0;transform:scale(.4)}
        .d-login-5 .ln{position:absolute;left:8px;right:8px;top:0;height:2px;border-radius:2px;background:var(--blue);box-shadow:0 0 12px 3px rgba(49,130,246,.45);opacity:0}
        .d-login-5 .tx{font-size:13px;font-weight:700;margin-top:14px;transition:color .3s}
        .d-login-5 .alt{font-size:11px;color:var(--sub);margin-top:6px;text-decoration:underline;text-underline-offset:2px}
        .d-login-5 .scan .fr>i{border-color:var(--blue)}
        .d-login-5 .scan .fc{color:var(--blue)}
        .d-login-5 .scan .ln{opacity:1;animation:login5-scan 1.2s ease-in-out infinite}
        .d-login-5 .ok .fr>i{border-color:var(--green)}
        .d-login-5 .ok .fc{opacity:0;transform:scale(.4)}
        .d-login-5 .ok .ck{opacity:1;transform:none}
        .d-login-5 .ok .tx{color:var(--green)}
        @keyframes login5-scan{0%,100%{top:6px}50%{top:88px}}`,
      enter(el) {
        const bx = $(el, '.bx'), tx = $(el, '.tx');
        bx.className = 'bx scan'; tx.textContent = '얼굴을 확인하는 중…';
        later(el, () => { bx.className = 'bx ok'; tx.textContent = '인증됐어요'; }, 1700);
      },
      leave(el) { stop(el); $(el, '.bx').className = 'bx'; $(el, '.tx').textContent = '얼굴을 화면에 맞춰 주세요'; },
    },
    {
      ko: '지문', en: 'Fingerprint', hint: 'click',
      desc: '지문 센서에 손가락을 대서 본인을 확인해요. 앱 잠금 해제나 결제 승인처럼 자주 반복하는 확인에 써요.',
      prompt: '지문 인증 화면을 만들어줘. 가운데에 지름 88px 원형 버튼 안에 지문 아이콘(48px, 회색)을 놓고, 손가락을 누르고 있는 동안 아이콘이 아래에서 위로 1초에 걸쳐 파랗게 차오르게 해줘. 다 차면 초록 원과 체크로 바뀌며 "지문이 확인됐어요"를 보여주고, 중간에 떼면 차오른 색이 300ms 동안 빠지며 "조금 더 길게 눌러 주세요"로 알려줘. 5번 실패하면 비밀번호 입력으로 넘기고, 진동(navigator.vibrate 40ms)으로 성공을 알려줘.',
      html: `<div class="bx"><button class="fp" aria-label="지문 인증, 길게 누르기"><span class="g0">${ic(I.finger, 48)}</span><span class="g1">${ic(I.finger, 48)}</span><span class="ck">${ic(I.check, 34)}</span></button><b class="tx">손가락을 꾹 눌러 주세요</b><span class="sb">1초 동안 누르고 있으면 확인돼요</span></div>`,
      css: btnReset('.d-login-6') + ` .d-login-6 .bx{display:flex;flex-direction:column;align-items:center}
        .d-login-6 .fp{position:relative;width:88px;height:88px;border-radius:50%;background:#fff;box-shadow:0 4px 16px rgba(0,0,0,.07);display:flex;align-items:center;justify-content:center;touch-action:none;transition:background .3s,transform .15s}
        .d-login-6 .fp:active{transform:scale(.96)}
        .d-login-6 .fp span{position:absolute;display:flex}
        .d-login-6 .g0{color:var(--sub2)}
        .d-login-6 .g1{color:var(--blue);clip-path:inset(calc(100% - var(--p,0%)) 0 0 0)}
        .d-login-6 .ck{color:#fff;opacity:0;transform:scale(.4);transition:opacity .2s,transform .4s cubic-bezier(.34,1.56,.64,1)}
        .d-login-6 .ok .fp{background:var(--green)} .d-login-6 .ok .g0,.d-login-6 .ok .g1{opacity:0} .d-login-6 .ok .ck{opacity:1;transform:none}
        .d-login-6 .tx{font-size:13px;font-weight:700;margin-top:14px;transition:color .2s}
        .d-login-6 .sb{font-size:11px;color:var(--sub);margin-top:4px}
        .d-login-6 .er .tx{color:var(--red)} .d-login-6 .ok .tx{color:var(--green)}`,
      init(el) {
        const fp = $(el, '.fp'), bx = $(el, '.bx'), g1 = $(el, '.g1');
        let p = 0, holding = false, raf = 0, last = 0;
        const setP = (v) => { p = v; g1.style.setProperty('--p', (v * 100) + '%'); };
        const tick = (now) => {
          const dt = now - last; last = now;
          if (holding) setP(Math.min(1, p + dt / 1000)); else setP(Math.max(0, p - dt / 300));
          if (holding && p >= 1) {
            holding = false; bx.className = 'bx ok'; $(el, '.tx').textContent = '지문이 확인됐어요';
            if (navigator.vibrate) try { navigator.vibrate(40); } catch (e) { /* 무시 */ }
            UX.after(() => { bx.className = 'bx'; setP(0); $(el, '.tx').textContent = '손가락을 꾹 눌러 주세요'; }, 1800); return;
          }
          if (holding || p > 0) raf = requestAnimationFrame(tick);
        };
        const down = (e) => { if (bx.classList.contains('ok')) return; holding = true; bx.className = 'bx'; $(el, '.tx').textContent = '확인하는 중…'; fp.setPointerCapture && e.pointerId != null && fp.setPointerCapture(e.pointerId); cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(tick); };
        const up = () => { if (!holding) return; holding = false; bx.className = 'bx er'; $(el, '.tx').textContent = '조금 더 길게 눌러 주세요'; };
        fp.addEventListener('pointerdown', down); fp.addEventListener('pointerup', up); fp.addEventListener('pointercancel', up);
        fp.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !holding && !e.repeat) { e.preventDefault(); down({}); } });
        fp.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') up(); });
      },
    },
    {
      ko: '간편 비밀번호', en: 'PIN pad', hint: 'click',
      desc: '숫자 6자리만 눌러 로그인하거나 결제를 확인해요. 쇼핑몰 간편결제에서 긴 비밀번호 대신 빠르게 본인 확인할 때 써요.',
      prompt: '간편결제용 간편 비밀번호 입력 화면을 만들어줘. 위에 "간편 비밀번호 6자리"(14px 굵게)와 지름 12px 점 6개를 10px 간격으로 놓고, 입력할 때마다 점이 파랗게 채워지며 150ms 동안 살짝 커지게 해줘. 아래에는 3×4 키패드(숫자, 재배열, 0, 지우기)를 높이 44px로 놓고, 누른 키는 회색 원 배경이 잠깐 깜빡이게 해줘. 재배열을 누르면 숫자 위치를 무작위로 섞고, 6자리를 다 누르면 확인하고 틀리면 점을 흔들며 "1/5회 틀렸어요"를 보여줘. 키에는 숫자 aria-label을 넣어줘.',
      html: `<div class="bx"><b class="ti">간편 비밀번호 6자리</b><div class="dots">${'<i></i>'.repeat(6)}</div><span class="ms" aria-live="polite">비밀번호를 눌러 주세요</span><div class="kp"></div></div>`,
      css: btnReset('.d-login-7') + ` .d-login-7 .bx{width:92%;max-width:220px;display:flex;flex-direction:column;align-items:center}
        .d-login-7 .ti{font-size:13px;font-weight:800}
        .d-login-7 .dots{display:flex;gap:9px;margin:9px 0 5px}
        .d-login-7 .dots i{width:11px;height:11px;border-radius:50%;background:var(--line);transition:background .15s,transform .15s cubic-bezier(.34,1.56,.64,1)}
        .d-login-7 .dots i.on{background:var(--blue);transform:scale(1.15)}
        .d-login-7 .ok .dots i{background:var(--green)}
        .d-login-7 .er .dots{animation:login7-shake .35s}
        .d-login-7 .ms{font-size:10.5px;color:var(--sub);font-weight:600;min-height:14px}
        .d-login-7 .er .ms{color:var(--red)} .d-login-7 .ok .ms{color:var(--green)}
        .d-login-7 .kp{display:grid;grid-template-columns:repeat(3,1fr);gap:2px 6px;width:100%;margin-top:6px}
        .d-login-7 .kp button{height:29px;border-radius:9px;font-size:15px;font-weight:700;color:var(--ink);transition:background .12s}
        .d-login-7 .kp button:active,.d-login-7 .kp button.hit{background:#e5e8eb}
        .d-login-7 .kp .fn{font-size:11px;color:var(--ink2)}
        @keyframes login7-shake{20%{transform:translateX(-6px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(3px)}}`,
      init(el) {
        const bx = $(el, '.bx'), kp = $(el, '.kp'), ms = $(el, '.ms');
        let digits = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0], pin = '', fails = 0, busy = false;
        const draw = () => {
          const d = digits;
          kp.innerHTML = d.slice(0, 9).map(n => `<button data-n="${n}" aria-label="${n}">${n}</button>`).join('') + `<button class="fn" data-f="sh">재배열</button><button data-n="${d[9]}" aria-label="${d[9]}">${d[9]}</button><button class="fn" data-f="del" aria-label="지우기">${ic(I.left, 16)}</button>`;
        };
        const dots = () => $$(el, '.dots i').forEach((d, i) => d.classList.toggle('on', i < pin.length));
        kp.addEventListener('click', e => {
          const b = e.target.closest('button'); if (!b || busy) return;
          b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 120);
          const f = b.getAttribute('data-f');
          bx.classList.remove('er');
          if (f === 'sh') { for (let i = 9; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = digits[i]; digits[i] = digits[j]; digits[j] = t; } draw(); return; }
          if (f === 'del') { pin = pin.slice(0, -1); dots(); return; }
          pin += b.getAttribute('data-n'); dots();
          if (pin.length === 6) {
            busy = true;
            UX.after(() => {
              if (/^(\d)\1{5}$/.test(pin) || pin === '123456') { fails++; bx.classList.add('er'); ms.textContent = `${fails}/5회 틀렸어요 · 쉬운 번호는 안 돼요`; }
              else { bx.classList.add('ok'); ms.textContent = '확인됐어요'; }
              UX.after(() => { pin = ''; dots(); busy = false; bx.classList.remove('ok'); if (!bx.classList.contains('er')) ms.textContent = '비밀번호를 눌러 주세요'; }, bx.classList.contains('ok') ? 1200 : 500);
            }, 200);
          }
        });
        draw();
      },
    },
    {
      ko: 'QR 로그인', en: 'QR login', hint: 'hover',
      desc: 'PC 화면의 QR 코드를 이미 로그인된 휴대폰으로 찍으면 PC에서도 로그인돼요. 아이디를 치기 번거로운 PC·TV에서 써요.',
      prompt: 'PC 웹 로그인 화면에 QR 로그인을 만들어줘. 왼쪽에 140px QR 코드(흰 여백 8px, 모서리 12px 카드)를 두고, 오른쪽에 "휴대폰 앱으로 스캔해 주세요"와 3분 유효 타이머를 놓아줘. 휴대폰에서 스캔되면 QR 위에 흰 반투명 막과 스피너로 "휴대폰에서 승인해 주세요"를, 승인되면 초록 체크로 "로그인됐어요"를 보여주고 1초 뒤 이동해줘. 상태는 2초 간격 폴링이나 웹소켓으로 받고, 시간이 지나면 QR을 흐리게 하고 "새로고침" 버튼을 보여줘.',
      html: `<div class="bx"><div class="qr">${QR}<div class="ov"><i class="sp"></i><span>휴대폰에서<br>승인해 주세요</span></div><div class="dn"><i>${ic(I.check, 20)}</i></div></div><div class="tx"><b class="ti">QR로 로그인</b><span class="sb">휴대폰 앱 카메라로<br>스캔해 주세요</span><em class="tm">02:48 남음</em></div></div>
        <div class="ph2"><div class="cam"><i></i><b></b></div></div>`,
      css: card('.d-login-8', 236) + ` .d-login-8 .bx{display:flex;align-items:center;gap:12px;padding:14px}
        .d-login-8 .qr{position:relative;flex:none;padding:6px;border-radius:10px;border:1px solid var(--line);line-height:0;overflow:hidden}
        .d-login-8 .qr svg{transition:filter .3s}
        .d-login-8 .ov,.d-login-8 .dn{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;background:rgba(255,255,255,.9);opacity:0;transition:opacity .25s;line-height:1.3;text-align:center}
        .d-login-8 .ov span{font-size:9px;font-weight:700;color:var(--ink2)}
        .d-login-8 .sp{width:16px;height:16px;border-radius:50%;border:2px solid var(--line);border-top-color:var(--blue);animation:login8-spin .7s linear infinite}
        .d-login-8 .dn i{width:34px;height:34px;border-radius:50%;background:var(--green);color:#fff;display:flex;align-items:center;justify-content:center}
        .d-login-8 .tx{display:flex;flex-direction:column;gap:4px}
        .d-login-8 .ti{font-size:14px;font-weight:800} .d-login-8 .sb{font-size:11px;color:var(--ink2);line-height:1.45}
        .d-login-8 .tm{font-style:normal;font-size:10px;font-weight:700;color:var(--blue)}
        .d-login-8 .ph2{position:absolute;right:16px;bottom:-120px;width:66px;height:112px;border-radius:14px;background:var(--ink);padding:5px;box-shadow:0 8px 20px rgba(0,0,0,.25);transition:transform .5s cubic-bezier(.22,1,.36,1);z-index:3}
        .d-login-8 .cam{position:relative;width:100%;height:100%;border-radius:10px;background:#3a4350;overflow:hidden}
        .d-login-8 .cam i{position:absolute;left:12px;right:12px;top:30px;height:32px;border:2px solid #fff;border-radius:6px}
        .d-login-8 .cam b{position:absolute;left:12px;right:12px;top:30px;height:2px;background:#5ee0a0;box-shadow:0 0 8px #5ee0a0}
        .d-login-8 .s1 ~ .ph2,.d-login-8 .s2 ~ .ph2{transform:translateY(-150px) rotate(-6deg)}
        .d-login-8 .s1 ~ .ph2 .cam b{animation:login8-scan .9s ease-in-out infinite}
        .d-login-8 .s2 ~ .ph2,.d-login-8 .s3 ~ .ph2{transform:translateY(0)}
        .d-login-8 .s2 .ov{opacity:1}
        .d-login-8 .s3 .dn{opacity:1}
        .d-login-8 .s3 .ti{color:var(--green)}
        @keyframes login8-spin{to{transform:rotate(360deg)}}
        @keyframes login8-scan{0%,100%{top:30px}50%{top:60px}}`,
      init(el) { el._sec = 168; },
      enter(el) {
        const bx = $(el, '.bx'), ti = $(el, '.ti');
        later(el, () => { bx.className = 'bx s1'; }, 200);
        later(el, () => { bx.className = 'bx s2'; ti.textContent = '스캔 완료'; }, 1700);
        later(el, () => { bx.className = 'bx s3'; ti.textContent = '로그인됐어요'; }, 3000);
        loop(el, () => { el._sec = Math.max(0, el._sec - 1); $(el, '.tm').textContent = `0${Math.floor(el._sec / 60)}:${String(el._sec % 60).padStart(2, '0')} 남음`; }, 1000);
      },
      leave(el) { stop(el); $(el, '.bx').className = 'bx'; $(el, '.ti').textContent = 'QR로 로그인'; },
    },
    {
      ko: '로그인 유지', en: 'Keep me signed in', hint: 'click',
      desc: '체크해 두면 앱을 껐다 켜도 로그인 상태가 이어져요. 매번 다시 로그인하기 번거로운 개인 기기에서 써요.',
      prompt: '로그인 폼 아래에 "로그인 유지" 체크박스를 만들어줘. 20px 둥근 사각 체크박스(모서리 6px)를 누르면 파랗게 채워지며 체크 표시가 200ms 동안 그려지게 해줘(stroke-dashoffset). 옆에 정보 아이콘을 두고, 켜면 "30일 동안 로그인이 유지돼요. 공용 기기에서는 꺼 주세요"를, 끄면 "브라우저를 닫으면 로그아웃돼요"를 아래 회색 박스(12px)에 바꿔 보여줘. 기본값은 꺼짐으로 하고, label로 글자를 눌러도 토글되게, 실제 input type="checkbox"를 써줘.',
      html: `<div class="bx"><div class="f"><span>아이디</span><b>hello</b></div><div class="f"><span>비밀번호</span><b>••••••••</b></div>
        <label class="kp"><input type="checkbox"><i class="cb"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1"/></svg></i><span>로그인 유지</span><em>?</em></label>
        <div class="ex"></div><button class="go">로그인</button></div>`,
      css: card('.d-login-9', 230) + btnReset('.d-login-9') + ` .d-login-9 .bx{padding:11px 14px}
        .d-login-9 .f{display:flex;justify-content:space-between;align-items:center;height:26px;padding:0 10px;border-radius:8px;background:var(--bg);margin-bottom:4px;font-size:11px}
        .d-login-9 .f span{color:var(--sub)} .d-login-9 .f b{font-weight:700;color:var(--ink2)}
        .d-login-9 .kp{display:flex;align-items:center;gap:7px;margin-top:8px;cursor:pointer;font-size:12px;font-weight:700}
        .d-login-9 .kp input{position:absolute;opacity:0;width:1px;height:1px}
        .d-login-9 .cb{width:19px;height:19px;border-radius:6px;border:1.5px solid var(--sub2);display:flex;align-items:center;justify-content:center;color:#fff;transition:background .2s,border-color .2s}
        .d-login-9 .cb path{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .2s .05s ease-out}
        .d-login-9 input:checked+.cb{background:var(--blue);border-color:var(--blue)}
        .d-login-9 input:checked+.cb path{stroke-dashoffset:0}
        .d-login-9 input:focus-visible+.cb{box-shadow:0 0 0 3px var(--blue-soft)}
        .d-login-9 .kp em{font-style:normal;width:14px;height:14px;border-radius:50%;background:var(--line);color:var(--ink2);font-size:9px;display:flex;align-items:center;justify-content:center}
        .d-login-9 .ex{font-size:10.5px;line-height:1.45;color:var(--ink2);background:var(--bg);border-radius:8px;padding:6px 9px;margin-top:6px;min-height:40px;transition:background .25s}
        .d-login-9 .ex.on{background:var(--blue-soft)}
        .d-login-9 .go{width:100%;height:30px;border-radius:9px;background:var(--blue);color:#fff;font-size:12px;font-weight:700;margin-top:7px}`,
      init(el) {
        const cb = $(el, 'input'), ex = $(el, '.ex');
        const upd = () => {
          ex.classList.toggle('on', cb.checked);
          ex.innerHTML = cb.checked ? '<b>30일 동안</b> 로그인이 유지돼요. 공용 기기에선 꺼 주세요.' : '브라우저를 닫으면 로그아웃돼요. 매번 다시 로그인해야 해요.';
        };
        cb.addEventListener('change', upd); upd();
      },
    },
  ]);

  /* ================= 공유 ================= */
  const ro = (n) => { if (n === '더보기') return '다른 앱 목록을 열어요'; const c = n.charCodeAt(n.length - 1) - 0xAC00; const j = c >= 0 && c < 11172 ? c % 28 : 0; return n + (j && j !== 8 ? '으로' : '로') + ' 공유해요'; };
  const FRIENDS = [['오민석', '#ffb36b'], ['오민석', '#6fb4ff'], ['오민석', '#4fd1a5'], ['오민석', '#c9b8ff'], ['오민석', '#ffd36b']];
  const APPS = [['카카오톡', '#fee500', '#3c1e1e', I.chat], ['메시지', '#34c759', '#fff', I.chat], ['인스타그램', 'linear-gradient(135deg,#ffb36b,#f0627e,#7c5cff)', '#fff', I.camera], ['메일', '#3182f6', '#fff', I.mail], ['링크 복사', '#e5e8eb', '#4e5968', I.link], ['QR 코드', '#191f28', '#fff', I.qr], ['이미지 저장', '#f0ecff', '#7c5cff', I.down], ['더보기', '#f2f4f6', '#4e5968', I.dots]];

  UX.items('share', [
    {
      ko: 'OS 공유', en: 'Native share sheet', hint: 'click',
      desc: '휴대폰 운영체제가 기본으로 띄우는 공유 창을 그대로 불러요. 설치된 모든 앱으로 보낼 수 있어서 가장 간단해요.',
      prompt: '콘텐츠 상세 화면에 OS 공유 버튼을 만들어줘. 헤더 오른쪽에 44×44px 공유 아이콘 버튼을 두고, 누르면 navigator.share({ title, text, url })로 iOS·안드로이드 기본 공유 시트를 띄워줘. navigator.share를 지원하지 않는 PC 브라우저에서는 링크 복사와 카카오톡·메일 버튼이 있는 자체 공유 창으로 대신 보여주고, 사용자가 공유를 취소(AbortError)하면 아무 알림도 띄우지 말아줘. 공유 버튼에는 aria-label="공유하기"를 넣어줘.',
      html: `<div class="ph"><div class="hd">${ic(I.left, 16)}<b>여행</b><button class="sb" aria-label="공유하기">${ic(I.share, 17)}</button></div><i class="hero"></i><b class="tt">겨울에 가기 좋은 국내 여행지 10곳</b><i class="l" style="width:86%"></i><i class="l" style="width:64%"></i>
        <div class="dim"></div><div class="sh"><div class="pv"><i></i><div><b>겨울 여행지 10곳</b><span>trip.example.com</span></div><button class="x" aria-label="닫기">×</button></div>
        <div class="ap">${[['메시지', '#34c759', I.chat], ['메일', '#3182f6', I.mail], ['메모', '#ffc342', I.pen], ['더보기', '#8b95a1', I.dots]].map(a => `<button data-n="${a[0]}"><i style="background:${a[1]}">${ic(a[2], 15)}</i><span>${a[0]}</span></button>`).join('')}</div>
        <div class="ls"><button data-n="복사">복사${ic(I.copy, 13)}</button><button data-n="읽기 목록">읽기 목록에 추가${ic(I.plus, 13)}</button></div></div><div class="tst"></div></div>`,
      css: phone('.d-share-1', 168) + btnReset('.d-share-1') + toastCss('.d-share-1') + `
        .d-share-1 .hd{display:flex;align-items:center;justify-content:space-between;padding:10px 8px 6px 10px;color:var(--ink)}
        .d-share-1 .hd b{font-size:12px}
        .d-share-1 .sb{width:28px;height:28px;border-radius:8px;display:flex;align-items:center;justify-content:center;color:var(--blue)}
        .d-share-1 .sb:hover{background:var(--blue-soft)}
        .d-share-1 .hero{display:block;height:62px;margin:0 10px;border-radius:10px;background:linear-gradient(135deg,#9ec5ff,#c9b8ff)}
        .d-share-1 .tt{display:block;font-size:11.5px;font-weight:800;margin:8px 10px 6px;line-height:1.35}
        .d-share-1 .l{display:block;height:6px;border-radius:3px;background:var(--bg);margin:0 10px 5px}
        .d-share-1 .dim{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;transition:opacity .3s}
        .d-share-1 .sh{position:absolute;left:0;right:0;bottom:0;background:#f2f2f7;border-radius:14px 14px 0 0;padding:8px;transform:translateY(102%);transition:transform .38s cubic-bezier(.32,.72,0,1);z-index:3}
        .d-share-1 .open .dim{opacity:.3;pointer-events:auto} .d-share-1 .open .sh{transform:none}
        .d-share-1 .pv{display:flex;align-items:center;gap:7px;background:#fff;border-radius:10px;padding:6px}
        .d-share-1 .pv>i{width:24px;height:24px;border-radius:6px;background:linear-gradient(135deg,#9ec5ff,#c9b8ff);flex:none}
        .d-share-1 .pv div{flex:1;display:flex;flex-direction:column;min-width:0} .d-share-1 .pv b{font-size:10px} .d-share-1 .pv span{font-size:8.5px;color:var(--sub)}
        .d-share-1 .x{width:18px;height:18px;border-radius:50%;background:var(--line);font-size:12px;line-height:1;color:var(--ink2)}
        .d-share-1 .ap{display:flex;justify-content:space-between;padding:8px 4px 6px}
        .d-share-1 .ap button{display:flex;flex-direction:column;align-items:center;gap:3px;width:34px}
        .d-share-1 .ap i{width:30px;height:30px;border-radius:8px;color:#fff;display:flex;align-items:center;justify-content:center;transition:transform .12s}
        .d-share-1 .ap button:active i{transform:scale(.9)}
        .d-share-1 .ap span{font-size:8.5px;color:var(--ink2);white-space:nowrap}
        .d-share-1 .ls{background:#fff;border-radius:10px;overflow:hidden}
        .d-share-1 .ls button{width:100%;display:flex;justify-content:space-between;align-items:center;padding:6px 9px;font-size:10px;font-weight:600;color:var(--ink)}
        .d-share-1 .ls button+button{border-top:1px solid var(--bg)}
        .d-share-1 .ls button:hover{background:#fafafa}`,
      init(el) {
        const ph = $(el, '.ph');
        const set = (o) => ph.classList.toggle('open', o);
        $(el, '.sb').addEventListener('click', () => set(true));
        $(el, '.dim').addEventListener('click', () => set(false));
        $(el, '.x').addEventListener('click', () => set(false));
        $$(el, '.ap button,.ls button').forEach(b => b.addEventListener('click', () => {
          set(false); const n = b.getAttribute('data-n');
          UX.after(() => toast(el, n === '복사' ? '링크를 복사했어요' : n === '읽기 목록' ? '읽기 목록에 담았어요' : ro(n)), 250);
        }));
      },
      enter(el) { later(el, () => $(el, '.ph').classList.add('open'), 500); },
      leave(el) { stop(el); $(el, '.ph').classList.remove('open'); },
    },
    {
      ko: '전달', en: 'Forward', hint: 'click',
      desc: '받은 메시지를 다른 대화방으로 그대로 넘겨줘요. 채팅 앱에서 공지나 약속 장소를 다른 사람에게 옮길 때 써요.',
      prompt: '채팅 메시지에 전달 기능을 만들어줘. 말풍선 옆에 지름 26px 흰 원형 전달 버튼(화살표 아이콘)을 두고, 누르면 아래에서 "전달할 대화방" 패널이 300ms cubic-bezier(.22,1,.36,1)로 올라오게 해줘. 패널에는 대화방 3개를 라디오 목록(높이 34px)으로 놓고, 하나를 고르기 전엔 "전달하기" 버튼을 비활성화해줘. 보내면 패널을 닫고 "가족 단톡에 전달했어요" 토스트와 함께 원본 말풍선 아래에 "전달됨" 표시를 붙여줘. 여러 방 선택 확장도 고려해줘.',
      html: `<div class="bx"><div class="who"><i></i><b>오민석</b></div><div class="mr"><div class="bb">토요일 2시 성수역 3번 출구에서 봐요! 늦으면 연락 주세요 🙌</div><button class="fw" aria-label="전달하기">${ic(I.fwd, 13)}</button></div><span class="tg"></span>
        <div class="pn"><b>전달할 대화방</b>${['가족 단톡', '오민석', '회사 동기들'].map((n, i) => `<label><input type="radio" name="share2"><i class="av" style="background:${['#ffb36b', '#6fb4ff', '#4fd1a5'][i]}"></i><span>${n}</span><i class="rd"></i></label>`).join('')}<div class="bt"><button class="cc">취소</button><button class="go" disabled>전달하기</button></div></div></div><div class="tst"></div>`,
      css: card('.d-share-2', 240) + btnReset('.d-share-2') + toastCss('.d-share-2') + ` .d-share-2 .bx{height:176px;background:#eef1f5;padding:12px;overflow:hidden}
        .d-share-2 .who{display:flex;align-items:center;gap:6px;font-size:11px}
        .d-share-2 .who i{width:22px;height:22px;border-radius:50%;background:#ffb36b}
        .d-share-2 .mr{display:flex;align-items:flex-end;gap:6px;margin:6px 0 0 28px}
        .d-share-2 .bb{background:#fff;border-radius:4px 14px 14px 14px;padding:8px 10px;font-size:12px;line-height:1.45;max-width:150px}
        .d-share-2 .fw{width:26px;height:26px;border-radius:50%;background:#fff;color:var(--ink2);display:flex;align-items:center;justify-content:center;box-shadow:0 1px 4px rgba(0,0,0,.08);flex:none;transition:transform .15s}
        .d-share-2 .fw:hover{transform:scale(1.1);color:var(--blue)}
        .d-share-2 .tg{display:block;margin:4px 0 0 28px;font-size:10px;color:var(--sub);font-weight:700;min-height:13px}
        .d-share-2 .pn{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:14px;padding:10px 12px;box-shadow:0 -4px 16px rgba(0,0,0,.1);transform:translateY(105%);transition:transform .3s cubic-bezier(.22,1,.36,1)}
        .d-share-2 .pn.on{transform:none}
        .d-share-2 .pn>b{font-size:12px;display:block;margin-bottom:2px}
        .d-share-2 label{display:flex;align-items:center;gap:8px;height:26px;cursor:pointer;font-size:12px;font-weight:600}
        .d-share-2 label input{position:absolute;opacity:0}
        .d-share-2 .av{width:20px;height:20px;border-radius:50%}
        .d-share-2 label span{flex:1}
        .d-share-2 .rd{width:16px;height:16px;border-radius:50%;border:1.5px solid var(--sub2);transition:border .15s}
        .d-share-2 input:checked~.rd{border:5px solid var(--blue)}
        .d-share-2 .bt{display:flex;gap:6px;margin-top:6px}
        .d-share-2 .bt button{flex:1;height:30px;border-radius:9px;font-size:12px;font-weight:700}
        .d-share-2 .cc{background:var(--bg);color:var(--ink2)} .d-share-2 .go{background:var(--blue);color:#fff;transition:opacity .2s} .d-share-2 .go:disabled{opacity:.35}`,
      init(el) {
        const pn = $(el, '.pn'), go = $(el, '.go');
        const reset = () => { $$(el, 'input').forEach(i => { i.checked = false; }); go.disabled = true; };
        $(el, '.fw').addEventListener('click', () => { reset(); pn.classList.add('on'); });
        $(el, '.cc').addEventListener('click', () => pn.classList.remove('on'));
        $$(el, 'input').forEach(i => i.addEventListener('change', () => { go.disabled = false; }));
        go.addEventListener('click', () => {
          const sel = $$(el, 'label').find(l => l.querySelector('input').checked); const n = sel.querySelector('span').textContent;
          pn.classList.remove('on'); $(el, '.tg').textContent = '↪ 전달됨 · ' + n;
          UX.after(() => toast(el, n + '에 전달했어요'), 200);
        });
      },
    },
    {
      ko: '보내기', en: 'Send to friends', hint: 'click',
      desc: '친구 목록에서 여러 명을 골라 한 번에 보내요. 고른 사람이 위에 칩으로 쌓여서 누구에게 갈지 바로 보여요.',
      prompt: '콘텐츠를 친구에게 보내는 친구 선택 화면을 만들어줘. 목록 각 줄(높이 30px)에 아바타 24px·이름·오른쪽 원형 체크(20px)를 놓고, 고르면 체크가 파랗게 채워지며 맨 위 줄에 그 친구의 작은 아바타 칩이 200ms 동안 튀어나오게 해줘. 칩을 누르면 선택이 풀리게 하고, 아래 고정 버튼은 고른 사람이 없으면 비활성화, 있으면 "2명에게 보내기"처럼 숫자를 넣어줘. 보내면 버튼을 초록 "보냈어요"로 바꾸고, 목록은 role="listbox" aria-multiselectable로 만들어줘.',
      html: `<div class="bx"><div class="sel"><span class="ph0">보낼 친구를 골라 주세요</span></div><div class="ls" role="listbox" aria-multiselectable="true">${FRIENDS.map((f, i) => `<button role="option" aria-selected="false" data-i="${i}"><i class="av" style="background:${f[1]}">${f[0][0]}</i><span>${f[0]}</span><i class="ck">${ic(I.check, 11)}</i></button>`).join('')}</div><button class="go" disabled>보내기</button></div>`,
      css: card('.d-share-3', 230) + btnReset('.d-share-3') + ` .d-share-3 .bx{padding:10px 12px}
        .d-share-3 .sel{display:flex;align-items:center;gap:4px;height:26px;overflow:hidden}
        .d-share-3 .ph0{font-size:11px;color:var(--sub);font-weight:600}
        .d-share-3 .chip{display:flex;align-items:center;gap:3px;height:24px;padding:0 7px 0 3px;border-radius:99px;background:var(--blue-soft);color:var(--blue);font-size:10.5px;font-weight:700;animation:share3-pop .2s cubic-bezier(.34,1.56,.64,1)}
        .d-share-3 .chip i{width:18px;height:18px;border-radius:50%;font-style:normal;font-size:9px;color:#fff;display:flex;align-items:center;justify-content:center}
        .d-share-3 .ls{height:88px;overflow-y:auto;margin:4px -4px 0;scrollbar-width:thin}
        .d-share-3 .ls button{width:100%;display:flex;align-items:center;gap:8px;height:30px;padding:0 4px;border-radius:8px;text-align:left}
        .d-share-3 .ls button:hover{background:var(--bg)}
        .d-share-3 .av{width:24px;height:24px;border-radius:50%;font-style:normal;font-size:10px;font-weight:800;color:#fff;display:flex;align-items:center;justify-content:center}
        .d-share-3 .ls span{flex:1;font-size:12px;font-weight:600}
        .d-share-3 .ck{width:19px;height:19px;border-radius:50%;border:1.5px solid var(--sub2);color:#fff;display:flex;align-items:center;justify-content:center;transition:background .15s,border-color .15s}
        .d-share-3 .ck svg{opacity:0;transition:opacity .15s}
        .d-share-3 [aria-selected="true"] .ck{background:var(--blue);border-color:var(--blue)} .d-share-3 [aria-selected="true"] .ck svg{opacity:1}
        .d-share-3 .go{width:100%;height:32px;border-radius:9px;background:var(--blue);color:#fff;font-size:12px;font-weight:700;margin-top:8px;transition:background .2s,opacity .2s}
        .d-share-3 .go:disabled{opacity:.35} .d-share-3 .go.ok{background:var(--green)}
        @keyframes share3-pop{from{transform:scale(.4);opacity:0}}`,
      init(el) {
        const sel = new Set(), go = $(el, '.go');
        const render = (added) => {
          $$(el, '.ls button').forEach(b => b.setAttribute('aria-selected', sel.has(+b.getAttribute('data-i'))));
          const arr = Array.from(sel);
          $(el, '.sel').innerHTML = arr.length ? arr.map(i => `<button class="chip" data-i="${i}" style="${i === added ? '' : 'animation:none'}"><i style="background:${FRIENDS[i][1]}">${FRIENDS[i][0][0]}</i>${FRIENDS[i][0]}</button>`).join('') : '<span class="ph0">보낼 친구를 골라 주세요</span>';
          go.disabled = !arr.length; go.classList.remove('ok'); go.textContent = arr.length ? `${arr.length}명에게 보내기` : '보내기';
        };
        $(el, '.ls').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const i = +b.getAttribute('data-i'); if (sel.has(i)) { sel.delete(i); render(); } else { sel.add(i); render(i); } });
        $(el, '.sel').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; sel.delete(+b.getAttribute('data-i')); render(); });
        go.addEventListener('click', () => {
          go.classList.add('ok'); go.textContent = `${sel.size}명에게 보냈어요 ✓`;
          UX.after(() => { sel.clear(); render(); }, 1600);
        });
      },
    },
    {
      ko: '링크 복사', en: 'Copy link', hint: 'click',
      desc: '공유할 주소를 버튼 한 번으로 복사하고 복사됐다고 바로 알려줘요. 어떤 앱으로든 붙여넣어 보낼 수 있어 가장 많이 써요.',
      prompt: '공유 영역에 링크 복사 줄을 만들어줘. 회색 배경(높이 38px, 모서리 10px) 안 왼쪽에 링크 아이콘과 URL을 한 줄로 말줄임해 넣고, 오른쪽에 "복사" 버튼을 붙여줘. 누르면 navigator.clipboard.writeText로 복사하고, 버튼이 초록 "복사됨 ✓"으로 200ms 튀어오르듯 바뀌었다가 2초 뒤 원래대로 돌아가게 해줘. 아래에 "링크를 복사했어요" 토스트를 띄우고, 클립보드 권한이 없으면 URL을 선택 상태로 만들어 직접 복사하도록 안내해줘.',
      html: `<div class="bx"><b class="ti">친구에게 공유하기</b><div class="pv"><i></i><div><b>겨울 한정 딸기 라떼</b><span>cafe.example.com</span></div></div><div class="row"><span class="u">${ic(I.link, 14)}<em>https://cafe.example.com/p/8F3kQ2</em></span><button class="cp">복사</button></div></div><div class="tst"></div>`,
      css: card('.d-share-4', 240) + btnReset('.d-share-4') + toastCss('.d-share-4') + ` .d-share-4 .bx{padding:14px}
        .d-share-4 .ti{font-size:14px;font-weight:800}
        .d-share-4 .pv{display:flex;align-items:center;gap:9px;margin:10px 0;padding:8px;border:1px solid var(--line);border-radius:12px}
        .d-share-4 .pv>i{width:38px;height:38px;border-radius:9px;background:linear-gradient(135deg,#ffc1cc,#f0627e);flex:none}
        .d-share-4 .pv div{display:flex;flex-direction:column;gap:2px} .d-share-4 .pv b{font-size:12px} .d-share-4 .pv span{font-size:10.5px;color:var(--sub)}
        .d-share-4 .row{display:flex;align-items:center;gap:6px;height:38px;padding:0 4px 0 10px;background:var(--bg);border-radius:10px;border:1.5px solid transparent;transition:border-color .25s}
        .d-share-4 .row.ok{border-color:var(--green)}
        .d-share-4 .u{flex:1;min-width:0;display:flex;align-items:center;gap:5px;color:var(--sub)}
        .d-share-4 .u svg{flex:none}
        .d-share-4 .u em{font-style:normal;font-size:11px;color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .d-share-4 .cp{height:30px;padding:0 12px;border-radius:8px;background:var(--ink);color:#fff;font-size:12px;font-weight:700;white-space:nowrap;transition:background .2s}
        .d-share-4 .ok .cp{background:var(--green);animation:share4-pop .3s cubic-bezier(.34,1.56,.64,1)}
        @keyframes share4-pop{40%{transform:scale(1.12)}}`,
      init(el) {
        const row = $(el, '.row'), cp = $(el, '.cp');
        cp.addEventListener('click', () => {
          /* 데모라 실제 클립보드는 건드리지 않아요 */
          row.classList.remove('ok'); void row.offsetWidth; row.classList.add('ok'); cp.textContent = '복사됨 ✓'; toast(el, '링크를 복사했어요');
          clearTimeout(el._cpt); el._cpt = setTimeout(() => { row.classList.remove('ok'); cp.textContent = '복사'; }, 2000);
        });
      },
    },
    {
      ko: '리포스트', en: 'Repost', hint: 'click',
      desc: '남의 글을 내 피드에 그대로 다시 올려 팔로워에게 퍼뜨려요. X(트위터), 스레드 같은 SNS에서 써요.',
      prompt: 'SNS 게시물 아래 리포스트 버튼을 만들어줘. 댓글·리포스트·좋아요 아이콘(18px)과 숫자를 한 줄에 놓고, 리포스트를 누르면 바로 위에 "리포스트 / 인용하기" 작은 메뉴가 150ms로 떠오르게 해줘. 리포스트를 고르면 아이콘이 초록으로 바뀌며 400ms 동안 180° 돌고 숫자가 +1 올라가며, 게시물 위에 "내가 리포스트함" 라벨이 생기게 해줘. 다시 누르면 "리포스트 취소"를 보여주고, 버튼에 aria-pressed로 상태를 알려줘.',
      html: `<div class="bx"><div class="rp">${ic(I.repost, 11)}내가 리포스트함</div><div class="hd"><i class="av"></i><div><b>여행하는 고양이</b><span>@travelcat · 2시간</span></div></div><p>첫눈 오는 날 남산 산책 ❄️ 길이 미끄러우니 다들 조심하세요!</p>
        <div class="ac"><button class="cm">${ic(I.chat, 15)}<span>12</span></button><button class="rt" aria-pressed="false">${ic(I.repost, 15)}<span>48</span></button><button class="lk" aria-pressed="false">${ic(I.heart, 15)}<span>230</span></button><button>${ic(I.share, 15)}</button></div>
        <div class="mn"><button class="m1">${ic(I.repost, 13)}<span>리포스트</span></button><button class="m2">${ic(I.pen, 13)}<span>인용하기</span></button></div></div><div class="tst"></div>`,
      css: card('.d-share-5', 240) + btnReset('.d-share-5') + toastCss('.d-share-5') + ` .d-share-5 .bx{padding:12px 14px}
        .d-share-5 .rp{display:flex;align-items:center;gap:4px;font-size:10px;font-weight:700;color:var(--sub);height:0;opacity:0;overflow:hidden;transition:height .25s,opacity .25s,margin .25s}
        .d-share-5 .on .rp{height:14px;opacity:1;margin-bottom:6px}
        .d-share-5 .hd{display:flex;align-items:center;gap:8px}
        .d-share-5 .av{width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,#ffd36b,#ff9f2e);flex:none}
        .d-share-5 .hd div{display:flex;flex-direction:column} .d-share-5 .hd b{font-size:12px} .d-share-5 .hd span{font-size:10px;color:var(--sub)}
        .d-share-5 p{font-size:12px;line-height:1.5;margin:8px 0 10px}
        .d-share-5 .ac{display:flex;justify-content:space-between;color:var(--sub)}
        .d-share-5 .ac button{display:flex;align-items:center;gap:4px;font-size:11px;font-weight:600;padding:3px 5px;border-radius:7px;transition:color .2s,background .2s}
        .d-share-5 .rt:hover{background:#e6f8f0;color:var(--green)} .d-share-5 .lk:hover{background:#ffeef0;color:var(--red)}
        .d-share-5 .rt[aria-pressed="true"]{color:var(--green)} .d-share-5 .rt[aria-pressed="true"] svg{animation:share5-spin .4s cubic-bezier(.22,1,.36,1)}
        .d-share-5 .lk[aria-pressed="true"]{color:var(--red)} .d-share-5 .lk[aria-pressed="true"] svg{fill:var(--red);animation:share5-pop .3s cubic-bezier(.34,1.56,.64,1)}
        .d-share-5 .mn{position:absolute;left:40px;bottom:40px;background:#fff;border-radius:12px;box-shadow:0 6px 20px rgba(0,0,0,.16);padding:4px;opacity:0;transform:translateY(6px) scale(.96);transform-origin:bottom left;pointer-events:none;transition:opacity .15s,transform .15s;z-index:3}
        .d-share-5 .mn.on{opacity:1;transform:none;pointer-events:auto}
        .d-share-5 .mn button{display:flex;align-items:center;gap:7px;width:100%;padding:7px 12px 7px 9px;font-size:12px;font-weight:700;border-radius:8px}
        .d-share-5 .mn button:hover{background:var(--bg)}
        @keyframes share5-spin{from{transform:rotate(-180deg)}}
        @keyframes share5-pop{50%{transform:scale(1.3)}}`,
      init(el) {
        const bx = $(el, '.bx'), rt = $(el, '.rt'), mn = $(el, '.mn'), lk = $(el, '.lk');
        let on = false, n = 48;
        const sync = () => { rt.setAttribute('aria-pressed', on); rt.querySelector('span').textContent = n; bx.classList.toggle('on', on); $(el, '.m1 span').textContent = on ? '리포스트 취소' : '리포스트'; };
        rt.addEventListener('click', (e) => { e.stopPropagation(); mn.classList.toggle('on'); });
        $(el, '.m1').addEventListener('click', () => { on = !on; n += on ? 1 : -1; mn.classList.remove('on'); sync(); if (on) toast(el, '내 피드에 리포스트했어요'); });
        $(el, '.m2').addEventListener('click', () => { mn.classList.remove('on'); toast(el, '인용 글쓰기 창이 열려요'); });
        bx.addEventListener('click', (e) => { if (!e.target.closest('.mn') && !e.target.closest('.rt')) mn.classList.remove('on'); });
        lk.addEventListener('click', () => { const p = lk.getAttribute('aria-pressed') !== 'true'; lk.setAttribute('aria-pressed', p); lk.querySelector('span').textContent = p ? 231 : 230; });
      },
      leave(el) { const m = $(el, '.mn'); if (m) m.classList.remove('on'); },
    },
    {
      ko: '공유 시트', en: 'Custom share sheet', hint: 'click',
      desc: '서비스가 직접 만든 공유 창으로, 자주 쓰는 앱을 아이콘 격자로 모아 보여줘요. 공유 경로를 서비스가 고르고 싶을 때 써요.',
      prompt: '자체 디자인 공유 시트를 만들어줘. 아래에서 올라오는 흰 시트(위 모서리 20px)에 36×4px 손잡이와 "공유하기" 제목을 두고, 앱 아이콘을 4열 격자(아이콘 44px 원형, 이름 11px, 세로 간격 14px)로 카카오톡·메시지·인스타그램·메일·링크 복사·QR 코드·이미지 저장·더보기 순서로 놓아줘. 시트는 350ms cubic-bezier(.32,.72,0,1)로 올라오고, 아이콘을 누르면 살짝 눌렸다가 시트가 닫히며 결과 토스트를 띄워줘. 앱이 설치되지 않았으면 웹 공유 링크로 대신 열고, 아래로 끌거나 딤을 누르면 닫히게 해줘.',
      html: `<div class="bg"><i></i><b>겨울 한정 딸기 라떼</b><span>6,500원</span><button class="op">${ic(I.share, 14)}공유하기</button></div><div class="dim"></div>
        <div class="sh"><i class="hd"></i><div class="tt"><b>공유하기</b><button class="x" aria-label="닫기">×</button></div><div class="gr">${APPS.map(a => `<button data-n="${a[0]}"><i style="background:${a[1]};color:${a[2]}">${ic(a[3], 17)}</i><span>${a[0]}</span></button>`).join('')}</div></div><div class="tst"></div>`,
      css: btnReset('.d-share-6') + toastCss('.d-share-6') + `
        .d-share-6 .bg{display:flex;flex-direction:column;align-items:center;gap:3px;margin-top:-30px}
        .d-share-6 .bg>i{width:70px;height:70px;border-radius:16px;background:linear-gradient(135deg,#ffc1cc,#f0627e);margin-bottom:6px}
        .d-share-6 .bg b{font-size:13px} .d-share-6 .bg span{font-size:12px;color:var(--sub)}
        .d-share-6 .op{display:flex;align-items:center;gap:5px;margin-top:8px;height:30px;padding:0 13px;border-radius:9px;background:var(--blue);color:#fff;font-size:12px;font-weight:700}
        .d-share-6 .dim{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;transition:opacity .3s}
        .d-share-6 .sh{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:20px 20px 0 0;padding:6px 14px 12px;transform:translateY(105%);transition:transform .35s cubic-bezier(.32,.72,0,1);z-index:3;touch-action:none}
        .d-share-6 .open .dim{opacity:.3;pointer-events:auto} .d-share-6 .open~.sh,.d-share-6 .sh.on{transform:none}
        .d-share-6 .hd{display:block;width:36px;height:4px;border-radius:2px;background:var(--line);margin:0 auto 6px}
        .d-share-6 .tt{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}
        .d-share-6 .tt b{font-size:13px;font-weight:800}
        .d-share-6 .x{width:20px;height:20px;border-radius:50%;background:var(--bg);color:var(--ink2);font-size:14px;line-height:1}
        .d-share-6 .gr{display:grid;grid-template-columns:repeat(4,1fr);gap:8px 4px}
        .d-share-6 .gr button{display:flex;flex-direction:column;align-items:center;gap:4px}
        .d-share-6 .gr i{width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;transition:transform .12s}
        .d-share-6 .gr button:hover i{transform:translateY(-2px)}
        .d-share-6 .gr button:active i{transform:scale(.88)}
        .d-share-6 .gr span{font-size:9.5px;color:var(--ink2);font-weight:600;white-space:nowrap}`,
      init(el) {
        const sh = $(el, '.sh'), dim = $(el, '.dim');
        const set = (o) => { sh.classList.toggle('on', o); dim.style.opacity = o ? .3 : 0; dim.style.pointerEvents = o ? 'auto' : 'none'; sh.style.transform = ''; };
        $(el, '.op').addEventListener('click', () => set(true));
        dim.addEventListener('click', () => set(false));
        $(el, '.x').addEventListener('click', () => set(false));
        $$(el, '.gr button').forEach(b => b.addEventListener('click', () => {
          const n = b.getAttribute('data-n');
          UX.after(() => { set(false); toast(el, n === '링크 복사' ? '링크를 복사했어요' : n === '이미지 저장' ? '이미지를 저장했어요' : ro(n)); }, 120);
        }));
        let sy = 0, dy = 0, on = false;
        $(el, '.hd').parentNode.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; on = true; sy = e.clientY; dy = 0; sh.setPointerCapture(e.pointerId); sh.style.transition = 'none'; });
        sh.addEventListener('pointermove', e => { if (!on) return; dy = Math.max(0, e.clientY - sy); sh.style.transform = `translateY(${dy}px)`; });
        const end = () => { if (!on) return; on = false; sh.style.transition = ''; if (dy > 50) set(false); else sh.style.transform = ''; };
        sh.addEventListener('pointerup', end); sh.addEventListener('pointercancel', end);
        set(true);
      },
    },
  ]);
})();
