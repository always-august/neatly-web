/* UI 컴포넌트: 목록 · 버튼 상태 · 입력폼 · 날짜 선택 · 평점 · 헷갈리는 UI
   CSS 안의 & 는 .d-<id>-<n> 로, %k 는 keyframes 접두어(<id 하이픈 제거><n>)로 바뀝니다. */
(function () {
  'use strict';

  const $ = (el, s) => el.querySelector(s);
  const $$ = (el, s) => Array.prototype.slice.call(el.querySelectorAll(s));

  function reg(id, arr) {
    arr.forEach((it, i) => {
      if (!it.css) return;
      const s = '.d-' + id + '-' + (i + 1);
      const k = id.replace(/-/g, '') + (i + 1);
      it.css = it.css.replace(/&/g, s).replace(/%k/g, k);
    });
    UX.items(id, arr);
  }

  const svg = p => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>';
  const I = {
    chev: svg('<path d="M9 6l6 6-6 6"/>'),
    left: svg('<path d="M15 6l-6 6 6 6"/>'),
    down: svg('<path d="M6 9l6 6 6-6"/>'),
    check: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
    x: svg('<path d="M7 7l10 10M17 7L7 17"/>'),
    plus: svg('<path d="M12 5v14M5 12h14"/>'),
    minus: svg('<path d="M5 12h14"/>'),
    heart: svg('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
    share: svg('<path d="M12 3v12M7.5 7.5L12 3l4.5 4.5M5 13v6h14v-6"/>'),
    more: svg('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    alert: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5v.01"/>'),
    up: svg('<path d="M7 11v9H4v-9zM7 11l4-8a2 2 0 0 1 2.2 2v4.2h5.3a2 2 0 0 1 2 2.3l-1.2 6.8a2 2 0 0 1-2 1.7H7"/>'),
    home: svg('<path d="M4 11l8-7 8 7v9H4z"/>'),
    search: svg('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>'),
    user: svg('<circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>'),
    grid: svg('<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>'),
    pen: svg('<path d="M4 20h4L19 9l-4-4L4 16z"/>')
  };
  const STAR = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.6l2.85 5.9 6.45.86-4.72 4.5 1.18 6.4L12 17.2l-5.76 3.06 1.18-6.4-4.72-4.5 6.45-.86z"/></svg>';
  const WD = ['일', '월', '화', '수', '목', '금', '토'];
  const won = n => n.toLocaleString('ko-KR');
  const md = d => (d.getMonth() + 1) + '월 ' + d.getDate() + '일 (' + WD[d.getDay()] + ')';
  const md2 = d => (d.getMonth() + 1) + '.' + d.getDate() + ' (' + WD[d.getDay()] + ')';
  const sameDay = (a, b) => a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  const today0 = () => { const t = new Date(); return new Date(t.getFullYear(), t.getMonth(), t.getDate()); };

  // 달력 칸 HTML (빈칸 + 날짜 버튼)
  function calCells(y, m) {
    const off = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
    let h = '';
    for (let i = 0; i < off; i++) h += '<i></i>';
    for (let d = 1; d <= days; d++) {
      const wd = (off + d - 1) % 7;
      h += '<button class="c' + (wd === 0 ? ' su' : wd === 6 ? ' sa' : '') + '" data-d="' + d + '"><span>' + d + '</span></button>';
    }
    return h;
  }
  const WDROW = WD.map((w, i) => '<span' + (i === 0 ? ' class="su"' : i === 6 ? ' class="sa"' : '') + '>' + w + '</span>').join('');

  // 가로 드래그 (pointer capture)
  function dragX(track, cb, done) {
    track.addEventListener('pointerdown', e => {
      e.preventDefault();
      track.setPointerCapture(e.pointerId);
      const mv = ev => { const r = track.getBoundingClientRect(); cb(Math.min(1, Math.max(0, (ev.clientX - r.left) / r.width))); };
      const up = () => {
        track.removeEventListener('pointermove', mv);
        track.removeEventListener('pointerup', up);
        track.removeEventListener('pointercancel', up);
        if (done) done();
      };
      mv(e);
      track.addEventListener('pointermove', mv);
      track.addEventListener('pointerup', up);
      track.addEventListener('pointercancel', up);
    });
  }
  function replay(node, cls) { node.classList.remove(cls); void node.offsetWidth; node.classList.add(cls); }

  const CARD = 'background:#fff;border-radius:14px;box-shadow:0 4px 16px rgba(0,0,0,.06)';
  const BTN = 'height:44px;padding:0 22px;border:0;border-radius:12px;background:var(--blue);color:#fff;font-weight:700;font-size:14px;display:inline-flex;align-items:center;justify-content:center;gap:6px;transition:background .2s,transform .2s,box-shadow .2s';

  /* =========================================================
     1) 목록
     ========================================================= */
  reg('list', [
    {
      ko: '리스트', en: 'List', hint: 'hover',
      desc: '항목을 한 줄씩 위에서 아래로 쌓는 가장 기본 목록이에요. 적립금 내역이나 설정 메뉴처럼 훑어보고 고를 때 써요.',
      prompt: '쇼핑몰 적립금 내역 화면에 쓸 리스트를 만들어줘. 한 줄은 높이 56px로, 왼쪽에 32px 원형 아이콘, 가운데에 내역 이름(14px 굵게)과 날짜·상품명(12px 회색), 오른쪽에 적립금(파란색 굵게)과 오른쪽 화살표를 놓아줘. 줄 사이에는 1px 연회색 구분선을 넣고, 마우스를 올리면 배경이 150ms 동안 연회색으로 바뀌며 화살표가 3px 오른쪽으로 움직이게 해줘. 줄 전체를 버튼으로 만들어 키보드로도 고를 수 있게 해줘.',
      html: `<div class="box">
        <div class="row"><i class="av" style="background:linear-gradient(135deg,#9cc8ff,#3182f6)"></i><div class="tx"><b>리뷰 적립</b><span>오늘 15:20 · 린넨 셔츠</span></div><em>+500</em><span class="cv">${I.chev}</span></div>
        <div class="row"><i class="av" style="background:linear-gradient(135deg,#ffd59c,#ff9f43)"></i><div class="tx"><b>주문 사용</b><span>오늘 09:12 · 세라믹 머그</span></div><em class="m">-3,400</em><span class="cv">${I.chev}</span></div>
        <div class="row"><i class="av" style="background:linear-gradient(135deg,#b9f0d5,#03b26c)"></i><div class="tx"><b>가입 축하</b><span>어제 · 하루마켓 웰컴</span></div><em>+5,000</em><span class="cv">${I.chev}</span></div>
        <div class="row"><i class="av" style="background:linear-gradient(135deg,#d7ccff,#7c5cff)"></i><div class="tx"><b>쿠폰 교환</b><span>11.28 · 무료배송 쿠폰</span></div><em class="m">-2,500</em><span class="cv">${I.chev}</span></div>
      </div>`,
      css: `& .box{width:92%;max-width:260px;${CARD};padding:4px 0;overflow:hidden}
        & .row{display:flex;align-items:center;gap:9px;padding:7px 12px;cursor:pointer;transition:background .15s}
        & .row+.row{box-shadow:inset 0 1px 0 var(--bg)}
        & .row:hover{background:var(--bg)}
        & .row.on{background:var(--blue-soft)}
        & .av{width:28px;height:28px;border-radius:50%;flex:none}
        & .tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
        & .tx b{font-size:13px}
        & .tx span{font-size:10.5px;color:var(--sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        & em{font-style:normal;font-size:12px;font-weight:700;color:var(--blue);white-space:nowrap}
        & em.m{color:var(--ink)}
        & .cv{width:14px;height:14px;color:var(--sub2);transition:transform .2s cubic-bezier(.2,.8,.2,1),color .2s;flex:none}
        & .cv svg{width:100%;height:100%;display:block}
        & .row:hover .cv{transform:translateX(3px);color:var(--ink2)}`,
      init(el) {
        const rows = $$(el, '.row');
        rows.forEach(r => r.addEventListener('click', () => rows.forEach(x => x.classList.toggle('on', x === r))));
      }
    },
    {
      ko: '그리드', en: 'Grid', hint: 'click',
      desc: '항목을 가로세로 칸에 맞춰 바둑판처럼 놓는 목록이에요. 사진, 상품처럼 그림으로 고르는 게 빠를 때 써요.',
      prompt: '사진 갤러리용 그리드 목록을 만들어줘. 기본은 3열, 칸 사이 간격 6px, 각 칸은 모서리 10px의 정사각형 썸네일이야. 위쪽 오른쪽에 2열/3열 전환 버튼을 두고 누르면 열 수가 바뀌게 해줘. 썸네일에 마우스를 올리면 200ms 동안 1.04배 커지게 하고, 화면 폭이 360px보다 좁으면 자동으로 2열이 되게 해줘. 각 이미지에 alt 텍스트를 꼭 넣어줘.',
      html: `<div class="w"><div class="hd"><b>사진 <em>6</em></b><button class="tg">${I.grid}<span>2열로</span></button></div>
        <div class="gr"><i style="background:linear-gradient(135deg,#9cc8ff,#3182f6)">🌊</i><i style="background:linear-gradient(135deg,#ffe29c,#ffb020)">🌻</i><i style="background:linear-gradient(135deg,#c3f3db,#03b26c)">🌿</i><i style="background:linear-gradient(135deg,#ffc6cc,#f04452)">🍓</i><i style="background:linear-gradient(135deg,#ddd3ff,#7c5cff)">🌌</i><i style="background:linear-gradient(135deg,#e5e8eb,#8b95a1)">🏔️</i></div></div>`,
      css: `& .w{width:90%;max-width:240px}
        & .hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}
        & .hd b{font-size:13px}
        & .hd em{font-style:normal;color:var(--blue)}
        & .tg{display:flex;align-items:center;gap:4px;border:0;background:#fff;border-radius:8px;padding:4px 8px;font-size:11px;font-weight:600;color:var(--ink2);box-shadow:0 1px 3px rgba(0,0,0,.08)}
        & .tg svg{width:13px;height:13px}
        & .gr{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
        & .gr i{height:66px;border-radius:10px;display:grid;place-items:center;font-style:normal;font-size:20px;transition:transform .2s cubic-bezier(.2,.8,.2,1),height .3s cubic-bezier(.2,.8,.2,1);cursor:pointer}
        & .gr i:hover{transform:scale(1.04)}
        & .w.two .gr{grid-template-columns:repeat(2,1fr)}
        & .w.two .gr i{height:42px}`,
      init(el) {
        const w = $(el, '.w'), t = $(el, '.tg span');
        $(el, '.tg').addEventListener('click', () => { w.classList.toggle('two'); t.textContent = w.classList.contains('two') ? '3열로' : '2열로'; });
      }
    },
    {
      ko: '카드 목록', en: 'Card list', hint: 'hover',
      desc: '항목마다 따로 떨어진 카드로 감싼 목록이에요. 사진, 제목, 가격처럼 한 항목에 정보가 여러 개일 때 써요.',
      prompt: '맛집 추천에 쓸 카드 목록을 만들어줘. 카드는 흰 배경, 모서리 14px, 옅은 그림자이고 카드 사이 간격은 8px이야. 카드 안 왼쪽에 64px 정사각 썸네일(모서리 10px), 오른쪽에 가게 이름(14px 굵게), 거리·카테고리(12px 회색), 별점을 놓고 오른쪽 위에 하트 버튼을 둬줘. 마우스를 올리면 250ms 동안 3px 떠오르며 그림자가 진해지고, 하트는 누를 때마다 빨갛게 채워지며 통통 튀게 해줘. 하트 버튼에는 aria-pressed를 넣어줘.',
      html: `<div class="ls">
        <div class="cd"><i class="th" style="background:linear-gradient(135deg,#ffd59c,#ff7a45)">🍜</i><div class="tx"><b>을지로 국수집</b><span>320m · 한식</span><em>★ 4.8</em></div><button class="hr" aria-pressed="false">${I.heart}</button></div>
        <div class="cd"><i class="th" style="background:linear-gradient(135deg,#c3f3db,#03b26c)">🥗</i><div class="tx"><b>그린 샐러드</b><span>540m · 샐러드</span><em>★ 4.6</em></div><button class="hr" aria-pressed="false">${I.heart}</button></div>
        <div class="cd"><i class="th" style="background:linear-gradient(135deg,#9cc8ff,#3182f6)">☕</i><div class="tx"><b>블루 커피</b><span>1.2km · 카페</span><em>★ 4.9</em></div><button class="hr" aria-pressed="false">${I.heart}</button></div>
      </div>`,
      css: `& .ls{width:90%;max-width:250px;display:flex;flex-direction:column;gap:8px}
        & .cd{display:flex;align-items:center;gap:10px;${CARD};padding:7px;transition:transform .25s cubic-bezier(.2,.8,.2,1),box-shadow .25s;cursor:pointer}
        & .cd:hover{transform:translateY(-3px);box-shadow:0 10px 24px rgba(0,0,0,.1)}
        & .th{width:40px;height:40px;border-radius:10px;flex:none;display:grid;place-items:center;font-style:normal;font-size:18px}
        & .tx{flex:1;min-width:0;display:flex;flex-direction:column}
        & .tx b{font-size:12.5px}
        & .tx span{font-size:10.5px;color:var(--sub)}
        & .tx em{font-style:normal;font-size:10.5px;font-weight:700;color:#f5a400}
        & .hr{border:0;background:none;width:28px;height:28px;padding:5px;color:var(--sub2);flex:none}
        & .hr svg{width:100%;height:100%;display:block;transition:fill .2s}
        & .hr.on{color:var(--red)}
        & .hr.on svg{fill:var(--red);animation:%k-pop .35s cubic-bezier(.3,1.6,.5,1)}
        @keyframes %k-pop{0%{transform:scale(.6)}100%{transform:scale(1)}}`,
      init(el) {
        $$(el, '.hr').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); const on = b.classList.toggle('on'); b.setAttribute('aria-pressed', on); }));
      }
    },
    {
      ko: '캐러셀', en: 'Carousel', hint: 'click',
      desc: '여러 장을 한 자리에 겹쳐 두고 옆으로 넘겨 보는 목록이에요. 배너나 추천 상품처럼 자리는 좁은데 보여줄 게 많을 때 써요.',
      prompt: '홈 상단 배너용 캐러셀을 만들어줘. 슬라이드는 가로 100%, 높이 140px, 모서리 16px이고 좌우에 32px 원형 화살표 버튼, 아래 가운데에 점 인디케이터(지금 위치는 16px 길이의 파란 막대)를 둬줘. 넘길 때는 450ms cubic-bezier(.2,.8,.2,1)로 미끄러지고, 마지막 다음은 처음으로 돌아가게 해줘. 점을 눌러도 이동하고, 모바일에서는 스와이프도 되게 해줘. 화살표에는 aria-label(이전/다음)을 넣어줘.',
      html: `<div class="w"><div class="vp"><div class="tr">
        <div class="sl" style="background:linear-gradient(135deg,#4f9bff,#2b6de8)"><small>이번 주 혜택</small><b>최대 30% 할인</b></div>
        <div class="sl" style="background:linear-gradient(135deg,#8e74ff,#5b3fe0)"><small>새로 나왔어요</small><b>겨울 신상 모음</b></div>
        <div class="sl" style="background:linear-gradient(135deg,#25c785,#06955a)"><small>오늘만</small><b>무료 배송 데이</b></div>
        <div class="sl" style="background:linear-gradient(135deg,#ff8a7a,#f04452)"><small>마감 임박</small><b>연말 특가 D-3</b></div>
      </div><button class="ar l" aria-label="이전">${I.left}</button><button class="ar r" aria-label="다음">${I.chev}</button><span class="pg">1 / 4</span></div>
      <div class="dots"><i></i><i></i><i></i><i></i></div></div>`,
      css: `& .w{width:90%;max-width:250px}
        & .vp{position:relative;height:132px;border-radius:16px;overflow:hidden}
        & .tr{display:flex;height:100%;transition:transform .45s cubic-bezier(.2,.8,.2,1)}
        & .sl{flex:0 0 100%;padding:18px 16px;color:#fff;display:flex;flex-direction:column;justify-content:flex-end;gap:2px}
        & .sl small{font-size:11px;opacity:.85}
        & .sl b{font-size:18px}
        & .ar{position:absolute;top:50%;width:28px;height:28px;margin-top:-14px;border:0;border-radius:50%;background:rgba(255,255,255,.9);color:var(--ink);padding:6px;box-shadow:0 2px 6px rgba(0,0,0,.15);transition:transform .15s}
        & .ar:active{transform:scale(.9)}
        & .ar svg{width:100%;height:100%;display:block}
        & .ar.l{left:8px}
        & .ar.r{right:8px}
        & .pg{position:absolute;right:10px;top:10px;font-size:10px;font-weight:600;color:#fff;background:rgba(0,0,0,.25);border-radius:99px;padding:2px 7px}
        & .dots{display:flex;justify-content:center;gap:5px;margin-top:10px}
        & .dots i{width:6px;height:6px;border-radius:3px;background:var(--sub2);cursor:pointer;transition:width .3s cubic-bezier(.2,.8,.2,1),background .3s}
        & .dots i.on{width:16px;background:var(--blue)}`,
      init(el) {
        const tr = $(el, '.tr'), dots = $$(el, '.dots i'), pg = $(el, '.pg'), n = 4;
        let i = 0;
        const go = k => { i = (k + n) % n; tr.style.transform = 'translateX(' + (-100 * i) + '%)'; dots.forEach((d, j) => d.classList.toggle('on', j === i)); pg.textContent = (i + 1) + ' / ' + n; };
        $(el, '.l').addEventListener('click', () => go(i - 1));
        $(el, '.r').addEventListener('click', () => go(i + 1));
        dots.forEach((d, j) => d.addEventListener('click', () => go(j)));
        go(0);
      }
    },
    {
      ko: '테이블', en: 'Table', hint: 'click',
      desc: '행과 열로 숫자와 글을 맞춰 보여주는 표예요. 여러 항목을 같은 기준으로 비교하거나 정렬해서 볼 때 써요.',
      prompt: '주문 내역을 보여주는 테이블을 만들어줘. 열은 상품명·수량·금액 3개이고, 머리글은 12px 회색 굵게, 행 높이는 32px, 숫자 열은 오른쪽 정렬해줘. 머리글을 누르면 그 열 기준 오름차순, 한 번 더 누르면 내림차순으로 정렬하고 머리글 옆 화살표가 180도 돌게 해줘. 행에 마우스를 올리면 연한 파란 배경이 깔리게 하고, 머리글에는 aria-sort 값을 정렬 상태에 맞춰 바꿔줘.',
      html: `<div class="tb"><div class="hd"><button data-k="0">상품<i>${I.down}</i></button><button data-k="1">수량<i>${I.down}</i></button><button data-k="2">금액<i>${I.down}</i></button></div><div class="bd"></div></div>`,
      css: `& .tb{width:92%;max-width:260px;${CARD};padding:4px 6px;overflow:hidden}
        & .hd,& .rw{display:grid;grid-template-columns:1.2fr .8fr 1fr;align-items:center}
        & .hd{border-bottom:1px solid var(--line)}
        & .hd button{border:0;background:none;height:30px;padding:0 6px;font-size:11px;font-weight:700;color:var(--sub);display:flex;align-items:center;gap:2px;transition:color .15s}
        & .hd button:not(:first-child){justify-content:flex-end}
        & .hd button:hover{color:var(--ink2)}
        & .hd i{width:12px;height:12px;opacity:0;transition:transform .25s cubic-bezier(.2,.8,.2,1),opacity .2s}
        & .hd i svg{width:100%;height:100%;display:block}
        & .hd button.on{color:var(--blue)}
        & .hd button.on i{opacity:1;transform:rotate(180deg)}
        & .hd button.on.ds i{transform:rotate(0)}
        & .rw{height:28px;border-radius:8px;font-size:12px;transition:background .15s}
        & .rw:hover{background:var(--blue-soft)}
        & .rw span{padding:0 6px}
        & .rw span:not(:first-child){text-align:right;font-variant-numeric:tabular-nums;color:var(--ink2)}
        & .rw span:first-child{font-weight:600}
        & .bd.fl .rw{animation:%k-in .3s cubic-bezier(.2,.8,.2,1) both}
        & .bd.fl .rw:nth-child(2){animation-delay:.03s}
        & .bd.fl .rw:nth-child(3){animation-delay:.06s}
        & .bd.fl .rw:nth-child(4){animation-delay:.09s}
        & .bd.fl .rw:nth-child(5){animation-delay:.12s}
        @keyframes %k-in{from{opacity:0;transform:translateY(-4px)}}`,
      init(el) {
        const data = [['사과', 3, 4500], ['바나나', 12, 3600], ['체리', 1, 9900], ['딸기', 5, 7500], ['포도', 2, 6000]];
        const bd = $(el, '.bd'), hs = $$(el, '.hd button');
        let key = -1, dir = 1;
        const render = () => { bd.innerHTML = data.map(r => '<div class="rw"><span>' + r[0] + '</span><span>' + r[1] + '개</span><span>' + won(r[2]) + '원</span></div>').join(''); };
        hs.forEach(h => {
          h.setAttribute('aria-sort', 'none');
          h.addEventListener('click', () => {
            const k = +h.dataset.k;
            if (key === k) dir = -dir; else { key = k; dir = 1; }
            data.sort((a, b) => (k === 0 ? a[0].localeCompare(b[0], 'ko') : a[k] - b[k]) * dir);
            hs.forEach(x => { const on = x === h; x.classList.toggle('on', on); x.classList.toggle('ds', on && dir < 0); x.setAttribute('aria-sort', on ? (dir > 0 ? 'ascending' : 'descending') : 'none'); });
            render(); replay(bd, 'fl');
          });
        });
        render();
      }
    },
    {
      ko: '타임라인', en: 'Timeline', hint: 'hover',
      desc: '일어난 일을 시간 순서대로 세로 선 위에 찍어 보여주는 목록이에요. 배송 조회나 진행 이력을 보여줄 때 써요.',
      prompt: '배송 조회 화면에 쓸 세로 타임라인을 만들어줘. 왼쪽에 2px 세로선과 12px 원형 점을 두고, 점 오른쪽에 단계 이름(13px 굵게)과 시각(11px 회색)을 적어줘. 끝난 단계는 점과 선이 파란색, 남은 단계는 회색이고, 현재 단계 점 둘레에는 6px 연파랑 링이 퍼지는 펄스를 1.5초마다 줘. 진행 선은 600ms ease-out으로 아래로 차오르게 하고, 목록은 ol 태그로 만들어 순서를 스크린리더가 읽게 해줘.',
      html: `<ol class="tl"><span class="ln"><i class="fl"></i></span>
        <li class="s1"><i class="dt"></i><b>주문 접수</b><span>12.1 10:02</span></li>
        <li class="s2"><i class="dt"></i><b>결제 완료</b><span>12.1 10:03</span></li>
        <li class="s3"><i class="dt"></i><b>배송 출발</b><span>12.2 13:40</span></li>
        <li class="s4"><i class="dt"></i><b>배송 완료</b><span>12.3 도착 예정</span></li></ol>`,
      css: `& .tl{position:relative;list-style:none;margin:0;width:78%;max-width:210px;${CARD};padding:12px 14px 12px 38px}
        & .ln{position:absolute;left:21px;top:20px;bottom:30px;width:2px;background:var(--line);border-radius:1px}
        & .fl{position:absolute;left:0;top:0;width:100%;height:34%;background:var(--blue);border-radius:1px;transition:height .9s cubic-bezier(.3,.7,.3,1)}
        &.hov .fl{height:100%}
        & li{position:relative;display:flex;flex-direction:column;padding:4px 0 6px}
        & li b{font-size:13px;color:var(--sub);transition:color .3s}
        & li span{font-size:10.5px;color:var(--sub2)}
        & .dt{position:absolute;left:-23px;top:7px;width:12px;height:12px;border-radius:50%;background:#fff;border:2px solid var(--line);transition:background .3s,border-color .3s}
        & .s1 .dt,& .s2 .dt{background:var(--blue);border-color:var(--blue)}
        & .s1 b,& .s2 b{color:var(--ink)}
        & .s3 .dt{border-color:var(--blue);animation:%k-pulse 1.5s infinite}
        &.hov .s3 .dt{background:var(--blue);transition-delay:.3s}
        &.hov .s3 b{color:var(--ink);transition-delay:.3s}
        &.hov .s4 .dt{background:var(--blue);border-color:var(--blue);transition-delay:.8s}
        &.hov .s4 b{color:var(--ink);transition-delay:.8s}
        &.hov .s3 .dt{animation:none}
        &.hov .s4 .dt{animation:%k-pulse 1.5s .9s infinite}
        @keyframes %k-pulse{0%{box-shadow:0 0 0 0 rgba(49,130,246,.35)}100%{box-shadow:0 0 0 7px rgba(49,130,246,0)}}`
    },
    {
      ko: '아코디언', en: 'Accordion', hint: 'click',
      desc: '제목만 보이다가 누르면 아래로 내용이 펼쳐지는 목록이에요. 자주 묻는 질문처럼 내용이 길어 접어 두고 싶을 때 써요.',
      prompt: '자주 묻는 질문용 아코디언을 만들어줘. 질문 줄은 높이 44px, 14px 굵은 글씨에 오른쪽 아래 화살표를 두고, 누르면 답변이 300ms cubic-bezier(.2,.8,.2,1)로 높이가 늘며 펼쳐지고 화살표는 180도 돌게 해줘. 한 번에 하나만 열리고, 열린 질문은 파란 글씨로 표시해줘. 질문 버튼에는 aria-expanded와 aria-controls를 연결해줘.',
      html: `<div class="ac">
        <div class="it on"><button class="q">배송은 얼마나 걸려요?<i>${I.down}</i></button><div class="a"><div><p>결제하고 1~2일 안에 받아요. 제주·도서산간은 하루 더 걸려요.</p></div></div></div>
        <div class="it"><button class="q">교환은 어떻게 해요?<i>${I.down}</i></button><div class="a"><div><p>받은 날부터 7일 안에 주문 내역에서 신청할 수 있어요.</p></div></div></div>
        <div class="it"><button class="q">영수증을 받을 수 있나요?<i>${I.down}</i></button><div class="a"><div><p>결제 완료 화면이나 메일에서 바로 내려받을 수 있어요.</p></div></div></div>
      </div>`,
      css: `& .ac{width:90%;max-width:250px;${CARD};padding:2px 0;overflow:hidden}
        & .it+.it{border-top:1px solid var(--bg)}
        & .q{width:100%;border:0;background:none;height:38px;padding:0 12px;display:flex;align-items:center;justify-content:space-between;font-size:12.5px;font-weight:700;color:var(--ink);text-align:left;transition:color .2s}
        & .q i{width:14px;height:14px;color:var(--sub);transition:transform .3s cubic-bezier(.2,.8,.2,1)}
        & .q i svg{width:100%;height:100%;display:block}
        & .on .q{color:var(--blue)}
        & .on .q i{transform:rotate(180deg);color:var(--blue)}
        & .a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s cubic-bezier(.2,.8,.2,1)}
        & .a>div{overflow:hidden}
        & .on .a{grid-template-rows:1fr}
        & .a p{margin:0;padding:0 12px 10px;font-size:11.5px;line-height:1.5;color:var(--ink2)}`,
      init(el) {
        const its = $$(el, '.it');
        its.forEach(it => {
          const q = $(it, '.q');
          q.setAttribute('aria-expanded', it.classList.contains('on'));
          q.addEventListener('click', () => {
            const open = !it.classList.contains('on');
            its.forEach(x => { x.classList.toggle('on', x === it && open); $(x, '.q').setAttribute('aria-expanded', x === it && open); });
          });
        });
      }
    },
    {
      ko: '메이슨리', en: 'Masonry', hint: 'hover',
      desc: '높이가 제각각인 카드를 빈틈없이 벽돌처럼 쌓는 목록이에요. 핀터레스트처럼 사진 비율이 다 다를 때 써요.',
      prompt: '사진 피드에 쓸 메이슨리 레이아웃을 만들어줘. 3열, 열 간격과 카드 간격은 8px이고, 카드는 원본 비율 그대로 높이가 달라지며 모서리 12px로 둥글게 해줘. 카드가 처음 나타날 때 0.9배에서 1배로 커지며 400ms 동안 순서대로(50ms 간격) 떠오르게 하고, 마우스를 올리면 살짝 어두워지며 저장 버튼이 보이게 해줘. 화면이 좁으면 2열로 줄이고, 이미지는 lazy 로딩해줘.',
      html: `<div class="ms">
        <i style="height:62px;background:linear-gradient(160deg,#9cc8ff,#3182f6)"></i><i style="height:38px;background:linear-gradient(160deg,#ffe29c,#ffb020)"></i><i style="height:52px;background:linear-gradient(160deg,#ffc6cc,#f04452)"></i>
        <i style="height:44px;background:linear-gradient(160deg,#c3f3db,#03b26c)"></i><i style="height:70px;background:linear-gradient(160deg,#ddd3ff,#7c5cff)"></i><i style="height:34px;background:linear-gradient(160deg,#e5e8eb,#8b95a1)"></i>
        <i style="height:56px;background:linear-gradient(160deg,#ffd9b8,#ff7a45)"></i><i style="height:40px;background:linear-gradient(160deg,#b8ecff,#16a5d9)"></i><i style="height:66px;background:linear-gradient(160deg,#ffe0f0,#e85aa3)"></i>
      </div>`,
      css: `& .ms{width:88%;max-width:230px;height:180px;overflow:hidden;columns:3;column-gap:6px}
        & .ms i{display:block;break-inside:avoid;margin-bottom:6px;border-radius:10px;cursor:pointer;transition:filter .2s,transform .2s cubic-bezier(.2,.8,.2,1)}
        & .ms i:hover{filter:brightness(.88);transform:scale(.97)}
        &.hov .ms i{animation:%k-in .4s cubic-bezier(.2,.8,.2,1) both}
        &.hov .ms i:nth-child(2){animation-delay:.05s}
        &.hov .ms i:nth-child(3){animation-delay:.1s}
        &.hov .ms i:nth-child(4){animation-delay:.15s}
        &.hov .ms i:nth-child(5){animation-delay:.2s}
        &.hov .ms i:nth-child(6){animation-delay:.25s}
        &.hov .ms i:nth-child(7){animation-delay:.3s}
        &.hov .ms i:nth-child(8){animation-delay:.35s}
        &.hov .ms i:nth-child(9){animation-delay:.4s}
        @keyframes %k-in{from{opacity:0;transform:scale(.88) translateY(8px)}}`
    },
    {
      ko: '무한 스크롤', en: 'Infinite scroll', hint: 'scroll',
      desc: '끝에 가까워지면 다음 항목을 알아서 불러와 이어 붙이는 목록이에요. 피드나 검색 결과처럼 끝이 정해지지 않은 목록에 써요.',
      prompt: '피드 화면에 무한 스크롤을 넣어줘. 목록 끝에서 200px 남았을 때 다음 20개를 불러오고, 불러오는 동안 목록 맨 아래에 20px 스피너와 "불러오는 중"을 보여줘. 새 항목은 300ms 동안 아래에서 8px 떠오르며 나타나게 하고, 요청이 겹치지 않게 로딩 중에는 다시 부르지 마. 더 없으면 "모두 봤어요"를 띄우고, 실패하면 다시 시도 버튼을 보여줘.',
      html: `<div class="w"><div class="hd"><b>피드</b><span class="ct">8개</span></div><div class="sc"><div class="ls"></div><div class="ld"><i></i><span>불러오는 중</span></div></div></div>`,
      css: `& .w{width:88%;max-width:240px}
        & .hd{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:6px;padding:0 2px}
        & .hd b{font-size:13px}
        & .ct{font-size:11px;color:var(--blue);font-weight:700}
        & .sc{height:158px;overflow-y:auto;${CARD};padding:4px 8px;overscroll-behavior:contain;scrollbar-width:thin}
        & .it{display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--bg)}
        & .it.nw{animation:%k-in .3s cubic-bezier(.2,.8,.2,1) both}
        & .it i{width:30px;height:30px;border-radius:8px;flex:none}
        & .it b{display:block;font-size:12px}
        & .it span{font-size:10px;color:var(--sub)}
        & .ld{display:flex;align-items:center;justify-content:center;gap:6px;height:30px;font-size:11px;color:var(--sub);opacity:0;transition:opacity .2s}
        & .ld.on{opacity:1}
        & .ld i{width:14px;height:14px;border-radius:50%;border:2px solid var(--line);border-top-color:var(--blue);animation:%k-spin .7s linear infinite}
        & .ld.end i{display:none}
        @keyframes %k-spin{to{transform:rotate(360deg)}}
        @keyframes %k-in{from{opacity:0;transform:translateY(8px)}}`,
      init(el) {
        const sc = $(el, '.sc'), ls = $(el, '.ls'), ld = $(el, '.ld'), ct = $(el, '.ct');
        const titles = ['오늘의 추천', '새로 나온 상품', '많이 본 글', '친구 소식', '이벤트 안내', '새 리뷰'];
        let n = 0, busy = false;
        const add = (k, anim) => {
          for (let j = 0; j < k; j++) {
            n++;
            const d = document.createElement('div');
            d.className = 'it' + (anim ? ' nw' : '');
            if (anim) d.style.animationDelay = (j * 40) + 'ms';
            d.innerHTML = '<i style="background:hsl(' + ((n * 47) % 360) + ',85%,82%)"></i><div><b>#' + n + ' ' + titles[n % titles.length] + '</b><span>' + (n < 4 ? '방금 전' : n + '분 전') + '</span></div>';
            ls.appendChild(d);
          }
          ct.textContent = n + '개';
        };
        add(8, false);
        sc.addEventListener('scroll', () => {
          if (busy || n >= 40) return;
          if (sc.scrollTop + sc.clientHeight > sc.scrollHeight - 40) {
            busy = true; ld.classList.add('on');
            UX.after(() => {
              add(6, true); busy = false;
              if (n >= 40) { ld.classList.add('end'); $(ld, 'span').textContent = '모두 봤어요'; } else ld.classList.remove('on');
            }, 700);
          }
        });
      }
    }
  ]);

  /* =========================================================
     2) 버튼 상태
     ========================================================= */
  reg('button-states', [
    {
      ko: '기본', en: 'Default', hint: 'hover',
      desc: '아무것도 하지 않았을 때 버튼의 평소 모습이에요. 다른 상태들은 모두 이 모습에서 조금씩 바뀌니 가장 먼저 정해요.',
      prompt: '서비스 전체에서 쓸 기본 버튼을 만들어줘. 높이 48px, 좌우 패딩 24px, 모서리 12px, 배경은 브랜드 파랑(#3182f6), 글자는 흰색 16px 굵게야. 보조 버튼은 같은 크기에 연회색 배경(#f2f4f6)과 진회색 글자로 만들어줘. 이 기본값을 토큰으로 정리해 호버·눌림·비활성 상태가 여기서 파생되게 하고, 글자와 배경의 명도 대비는 4.5:1 이상으로 맞춰줘.',
      html: `<div class="col"><div class="w"><span class="ann"><em class="t">높이 48 · 좌우 24</em><em class="b">모서리 12</em></span><button class="bt">다음으로</button></div><button class="b2">나중에 할게요</button><p class="cap">아무 일도 없을 때의 평소 모습</p></div>`,
      css: `& .col{display:flex;flex-direction:column;align-items:center;gap:10px}
        & .w{position:relative}
        & .bt{${BTN};width:180px;height:46px}
        & .b2{${BTN};width:180px;height:40px;background:var(--bg);color:var(--ink2);font-weight:600}
        & .ann{position:absolute;inset:-6px;border:1.5px dashed var(--blue);border-radius:16px;opacity:0;transform:scale(.94);transition:opacity .25s,transform .35s cubic-bezier(.2,.8,.2,1);pointer-events:none}
        &.hov .ann{opacity:1;transform:none}
        & .ann em{position:absolute;left:50%;transform:translateX(-50%);font-style:normal;font-size:10px;font-weight:700;color:var(--blue);white-space:nowrap;background:#f4f5f7;padding:0 4px}
        & .ann .t{top:-8px}
        & .ann .b{bottom:-8px}
        & .cap{margin:0;font-size:11px;color:var(--sub)}`
    },
    {
      ko: '호버', en: 'Hover', hint: 'hover',
      desc: '마우스를 버튼 위에 올렸을 때의 모습이에요. 누를 수 있다는 걸 미리 알려줘서 망설임을 줄여요. 터치 화면에는 없어요.',
      prompt: '버튼에 호버 상태를 넣어줘. 마우스를 올리면 배경이 #3182f6에서 #1b64da로 150ms 동안 진해지고, 2px 위로 떠오르며 0 6px 16px 파랑 30% 그림자가 생기게 해줘. 보조(고스트) 버튼은 투명 배경에서 연회색(#e9ecef) 배경이 깔리게 해줘. 커서는 pointer로 바꾸고, 터치 기기에서는 @media (hover:hover)로 감싸서 호버 효과가 남지 않게 해줘.',
      html: `<div class="col"><button class="bt">구매하기</button><button class="gh">장바구니 담기</button><p class="cap">버튼 위에 마우스를 올려 보세요</p></div>`,
      css: `& .col{display:flex;flex-direction:column;align-items:center;gap:8px}
        & .bt{${BTN};width:180px;height:46px}
        & .bt:hover{background:#1b64da;transform:translateY(-2px);box-shadow:0 6px 16px rgba(49,130,246,.3)}
        & .gh{${BTN};width:180px;height:42px;background:transparent;color:var(--ink2);font-weight:600}
        & .gh:hover{background:#e9ecef}
        & .cap{margin:4px 0 0;font-size:11px;color:var(--sub)}`
    },
    {
      ko: '눌림', en: 'Pressed / Active', hint: 'click',
      desc: '버튼을 꾹 누르고 있는 순간의 모습이에요. 살짝 작아지고 진해져서 "눌렸다"는 손맛을 줘요.',
      prompt: '버튼에 눌림(active) 상태를 넣어줘. 누르는 순간 60ms 안에 0.95배로 작아지고 배경이 #1957c2로 진해지며 안쪽 그림자(inset 0 2px 4px 15% 검정)가 생기게 해줘. 손을 떼면 200ms cubic-bezier(.3,1.6,.5,1)로 살짝 튕기며 원래 크기로 돌아오게 해줘. 모바일에서도 바로 반응하게 touch-action: manipulation을 넣고, 탭 하이라이트 색은 투명하게 해줘.',
      html: `<div class="col"><button class="bt">꾹 눌러 보세요</button><p class="cap">아직 안 눌렀어요</p></div>`,
      css: `& .col{display:flex;flex-direction:column;align-items:center;gap:12px}
        & .bt{${BTN};width:180px;height:52px;font-size:15px;transition:transform .2s cubic-bezier(.3,1.6,.5,1),background .2s,box-shadow .2s;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
        & .bt:active{transform:scale(.95);background:#1957c2;box-shadow:inset 0 2px 4px rgba(0,0,0,.15);transition-duration:.06s}
        & .cap{margin:0;font-size:12px;color:var(--sub);font-weight:600}
        & .cap b{color:var(--blue)}`,
      init(el) {
        let n = 0; const c = $(el, '.cap');
        $(el, '.bt').addEventListener('click', () => { n++; c.innerHTML = '<b>' + n + '번</b> 눌렀어요'; });
      }
    },
    {
      ko: '포커스', en: 'Focus', hint: 'hover',
      desc: '키보드 Tab으로 버튼에 왔을 때 둘레에 생기는 링이에요. 마우스 없이 쓰는 사람이 지금 위치를 알 수 있게 꼭 남겨둬요.',
      prompt: '모든 버튼과 입력칸에 포커스 링을 넣어줘. :focus-visible일 때만 버튼 둘레에 2px 흰 간격과 2.5px 파란(#3182f6) 링이 보이게 box-shadow로 만들고, 150ms 동안 나타나게 해줘. 마우스로 클릭했을 때는 링이 안 보이게 하되 outline: none으로 아예 지우지는 마. 모서리는 버튼 모양을 따라 둥글게 하고, 어두운 배경에서도 보이게 링 색 대비를 3:1 이상으로 맞춰줘.',
      html: `<div class="col"><div class="row"><button class="b2">취소</button><button class="b2">임시저장</button><button class="bt">등록</button></div><p class="cap"><kbd>Tab</kbd> 키로 옮기면 링이 따라가요</p></div>`,
      css: `& .col{display:flex;flex-direction:column;align-items:center;gap:16px}
        & .row{display:flex;gap:8px}
        & .bt,& .b2{${BTN};height:40px;padding:0 14px;font-size:13px;outline:none;transition:box-shadow .15s}
        & .b2{background:var(--bg);color:var(--ink2)}
        & .f,& .bt:focus-visible,& .b2:focus-visible{box-shadow:0 0 0 2px #fff,0 0 0 4.5px var(--blue)}
        & .cap{margin:0;font-size:11.5px;color:var(--sub)}
        & kbd{display:inline-block;font:inherit;font-size:10.5px;font-weight:700;color:var(--ink2);background:#fff;border:1px solid var(--line);border-bottom-width:2px;border-radius:5px;padding:1px 6px;margin-right:2px;transition:transform .1s}
        & kbd.p{transform:translateY(1px);border-bottom-width:1px;color:var(--blue)}`,
      enter(el) {
        const bs = $$(el, '.row button'), k = $(el, 'kbd');
        let i = 0;
        const step = () => { bs.forEach((b, j) => b.classList.toggle('f', j === i)); k.classList.add('p'); UX.after(() => k.classList.remove('p'), 150); i = (i + 1) % bs.length; };
        step();
        el._t = setInterval(step, 900);
      },
      leave(el) { clearInterval(el._t); $$(el, '.f').forEach(b => b.classList.remove('f')); }
    },
    {
      ko: '비활성', en: 'Disabled', hint: 'hover',
      desc: '지금은 누를 수 없는 버튼이에요. 흐리게 보여주고, 왜 못 누르는지 알려주면 사용자가 답답해하지 않아요.',
      prompt: '조건이 맞기 전까지 비활성인 다음 버튼을 만들어줘. 비활성일 때는 배경 #e5e8eb, 글자 #b0b8c1, 커서 not-allowed로 하고 눌러도 아무 일이 없게 해줘. 비활성 버튼에 마우스를 올리면 위쪽에 "약관에 동의해야 다음으로 갈 수 있어요" 툴팁을 150ms 동안 띄워줘. 체크박스를 체크하면 200ms 동안 파란 활성 버튼으로 바뀌게 하고, disabled 대신 aria-disabled를 써서 키보드 포커스와 툴팁이 유지되게 해줘.',
      html: `<div class="col"><label class="ck"><input type="checkbox"><i>${I.check}</i>약관에 동의해요</label><div class="tw off"><span class="tip">약관에 동의해야 다음으로 갈 수 있어요</span><button class="bt" aria-disabled="true">다음</button></div></div>`,
      css: `& .col{display:flex;flex-direction:column;align-items:center;gap:16px;padding-top:24px}
        & .ck{display:flex;align-items:center;gap:7px;font-size:13px;font-weight:600;cursor:pointer;position:relative}
        & .ck input{position:absolute;opacity:0;width:0;height:0}
        & .ck i{width:20px;height:20px;border-radius:6px;border:1.5px solid var(--sub2);background:#fff;color:#fff;padding:2px;transition:background .2s,border-color .2s}
        & .ck i svg{width:100%;height:100%;display:block}
        & .ck input:checked+i{background:var(--blue);border-color:var(--blue)}
        & .ck input:focus-visible+i{box-shadow:0 0 0 3px var(--blue-soft)}
        & .tw{position:relative}
        & .bt{${BTN};width:180px;height:46px}
        & .off .bt{background:#e5e8eb;color:var(--sub2);cursor:not-allowed}
        & .tip{position:absolute;bottom:calc(100% + 8px);left:50%;transform:translate(-50%,4px);background:var(--ink);color:#fff;font-size:11px;padding:6px 9px;border-radius:8px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .15s,transform .15s}
        & .tip::after{content:'';position:absolute;top:100%;left:50%;margin-left:-5px;border:5px solid transparent;border-top-color:var(--ink)}
        & .off:hover .tip{opacity:1;transform:translate(-50%,0)}
        & .ok .bt{animation:%k-pop .3s cubic-bezier(.3,1.6,.5,1)}
        @keyframes %k-pop{50%{transform:scale(1.05)}}`,
      init(el) {
        const tw = $(el, '.tw'), bt = $(el, '.bt'), cb = $(el, 'input');
        cb.addEventListener('change', () => { tw.classList.toggle('off', !cb.checked); bt.setAttribute('aria-disabled', !cb.checked); bt.textContent = '다음'; });
        bt.addEventListener('click', () => { if (tw.classList.contains('off')) return; bt.textContent = '좋아요, 넘어갈게요'; replay(tw, 'ok'); });
      }
    },
    {
      ko: '로딩', en: 'Loading', hint: 'click',
      desc: '누른 뒤 일이 끝날 때까지 버튼 안에서 도는 표시예요. 두 번 누르는 실수를 막고 처리 중이라는 걸 알려줘요.',
      prompt: '저장 버튼에 로딩 상태를 넣어줘. 누르면 버튼 폭은 그대로 둔 채 글자 왼쪽에 16px 흰 스피너(0.7초 1회전)가 나타나고 글자는 "저장 중"으로 바뀌게 해줘. 완료되면 배경이 초록(#03b26c)으로 200ms 동안 바뀌고 체크 아이콘과 "저장했어요"를 1.2초 보여준 뒤 원래대로 돌아가게 해줘. 로딩 중에는 다시 눌리지 않게 막고 aria-busy="true"를 걸어줘.',
      html: `<div class="col"><button class="bt"><i class="sp"></i><i class="ok">${I.check}</i><b class="t">저장하기</b></button><p class="cap">눌러서 저장해 보세요</p></div>`,
      css: `& .col{display:flex;flex-direction:column;align-items:center;gap:12px}
        & .bt{${BTN};width:170px;height:48px;gap:0}
        & .bt:active{transform:scale(.97)}
        & .sp,& .ok{width:0;height:16px;opacity:0;flex:none;transition:width .2s,margin .2s,opacity .2s}
        & .sp{border-radius:50%;border:2px solid rgba(255,255,255,.35);border-top-color:#fff;box-sizing:border-box}
        & .ok svg{width:16px;height:16px;display:block;stroke-width:2.6}
        & .ld .sp{width:16px;margin-right:8px;opacity:1;animation:%k-spin .7s linear infinite}
        & .dn{background:var(--green)}
        & .dn .ok{width:16px;margin-right:6px;opacity:1}
        & .ld{background:#4b93f8;cursor:progress}
        & .cap{margin:0;font-size:11px;color:var(--sub)}
        @keyframes %k-spin{to{transform:rotate(360deg)}}`,
      init(el) {
        const b = $(el, '.bt'), t = $(el, '.t'), c = $(el, '.cap');
        let busy = false;
        b.addEventListener('click', () => {
          if (busy) return; busy = true;
          b.classList.add('ld'); b.setAttribute('aria-busy', 'true'); t.textContent = '저장 중'; c.textContent = '다시 눌러도 반응하지 않아요';
          UX.after(() => {
            b.classList.remove('ld'); b.classList.add('dn'); b.removeAttribute('aria-busy'); t.textContent = '저장했어요'; c.textContent = '1.2초 뒤 원래대로 돌아가요';
            UX.after(() => { b.classList.remove('dn'); t.textContent = '저장하기'; c.textContent = '눌러서 저장해 보세요'; busy = false; }, 1200);
          }, 1300);
        });
      }
    },
    {
      ko: '성공과 오류', en: 'Success & Error', hint: 'click',
      desc: '누른 결과가 잘 됐는지, 실패했는지 버튼 자체로 보여주는 상태예요. 초록과 빨강에 아이콘과 문장을 같이 붙여요.',
      prompt: '결제 버튼에 성공과 오류 상태를 넣어줘. 누르면 600ms 로딩 뒤, 성공이면 배경이 초록(#03b26c)으로 바뀌고 체크 아이콘과 "결제 완료"가, 실패면 빨강(#f04452)으로 바뀌고 느낌표 아이콘과 "결제 실패"가 나오게 해줘. 실패할 때는 버튼이 좌우로 4px씩 3번 흔들리고(400ms), 아래에 13px 빨간 안내문 "재고가 부족해요"를 보여줘. 색만으로 구분하지 않게 아이콘과 문구를 꼭 같이 쓰고, 안내문은 aria-live="polite"로 읽히게 해줘.',
      html: `<div class="col"><button class="bt"><i class="sp"></i><i class="ic ok">${I.check}</i><i class="ic er">${I.alert}</i><b class="t">결제하기</b></button><p class="msg" aria-live="polite">눌러서 결과를 확인해요</p></div>`,
      css: `& .col{display:flex;flex-direction:column;align-items:center;gap:12px}
        & .bt{${BTN};width:170px;height:48px;gap:0}
        & .sp,& .ic{width:0;height:16px;opacity:0;flex:none;transition:width .2s,margin .2s,opacity .2s}
        & .sp{border-radius:50%;border:2px solid rgba(255,255,255,.35);border-top-color:#fff;box-sizing:border-box}
        & .ic svg{width:16px;height:16px;display:block;stroke-width:2.4}
        & .ld .sp{width:16px;margin-right:8px;opacity:1;animation:%k-spin .7s linear infinite}
        & .s{background:var(--green)}
        & .e{background:var(--red);animation:%k-shake .4s}
        & .s .ok,& .e .er{width:16px;margin-right:6px;opacity:1}
        & .msg{margin:0;font-size:12px;color:var(--sub);font-weight:600;transition:color .2s}
        & .msg.s{color:var(--green);background:none;animation:none}
        & .msg.e{color:var(--red);background:none;animation:none}
        @keyframes %k-spin{to{transform:rotate(360deg)}}
        @keyframes %k-shake{20%,60%{transform:translateX(-4px)}40%,80%{transform:translateX(4px)}}`,
      init(el) {
        const b = $(el, '.bt'), t = $(el, '.t'), m = $(el, '.msg');
        let n = 0, busy = false;
        b.addEventListener('click', () => {
          if (busy) return; busy = true;
          b.classList.remove('s', 'e'); m.classList.remove('s', 'e');
          b.classList.add('ld'); t.textContent = '결제 중'; m.textContent = '잠시만 기다려 주세요';
          UX.after(() => {
            b.classList.remove('ld');
            const ok = n++ % 2 === 0;
            b.classList.add(ok ? 's' : 'e'); m.classList.add(ok ? 's' : 'e');
            t.textContent = ok ? '결제 완료' : '결제 실패';
            m.textContent = ok ? '주문 확인 메일을 보냈어요' : '재고가 부족해요. 다시 눌러 보세요';
            busy = false;
          }, 600);
        });
      }
    },
    {
      ko: '선택됨', en: 'Selected', hint: 'click',
      desc: '눌러서 켜고 끄는 버튼이 지금 켜져 있는 모습이에요. 팔로우나 필터처럼 상태가 남는 버튼에 써요.',
      prompt: '켜고 끄는 토글 버튼의 선택됨 상태를 만들어줘. 팔로우 버튼은 꺼져 있을 때 파란 배경 "팔로우", 켜지면 연회색 배경에 체크 아이콘과 "팔로잉"으로 200ms 동안 바뀌게 해줘. 필터 칩은 높이 32px, 모서리 99px이고 선택되면 연파랑 배경, 파란 글자, 앞에 체크 아이콘이 미끄러져 나오게 해줘. 여러 개를 동시에 고를 수 있고, 모든 토글에는 aria-pressed로 상태를 알려줘.',
      html: `<div class="col"><div class="pf"><i class="av"></i><div class="tx"><b>하루마켓</b><span class="fc">팔로워 12,400</span></div><button class="fw" aria-pressed="false"><i>${I.check}</i><span>팔로우</span></button></div>
        <div class="chips"><button aria-pressed="true" class="on"><i>${I.check}</i>무료배송</button><button aria-pressed="false"><i>${I.check}</i>세일</button><button aria-pressed="false"><i>${I.check}</i>신상품</button></div></div>`,
      css: `& .col{display:flex;flex-direction:column;align-items:center;gap:14px;width:92%;max-width:250px}
        & .pf{display:flex;align-items:center;gap:9px;width:100%;${CARD};padding:10px}
        & .av{width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,#9cc8ff,#3182f6);flex:none}
        & .tx{flex:1;min-width:0;display:flex;flex-direction:column}
        & .tx b{font-size:13px}
        & .tx span{font-size:10.5px;color:var(--sub)}
        & .fw{border:0;height:32px;padding:0 12px;border-radius:9px;background:var(--blue);color:#fff;font-size:12px;font-weight:700;display:flex;align-items:center;transition:background .2s,color .2s}
        & .fw i,& .chips i{width:0;height:13px;overflow:hidden;opacity:0;transition:width .2s cubic-bezier(.2,.8,.2,1),opacity .2s,margin .2s;flex:none}
        & .fw i svg,& .chips i svg{width:13px;height:13px;display:block;stroke-width:2.6}
        & .fw.on{background:var(--bg);color:var(--ink2)}
        & .fw.on i{width:13px;margin-right:4px;opacity:1}
        & .chips{display:flex;gap:6px}
        & .chips button{height:32px;padding:0 12px;border-radius:99px;border:1px solid var(--line);background:#fff;font-size:12px;font-weight:600;color:var(--ink2);display:flex;align-items:center;transition:all .2s}
        & .chips button.on{background:var(--blue-soft);border-color:transparent;color:var(--blue)}
        & .chips button.on i{width:13px;margin-right:4px;opacity:1}`,
      init(el) {
        const fw = $(el, '.fw'), fc = $(el, '.fc');
        fw.addEventListener('click', () => {
          const on = fw.classList.toggle('on'); fw.setAttribute('aria-pressed', on);
          $(fw, 'span').textContent = on ? '팔로잉' : '팔로우'; fc.textContent = '팔로워 ' + (on ? '12,401' : '12,400');
        });
        $$(el, '.chips button').forEach(b => b.addEventListener('click', () => { const on = b.classList.toggle('on'); b.setAttribute('aria-pressed', on); }));
      }
    }
  ]);

  /* =========================================================
     3) 입력폼
     ========================================================= */
  reg('form', [
    {
      ko: '텍스트 필드', en: 'Text field', hint: 'type',
      desc: '글자를 직접 쳐서 넣는 가장 기본 입력칸이에요. 이름, 이메일처럼 정해진 보기가 없는 값을 받을 때 써요.',
      prompt: '이메일 입력용 텍스트 필드를 만들어줘. 높이 56px, 모서리 12px, 1.5px 회색 테두리이고 라벨 "이메일"은 칸 안에 있다가 포커스하거나 값이 있으면 위로 올라가며 11px로 작아지게(180ms) 해줘. 포커스 때 테두리는 파랑, 바깥에 3px 연파랑 링을 줘. 형식이 맞으면 오른쪽에 초록 체크, 칸을 벗어났는데 틀리면 빨간 테두리와 아래 12px 안내문을 보여주고, 안내문은 aria-describedby로 연결해줘.',
      html: `<div class="fd"><label class="fl"><input type="email" placeholder=" " autocomplete="off" spellcheck="false"><span class="lb">이메일</span><i class="ok">${I.check}</i></label><p class="hp">로그인할 때 쓸 이메일이에요</p></div>`,
      css: `& .fd{width:88%;max-width:240px}
        & .fl{position:relative;display:block;height:54px;background:#fff;border:1.5px solid var(--line);border-radius:12px;transition:border-color .2s,box-shadow .2s}
        & .fl:focus-within{border-color:var(--blue);box-shadow:0 0 0 3px var(--blue-soft)}
        & input{position:absolute;inset:0;width:100%;border:0;outline:0;background:transparent;padding:20px 38px 4px 14px;font:inherit;font-size:14px;color:var(--ink);user-select:text;-webkit-user-select:text}
        & .lb{position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:14px;color:var(--sub);pointer-events:none;transition:top .18s cubic-bezier(.2,.8,.2,1),font-size .18s,color .18s}
        & input:focus+.lb,& input:not(:placeholder-shown)+.lb{top:15px;font-size:11px;color:var(--blue)}
        & .ok{position:absolute;right:12px;top:50%;width:20px;height:20px;margin-top:-10px;border-radius:50%;background:var(--green);color:#fff;padding:3px;transform:scale(0);transition:transform .25s cubic-bezier(.3,1.6,.5,1)}
        & .ok svg{width:100%;height:100%;display:block;stroke-width:3}
        & .v .ok{transform:scale(1)}
        & .hp{margin:6px 2px 0;font-size:11.5px;color:var(--sub);transition:color .2s}
        & .e .fl{border-color:var(--red);box-shadow:0 0 0 3px #fde8ea}
        & .e input+.lb{color:var(--red)}
        & .e .hp{color:var(--red)}
        & .v .hp{color:var(--green)}`,
      init(el) {
        const fd = $(el, '.fd'), inp = $(el, 'input'), hp = $(el, '.hp');
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        const base = '로그인할 때 쓸 이메일이에요';
        const chk = blur => {
          const v = inp.value.trim(), ok = re.test(v);
          fd.classList.toggle('v', ok);
          if (ok) { fd.classList.remove('e'); hp.textContent = '사용할 수 있는 이메일이에요'; }
          else if (!v) { fd.classList.remove('e'); hp.textContent = base; }
          else if (blur || fd.classList.contains('e')) { fd.classList.add('e'); hp.textContent = '이메일 형식이 아니에요. @와 .을 확인해 주세요'; }
          else hp.textContent = base;
        };
        inp.addEventListener('input', () => chk(false));
        inp.addEventListener('blur', () => chk(true));
      }
    },
    {
      ko: '셀렉트', en: 'Select', hint: 'click',
      desc: '눌러서 펼친 목록 중 하나를 고르는 입력칸이에요. 보기가 4개 이상이라 버튼으로 다 늘어놓기 어려울 때 써요.',
      prompt: '배송 메모를 고르는 커스텀 셀렉트를 만들어줘. 닫힌 상태는 높이 44px, 모서리 12px, 흰 배경에 회색 안내 문구와 오른쪽 아래 화살표야. 누르면 아래로 4px 떨어진 곳에 옵션 목록(항목 높이 36px, 그림자 0 8px 24px 12%)이 200ms 동안 6px 위에서 내려오며 나타나고 화살표는 180도 돌게 해줘. 고른 항목은 파란 글자와 체크로 표시하고, 바깥을 누르거나 Esc를 누르면 닫히게 해줘. role="listbox"와 화살표 키 이동을 지원해줘.',
      html: `<div class="sw"><button class="sel" aria-haspopup="listbox" aria-expanded="false"><span class="v ph">배송 메모를 골라 주세요</span><i>${I.down}</i></button>
        <ul class="op" role="listbox"><li role="option">문 앞에 놔 주세요</li><li role="option">경비실에 맡겨 주세요</li><li role="option">배송 전에 연락 주세요</li><li role="option">직접 받을게요</li></ul></div>`,
      css: `& .sw{position:absolute;top:22px;left:50%;transform:translateX(-50%);width:88%;max-width:240px}
        & .sel{width:100%;height:42px;border:1.5px solid var(--line);background:#fff;border-radius:12px;padding:0 12px;display:flex;align-items:center;justify-content:space-between;font-size:13px;font-weight:600;color:var(--ink);transition:border-color .2s,box-shadow .2s}
        & .sel .ph{color:var(--sub);font-weight:500}
        & .sel i{width:16px;height:16px;color:var(--sub);transition:transform .25s cubic-bezier(.2,.8,.2,1)}
        & .sel i svg{width:100%;height:100%;display:block}
        & .open .sel{border-color:var(--blue);box-shadow:0 0 0 3px var(--blue-soft)}
        & .open .sel i{transform:rotate(180deg);color:var(--blue)}
        & .op{list-style:none;margin:4px 0 0;padding:4px;background:#fff;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.12);opacity:0;transform:translateY(-6px);pointer-events:none;transition:opacity .2s,transform .2s cubic-bezier(.2,.8,.2,1)}
        & .open .op{opacity:1;transform:none;pointer-events:auto}
        & .op li{height:30px;padding:0 10px;border-radius:8px;display:flex;align-items:center;justify-content:space-between;font-size:12.5px;cursor:pointer;transition:background .12s}
        & .op li:hover,& .op li.k{background:var(--bg)}
        & .op li.on{color:var(--blue);font-weight:700}
        & .op li.on::after{content:'';width:10px;height:5px;border-left:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(-45deg) translate(1px,-2px)}`,
      init(el) {
        const sw = $(el, '.sw'), sel = $(el, '.sel'), v = $(el, '.v'), lis = $$(el, '.op li');
        let k = -1;
        const set = o => { sw.classList.toggle('open', o); sel.setAttribute('aria-expanded', o); if (!o) { lis.forEach(l => l.classList.remove('k')); k = -1; } };
        const pick = li => { lis.forEach(l => { l.classList.toggle('on', l === li); l.setAttribute('aria-selected', l === li); }); v.textContent = li.textContent; v.classList.remove('ph'); set(false); };
        sel.addEventListener('click', () => set(!sw.classList.contains('open')));
        lis.forEach(li => li.addEventListener('click', () => pick(li)));
        el.addEventListener('click', e => { if (!sw.contains(e.target)) set(false); });
        sel.addEventListener('keydown', e => {
          if (e.key === 'Escape') set(false);
          else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault(); set(true);
            k = (k + (e.key === 'ArrowDown' ? 1 : -1) + lis.length) % lis.length;
            lis.forEach((l, j) => l.classList.toggle('k', j === k));
          } else if (e.key === 'Enter' && k >= 0 && sw.classList.contains('open')) { e.preventDefault(); pick(lis[k]); }
        });
      }
    },
    {
      ko: '세그먼트', en: 'Segmented control', hint: 'click',
      desc: '2~4개 보기를 한 줄 버튼 묶음으로 붙여 놓고 하나를 고르는 컨트롤이에요. 같은 데이터를 일간·주간처럼 다르게 볼 때 써요.',
      prompt: '기간을 고르는 세그먼트 컨트롤을 만들어줘. 바깥 트랙은 연회색(#eaedf0), 모서리 10px, 안쪽 여백 3px이고 일간·주간·월간 3칸이 같은 폭으로 나뉘어. 선택된 칸 뒤에는 흰 배경과 옅은 그림자를 가진 썸(thumb)이 300ms cubic-bezier(.2,.8,.2,1)로 미끄러져 따라가고, 글자는 회색에서 검정 굵게 바뀌게 해줘. 아래 숫자 카드는 선택에 맞게 값이 바뀌며 살짝 떠오르게 하고, 전체를 role="radiogroup"으로 묶고 좌우 화살표 키로도 바꿀 수 있게 해줘.',
      html: `<div class="w"><div class="sg" role="radiogroup"><i class="th"></i><button class="on" role="radio" aria-checked="true">일간</button><button role="radio" aria-checked="false">주간</button><button role="radio" aria-checked="false">월간</button></div>
        <div class="cd"><small class="k">오늘 주문</small><div><b class="n">128</b><span>건</span></div></div></div>`,
      css: `& .w{width:88%;max-width:240px;display:flex;flex-direction:column;gap:12px}
        & .sg{position:relative;display:flex;background:#eaedf0;border-radius:10px;padding:3px}
        & .th{position:absolute;top:3px;bottom:3px;left:3px;width:calc((100% - 6px)/3);background:#fff;border-radius:8px;box-shadow:0 1px 3px rgba(0,0,0,.1);transition:transform .3s cubic-bezier(.2,.8,.2,1)}
        & .sg button{position:relative;flex:1;height:32px;border:0;background:none;font-size:13px;font-weight:600;color:var(--sub);transition:color .2s}
        & .sg button.on{color:var(--ink);font-weight:700}
        & .cd{${CARD};padding:14px 16px}
        & .k{display:block;font-size:11.5px;color:var(--sub);margin-bottom:2px}
        & .n{font-size:24px;letter-spacing:-.5px}
        & .cd span{font-size:13px;color:var(--ink2);margin-left:3px}
        & .cd.up>div{animation:%k-up .35s cubic-bezier(.2,.8,.2,1)}
        @keyframes %k-up{from{opacity:0;transform:translateY(6px)}}`,
      init(el) {
        const D = [['오늘 주문', '128'], ['이번 주 주문', '842'], ['이번 달 주문', '3,615']];
        const bs = $$(el, '.sg button'), th = $(el, '.th'), cd = $(el, '.cd');
        let cur = 0;
        const go = i => {
          cur = i; th.style.transform = 'translateX(' + (i * 100) + '%)';
          bs.forEach((b, j) => { b.classList.toggle('on', j === i); b.setAttribute('aria-checked', j === i); });
          $(el, '.k').textContent = D[i][0]; $(el, '.n').textContent = D[i][1]; replay(cd, 'up');
        };
        bs.forEach((b, i) => {
          b.addEventListener('click', () => go(i));
          b.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); const n = (cur + (e.key === 'ArrowRight' ? 1 : 2)) % 3; go(n); bs[n].focus(); } });
        });
      }
    },
    {
      ko: '스위치', en: 'Switch', hint: 'click',
      desc: '켜고 끄는 두 가지 상태를 바로 바꾸는 토글이에요. 누르는 즉시 적용되는 설정에 쓰고, 저장 버튼이 따로 있다면 체크박스를 써요.',
      prompt: '설정 화면에 쓸 스위치를 만들어줘. 크기는 44x26px, 꺼짐은 회색(#d1d6db), 켜짐은 파랑(#3182f6) 트랙이고 22px 흰 원형 손잡이가 250ms cubic-bezier(.3,1.4,.6,1)로 살짝 튕기며 18px 이동해. 줄 전체(높이 52px, 왼쪽에 제목과 12px 회색 설명)를 눌러도 켜지고, 상위 스위치가 꺼지면 하위 스위치는 흐리게 비활성 처리해줘. role="switch"와 aria-checked를 넣고 Space 키로도 토글되게 해줘.',
      html: `<div class="bx">
        <div class="rw" data-i="0"><div class="tx"><b>푸시 알림</b><span>새 소식을 바로 알려줘요</span></div><button class="sw on" role="switch" aria-checked="true" aria-label="푸시 알림"></button></div>
        <div class="rw sub" data-i="1"><div class="tx"><b>밤에도 받기</b><span>21시~8시에도 알려줘요</span></div><button class="sw" role="switch" aria-checked="false" aria-label="밤에도 받기"></button></div>
        <div class="rw" data-i="2"><div class="tx"><b>혜택 정보</b><span>이벤트와 쿠폰 소식</span></div><button class="sw" role="switch" aria-checked="false" aria-label="혜택 정보"></button></div></div>`,
      css: `& .bx{width:90%;max-width:250px;${CARD};padding:4px 12px}
        & .rw{display:flex;align-items:center;justify-content:space-between;gap:8px;height:50px;cursor:pointer;transition:opacity .2s}
        & .rw+.rw{border-top:1px solid var(--bg)}
        & .rw.sub{padding-left:12px}
        & .rw.dis{opacity:.4;pointer-events:none}
        & .tx b{display:block;font-size:13px}
        & .tx span{font-size:10.5px;color:var(--sub)}
        & .sw{position:relative;width:44px;height:26px;flex:none;border:0;border-radius:13px;background:#d1d6db;padding:0;transition:background .25s}
        & .sw::after{content:'';position:absolute;top:2px;left:2px;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.2);transition:transform .25s cubic-bezier(.3,1.4,.6,1)}
        & .sw.on{background:var(--blue)}
        & .sw.on::after{transform:translateX(18px)}
        & .sw:focus-visible{outline:none;box-shadow:0 0 0 3px var(--blue-soft)}`,
      init(el) {
        const rows = $$(el, '.rw');
        const sync = () => { const on = $(rows[0], '.sw').classList.contains('on'); rows[1].classList.toggle('dis', !on); $(rows[1], '.sw').disabled = !on; };
        rows.forEach(r => {
          const s = $(r, '.sw');
          r.addEventListener('click', () => { const on = s.classList.toggle('on'); s.setAttribute('aria-checked', on); sync(); });
        });
        sync();
      }
    },
    {
      ko: '체크박스', en: 'Checkbox', hint: 'click',
      desc: '여러 보기 중 원하는 만큼 고르는 네모 칸이에요. 약관 동의처럼 각각 따로 켜고 끄거나 "전체 선택"이 필요할 때 써요.',
      prompt: '약관 동의 화면에 체크박스 묶음을 만들어줘. 체크박스는 20px, 모서리 6px, 1.5px 회색 테두리이고 체크하면 파란 배경에 흰 체크가 250ms 동안 그려지듯(stroke-dashoffset) 나타나게 해줘. 맨 위 "전체 동의"를 누르면 모두 체크·해제되고, 일부만 체크되면 전체 동의는 가로줄(indeterminate)로 보여줘. 필수 항목이 모두 체크되어야 아래 "동의하고 계속" 버튼이 켜지게 하고, 진짜 input type="checkbox"와 label을 써서 글자를 눌러도 체크되게 해줘.',
      html: `<div class="bx"><label class="r all"><input type="checkbox"><i class="b"><svg viewBox="0 0 24 24" class="ck"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><svg viewBox="0 0 24 24" class="mi"><path d="M6 12h12"/></svg></i><b>전체 동의</b></label>
        <label class="r"><input type="checkbox" data-req="1"><i class="b"><svg viewBox="0 0 24 24" class="ck"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i><span><em>필수</em>이용약관</span></label>
        <label class="r"><input type="checkbox" data-req="1"><i class="b"><svg viewBox="0 0 24 24" class="ck"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i><span><em>필수</em>개인정보 수집</span></label>
        <label class="r"><input type="checkbox"><i class="b"><svg viewBox="0 0 24 24" class="ck"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i><span><em class="op">선택</em>마케팅 수신</span></label>
        <button class="go" disabled>동의하고 계속</button></div>`,
      css: `& .bx{width:90%;max-width:240px;${CARD};padding:8px 12px 10px}
        & .r{position:relative;display:flex;align-items:center;gap:8px;height:28px;font-size:12.5px;cursor:pointer}
        & .r.all{height:32px;border-bottom:1px solid var(--bg);margin-bottom:2px}
        & .r.all b{font-size:13.5px}
        & .r input{position:absolute;opacity:0;width:0;height:0}
        & .b{position:relative;width:20px;height:20px;border-radius:6px;border:1.5px solid var(--sub2);background:#fff;flex:none;transition:background .2s,border-color .2s}
        & .b svg{position:absolute;inset:1px;width:15px;height:15px;fill:none;stroke:#fff;stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round}
        & .b .ck path{stroke-dasharray:22;stroke-dashoffset:22;transition:stroke-dashoffset .25s ease-out .05s}
        & .b .mi{opacity:0}
        & input:checked+.b,& input:indeterminate+.b{background:var(--blue);border-color:var(--blue)}
        & input:checked+.b .ck path{stroke-dashoffset:0}
        & input:indeterminate+.b .mi{opacity:1}
        & input:focus-visible+.b{box-shadow:0 0 0 3px var(--blue-soft)}
        & .r em{font-style:normal;font-size:10.5px;font-weight:700;color:var(--blue);margin-right:5px}
        & .r em.op{color:var(--sub)}
        & .go{width:100%;height:34px;margin-top:6px;border:0;border-radius:10px;background:var(--blue);color:#fff;font-size:12.5px;font-weight:700;transition:background .2s,color .2s}
        & .go:disabled{background:#e5e8eb;color:var(--sub2);cursor:not-allowed}`,
      init(el) {
        const all = $(el, '.all input'), items = $$(el, '.r:not(.all) input'), go = $(el, '.go');
        const sync = () => {
          const n = items.filter(i => i.checked).length;
          all.checked = n === items.length; all.indeterminate = n > 0 && n < items.length;
          go.disabled = !items.filter(i => i.dataset.req).every(i => i.checked);
        };
        all.addEventListener('change', () => { items.forEach(i => { i.checked = all.checked; }); sync(); });
        items.forEach(i => i.addEventListener('change', sync));
        go.addEventListener('click', () => { go.textContent = '동의했어요'; UX.after(() => { go.textContent = '동의하고 계속'; }, 1200); });
      }
    },
    {
      ko: '라디오', en: 'Radio', hint: 'click',
      desc: '여러 보기 중 딱 하나만 고르는 동그란 버튼이에요. 배송 방법처럼 하나를 고르면 나머지가 자동으로 풀려야 할 때 써요.',
      prompt: '배송 방법을 고르는 라디오 그룹을 만들어줘. 보기마다 높이 48px, 모서리 12px, 1.5px 회색 테두리를 가진 줄로 만들고 왼쪽에 20px 원형 라디오, 가운데에 이름(13px 굵게)과 설명(11px 회색), 오른쪽에 추가 금액을 놓아줘. 고르면 줄 테두리와 라디오가 파랑이 되고 안쪽 10px 점이 200ms cubic-bezier(.3,1.6,.5,1)로 톡 튀어나오게 해줘. 진짜 input type="radio"를 같은 name으로 묶고 fieldset과 legend로 그룹 이름을 알려줘.',
      html: `<fieldset class="gp"><legend>배송 방법</legend>
        <label class="r on"><input type="radio" value="0" checked><i class="o"></i><span class="tx"><b>일반 배송</b><small>2~3일 걸려요</small></span><em>무료</em></label>
        <label class="r"><input type="radio" value="1"><i class="o"></i><span class="tx"><b>빠른 배송</b><small>내일 도착해요</small></span><em>+3,000원</em></label>
        <label class="r"><input type="radio" value="2"><i class="o"></i><span class="tx"><b>새벽 배송</b><small>내일 아침 7시 전</small></span><em>+5,000원</em></label></fieldset>`,
      css: `& .gp{border:0;margin:0;padding:0;width:90%;max-width:250px;display:flex;flex-direction:column;gap:6px}
        & legend{font-size:12px;font-weight:700;color:var(--ink2);padding:0 2px 4px}
        & .r{position:relative;display:flex;align-items:center;gap:9px;height:44px;padding:0 12px;background:#fff;border:1.5px solid var(--line);border-radius:12px;cursor:pointer;transition:border-color .2s,background .2s}
        & .r.on{border-color:var(--blue);background:#f7fbff}
        & .r input{position:absolute;opacity:0;width:0;height:0}
        & .o{width:20px;height:20px;border-radius:50%;border:1.5px solid var(--sub2);display:grid;place-items:center;flex:none;transition:border-color .2s}
        & .o::after{content:'';width:10px;height:10px;border-radius:50%;background:var(--blue);transform:scale(0);transition:transform .2s cubic-bezier(.3,1.6,.5,1)}
        & input:checked+.o{border-color:var(--blue)}
        & input:checked+.o::after{transform:scale(1)}
        & input:focus-visible+.o{box-shadow:0 0 0 3px var(--blue-soft)}
        & .tx{flex:1;display:flex;flex-direction:column}
        & .tx b{font-size:12.5px}
        & .tx small{font-size:10px;color:var(--sub)}
        & .r em{font-style:normal;font-size:11.5px;font-weight:700;color:var(--ink2)}
        & .r.on em{color:var(--blue)}`,
      init(el) {
        const nm = 'r' + Math.random().toString(36).slice(2, 8);
        const rs = $$(el, '.r');
        rs.forEach(r => { const i = $(r, 'input'); i.name = nm; i.addEventListener('change', () => rs.forEach(x => x.classList.toggle('on', $(x, 'input').checked))); });
      }
    },
    {
      ko: '슬라이더', en: 'Slider', hint: 'drag',
      desc: '막대 위 손잡이를 끌어서 범위 안의 값을 고르는 컨트롤이에요. 예산, 음량처럼 정확한 숫자보다 대략적인 양이 중요할 때 써요.',
      prompt: '예산을 고르는 슬라이더를 만들어줘. 트랙은 높이 6px 회색, 채워진 부분은 파랑이고, 손잡이는 22px 흰 원에 옅은 그림자를 줘. 0~100만 원 범위에 5만 원 단위로 끊기고, 끄는 동안 손잡이 둘레에 8px 연파랑 링과 위쪽 말풍선에 현재 값이 보이게 해줘. 트랙 아무 곳을 눌러도 그 위치로 이동하고, pointer 이벤트로 터치에서도 끌 수 있게 해줘. role="slider", aria-valuenow를 넣고 좌우 화살표 키로 5만 원씩 움직이게 해줘.',
      html: `<div class="w"><div class="hd"><span>한 달 예산</span><b class="v">50만 원</b></div>
        <div class="tk" role="slider" tabindex="0" aria-label="한 달 예산" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><i class="rl"></i><i class="fl"></i><i class="th"><em class="bb">50만</em></i></div>
        <div class="mm"><span>0원</span><span>100만 원</span></div></div>`,
      css: `& .w{width:86%;max-width:230px;${CARD};padding:16px 16px 12px}
        & .hd{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:18px}
        & .hd span{font-size:12px;color:var(--sub);font-weight:600}
        & .hd b{font-size:20px;color:var(--blue);font-variant-numeric:tabular-nums}
        & .tk{position:relative;height:28px;cursor:pointer;touch-action:none;outline:none}
        & .rl,& .fl{position:absolute;left:0;top:11px;height:6px;border-radius:3px}
        & .rl{right:0;background:var(--line)}
        & .fl{width:50%;background:var(--blue)}
        & .th{position:absolute;left:50%;top:3px;width:22px;height:22px;margin-left:-11px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.25);transition:box-shadow .2s}
        & .dg .th,& .tk:focus-visible .th{box-shadow:0 1px 4px rgba(0,0,0,.25),0 0 0 8px rgba(49,130,246,.16)}
        & .bb{position:absolute;bottom:calc(100% + 8px);left:50%;transform:translate(-50%,4px) scale(.8);font-style:normal;font-size:11px;font-weight:700;color:#fff;background:var(--ink);padding:3px 7px;border-radius:7px;white-space:nowrap;opacity:0;transition:opacity .15s,transform .2s cubic-bezier(.3,1.6,.5,1)}
        & .dg .bb{opacity:1;transform:translate(-50%,0) scale(1)}
        & .mm{display:flex;justify-content:space-between;font-size:10.5px;color:var(--sub2);margin-top:4px}`,
      init(el) {
        const tk = $(el, '.tk'), fl = $(el, '.fl'), th = $(el, '.th'), v = $(el, '.v'), bb = $(el, '.bb');
        let val = 50;
        const set = x => {
          val = Math.max(0, Math.min(100, Math.round(x / 5) * 5));
          fl.style.width = val + '%'; th.style.left = val + '%';
          const t = val === 0 ? '0원' : val + '만 원';
          v.textContent = t; bb.textContent = val + '만'; tk.setAttribute('aria-valuenow', val); tk.setAttribute('aria-valuetext', t);
        };
        dragX(tk, r => { tk.classList.add('dg'); set(r * 100); }, () => tk.classList.remove('dg'));
        tk.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); set(val + 5); } if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); set(val - 5); } });
      }
    },
    {
      ko: '수량 스테퍼', en: 'Quantity stepper', hint: 'click',
      desc: '빼기·더하기 버튼으로 숫자를 하나씩 올리고 내리는 입력이에요. 장바구니 수량처럼 작은 정수를 정확히 고를 때 써요.',
      prompt: '장바구니에 쓸 수량 스테퍼를 만들어줘. 가운데 숫자(15px 굵게, 폭 32px)를 두고 양옆에 32px 정사각(모서리 8px) 빼기·더하기 버튼을 연회색 테두리 박스로 묶어줘. 최소 1, 최대 10이고 끝에 닿으면 해당 버튼을 흐리게 비활성 처리해, 최대에 닿으면 아래에 "최대 10잔까지 담을 수 있어요"를 보여줘. 숫자가 바뀔 때마다 위아래로 4px 튀는 200ms 애니메이션과 함께 합계 금액도 갱신하고, 버튼에는 aria-label을, 숫자에는 aria-live를 넣어줘.',
      html: `<div class="cd"><div class="pr"><i class="im">☕</i><div class="tx"><b>아이스 아메리카노</b><span>4,500원</span></div></div>
        <div class="ft"><div class="st"><button class="mi" aria-label="한 잔 빼기" disabled>${I.minus}</button><span class="n" aria-live="polite">1</span><button class="pl" aria-label="한 잔 더하기">${I.plus}</button></div><b class="tot">4,500원</b></div><p class="hp">&nbsp;</p></div>`,
      css: `& .cd{width:88%;max-width:240px;${CARD};padding:12px 14px 6px}
        & .pr{display:flex;align-items:center;gap:10px}
        & .im{width:40px;height:40px;border-radius:10px;background:linear-gradient(135deg,#e9dccb,#b98b5b);display:grid;place-items:center;font-style:normal;font-size:18px}
        & .tx b{display:block;font-size:13px}
        & .tx span{font-size:11px;color:var(--sub)}
        & .ft{display:flex;align-items:center;justify-content:space-between;margin-top:12px}
        & .st{display:flex;align-items:center;border:1px solid var(--line);border-radius:10px;padding:2px}
        & .st button{width:30px;height:30px;border:0;border-radius:8px;background:none;color:var(--ink);padding:7px;transition:background .15s,opacity .15s}
        & .st button svg{width:100%;height:100%;display:block}
        & .st button:hover:not(:disabled){background:var(--bg)}
        & .st button:active:not(:disabled){transform:scale(.9)}
        & .st button:disabled{opacity:.25;cursor:not-allowed}
        & .n{width:30px;text-align:center;font-size:15px;font-weight:700;font-variant-numeric:tabular-nums}
        & .n.bu{animation:%k-bump .2s cubic-bezier(.3,1.6,.5,1)}
        & .tot{font-size:16px}
        & .hp{margin:6px 0 0;min-height:16px;font-size:11px;color:var(--red);font-weight:600}
        @keyframes %k-bump{50%{transform:translateY(-4px)}}`,
      init(el) {
        const n = $(el, '.n'), mi = $(el, '.mi'), pl = $(el, '.pl'), tot = $(el, '.tot'), hp = $(el, '.hp');
        let q = 1;
        const set = k => {
          q = Math.max(1, Math.min(10, k)); n.textContent = q; replay(n, 'bu');
          mi.disabled = q <= 1; pl.disabled = q >= 10; tot.textContent = won(q * 4500) + '원';
          hp.innerHTML = q >= 10 ? '최대 10잔까지 담을 수 있어요' : '&nbsp;';
        };
        mi.addEventListener('click', () => set(q - 1));
        pl.addEventListener('click', () => set(q + 1));
      }
    },
    {
      ko: '날짜 선택', en: 'Date field', hint: 'click',
      desc: '입력칸을 누르면 작은 달력이 열리고 날짜를 고르면 칸에 채워지는 입력이에요. 예약일, 생일처럼 날짜를 받을 때 써요.',
      prompt: '예약일을 고르는 날짜 입력 필드를 만들어줘. 높이 44px, 모서리 12px 입력칸 왼쪽에 달력 아이콘과 "날짜를 골라 주세요"를 두고, 누르면 아래 4px 위치에 폭 220px 미니 달력 팝오버가 200ms 동안 나타나게 해줘. 달력은 이전·다음 달 화살표, 일요일 빨강·토요일 파랑, 오늘은 파란 점, 지난 날은 흐리게 비활성이야. 날짜를 누르면 "2026. 12. 5 (토)" 형식으로 채우고 닫히며, 바깥 클릭이나 Esc로도 닫히게 해줘.',
      html: `<div class="w"><button class="fd" aria-haspopup="dialog" aria-expanded="false"><i>${I.cal}</i><span class="v ph">날짜를 골라 주세요</span></button>
        <div class="pp" role="dialog" aria-label="날짜 선택"><div class="hd"><button class="pv" aria-label="이전 달">${I.left}</button><b class="mt"></b><button class="nx" aria-label="다음 달">${I.chev}</button></div><div class="wd">${WDROW}</div><div class="gd"></div></div></div>`,
      css: `& .w{position:absolute;top:10px;left:50%;transform:translateX(-50%);width:88%;max-width:230px}
        & .fd{width:100%;height:40px;border:1.5px solid var(--line);border-radius:12px;background:#fff;display:flex;align-items:center;gap:8px;padding:0 12px;font-size:13px;font-weight:600;color:var(--ink);transition:border-color .2s,box-shadow .2s}
        & .fd i{width:17px;height:17px;color:var(--blue)}
        & .fd i svg{width:100%;height:100%;display:block}
        & .fd .ph{color:var(--sub);font-weight:500}
        & .open .fd{border-color:var(--blue);box-shadow:0 0 0 3px var(--blue-soft)}
        & .pp{margin-top:4px;background:#fff;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.12);padding:6px 8px 8px;opacity:0;transform:translateY(-6px);pointer-events:none;transition:opacity .2s,transform .2s cubic-bezier(.2,.8,.2,1)}
        & .open .pp{opacity:1;transform:none;pointer-events:auto}
        & .hd{display:flex;align-items:center;justify-content:space-between;height:22px}
        & .hd b{font-size:12px}
        & .hd button{width:22px;height:22px;border:0;background:none;padding:4px;color:var(--ink2);border-radius:6px}
        & .hd button:hover{background:var(--bg)}
        & .hd svg{width:100%;height:100%;display:block}
        & .wd,& .gd{display:grid;grid-template-columns:repeat(7,1fr);text-align:center}
        & .wd span{font-size:9.5px;color:var(--sub);height:15px;line-height:15px}
        & .su{color:var(--red)}
        & .sa{color:var(--blue)}
        & .wd .su{color:var(--red)}
        & .wd .sa{color:var(--blue)}
        & .c{position:relative;height:18px;border:0;background:none;padding:0;font-size:10.5px;color:var(--ink)}
        & .c.su{color:var(--red)}
        & .c.sa{color:var(--blue)}
        & .c span{display:inline-grid;place-items:center;width:18px;height:18px;border-radius:50%;transition:background .15s}
        & .c:hover span{background:var(--bg)}
        & .c.td::after{content:'';position:absolute;bottom:0;left:50%;width:3px;height:3px;margin-left:-1.5px;border-radius:50%;background:var(--blue)}
        & .c.ps{color:var(--sub2);cursor:not-allowed}
        & .c.ps:hover span{background:none}
        & .c.on span{background:var(--blue);color:#fff;font-weight:700}`,
      init(el) {
        const w = $(el, '.w'), fd = $(el, '.fd'), v = $(el, '.v'), gd = $(el, '.gd'), mt = $(el, '.mt');
        const t = today0();
        let y = t.getFullYear(), m = t.getMonth(), sel = null;
        const render = () => {
          mt.textContent = y + '년 ' + (m + 1) + '월';
          gd.innerHTML = calCells(y, m);
          $$(gd, '.c').forEach(c => {
            const d = new Date(y, m, +c.dataset.d);
            if (sameDay(d, t)) c.classList.add('td');
            if (d < t) { c.classList.add('ps'); c.disabled = true; }
            if (sameDay(d, sel)) c.classList.add('on');
            c.addEventListener('click', e => {
              e.stopPropagation(); sel = d;
              v.textContent = d.getFullYear() + '. ' + (d.getMonth() + 1) + '. ' + d.getDate() + ' (' + WD[d.getDay()] + ')'; v.classList.remove('ph');
              render(); open(false);
            });
          });
        };
        const open = o => { w.classList.toggle('open', o); fd.setAttribute('aria-expanded', o); };
        fd.addEventListener('click', () => open(!w.classList.contains('open')));
        $(el, '.pv').addEventListener('click', () => { m--; if (m < 0) { m = 11; y--; } render(); });
        $(el, '.nx').addEventListener('click', () => { m++; if (m > 11) { m = 0; y++; } render(); });
        el.addEventListener('click', e => { if (!w.contains(e.target)) open(false); });
        el.addEventListener('keydown', e => { if (e.key === 'Escape') open(false); });
        render();
      }
    }
  ]);

  /* =========================================================
     4) 날짜 선택
     ========================================================= */
  const CALCSS = `& .wd,& .gd{display:grid;grid-template-columns:repeat(7,1fr);text-align:center}
    & .wd span{font-size:10px;color:var(--sub);height:16px;line-height:16px}
    & .wd .su{color:var(--red)}
    & .wd .sa{color:var(--blue)}
    & .c{position:relative;height:21px;border:0;background:none;padding:0;font-size:11px;color:var(--ink);cursor:pointer}
    & .c.su{color:var(--red)}
    & .c.sa{color:var(--blue)}
    & .c span{display:inline-grid;place-items:center;width:21px;height:21px;border-radius:50%;transition:background .15s,color .15s}
    & .c:hover span{background:var(--bg)}
    & .c.td span{box-shadow:inset 0 0 0 1.5px var(--blue)}`;

  reg('date', [
    {
      ko: '캘린더', en: 'Calendar', hint: 'click',
      desc: '한 달을 7칸씩 펼쳐 놓고 날짜를 눌러 고르는 달력이에요. 요일과 앞뒤 날짜를 함께 보며 골라야 할 때 써요.',
      prompt: '한 달 단위 캘린더를 만들어줘. 맨 위에 "2026년 12월"과 이전·다음 달 화살표, 그 아래 일~토 요일 줄(일요일 빨강, 토요일 파랑), 날짜는 7열 그리드에 칸 높이 36px로 놓아줘. 오늘은 1.5px 파란 테두리 원, 고른 날짜는 꽉 찬 파란 원에 흰 굵은 글씨로 보여주고 150ms 동안 바뀌게 해줘. 달을 넘기면 그리드가 좌우로 12px 미끄러지며 바뀌게 하고, role="grid"와 화살표 키 이동, 각 날짜에 "12월 5일 토요일" 같은 aria-label을 넣어줘.',
      html: `<div class="cl"><div class="hd"><b class="mt"></b><div><button class="pv" aria-label="이전 달">${I.left}</button><button class="nx" aria-label="다음 달">${I.chev}</button></div></div><div class="wd">${WDROW}</div><div class="gd" role="grid"></div></div>`,
      css: CALCSS + `& .cl{width:92%;max-width:240px;${CARD};padding:8px 10px}
        & .hd{display:flex;align-items:center;justify-content:space-between;height:24px;margin-bottom:2px}
        & .hd b{font-size:13px;padding-left:4px}
        & .hd button{width:24px;height:24px;border:0;background:none;padding:5px;color:var(--ink2);border-radius:6px}
        & .hd button:hover{background:var(--bg)}
        & .hd svg{width:100%;height:100%;display:block}
        & .c.on span{background:var(--blue);color:#fff;font-weight:700;box-shadow:none}
        & .gd.sl{animation:%k-sl .3s cubic-bezier(.2,.8,.2,1)}
        & .gd.sr{animation:%k-sr .3s cubic-bezier(.2,.8,.2,1)}
        @keyframes %k-sl{from{opacity:0;transform:translateX(12px)}}
        @keyframes %k-sr{from{opacity:0;transform:translateX(-12px)}}`,
      init(el) {
        const gd = $(el, '.gd'), mt = $(el, '.mt'), t = today0();
        let y = t.getFullYear(), m = t.getMonth(), sel = new Date(t.getFullYear(), t.getMonth(), t.getDate() + 4);
        const render = dir => {
          mt.textContent = y + '년 ' + (m + 1) + '월';
          gd.innerHTML = calCells(y, m);
          $$(gd, '.c').forEach(c => {
            const d = new Date(y, m, +c.dataset.d);
            c.setAttribute('aria-label', (m + 1) + '월 ' + d.getDate() + '일 ' + WD[d.getDay()] + '요일');
            if (sameDay(d, t)) c.classList.add('td');
            if (sameDay(d, sel)) c.classList.add('on');
            c.addEventListener('click', () => { sel = d; $$(gd, '.c').forEach(x => x.classList.toggle('on', x === c)); });
          });
          if (dir) { gd.classList.remove('sl', 'sr'); void gd.offsetWidth; gd.classList.add(dir > 0 ? 'sl' : 'sr'); }
        };
        $(el, '.pv').addEventListener('click', () => { m--; if (m < 0) { m = 11; y--; } render(-1); });
        $(el, '.nx').addEventListener('click', () => { m++; if (m > 11) { m = 0; y++; } render(1); });
        render();
      }
    },
    {
      ko: '휠 피커', en: 'Wheel picker', hint: 'scroll',
      desc: '숫자가 적힌 바퀴를 위아래로 굴려 가운데 값을 고르는 선택기예요. 시간처럼 칸이 여러 개인 값을 모바일에서 고를 때 써요.',
      prompt: '시간을 고르는 휠 피커를 만들어줘. 오전/오후, 시(1~12), 분(00~55, 5분 단위) 세 열을 나란히 두고 각 열은 높이 150px, 항목 높이 30px에 scroll-snap-type: y mandatory로 가운데에 딱 멈추게 해줘. 가운데 줄에는 연회색 선택 띠(모서리 8px)를 깔고, 가운데에서 멀어질수록 글자가 흐려지고 작아지게 해줘. 위아래 끝은 mask-image로 부드럽게 사라지게 하고, 항목을 누르면 그 값으로 부드럽게 스크롤되며 위 요약 "오후 3:30"이 갱신되게 해줘.',
      html: `<div class="w"><div class="out"><span class="ap">오후</span> <b class="tm">3:30</b></div><div class="wh"><div class="band"></div><div class="col" data-c="0"></div><div class="col" data-c="1"></div><div class="col" data-c="2"></div></div></div>`,
      css: `& .w{display:flex;flex-direction:column;align-items:center;gap:8px;width:88%;max-width:220px}
        & .out{font-size:13px;color:var(--ink2);font-weight:600}
        & .out b{font-size:20px;color:var(--blue);font-variant-numeric:tabular-nums}
        & .wh{position:relative;display:flex;gap:2px;width:100%;height:150px;${CARD};padding:0 10px}
        & .band{position:absolute;left:8px;right:8px;top:60px;height:30px;background:var(--bg);border-radius:8px}
        & .col{position:relative;flex:1;overflow-y:auto;scroll-snap-type:y mandatory;scrollbar-width:none;overscroll-behavior:contain;-webkit-mask-image:linear-gradient(transparent,#000 30%,#000 70%,transparent);mask-image:linear-gradient(transparent,#000 30%,#000 70%,transparent)}
        & .col::-webkit-scrollbar{display:none}
        & .sp{height:60px}
        & .it{height:30px;line-height:30px;text-align:center;scroll-snap-align:center;font-size:15px;font-weight:600;color:var(--ink);cursor:pointer;font-variant-numeric:tabular-nums;transition:color .15s}
        & .it.on{color:var(--ink);font-weight:800}`,
      init(el) {
        const D = [['오전', '오후'], Array.from({ length: 12 }, (_, i) => String(i + 1)), Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, '0'))];
        const start = [1, 2, 6];
        const cols = $$(el, '.col'), idx = start.slice();
        const out = () => { $(el, '.ap').textContent = D[0][idx[0]]; $(el, '.tm').textContent = D[1][idx[1]] + ':' + D[2][idx[2]]; };
        cols.forEach((col, c) => {
          col.innerHTML = '<div class="sp"></div>' + D[c].map(v => '<div class="it">' + v + '</div>').join('') + '<div class="sp"></div>';
          const its = $$(col, '.it');
          let raf = 0;
          const paint = () => {
            raf = 0;
            const p = col.scrollTop / 30, k = Math.max(0, Math.min(its.length - 1, Math.round(p)));
            its.forEach((it, j) => { const d = Math.min(2.5, Math.abs(j - p)); it.style.opacity = 1 - d * 0.32; it.style.transform = 'scale(' + (1 - d * 0.08) + ')'; it.classList.toggle('on', j === k); });
            if (idx[c] !== k) { idx[c] = k; out(); }
          };
          col.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(paint); });
          its.forEach((it, j) => it.addEventListener('click', () => col.scrollTo({ top: j * 30, behavior: 'smooth' })));
          col.scrollTop = start[c] * 30;
          paint();
          requestAnimationFrame(() => { col.scrollTop = start[c] * 30; paint(); });
        });
        out();
      }
    },
    {
      ko: '기간 선택', en: 'Date range', hint: 'click',
      desc: '시작일과 종료일을 차례로 눌러 그 사이를 한 덩어리로 칠하는 달력이에요. 여행, 휴가처럼 며칠에 걸친 기간을 고를 때 써요.',
      prompt: '기간을 고르는 레인지 달력을 만들어줘. 첫 번째로 누른 날은 시작일, 두 번째는 종료일이 되고, 두 날짜는 파란 원(지름 28px), 그 사이 날짜들은 연파랑 띠로 이어 칠해줘. 시작일만 고른 상태에서는 마우스가 올라간 날까지 띠가 미리 보이게 하고, 시작일보다 앞을 누르면 시작일을 다시 잡아줘. 위쪽에 "12.3 (목) → 12.8 (화) · 5박"처럼 요약을 보여주고, 세 번째 클릭은 새로 고르기로 처리해줘. 시작·종료 날짜에는 aria-label로 역할을 알려줘.',
      html: `<div class="cl"><div class="hd"><b class="mt"></b><span class="sm">시작일을 골라 주세요</span></div><div class="wd">${WDROW}</div><div class="gd"></div></div>`,
      css: CALCSS + `& .cl{width:92%;max-width:240px;${CARD};padding:8px 10px}
        & .hd{display:flex;align-items:center;justify-content:space-between;height:22px;margin-bottom:2px;padding:0 2px}
        & .hd b{font-size:13px}
        & .sm{font-size:11px;font-weight:700;color:var(--blue)}
        & .c.in{background:var(--blue-soft)}
        & .c.in:hover span{background:none}
        & .c.st span,& .c.en span{background:var(--blue);color:#fff;font-weight:700;box-shadow:none}
        & .c.st.r{background:linear-gradient(90deg,transparent 50%,var(--blue-soft) 50%)}
        & .c.en.r{background:linear-gradient(90deg,var(--blue-soft) 50%,transparent 50%)}`,
      init(el) {
        const gd = $(el, '.gd'), sm = $(el, '.sm'), t = today0(), y = t.getFullYear(), m = t.getMonth();
        $(el, '.mt').textContent = y + '년 ' + (m + 1) + '월';
        gd.innerHTML = calCells(y, m);
        const cells = $$(gd, '.c');
        let s = 0, e = 0;
        const paint = hv => {
          const end = e || (s && hv > s ? hv : 0);
          cells.forEach(c => {
            const d = +c.dataset.d;
            c.classList.toggle('st', d === s);
            c.classList.toggle('en', d === end && end > 0);
            c.classList.toggle('in', end > 0 && d > s && d < end);
            c.classList.toggle('r', end > 0 && (d === s || d === end) && s !== end);
          });
        };
        const lab = d => md2(new Date(y, m, d));
        cells.forEach(c => {
          const d = +c.dataset.d;
          c.addEventListener('click', () => {
            if (!s || e) { s = d; e = 0; sm.textContent = lab(d) + ' → 종료일 선택'; }
            else if (d <= s) { s = d; sm.textContent = lab(d) + ' → 종료일 선택'; }
            else { e = d; sm.textContent = lab(s) + ' → ' + lab(e) + ' · ' + (e - s) + '박'; }
            paint(0);
          });
          c.addEventListener('mouseenter', () => { if (s && !e) paint(d); });
        });
        gd.addEventListener('mouseleave', () => paint(0));
      }
    },
    {
      ko: '빠른 선택 칩', en: 'Quick date chips', hint: 'click',
      desc: '오늘, 내일, 이번 주말처럼 자주 고르는 날짜를 칩으로 꺼내 둔 선택 방식이에요. 달력을 열지 않고 한 번에 고르게 할 때 써요.',
      prompt: '배송일을 고르는 빠른 선택 칩을 만들어줘. "오늘", "내일", "이번 주말", "다른 날짜" 칩을 한 줄로 놓고, 칩은 높이 34px, 모서리 99px, 1px 회색 테두리이고 고르면 파란 배경에 흰 글씨로 바뀌게 해줘. 고른 칩에 따라 아래 카드에 실제 날짜("12월 5일 (토) – 6일 (일)")를 계산해 보여주고, 글자는 200ms 동안 6px 아래에서 올라오게 해줘. "다른 날짜"는 달력을 여는 진입점으로 두고, 칩 묶음은 role="radiogroup"으로 만들어줘.',
      html: `<div class="w"><p class="q">언제 받을까요?</p><div class="chips" role="radiogroup"><button role="radio" aria-checked="false">오늘</button><button role="radio" aria-checked="true" class="on">내일</button><button role="radio" aria-checked="false">이번 주말</button><button role="radio" aria-checked="false" class="cal">${I.cal}다른 날</button></div>
        <div class="cd"><small>도착 예정</small><b class="v"></b></div></div>`,
      css: `& .w{width:92%;max-width:250px;display:flex;flex-direction:column;gap:10px}
        & .q{margin:0;font-size:14px;font-weight:700}
        & .chips{display:flex;flex-wrap:wrap;gap:6px}
        & .chips button{height:32px;padding:0 12px;border-radius:99px;border:1px solid var(--line);background:#fff;font-size:12px;font-weight:600;color:var(--ink2);display:flex;align-items:center;gap:4px;transition:background .2s,color .2s,border-color .2s,transform .15s}
        & .chips button:active{transform:scale(.95)}
        & .chips button svg{width:13px;height:13px}
        & .chips button.on{background:var(--blue);border-color:var(--blue);color:#fff}
        & .cd{${CARD};padding:12px 14px;overflow:hidden}
        & .cd small{display:block;font-size:11px;color:var(--sub)}
        & .v{display:block;font-size:17px;margin-top:2px}
        & .v.up{animation:%k-up .25s cubic-bezier(.2,.8,.2,1)}
        @keyframes %k-up{from{opacity:0;transform:translateY(6px)}}`,
      init(el) {
        const bs = $$(el, '.chips button'), v = $(el, '.v'), t = today0();
        const add = n => new Date(t.getFullYear(), t.getMonth(), t.getDate() + n);
        const txt = i => {
          if (i === 0) return md(t) + ' 오늘';
          if (i === 1) return md(add(1));
          if (i === 2) { const sat = add((6 - t.getDay()) % 7), sun = new Date(sat.getFullYear(), sat.getMonth(), sat.getDate() + 1); return md(sat) + ' – ' + sun.getDate() + '일 (일)'; }
          return '달력에서 골라 주세요';
        };
        const go = i => { bs.forEach((b, j) => { b.classList.toggle('on', j === i); b.setAttribute('aria-checked', j === i); }); v.textContent = txt(i); replay(v, 'up'); };
        bs.forEach((b, i) => b.addEventListener('click', () => go(i)));
        v.textContent = txt(1);
      }
    },
    {
      ko: '시간 슬롯', en: 'Time slots', hint: 'click',
      desc: '예약 가능한 시간을 버튼 칸으로 늘어놓고 하나를 고르는 방식이에요. 마감된 시간은 흐리게 막아 둬서 헛걸음을 줄여요.',
      prompt: '예약 화면에 시간 슬롯 선택을 만들어줘. 30분 간격 시간을 3열 그리드(간격 6px)로 놓고 각 칸은 높이 36px, 모서리 10px, 1px 회색 테두리야. 마감된 칸은 회색 배경에 취소선과 "마감" 표시로 비활성 처리하고 커서는 not-allowed로 해줘. 고른 칸은 파란 테두리와 연파랑 배경으로 150ms 동안 바뀌고, 위쪽 요약에 "12월 3일 (목) 14:00"을 보여줘. 각 칸은 button으로 만들고 마감 칸에는 aria-disabled와 "마감"을 읽어주는 라벨을 넣어줘.',
      html: `<div class="w"><div class="hd"><b class="dt"></b><span class="sm">시간을 골라 주세요</span></div><div class="gd"></div></div>`,
      css: `& .w{width:92%;max-width:250px;${CARD};padding:10px 12px 12px}
        & .hd{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px}
        & .hd b{font-size:13px}
        & .sm{font-size:11px;font-weight:700;color:var(--sub)}
        & .sm.on{color:var(--blue)}
        & .gd{display:grid;grid-template-columns:repeat(3,1fr);gap:5px}
        & .gd button{position:relative;height:28px;border:1px solid var(--line);border-radius:9px;background:#fff;font-size:12px;font-weight:600;color:var(--ink);font-variant-numeric:tabular-nums;transition:background .15s,border-color .15s,color .15s}
        & .gd button:hover:not(.x){border-color:var(--sub2)}
        & .gd button.on{border-color:var(--blue);background:var(--blue-soft);color:var(--blue)}
        & .gd button.x{background:var(--bg);border-color:transparent;color:var(--sub2);text-decoration:line-through;cursor:not-allowed}
        & .gd button.x::after{content:'마감';position:absolute;top:-5px;right:-3px;font-size:8.5px;text-decoration:none;color:#fff;background:var(--sub2);border-radius:4px;padding:0 3px;line-height:12px}`,
      init(el) {
        const t = today0(), d = new Date(t.getFullYear(), t.getMonth(), t.getDate() + 2);
        $(el, '.dt').textContent = md(d);
        const times = ['10:00', '10:30', '11:00', '11:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'];
        const off = [1, 4, 5, 9];
        const gd = $(el, '.gd'), sm = $(el, '.sm');
        gd.innerHTML = times.map((tm, i) => off.indexOf(i) > -1 ? '<button class="x" aria-disabled="true" aria-label="' + tm + ' 마감">' + tm + '</button>' : '<button>' + tm + '</button>').join('');
        const bs = $$(gd, 'button');
        bs.forEach(b => b.addEventListener('click', () => {
          if (b.classList.contains('x')) return;
          bs.forEach(x => x.classList.toggle('on', x === b)); sm.textContent = b.textContent + ' 선택'; sm.classList.add('on');
        }));
      }
    },
    {
      ko: '월 선택', en: 'Month picker', hint: 'click',
      desc: '날짜 대신 연도와 월만 고르는 선택기예요. 월별 주문 내역이나 정기배송 시작 월처럼 "몇 월"만 필요할 때 써요.',
      prompt: '월 단위로 고르는 먼스 피커를 만들어줘. 위에 "2026년"과 이전·다음 해 화살표를 두고, 아래에 1월~12월을 4열×3행 그리드(칸 높이 36px, 모서리 10px, 간격 6px)로 놓아줘. 이번 달은 아래에 4px 파란 점을, 고른 달은 파란 배경에 흰 굵은 글씨를 줘. 해를 넘기면 그리드가 200ms 동안 옆으로 밀리며 바뀌고, 미래 달만 고를 수 있는 모드에서는 지난 달을 흐리게 비활성 처리해줘. 각 칸에 aria-label("2026년 3월")을 넣어줘.',
      html: `<div class="w"><div class="hd"><button class="pv" aria-label="이전 해">${I.left}</button><b class="yr"></b><button class="nx" aria-label="다음 해">${I.chev}</button></div><div class="gd"></div><p class="sm"></p></div>`,
      css: `& .w{width:90%;max-width:240px;${CARD};padding:10px 12px}
        & .hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}
        & .hd b{font-size:14px}
        & .hd button{width:26px;height:26px;border:0;background:none;padding:5px;color:var(--ink2);border-radius:7px}
        & .hd button:hover{background:var(--bg)}
        & .hd svg{width:100%;height:100%;display:block}
        & .gd{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}
        & .gd.sl{animation:%k-sl .25s cubic-bezier(.2,.8,.2,1)}
        & .gd.sr{animation:%k-sr .25s cubic-bezier(.2,.8,.2,1)}
        & .gd button{position:relative;height:32px;border:0;border-radius:10px;background:var(--bg);font-size:12px;font-weight:600;color:var(--ink2);transition:background .15s,color .15s}
        & .gd button:hover{background:#e5e8eb}
        & .gd button.nw::after{content:'';position:absolute;bottom:4px;left:50%;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:var(--blue)}
        & .gd button.on{background:var(--blue);color:#fff;font-weight:700}
        & .gd button.on::after{background:#fff}
        & .sm{margin:8px 0 0;font-size:11px;color:var(--sub);text-align:center}
        & .sm b{color:var(--blue)}
        @keyframes %k-sl{from{opacity:0;transform:translateX(12px)}}
        @keyframes %k-sr{from{opacity:0;transform:translateX(-12px)}}`,
      init(el) {
        const t = new Date(), gd = $(el, '.gd'), yr = $(el, '.yr'), sm = $(el, '.sm');
        let y = t.getFullYear(), sel = [t.getFullYear(), t.getMonth()];
        const render = dir => {
          yr.textContent = y + '년';
          gd.innerHTML = Array.from({ length: 12 }, (_, i) => '<button aria-label="' + y + '년 ' + (i + 1) + '월" class="' + (y === t.getFullYear() && i === t.getMonth() ? 'nw' : '') + (y === sel[0] && i === sel[1] ? ' on' : '') + '">' + (i + 1) + '월</button>').join('');
          $$(gd, 'button').forEach((b, i) => b.addEventListener('click', () => { sel = [y, i]; render(); }));
          sm.innerHTML = '<b>' + sel[0] + '년 ' + (sel[1] + 1) + '월</b> 리포트를 볼게요';
          if (dir) { gd.classList.remove('sl', 'sr'); void gd.offsetWidth; gd.classList.add(dir > 0 ? 'sl' : 'sr'); }
        };
        $(el, '.pv').addEventListener('click', () => { y--; render(-1); });
        $(el, '.nx').addEventListener('click', () => { y++; render(1); });
        render();
      }
    },
    {
      ko: '날짜 입력', en: 'Masked date input', hint: 'type',
      desc: '숫자만 치면 점(.)이 알아서 들어가는 날짜 입력칸이에요. 생년월일처럼 달력으로 한참 넘겨야 하는 먼 날짜를 받을 때 써요.',
      prompt: '생년월일 입력칸에 입력 마스크를 넣어줘. 숫자만 받고 치는 대로 YYYY.MM.DD 형식으로 점이 자동으로 들어가며, 아직 안 친 자리는 회색 "YYYY.MM.DD" 가이드가 그대로 보이게 해줘. 입력칸은 높이 52px, 모서리 12px, 글자 18px tabular-nums로 자리가 흔들리지 않게 해줘. 8자리를 다 치면 실제 있는 날짜인지 검사해 맞으면 아래에 "1995년 3월 14일 화요일"을 초록으로, 틀리면 빨간 테두리와 "없는 날짜예요"를 보여주고, inputmode="numeric"과 autocomplete="bday"를 넣어줘.',
      html: `<div class="w"><label class="lb">생년월일</label><div class="fd"><span class="gh" aria-hidden="true"><span class="t"></span><span class="r">YYYY.MM.DD</span></span><input inputmode="numeric" autocomplete="bday" maxlength="10" aria-label="생년월일 YYYY.MM.DD"></div><p class="hp">숫자만 입력하세요 (예: 19950314)</p></div>`,
      css: `& .w{width:88%;max-width:230px}
        & .lb{display:block;font-size:12px;font-weight:700;color:var(--ink2);margin:0 0 6px 2px}
        & .fd{position:relative;height:50px;background:#fff;border:1.5px solid var(--line);border-radius:12px;transition:border-color .2s,box-shadow .2s}
        & .fd:focus-within{border-color:var(--blue);box-shadow:0 0 0 3px var(--blue-soft)}
        & .gh,& input{position:absolute;inset:0;padding:0 14px;font:inherit;font-size:18px;font-weight:600;letter-spacing:.5px;font-variant-numeric:tabular-nums;line-height:47px;white-space:pre}
        & .gh{color:var(--sub2);pointer-events:none}
        & .gh .t{visibility:hidden}
        & input{width:100%;border:0;outline:0;background:transparent;color:var(--ink);user-select:text;-webkit-user-select:text}
        & .hp{margin:6px 2px 0;font-size:11.5px;color:var(--sub);font-weight:600;transition:color .2s}
        & .ok .hp{color:var(--green)}
        & .er .fd{border-color:var(--red);box-shadow:0 0 0 3px #fde8ea}
        & .er .hp{color:var(--red)}`,
      init(el) {
        const w = $(el, '.w'), inp = $(el, 'input'), gt = $(el, '.gh .t'), gr = $(el, '.gh .r'), hp = $(el, '.hp');
        const MASK = 'YYYY.MM.DD';
        inp.addEventListener('input', () => {
          const d = inp.value.replace(/\D/g, '').slice(0, 8);
          let f = d.slice(0, 4);
          if (d.length > 4) f += '.' + d.slice(4, 6);
          if (d.length > 6) f += '.' + d.slice(6, 8);
          inp.value = f; gt.textContent = f; gr.textContent = MASK.slice(f.length);
          w.classList.remove('ok', 'er');
          if (d.length === 8) {
            const Y = +d.slice(0, 4), M = +d.slice(4, 6), D = +d.slice(6, 8), dt = new Date(Y, M - 1, D);
            if (dt.getFullYear() === Y && dt.getMonth() === M - 1 && dt.getDate() === D && Y > 1900 && dt <= new Date()) {
              w.classList.add('ok'); hp.textContent = Y + '년 ' + M + '월 ' + D + '일 ' + WD[dt.getDay()] + '요일';
            } else { w.classList.add('er'); hp.textContent = '없는 날짜예요. 다시 확인해 주세요'; }
          } else hp.textContent = d.length ? (8 - d.length) + '자리 남았어요' : '숫자만 입력하세요 (예: 19950314)';
        });
      }
    },
    {
      ko: '체크인 체크아웃', en: 'Check-in / Check-out', hint: 'click',
      desc: '숙소처럼 들어가는 날과 나오는 날을 짝으로 고르고 몇 박인지 바로 보여주는 선택기예요. 호텔, 캠핑 예약에 써요.',
      prompt: '숙소 예약용 체크인·체크아웃 선택을 만들어줘. 위에 두 칸짜리 요약 박스(왼쪽 체크인, 오른쪽 체크아웃, 가운데에 "2박" 파란 알약 배지)를 두고, 아래에 오늘부터 2주를 7열 달력으로 보여줘. 첫 클릭은 체크인, 두 번째는 체크아웃이며 그 사이는 연파랑 띠로 칠하고, 지금 고를 차례인 칸은 위 요약 박스에 파란 테두리로 강조해줘. 지난 날짜는 비활성, 체크아웃이 체크인보다 앞이면 체크인을 다시 잡고, 숙박일 수는 aria-live로 읽어줘.',
      html: `<div class="w"><div class="sm"><div class="bx a on"><small>체크인</small><b class="ci">날짜 선택</b></div><span class="nt" aria-live="polite">-</span><div class="bx b"><small>체크아웃</small><b class="co">날짜 선택</b></div></div>
        <div class="cl"><div class="wd">${WDROW}</div><div class="gd"></div></div></div>`,
      css: `& .w{width:92%;max-width:250px;display:flex;flex-direction:column;gap:8px}
        & .sm{position:relative;display:flex;gap:6px}
        & .bx{flex:1;${CARD};padding:7px 10px;border:1.5px solid transparent;transition:border-color .2s}
        & .bx.on{border-color:var(--blue)}
        & .bx small{display:block;font-size:10px;color:var(--sub)}
        & .bx b{font-size:12.5px}
        & .bx.b{text-align:right}
        & .nt{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:10.5px;font-weight:800;color:#fff;background:var(--blue);border-radius:99px;padding:2px 8px;box-shadow:0 0 0 3px #f4f5f7;transition:transform .25s cubic-bezier(.3,1.6,.5,1)}
        & .nt.p{transform:translate(-50%,-50%) scale(1.15)}
        & .cl{${CARD};padding:6px 8px 8px}
        & .wd,& .gd{display:grid;grid-template-columns:repeat(7,1fr);text-align:center}
        & .wd span{font-size:10px;color:var(--sub);height:16px;line-height:16px}
        & .wd .su{color:var(--red)}
        & .wd .sa{color:var(--blue)}
        & .c{height:28px;border:0;background:none;padding:0;font-size:12px;color:var(--ink);cursor:pointer}
        & .c span{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;transition:background .15s}
        & .c:hover:not(:disabled) span{background:var(--bg)}
        & .c:disabled{color:var(--sub2);cursor:not-allowed}
        & .c.in{background:var(--blue-soft)}
        & .c.st span,& .c.en span{background:var(--blue);color:#fff;font-weight:700}
        & .c.st.r{background:linear-gradient(90deg,transparent 50%,var(--blue-soft) 50%)}
        & .c.en.r{background:linear-gradient(90deg,var(--blue-soft) 50%,transparent 50%)}`,
      init(el) {
        const t = today0(), sun = new Date(t.getFullYear(), t.getMonth(), t.getDate() - t.getDay());
        const days = Array.from({ length: 14 }, (_, i) => new Date(sun.getFullYear(), sun.getMonth(), sun.getDate() + i));
        const gd = $(el, '.gd');
        gd.innerHTML = days.map((d, i) => '<button class="c" data-i="' + i + '"' + (d < t ? ' disabled' : '') + '><span>' + d.getDate() + '</span></button>').join('');
        const cells = $$(gd, '.c'), ci = $(el, '.ci'), co = $(el, '.co'), nt = $(el, '.nt'), A = $(el, '.bx.a'), B = $(el, '.bx.b');
        let s = -1, e = -1;
        const paint = () => {
          cells.forEach((c, i) => {
            c.classList.toggle('st', i === s); c.classList.toggle('en', i === e);
            c.classList.toggle('in', e > -1 && i > s && i < e);
            c.classList.toggle('r', e > -1 && (i === s || i === e));
          });
          ci.textContent = s > -1 ? md2(days[s]) : '날짜 선택';
          co.textContent = e > -1 ? md2(days[e]) : '날짜 선택';
          nt.textContent = e > -1 ? (e - s) + '박' : '-';
          if (e > -1) replay(nt, 'p');
          A.classList.toggle('on', s < 0 || e > -1); B.classList.toggle('on', s > -1 && e < 0);
        };
        cells.forEach((c, i) => c.addEventListener('click', () => {
          if (s < 0 || e > -1) { s = i; e = -1; } else if (i <= s) s = i; else e = i;
          paint();
        }));
        paint();
      }
    },
    {
      ko: '반복 설정', en: 'Recurrence', hint: 'click',
      desc: '일정이나 알림이 언제마다 되풀이될지 정하는 설정이에요. 매일인지, 매주 무슨 요일인지 요일 버튼을 눌러 골라요.',
      prompt: '알림 반복 설정 UI를 만들어줘. 위에 "매일 / 매주" 세그먼트를 두고, 아래에 월~일 7개 요일을 32px 원형 토글 버튼으로 한 줄에 놓아줘. "매일"이면 모든 요일이 켜진 채 흐리게 잠기고, "매주"면 요일을 눌러 켜고 끌 수 있게(켜짐: 파란 배경 흰 글씨, 150ms) 해줘. 마지막 하나는 끌 수 없게 막고 살짝 흔들어 알려줘. 맨 아래에 "매주 월·수·금 오전 9시에 알려드려요" 요약을 갱신하고, 요일 버튼에는 aria-pressed를 넣어줘.',
      html: `<div class="w"><div class="sg"><i class="th"></i><button>매일</button><button class="on">매주</button></div>
        <div class="dy"><button aria-pressed="true" class="on">월</button><button aria-pressed="false">화</button><button aria-pressed="true" class="on">수</button><button aria-pressed="false">목</button><button aria-pressed="true" class="on">금</button><button aria-pressed="false" class="sa">토</button><button aria-pressed="false" class="su">일</button></div>
        <p class="sm"></p></div>`,
      css: `& .w{width:92%;max-width:250px;${CARD};padding:12px;display:flex;flex-direction:column;gap:12px}
        & .sg{position:relative;display:flex;background:#eaedf0;border-radius:10px;padding:3px}
        & .th{position:absolute;top:3px;bottom:3px;left:3px;width:calc(50% - 3px);background:#fff;border-radius:8px;box-shadow:0 1px 3px rgba(0,0,0,.1);transform:translateX(100%);transition:transform .3s cubic-bezier(.2,.8,.2,1)}
        & .daily .th{transform:none}
        & .sg button{position:relative;flex:1;height:30px;border:0;background:none;font-size:12.5px;font-weight:600;color:var(--sub);transition:color .2s}
        & .sg button.on{color:var(--ink);font-weight:700}
        & .dy{display:flex;justify-content:space-between}
        & .dy button{width:30px;height:30px;border-radius:50%;border:0;background:var(--bg);font-size:12px;font-weight:700;color:var(--ink2);transition:background .15s,color .15s,opacity .2s,transform .15s}
        & .dy button:active{transform:scale(.9)}
        & .dy button.on{background:var(--blue);color:#fff}
        & .daily .dy button{opacity:.45;pointer-events:none}
        & .dy button.no{animation:%k-shake .35s}
        & .sm{margin:0;font-size:12px;color:var(--ink2);text-align:center;line-height:1.4}
        & .sm b{color:var(--blue)}
        @keyframes %k-shake{25%{transform:translateX(-3px)}75%{transform:translateX(3px)}}`,
      init(el) {
        const w = $(el, '.w'), sg = $$(el, '.sg button'), dy = $$(el, '.dy button'), sm = $(el, '.sm');
        let saved = dy.map(b => b.classList.contains('on'));
        const sum = () => {
          if (w.classList.contains('daily')) { sm.innerHTML = '<b>매일</b> 오전 9시에 알려드려요'; return; }
          const on = dy.filter(b => b.classList.contains('on')).map(b => b.textContent);
          sm.innerHTML = '<b>매주 ' + on.join('·') + '</b> 오전 9시에 알려드려요';
        };
        sg.forEach((b, i) => b.addEventListener('click', () => {
          const daily = i === 0;
          if (daily === w.classList.contains('daily')) return;
          sg.forEach((x, j) => x.classList.toggle('on', j === i));
          if (daily) { saved = dy.map(x => x.classList.contains('on')); dy.forEach(x => { x.classList.add('on'); x.setAttribute('aria-pressed', 'true'); }); }
          else dy.forEach((x, j) => { x.classList.toggle('on', saved[j]); x.setAttribute('aria-pressed', saved[j]); });
          w.classList.toggle('daily', daily); sum();
        }));
        dy.forEach(b => b.addEventListener('click', () => {
          if (b.classList.contains('on') && dy.filter(x => x.classList.contains('on')).length === 1) { replay(b, 'no'); return; }
          const on = b.classList.toggle('on'); b.setAttribute('aria-pressed', on); sum();
        }));
        sum();
      }
    }
  ]);

  /* =========================================================
     5) 평점
     ========================================================= */
  reg('rating', [
    {
      ko: '별점', en: 'Star rating', hint: 'hover',
      desc: '별 다섯 개 중 몇 개를 채우는지로 만족도를 받는 가장 익숙한 평점이에요. 리뷰 작성처럼 빠르게 점수를 받을 때 써요.',
      prompt: '리뷰 작성용 별점 입력을 만들어줘. 32px 별 5개를 4px 간격으로 놓고, 빈 별은 #e5e8eb, 채운 별은 #ffc342야. 마우스를 올리면 그 별까지 미리 채워지고, 누르면 확정되며 누른 별이 300ms cubic-bezier(.3,1.6,.5,1)로 1.3배 튀었다 돌아오게 해줘. 아래에 점수별 문구(1 별로예요 ~ 5 최고예요)를 보여주고, 마우스가 나가면 확정한 값으로 돌아가게 해줘. 전체를 radiogroup으로, 별마다 "5점 만점에 4점" aria-label을 넣어줘.',
      html: `<div class="w"><div class="st" role="radiogroup" aria-label="별점">${[1, 2, 3, 4, 5].map(i => '<button role="radio" aria-checked="false" aria-label="5점 만점에 ' + i + '점">' + STAR + '</button>').join('')}</div><p class="lb">별을 눌러 평가해 주세요</p></div>`,
      css: `& .w{display:flex;flex-direction:column;align-items:center;gap:10px;${CARD};padding:18px 18px 14px}
        & .st{display:flex;gap:4px}
        & .st button{width:34px;height:34px;border:0;background:none;padding:1px;color:#e5e8eb;transition:color .12s,transform .15s}
        & .st button svg{width:100%;height:100%;display:block}
        & .st button.f{color:var(--yellow)}
        & .st button:hover{transform:scale(1.1)}
        & .st button.pop{animation:%k-pop .3s cubic-bezier(.3,1.6,.5,1)}
        & .lb{margin:0;font-size:13px;font-weight:700;color:var(--sub);height:18px}
        & .lb.on{color:var(--ink)}
        @keyframes %k-pop{50%{transform:scale(1.3)}}`,
      init(el) {
        const bs = $$(el, '.st button'), lb = $(el, '.lb');
        const T = ['별로예요', '그저 그래요', '괜찮아요', '좋아요', '최고예요'];
        let v = 0;
        const show = n => { bs.forEach((b, i) => b.classList.toggle('f', i < n)); lb.textContent = n ? T[n - 1] : '별을 눌러 평가해 주세요'; lb.classList.toggle('on', n > 0); };
        bs.forEach((b, i) => {
          b.addEventListener('mouseenter', () => show(i + 1));
          b.addEventListener('click', () => { v = i + 1; bs.forEach((x, j) => x.setAttribute('aria-checked', j === i)); show(v); replay(b, 'pop'); });
        });
        $(el, '.st').addEventListener('mouseleave', () => show(v));
      }
    },
    {
      ko: '반 별점', en: 'Half-star rating', hint: 'hover',
      desc: '별 하나를 왼쪽·오른쪽 반으로 나눠 0.5점 단위로 고르는 별점이에요. 영화, 책 평가처럼 더 세밀한 점수가 필요할 때 써요.',
      prompt: '0.5점 단위 반 별점 입력을 만들어줘. 32px 별 5개를 놓고, 별 위에서 마우스가 왼쪽 절반이면 반 별, 오른쪽 절반이면 온 별까지 미리 채워지게 해줘. 반 별은 회색 별 위에 노란(#ffc342) 별을 50% 너비로 잘라 겹쳐 표현하고, 누르면 확정돼. 오른쪽에 "3.5"처럼 큰 숫자(20px 굵게)를 보여주고, 마우스가 나가면 확정값으로 돌아가게 해줘. 키보드 좌우 화살표로 0.5점씩 바꿀 수 있게 role="slider"와 aria-valuenow를 넣어줘.',
      html: `<div class="w"><div class="st" role="slider" tabindex="0" aria-label="별점" aria-valuemin="0" aria-valuemax="5" aria-valuenow="3.5">${[0, 1, 2, 3, 4].map(() => '<span class="s"><i class="bg">' + STAR + '</i><i class="fg">' + STAR + '</i></span>').join('')}</div><div class="sc"><b class="n">3.5</b><span>/ 5.0</span></div></div>`,
      css: `& .w{display:flex;align-items:center;gap:12px;${CARD};padding:16px 16px}
        & .st{display:flex;gap:2px;outline:none;border-radius:8px}
        & .st:focus-visible{box-shadow:0 0 0 3px var(--blue-soft)}
        & .s{position:relative;width:30px;height:30px;cursor:pointer}
        & .s i{position:absolute;left:0;top:0;height:30px;overflow:hidden}
        & .s svg{width:30px;height:30px;display:block}
        & .bg{width:30px;color:#e5e8eb}
        & .fg{width:0;color:var(--yellow);transition:width .1s}
        & .sc{display:flex;align-items:baseline;gap:3px}
        & .n{font-size:22px;font-variant-numeric:tabular-nums;min-width:32px}
        & .n.pop{animation:%k-pop .3s cubic-bezier(.3,1.6,.5,1)}
        & .sc span{font-size:11px;color:var(--sub)}
        @keyframes %k-pop{50%{transform:scale(1.2)}}`,
      init(el) {
        const ss = $$(el, '.s'), n = $(el, '.n'), st = $(el, '.st');
        let v = 3.5;
        const show = x => { ss.forEach((s, i) => { $(s, '.fg').style.width = (Math.max(0, Math.min(1, x - i)) * 100) + '%'; }); n.textContent = x.toFixed(1); };
        const at = (s, i, e) => { const r = s.getBoundingClientRect(); return i + (e.clientX - r.left < r.width / 2 ? 0.5 : 1); };
        ss.forEach((s, i) => {
          s.addEventListener('mousemove', e => show(at(s, i, e)));
          s.addEventListener('click', e => { v = at(s, i, e); st.setAttribute('aria-valuenow', v); show(v); replay(n, 'pop'); });
        });
        st.addEventListener('mouseleave', () => show(v));
        st.addEventListener('keydown', e => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); v = Math.max(0.5, Math.min(5, v + (e.key === 'ArrowRight' ? 0.5 : -0.5))); st.setAttribute('aria-valuenow', v); show(v); }
        });
        show(v);
      }
    },
    {
      ko: 'NPS', en: 'Net Promoter Score', hint: 'click',
      desc: '친구에게 추천할 가능성을 0~10점으로 묻는 설문 척도예요. 0~6은 비추천, 7~8은 중립, 9~10은 추천으로 묶어 충성도를 재요.',
      prompt: 'NPS 설문 입력을 만들어줘. 질문 "친구에게 추천할 가능성은 얼마나 되나요?" 아래에 0~10 숫자 버튼 11개를 한 줄로 놓고(각 높이 32px, 모서리 6px, 간격 3px), 0~6은 빨강, 7~8은 노랑, 9~10은 초록 계열 연한 배경으로 칠해줘. 누르면 그 버튼만 진한 색에 흰 글씨로 바뀌고 150ms 동안 살짝 커지며, 아래에 "추천 고객이에요" 같은 그룹 이름을 보여줘. 양 끝 아래에 "전혀 아니에요 / 매우 그래요" 라벨을 달고, 버튼 묶음은 radiogroup으로 만들어줘.',
      html: `<div class="w"><p class="q">친구에게 추천할 가능성은?</p><div class="sc" role="radiogroup">${Array.from({ length: 11 }, (_, i) => '<button role="radio" aria-checked="false" class="' + (i <= 6 ? 'r' : i <= 8 ? 'y' : 'g') + '">' + i + '</button>').join('')}</div><div class="ed"><span>전혀 아니에요</span><span>매우 그래요</span></div><p class="rs">점수를 골라 주세요</p></div>`,
      css: `& .w{width:94%;max-width:270px;${CARD};padding:12px 10px}
        & .q{margin:0 0 10px;font-size:13px;font-weight:700;text-align:center}
        & .sc{display:flex;gap:2px}
        & .sc button{flex:1;min-width:0;height:30px;border:0;border-radius:6px;padding:0;font-size:11.5px;font-weight:700;transition:background .15s,color .15s,transform .15s cubic-bezier(.3,1.6,.5,1)}
        & .sc .r{background:#fde8ea;color:#d22030}
        & .sc .y{background:#fff4d6;color:#b07800}
        & .sc .g{background:#ddf5ea;color:#028a54}
        & .sc button:hover{transform:translateY(-2px)}
        & .sc .r.on{background:var(--red);color:#fff;transform:scale(1.12)}
        & .sc .y.on{background:var(--yellow);color:#fff;transform:scale(1.12)}
        & .sc .g.on{background:var(--green);color:#fff;transform:scale(1.12)}
        & .ed{display:flex;justify-content:space-between;font-size:9.5px;color:var(--sub);margin-top:5px}
        & .rs{margin:10px 0 0;font-size:12px;font-weight:700;color:var(--sub);text-align:center}
        & .rs.r{color:var(--red)}
        & .rs.y{color:#d99a00}
        & .rs.g{color:var(--green)}`,
      init(el) {
        const bs = $$(el, '.sc button'), rs = $(el, '.rs');
        bs.forEach((b, i) => b.addEventListener('click', () => {
          bs.forEach((x, j) => { x.classList.toggle('on', j === i); x.setAttribute('aria-checked', j === i); });
          const g = i <= 6 ? 'r' : i <= 8 ? 'y' : 'g';
          rs.className = 'rs ' + g;
          rs.textContent = i + '점 · ' + (g === 'r' ? '비추천 고객이에요 (0–6)' : g === 'y' ? '중립 고객이에요 (7–8)' : '추천 고객이에요 (9–10)');
        }));
      }
    },
    {
      ko: '이모지', en: 'Emoji rating', hint: 'click',
      desc: '숫자 대신 표정 이모지를 골라 기분을 남기는 평점이에요. 점수를 매기기 부담스러운 가벼운 만족도 조사에 써요.',
      prompt: '만족도를 묻는 이모지 평점을 만들어줘. 😠🙁😐🙂😍 다섯 표정을 44px 원형 버튼 안에 28px 크기로 나란히 놓아줘. 마우스를 올리면 그 이모지가 200ms cubic-bezier(.3,1.6,.5,1)로 1.25배 커지며 4px 떠오르고, 고르면 연파랑 원 배경이 깔리고 나머지는 흑백(grayscale)에 50% 투명도로 물러나게 해줘. 아래에 고른 표정의 뜻("아주 좋아요")을 보여주고, 각 버튼에는 이모지 대신 뜻을 읽어주는 aria-label을 넣어줘.',
      html: `<div class="w"><p class="q">오늘 이용은 어땠나요?</p><div class="em">${['😠', '🙁', '😐', '🙂', '😍'].map((e, i) => '<button aria-label="' + ['아주 별로예요', '별로예요', '보통이에요', '좋아요', '아주 좋아요'][i] + '"><span>' + e + '</span></button>').join('')}</div><p class="lb">&nbsp;</p></div>`,
      css: `& .w{display:flex;flex-direction:column;align-items:center;${CARD};padding:14px 12px 10px;width:92%;max-width:250px}
        & .q{margin:0 0 10px;font-size:13px;font-weight:700}
        & .em{display:flex;gap:4px}
        & .em button{width:42px;height:42px;border:0;border-radius:50%;background:none;padding:0;transition:background .2s,filter .25s,opacity .25s}
        & .em span{display:block;font-size:26px;line-height:42px;transition:transform .2s cubic-bezier(.3,1.6,.5,1)}
        & .em button:hover span{transform:translateY(-4px) scale(1.25)}
        & .em.pk button{filter:grayscale(1);opacity:.5}
        & .em.pk button:hover{filter:none;opacity:1}
        & .em.pk button.on{filter:none;opacity:1;background:var(--blue-soft)}
        & .em button.on span{animation:%k-pop .35s cubic-bezier(.3,1.6,.5,1)}
        & .lb{margin:8px 0 0;font-size:13px;font-weight:700;color:var(--blue);height:18px}
        @keyframes %k-pop{40%{transform:scale(1.35)}}`,
      init(el) {
        const em = $(el, '.em'), bs = $$(el, '.em button'), lb = $(el, '.lb');
        bs.forEach(b => b.addEventListener('click', () => { em.classList.add('pk'); bs.forEach(x => x.classList.toggle('on', x === b)); lb.textContent = b.getAttribute('aria-label'); }));
      }
    },
    {
      ko: '좋아요 싫어요', en: 'Thumbs up / down', hint: 'click',
      desc: '엄지 위·아래 두 버튼으로 좋다 싫다만 받는 가장 단순한 평가예요. 도움말이나 AI 답변처럼 빠른 피드백이 필요할 때 써요.',
      prompt: '"이 답변이 도움이 됐나요?" 아래에 좋아요·싫어요 버튼을 만들어줘. 버튼은 높이 36px, 모서리 99px, 엄지 아이콘 18px과 개수를 나란히 두고, 누르면 좋아요는 파란 배경, 싫어요는 진회색 배경에 흰 글씨로 바뀌며 아이콘이 300ms 동안 -15도 기울었다 튀어 돌아오게 해줘. 둘은 하나만 켤 수 있고 다시 누르면 취소되며 개수도 따라 바뀌게 해줘. 한 번 고르면 아래에 "의견 고마워요"를 보여주고, 버튼에는 aria-pressed를 넣어줘.',
      html: `<div class="w"><p class="q">이 답변이 도움이 됐나요?</p><div class="bs"><button class="up" aria-pressed="false" aria-label="도움이 됐어요"><i>${I.up}</i><span>128</span></button><button class="dn" aria-pressed="false" aria-label="도움이 안 됐어요"><i>${I.up}</i><span>12</span></button></div><p class="ty">&nbsp;</p></div>`,
      css: `& .w{display:flex;flex-direction:column;align-items:center;${CARD};padding:16px 18px 10px}
        & .q{margin:0 0 12px;font-size:13px;font-weight:700}
        & .bs{display:flex;gap:8px}
        & .bs button{height:36px;padding:0 14px;border-radius:99px;border:1px solid var(--line);background:#fff;display:flex;align-items:center;gap:6px;font-size:13px;font-weight:700;color:var(--ink2);font-variant-numeric:tabular-nums;transition:background .2s,color .2s,border-color .2s}
        & .bs i{width:18px;height:18px;display:block}
        & .bs svg{width:100%;height:100%;display:block}
        & .dn i{transform:rotate(180deg)}
        & .up.on{background:var(--blue);border-color:var(--blue);color:#fff}
        & .dn.on{background:var(--ink2);border-color:var(--ink2);color:#fff}
        & .up.on i{animation:%k-up .3s cubic-bezier(.3,1.6,.5,1)}
        & .dn.on i{animation:%k-dn .3s cubic-bezier(.3,1.6,.5,1)}
        & .ty{margin:8px 0 0;font-size:11.5px;color:var(--sub);height:16px}
        @keyframes %k-up{40%{transform:rotate(-15deg) scale(1.2)}}
        @keyframes %k-dn{40%{transform:rotate(195deg) scale(1.2)}}`,
      init(el) {
        const up = $(el, '.up'), dn = $(el, '.dn'), ty = $(el, '.ty'), base = [128, 12];
        const set = (b, other, k) => {
          const on = !b.classList.contains('on');
          b.classList.toggle('on', on); other.classList.remove('on');
          [up, dn].forEach((x, j) => { x.setAttribute('aria-pressed', x.classList.contains('on')); $(x, 'span').textContent = base[j] + (x.classList.contains('on') ? 1 : 0); });
          ty.textContent = on ? (k ? '알려줘서 고마워요. 더 나아질게요' : '의견 고마워요!') : ' ';
        };
        up.addEventListener('click', () => set(up, dn, 0));
        dn.addEventListener('click', () => set(dn, up, 1));
      }
    },
    {
      ko: '평점 슬라이더', en: 'Rating slider', hint: 'drag',
      desc: '손잡이를 끌어 0~10 사이 점수를 고르는 평점이에요. 색과 표정이 같이 바뀌어서 숫자 감각이 없어도 고르기 쉬워요.',
      prompt: '0~10점 평점 슬라이더를 만들어줘. 트랙은 높이 8px에 빨강(#f04452)→노랑(#ffc342)→초록(#03b26c) 그라데이션, 손잡이는 26px 흰 원에 2px 흰 테두리와 그림자를 줘. 끄는 동안 위쪽 큰 숫자(32px 굵게)와 표정 이모지, 문구("만족해요")가 실시간으로 바뀌고 숫자 색도 구간 색을 따라가게 해줘. 1점 단위로 딱딱 끊기게 하고, pointer 이벤트로 터치도 지원하며, role="slider"와 aria-valuetext("8점, 만족해요")를 넣어줘.',
      html: `<div class="w"><div class="out"><span class="em">🙂</span><b class="n">7</b><span class="lb">괜찮아요</span></div><div class="tk" role="slider" tabindex="0" aria-label="평점" aria-valuemin="0" aria-valuemax="10" aria-valuenow="7"><i class="rl"></i><i class="th"></i></div><div class="mm"><span>0</span><span>5</span><span>10</span></div></div>`,
      css: `& .w{width:88%;max-width:240px;${CARD};padding:14px 16px 10px}
        & .out{display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:12px}
        & .em{font-size:26px;transition:transform .2s cubic-bezier(.3,1.6,.5,1)}
        & .n{font-size:32px;line-height:1;font-variant-numeric:tabular-nums;min-width:36px;text-align:center;transition:color .2s}
        & .lb{font-size:12px;font-weight:700;color:var(--ink2);min-width:62px}
        & .tk{position:relative;height:30px;cursor:pointer;touch-action:none;outline:none}
        & .rl{position:absolute;left:0;right:0;top:11px;height:8px;border-radius:4px;background:linear-gradient(90deg,#f04452,#ffc342 50%,#03b26c)}
        & .th{position:absolute;top:2px;left:70%;width:26px;height:26px;margin-left:-13px;border-radius:50%;background:#fff;border:2px solid #fff;box-shadow:0 1px 5px rgba(0,0,0,.3);transition:left .08s,transform .2s cubic-bezier(.3,1.6,.5,1)}
        & .dg .th,& .tk:focus-visible .th{transform:scale(1.15)}
        & .mm{display:flex;justify-content:space-between;font-size:10px;color:var(--sub2);margin-top:2px}`,
      init(el) {
        const tk = $(el, '.tk'), th = $(el, '.th'), n = $(el, '.n'), em = $(el, '.em'), lb = $(el, '.lb');
        const E = ['😡', '😠', '😠', '🙁', '🙁', '😐', '😐', '🙂', '😊', '😄', '😍'];
        const L = ['최악이에요', '아주 별로예요', '별로예요', '아쉬워요', '아쉬워요', '보통이에요', '보통이에요', '괜찮아요', '만족해요', '아주 좋아요', '최고예요'];
        let v = 7;
        const set = x => {
          v = Math.max(0, Math.min(10, Math.round(x)));
          th.style.left = (v * 10) + '%'; n.textContent = v; em.textContent = E[v]; lb.textContent = L[v];
          n.style.color = v <= 4 ? 'var(--red)' : v <= 6 ? '#e0a100' : 'var(--green)';
          tk.setAttribute('aria-valuenow', v); tk.setAttribute('aria-valuetext', v + '점, ' + L[v]);
        };
        dragX(tk, r => { tk.classList.add('dg'); set(r * 10); }, () => tk.classList.remove('dg'));
        tk.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); set(v + 1); } if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); set(v - 1); } });
        set(7);
      }
    },
    {
      ko: '평점 요약', en: 'Rating summary', hint: 'hover',
      desc: '평균 점수를 크게 쓰고 옆에 5점~1점이 몇 퍼센트인지 막대로 보여주는 요약이에요. 상품 상세의 리뷰 영역 맨 위에 써요.',
      prompt: '상품 리뷰 영역 위에 평점 요약을 만들어줘. 왼쪽에 평균 "4.7"(36px 굵게), 그 아래 14px 별 5개와 "리뷰 1,284개"(11px 회색)를 두고, 오른쪽에 5점~1점 막대 5줄(높이 6px, 모서리 3px, 회색 트랙 위 노란 채움)과 퍼센트를 놓아줘. 화면에 들어오면 막대가 0에서 제 길이까지 600ms ease-out으로 위에서부터 80ms 간격으로 차오르게 해줘. 막대 줄을 누르면 그 점수 리뷰만 걸러 보이게 하고, 막대에는 "5점 78%" aria-label을 넣어줘.',
      html: `<div class="w"><div class="av"><b>4.7</b><span class="ss">${STAR.repeat(5)}</span><small>리뷰 1,284개</small></div><div class="bars">${[[5, 78], [4, 14], [3, 5], [2, 2], [1, 1]].map(r => '<div class="br" aria-label="' + r[0] + '점 ' + r[1] + '%"><span>' + r[0] + '</span><i><em style="width:' + r[1] + '%"></em></i><small>' + r[1] + '%</small></div>').join('')}</div></div>`,
      css: `& .w{display:flex;align-items:center;gap:14px;width:94%;max-width:270px;${CARD};padding:16px 14px}
        & .av{display:flex;flex-direction:column;align-items:center;flex:none}
        & .av b{font-size:36px;line-height:1;letter-spacing:-1px}
        & .ss{display:flex;gap:1px;color:var(--yellow);margin:5px 0 3px}
        & .ss svg{width:12px;height:12px}
        & .av small{font-size:10px;color:var(--sub)}
        & .bars{flex:1;display:flex;flex-direction:column;gap:5px;min-width:0}
        & .br{display:flex;align-items:center;gap:6px;font-size:10.5px;color:var(--ink2);border-radius:5px;cursor:pointer;transition:opacity .2s}
        & .br span{width:8px;font-weight:700}
        & .br i{flex:1;height:6px;border-radius:3px;background:var(--bg);overflow:hidden}
        & .br em{display:block;height:100%;border-radius:3px;background:var(--yellow);transform-origin:left}
        & .br small{width:26px;text-align:right;color:var(--sub);font-variant-numeric:tabular-nums}
        & .bars:hover .br{opacity:.45}
        & .bars .br:hover{opacity:1}
        &.hov .br em{animation:%k-grow .6s cubic-bezier(.2,.8,.2,1) both}
        &.hov .br:nth-child(2) em{animation-delay:.08s}
        &.hov .br:nth-child(3) em{animation-delay:.16s}
        &.hov .br:nth-child(4) em{animation-delay:.24s}
        &.hov .br:nth-child(5) em{animation-delay:.32s}
        @keyframes %k-grow{from{transform:scaleX(0)}}`
    },
    {
      ko: '평가 태그', en: 'Review tags', hint: 'click',
      desc: '좋았던 점을 미리 준비된 짧은 문구 칩으로 골라 남기는 평가예요. 글을 쓰기 귀찮은 사용자에게도 구체적인 의견을 받을 때 써요.',
      prompt: '리뷰 작성 화면에 평가 태그 선택을 만들어줘. "어떤 점이 좋았나요? (최대 3개)" 아래에 "맛있어요", "양이 많아요" 같은 칩 6개를 줄바꿈되게 놓고, 칩은 높이 32px, 모서리 99px, 1px 회색 테두리야. 고르면 연파랑 배경, 파란 테두리와 글자, 앞에 체크 아이콘이 붙고, 오른쪽 위 카운터 "2/3"이 갱신돼. 3개를 넘게 고르려 하면 그 칩이 좌우로 흔들리고 카운터가 빨개지게 해줘. 칩마다 aria-pressed를 넣어줘.',
      html: `<div class="w"><div class="hd"><b>어떤 점이 좋았나요?</b><span class="ct">0/3</span></div><div class="tg">${['맛있어요', '양이 많아요', '친절해요', '빨리 와요', '포장이 깔끔해요', '가성비 좋아요'].map(t => '<button aria-pressed="false"><i>' + I.check + '</i>' + t + '</button>').join('')}</div></div>`,
      css: `& .w{width:92%;max-width:256px;${CARD};padding:12px}
        & .hd{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px}
        & .hd b{font-size:13px}
        & .ct{font-size:11.5px;font-weight:700;color:var(--blue);font-variant-numeric:tabular-nums;transition:color .2s}
        & .ct.mx{color:var(--red)}
        & .tg{display:flex;flex-wrap:wrap;gap:6px}
        & .tg button{height:30px;padding:0 11px;border-radius:99px;border:1px solid var(--line);background:#fff;font-size:12px;font-weight:600;color:var(--ink2);display:flex;align-items:center;transition:all .2s}
        & .tg i{width:0;height:12px;overflow:hidden;opacity:0;transition:width .2s cubic-bezier(.2,.8,.2,1),opacity .2s,margin .2s}
        & .tg i svg{width:12px;height:12px;display:block;stroke-width:2.8}
        & .tg button.on{background:var(--blue-soft);border-color:var(--blue);color:var(--blue)}
        & .tg button.on i{width:12px;margin-right:4px;opacity:1}
        & .tg button.no{animation:%k-shake .35s}
        @keyframes %k-shake{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}`,
      init(el) {
        const bs = $$(el, '.tg button'), ct = $(el, '.ct');
        bs.forEach(b => b.addEventListener('click', () => {
          const n = bs.filter(x => x.classList.contains('on')).length;
          if (!b.classList.contains('on') && n >= 3) { replay(b, 'no'); ct.classList.add('mx'); return; }
          const on = b.classList.toggle('on'); b.setAttribute('aria-pressed', on);
          const k = n + (on ? 1 : -1); ct.textContent = k + '/3'; ct.classList.toggle('mx', k >= 3);
        }));
      }
    },
    {
      ko: '평점 배지', en: 'Rating badge', hint: 'hover',
      desc: '목록이나 썸네일 위에 점수를 작게 붙여 두는 표시예요. 고르기 전에 평판을 한눈에 비교할 수 있게 할 때 써요.',
      prompt: '상품 목록에 쓸 평점 배지 세 가지를 만들어줘. ①알약형: 노란 별 12px + "4.8" 굵게 + "(1,203)" 회색, 높이 22px ②점수 상자형: 28px 초록 정사각(모서리 8px 위 왼쪽만 뾰족) 안에 "9.2" 흰 굵은 글씨와 옆에 "최고예요 · 리뷰 812" ③썸네일 오른쪽 아래에 반투명 검정 위 흰 "★ 4.5" 오버레이. 배지에 마우스를 올리면 위쪽에 "평균 4.8점 · 리뷰 1,203개 기준" 툴팁을 150ms 동안 띄우고, 배지에는 aria-label로 점수를 문장으로 읽어줘.',
      html: `<div class="w">
        <div class="rw"><span class="b1" aria-label="평점 4.8점, 리뷰 1,203개" data-t="평균 4.8점 · 리뷰 1,203개 기준"><i>${STAR}</i><b>4.8</b><em>(1,203)</em></span><span class="nm">알약형</span></div>
        <div class="rw"><span class="b2" aria-label="평점 10점 만점에 9.2점" data-t="10점 만점 · 최근 1년 리뷰 812개"><b>9.2</b></span><span class="tx"><b>최고예요</b><small>리뷰 812</small></span><span class="nm">점수 상자형</span></div>
        <div class="rw"><span class="th" data-t="평균 4.5점 · 리뷰 356개 기준"><span class="b3" aria-label="평점 4.5점"><i>${STAR}</i>4.5</span></span><span class="nm">썸네일 오버레이</span></div></div>`,
      css: `& .w{width:90%;max-width:240px;display:flex;flex-direction:column;gap:10px}
        & .rw{display:flex;align-items:center;gap:8px;${CARD};padding:8px 10px;height:48px}
        & .nm{margin-left:auto;font-size:10px;color:var(--sub)}
        & [data-t]{position:relative;cursor:default;transition:transform .2s cubic-bezier(.3,1.6,.5,1)}
        & [data-t]:hover{transform:scale(1.06)}
        & [data-t]::after{content:attr(data-t);position:absolute;bottom:calc(100% + 6px);left:0;background:var(--ink);color:#fff;font-size:10px;font-weight:500;padding:4px 7px;border-radius:6px;white-space:nowrap;opacity:0;transform:translateY(3px);pointer-events:none;transition:opacity .15s,transform .15s;z-index:2}
        & [data-t]:hover::after{opacity:1;transform:none}
        & .b1{display:inline-flex;align-items:center;gap:3px;height:22px;padding:0 8px;border-radius:99px;background:#fff8e6;font-size:12px}
        & .b1 i,& .b3 i{width:12px;height:12px;color:var(--yellow);display:block}
        & .b1 svg,& .b3 svg{width:100%;height:100%;display:block}
        & .b1 em{font-style:normal;color:var(--sub);font-size:11px}
        & .b2{display:grid;place-items:center;width:30px;height:30px;border-radius:8px 8px 8px 2px;background:var(--green);color:#fff;font-size:12.5px}
        & .tx{display:flex;flex-direction:column}
        & .tx b{font-size:12px}
        & .tx small{font-size:10px;color:var(--sub)}
        & .th{width:56px;height:36px;border-radius:8px;background:linear-gradient(135deg,#ffd59c,#ff7a45)}
        & .b3{position:absolute;right:3px;bottom:3px;display:flex;align-items:center;gap:2px;font-size:10px;font-weight:700;color:#fff;background:rgba(0,0,0,.55);border-radius:5px;padding:1px 4px}
        & .b3 i{width:9px;height:9px}`
    }
  ]);

  /* =========================================================
     6) 헷갈리는 UI (짝 비교)
     ========================================================= */
  const PAIR = `& .pr{display:flex;gap:8px;width:95%;max-width:310px;align-items:stretch}
    & .sd{flex:1;min-width:0;background:#fff;border-radius:14px;box-shadow:0 4px 16px rgba(0,0,0,.06);padding:10px;display:flex;flex-direction:column;gap:7px}
    & .lb{margin:0;font-size:12px;font-weight:800;color:var(--ink)}
    & .lb em{display:block;font-style:normal;font-size:10px;font-weight:600;color:var(--blue);margin-top:1px}
    & .sd.b .lb em{color:var(--violet)}`;

  reg('confusing', [
    {
      ko: '라디오와 체크박스', en: 'Radio vs Checkbox', hint: 'click',
      desc: '동그라미 라디오는 보기 중 딱 하나, 네모 체크박스는 여러 개를 골라요. "하나만 골라야 하나?"를 먼저 따져서 정해요.',
      prompt: '옵션 선택 화면에 라디오와 체크박스를 용도에 맞게 나눠 써줘. 사이즈(S/M/L)처럼 하나만 고르는 곳은 20px 원형 라디오로, 토핑처럼 여러 개를 고르는 곳은 20px 모서리 6px 체크박스로 만들어줘. 라디오는 고르면 안쪽 10px 점이 200ms 동안 튀어나오고, 체크박스는 파란 배경에 흰 체크가 그려지게 해줘. 진짜 input(type="radio"는 같은 name, type="checkbox")과 label을 쓰고, 각 묶음은 fieldset/legend로 제목을 달아줘.',
      html: `<div class="pr"><div class="sd"><p class="lb">라디오<em>하나만 골라요</em></p>
        <label class="o"><input type="radio" value="S"><i class="rd"></i>S 사이즈</label><label class="o"><input type="radio" value="M" checked><i class="rd"></i>M 사이즈</label><label class="o"><input type="radio" value="L"><i class="rd"></i>L 사이즈</label></div>
        <div class="sd b"><p class="lb">체크박스<em>여러 개 골라요</em></p>
        <label class="o"><input type="checkbox" checked><i class="cb">${I.check}</i>치즈</label><label class="o"><input type="checkbox"><i class="cb">${I.check}</i>베이컨</label><label class="o"><input type="checkbox" checked><i class="cb">${I.check}</i>할라피뇨</label></div></div>`,
      css: PAIR + `& .o{position:relative;display:flex;align-items:center;gap:7px;height:28px;font-size:12px;font-weight:600;cursor:pointer}
        & .o input{position:absolute;opacity:0;width:0;height:0}
        & .rd{width:18px;height:18px;border-radius:50%;border:1.5px solid var(--sub2);display:grid;place-items:center;flex:none;transition:border-color .2s}
        & .rd::after{content:'';width:9px;height:9px;border-radius:50%;background:var(--blue);transform:scale(0);transition:transform .2s cubic-bezier(.3,1.6,.5,1)}
        & input:checked+.rd{border-color:var(--blue)}
        & input:checked+.rd::after{transform:scale(1)}
        & .cb{width:18px;height:18px;border-radius:5px;border:1.5px solid var(--sub2);color:#fff;padding:1px;flex:none;transition:background .2s,border-color .2s}
        & .cb svg{width:100%;height:100%;display:block;stroke-width:3;transform:scale(0);transition:transform .2s cubic-bezier(.3,1.6,.5,1)}
        & input:checked+.cb{background:var(--violet);border-color:var(--violet)}
        & input:checked+.cb svg{transform:scale(1)}
        & input:focus-visible+i{box-shadow:0 0 0 3px var(--blue-soft)}`,
      init(el) {
        const nm = 'p' + Math.random().toString(36).slice(2, 8);
        $$(el, 'input[type=radio]').forEach(i => { i.name = nm; });
      }
    },
    {
      ko: '칩과 태그', en: 'Chip vs Tag', hint: 'click',
      desc: '칩은 눌러서 고르거나 지울 수 있는 버튼이고, 태그는 상태나 분류를 알려주는 붙박이 라벨이에요. 눌러서 뭔가 바뀌면 칩, 읽기만 하면 태그예요.',
      prompt: '검색 필터 영역에는 칩을, 상품 카드에는 태그를 구분해서 만들어줘. 칩은 높이 30px, 모서리 99px, 흰 배경과 1px 테두리이고 누르면 파랑으로 선택되며, 오른쪽 14px × 버튼으로 지울 수 있고 지울 때 200ms 동안 작아지며 사라지게 해줘. 태그는 높이 20px, 모서리 6px, 11px 굵은 글씨에 의미별 색(신상 파랑, 베스트 보라, 품절임박 빨강)의 연한 배경으로, 클릭 반응과 커서 변화 없이 고정 라벨로 둬줘. 칩은 button과 aria-pressed, 태그는 span으로 만들어줘.',
      html: `<div class="pr"><div class="sd"><p class="lb">칩<em>누르고 지울 수 있어요</em></p><div class="chips"></div><button class="rs">↺ 되돌리기</button></div>
        <div class="sd b"><p class="lb">태그<em>붙어 있는 라벨이에요</em></p><div class="pd"><i class="im"></i><div class="tags"><span class="t1">신상</span><span class="t2">베스트</span><span class="t3">품절임박</span></div><b>겨울 니트</b></div></div></div>`,
      css: PAIR + `& .chips{display:flex;flex-wrap:wrap;gap:5px}
        & .ch{display:inline-flex;align-items:center;gap:2px;height:28px;padding:0 4px 0 10px;border-radius:99px;border:1px solid var(--line);background:#fff;font-size:11.5px;font-weight:600;color:var(--ink2);cursor:pointer;transition:background .2s,color .2s,border-color .2s,transform .2s,opacity .2s}
        & .ch.on{background:var(--blue);border-color:var(--blue);color:#fff}
        & .ch.out{transform:scale(.6);opacity:0}
        & .ch .x{width:18px;height:18px;border:0;border-radius:50%;background:none;padding:3px;color:inherit;opacity:.6}
        & .ch .x:hover{opacity:1;background:rgba(0,0,0,.08)}
        & .ch .x svg{width:100%;height:100%;display:block}
        & .rs{align-self:flex-start;border:0;background:none;font-size:10.5px;color:var(--sub);padding:0;margin-top:auto;opacity:0;pointer-events:none;transition:opacity .2s}
        & .rs.on{opacity:1;pointer-events:auto}
        & .pd{display:flex;flex-direction:column;gap:5px;cursor:default}
        & .im{height:48px;border-radius:8px;background:linear-gradient(135deg,#ddd3ff,#9b86ff)}
        & .tags{display:flex;flex-wrap:wrap;gap:3px}
        & .tags span{height:18px;line-height:18px;padding:0 5px;border-radius:5px;font-size:10px;font-weight:700}
        & .t1{background:var(--blue-soft);color:var(--blue)}
        & .t2{background:var(--violet-soft);color:var(--violet)}
        & .t3{background:#fde8ea;color:var(--red)}
        & .pd b{font-size:12px}`,
      init(el) {
        const box = $(el, '.chips'), rs = $(el, '.rs');
        const render = () => {
          box.innerHTML = ['서울', '부산', '제주'].map((t, i) => '<span class="ch' + (i === 0 ? ' on' : '') + '" role="button" tabindex="0" aria-pressed="' + (i === 0) + '">' + t + '<button class="x" aria-label="' + t + ' 지우기">' + I.x + '</button></span>').join('');
          rs.classList.remove('on');
          $$(box, '.ch').forEach(c => {
            c.addEventListener('click', () => { const on = c.classList.toggle('on'); c.setAttribute('aria-pressed', on); });
            $(c, '.x').addEventListener('click', e => { e.stopPropagation(); c.classList.add('out'); rs.classList.add('on'); UX.after(() => c.remove(), 200); });
          });
        };
        rs.addEventListener('click', render);
        render();
      }
    },
    {
      ko: '탭과 세그먼트', en: 'Tabs vs Segmented control', hint: 'click',
      desc: '탭은 아예 다른 내용 화면을 바꿔 보여주고, 세그먼트는 같은 내용을 보는 방식만 바꿔요. 아래 내용이 통째로 바뀌면 탭, 숫자나 기간만 바뀌면 세그먼트예요.',
      prompt: '상품 상세에는 탭을, 통계 카드에는 세그먼트 컨트롤을 구분해서 써줘. 탭은 "상품정보 / 리뷰 / 문의"를 글자로 나열하고 선택된 탭 아래 2px 파란 밑줄이 250ms 동안 미끄러지며, 아래 패널 내용이 통째로 바뀌게 해줘(role="tablist", "tab", "tabpanel"). 세그먼트는 연회색 트랙 안 흰 썸이 움직이는 "일 / 주 / 월" 버튼 묶음이고, 아래 같은 카드의 숫자만 바뀌게 해줘(role="radiogroup"). 두 컴포넌트 모두 좌우 화살표 키로 이동되게 해줘.',
      html: `<div class="pr"><div class="sd"><p class="lb">탭<em>다른 내용으로 바뀌어요</em></p><div class="tabs" role="tablist"><button role="tab" class="on">정보</button><button role="tab">리뷰</button><i class="ul"></i></div><div class="pn" role="tabpanel"></div></div>
        <div class="sd b"><p class="lb">세그먼트<em>같은 내용, 다른 보기</em></p><div class="sg"><i class="th"></i><button class="on">일</button><button>주</button><button>월</button></div><div class="st"><small class="k">오늘 주문</small><b class="n">128</b></div></div></div>`,
      css: PAIR + `& .tabs{position:relative;display:flex;border-bottom:1px solid var(--line)}
        & .tabs button{flex:1;height:28px;border:0;background:none;font-size:12px;font-weight:700;color:var(--sub);transition:color .2s}
        & .tabs button.on{color:var(--ink)}
        & .ul{position:absolute;left:0;bottom:-1px;width:50%;height:2px;background:var(--blue);transition:transform .25s cubic-bezier(.2,.8,.2,1)}
        & .pn{min-height:62px;font-size:11px;color:var(--ink2);line-height:1.5}
        & .pn.up{animation:%k-up .25s cubic-bezier(.2,.8,.2,1)}
        & .pn .ln{height:6px;border-radius:3px;background:var(--bg);margin:5px 0}
        & .pn .rv{display:flex;gap:5px;align-items:center;margin-bottom:4px}
        & .pn .rv i{width:16px;height:16px;border-radius:50%;background:var(--violet-soft);flex:none}
        & .pn .rv span{color:#f5a400;font-weight:700}
        & .sg{position:relative;display:flex;background:#eaedf0;border-radius:9px;padding:2px}
        & .th{position:absolute;top:2px;bottom:2px;left:2px;width:calc((100% - 4px)/3);background:#fff;border-radius:7px;box-shadow:0 1px 3px rgba(0,0,0,.1);transition:transform .3s cubic-bezier(.2,.8,.2,1)}
        & .sg button{position:relative;flex:1;height:26px;border:0;background:none;font-size:11.5px;font-weight:700;color:var(--sub);transition:color .2s}
        & .sg button.on{color:var(--ink)}
        & .st{padding:6px 2px}
        & .st small{display:block;font-size:10px;color:var(--sub)}
        & .st b{font-size:20px;font-variant-numeric:tabular-nums}
        & .st.up b{animation:%k-up .25s cubic-bezier(.2,.8,.2,1)}
        @keyframes %k-up{from{opacity:0;transform:translateY(5px)}}`,
      init(el) {
        const P = ['<b>니트 가디건</b><div class="ln" style="width:90%"></div><div class="ln" style="width:70%"></div><div class="ln" style="width:80%"></div>', '<div class="rv"><i></i><span>★★★★★</span></div><div class="rv"><i></i><span>★★★★☆</span></div><div class="rv"><i></i><span>★★★★★</span></div>'];
        const tb = $$(el, '.tabs button'), pn = $(el, '.pn'), ul = $(el, '.ul');
        const goT = i => { tb.forEach((b, j) => { b.classList.toggle('on', j === i); b.setAttribute('aria-selected', j === i); }); ul.style.transform = 'translateX(' + (i * 100) + '%)'; pn.innerHTML = P[i]; replay(pn, 'up'); };
        tb.forEach((b, i) => b.addEventListener('click', () => goT(i)));
        goT(0);
        const D = [['오늘 주문', '128'], ['이번 주', '842'], ['이번 달', '3,615']];
        const sb = $$(el, '.sg button'), th = $(el, '.th'), st = $(el, '.st');
        sb.forEach((b, i) => b.addEventListener('click', () => { sb.forEach((x, j) => x.classList.toggle('on', j === i)); th.style.transform = 'translateX(' + (i * 100) + '%)'; $(st, '.k').textContent = D[i][0]; $(st, '.n').textContent = D[i][1]; replay(st, 'up'); }));
      }
    },
    {
      ko: '스테퍼와 슬라이더', en: 'Stepper vs Slider', hint: 'click',
      desc: '스테퍼는 정확한 숫자를 하나씩 맞추고, 슬라이더는 넓은 범위에서 대략적인 양을 빠르게 골라요. 인원·수량은 스테퍼, 음량·가격대는 슬라이더예요.',
      prompt: '예약 화면에서 인원 수는 스테퍼로, 예산은 슬라이더로 구분해서 만들어줘. 스테퍼는 32px 빼기·더하기 버튼 사이에 숫자(16px 굵게)를 두고 최소 1명, 최대 8명이며 끝에서는 버튼을 흐리게 비활성 처리해줘. 슬라이더는 높이 6px 트랙과 20px 손잡이로 0~100 사이를 끌어서 고르고, 끄는 동안 값이 실시간으로 바뀌게 해줘. 정확한 값이 중요한 곳(10단계 이하)엔 스테퍼, 범위가 넓고 대략이면 되는 곳엔 슬라이더를 쓰고, 둘 다 키보드로 조작되게 해줘.',
      html: `<div class="pr"><div class="sd"><p class="lb">스테퍼<em>정확한 숫자</em></p><span class="k">인원</span><div class="sp"><button class="mi" aria-label="빼기">${I.minus}</button><b class="n">2</b><button class="pl" aria-label="더하기">${I.plus}</button></div><small class="ft">1~8명, 한 명씩</small></div>
        <div class="sd b"><p class="lb">슬라이더<em>대략적인 양</em></p><span class="k">밝기 <b class="v">60</b>%</span><div class="tk" role="slider" tabindex="0" aria-label="밝기" aria-valuemin="0" aria-valuemax="100" aria-valuenow="60"><i class="rl"></i><i class="fl"></i><i class="th"></i></div><small class="ft">끌어서 대충 맞춰요</small></div></div>`,
      css: PAIR + `& .k{font-size:11px;color:var(--sub);font-weight:600;margin-top:4px}
        & .k b{color:var(--violet);font-size:14px}
        & .sp{display:flex;align-items:center;justify-content:space-between;border:1px solid var(--line);border-radius:10px;padding:2px}
        & .sp button{width:28px;height:28px;border:0;border-radius:8px;background:none;padding:7px;color:var(--ink);transition:background .15s,opacity .15s}
        & .sp button:hover:not(:disabled){background:var(--bg)}
        & .sp button:disabled{opacity:.25;cursor:not-allowed}
        & .sp svg{width:100%;height:100%;display:block}
        & .n{font-size:16px;font-variant-numeric:tabular-nums}
        & .n.bu{animation:%k-bump .2s cubic-bezier(.3,1.6,.5,1)}
        & .ft{font-size:10px;color:var(--sub2);margin-top:auto}
        & .tk{position:relative;height:32px;cursor:pointer;touch-action:none;outline:none}
        & .rl,& .fl{position:absolute;left:0;top:13px;height:6px;border-radius:3px}
        & .rl{right:0;background:var(--line)}
        & .fl{width:60%;background:var(--violet)}
        & .th{position:absolute;top:6px;left:60%;width:20px;height:20px;margin-left:-10px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.25);transition:box-shadow .2s}
        & .dg .th,& .tk:focus-visible .th{box-shadow:0 1px 4px rgba(0,0,0,.25),0 0 0 6px rgba(124,92,255,.18)}
        @keyframes %k-bump{50%{transform:translateY(-3px)}}`,
      init(el) {
        let q = 2, v = 60;
        const n = $(el, '.n'), mi = $(el, '.mi'), pl = $(el, '.pl');
        const setQ = k => { q = Math.max(1, Math.min(8, k)); n.textContent = q; replay(n, 'bu'); mi.disabled = q <= 1; pl.disabled = q >= 8; };
        mi.addEventListener('click', () => setQ(q - 1)); pl.addEventListener('click', () => setQ(q + 1));
        const tk = $(el, '.tk'), fl = $(el, '.fl'), th = $(el, '.th'), vv = $(el, '.v');
        const setV = x => { v = Math.max(0, Math.min(100, Math.round(x))); fl.style.width = v + '%'; th.style.left = v + '%'; vv.textContent = v; tk.setAttribute('aria-valuenow', v); };
        dragX(tk, r => { tk.classList.add('dg'); setV(r * 100); }, () => tk.classList.remove('dg'));
        tk.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); setV(v + 5); } if (e.key === 'ArrowLeft') { e.preventDefault(); setV(v - 5); } });
      }
    },
    {
      ko: '셸과 카드', en: 'Shell vs Card', hint: 'click',
      desc: '셸은 상단바·하단 탭처럼 화면이 바뀌어도 남는 앱의 틀, 카드는 그 안에 놓이는 내용 한 덩어리예요. 고정된 뼈대면 셸, 반복되는 내용이면 카드예요.',
      prompt: '앱 셸과 그 안의 콘텐츠 카드를 구분해서 만들어줘. 셸은 높이 56px 상단바(제목 17px 굵게)와 높이 64px 하단 탭바(아이콘 24px + 라벨 11px 3개)로 이루어지고, 탭을 눌러도 셸은 그대로 있고 가운데 콘텐츠 영역만 200ms 페이드로 바뀌게 해줘. 카드는 흰 배경, 모서리 14px, 옅은 그림자에 썸네일·제목·가격을 담고, 마우스를 올리면 3px 떠오르게 해줘. 셸은 header/nav/main 태그로 나누고, 콘텐츠 영역만 스크롤되게 해줘.',
      html: `<div class="pr"><div class="sd"><p class="lb">셸<em>안 바뀌는 앱의 틀</em></p><div class="sh"><header class="tb">홈</header><main class="bd"></main><nav class="nv"><button class="on" aria-label="홈">${I.home}</button><button aria-label="검색">${I.search}</button><button aria-label="내 정보">${I.user}</button></nav></div></div>
        <div class="sd b"><p class="lb">카드<em>내용 한 덩어리</em></p><div class="cd"><i class="im">🧣</i><b>목도리</b><span>29,000원</span><button class="hr" aria-label="찜하기">${I.heart}</button></div></div></div>`,
      css: PAIR + `& .sh{flex:1;display:flex;flex-direction:column;border:1.5px solid var(--line);border-radius:10px;overflow:hidden;min-height:112px}
        & .tb{height:24px;line-height:24px;padding:0 8px;font-size:11px;font-weight:800;border-bottom:1px solid var(--line);background:#fff;transition:background .3s}
        & .nv{display:flex;height:26px;border-top:1px solid var(--line);background:#fff;transition:background .3s}
        &.hov .tb,&.hov .nv{background:var(--blue-soft)}
        & .nv button{flex:1;border:0;background:none;padding:5px;color:var(--sub2)}
        & .nv button.on{color:var(--blue)}
        & .nv svg{width:100%;height:100%;display:block}
        & .bd{flex:1;padding:6px;display:flex;flex-direction:column;gap:4px;background:var(--bg)}
        & .bd.up{animation:%k-fd .2s ease-out}
        & .bd i{display:block;height:10px;border-radius:4px;background:#fff}
        & .cd{position:relative;display:flex;flex-direction:column;gap:2px;border-radius:12px;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.08);padding:6px;cursor:pointer;transition:transform .25s cubic-bezier(.2,.8,.2,1),box-shadow .25s}
        & .cd:hover{transform:translateY(-3px);box-shadow:0 10px 20px rgba(0,0,0,.12)}
        & .im{height:56px;border-radius:8px;background:linear-gradient(135deg,#ddd3ff,#9b86ff);display:grid;place-items:center;font-style:normal;font-size:20px;margin-bottom:2px}
        & .cd b{font-size:12px}
        & .cd span{font-size:11px;font-weight:700;color:var(--violet)}
        & .hr{position:absolute;right:9px;top:9px;width:22px;height:22px;border:0;border-radius:50%;background:rgba(255,255,255,.9);padding:4px;color:var(--sub)}
        & .hr svg{width:100%;height:100%;display:block}
        & .hr.on{color:var(--red)}
        & .hr.on svg{fill:var(--red)}
        @keyframes %k-fd{from{opacity:0}}`,
      init(el) {
        const T = ['홈', '검색', '내 정보'];
        const W = [[90, 70, 80, 60], [100, 40, 40, 40], [50, 85, 85, 30]];
        const nb = $$(el, '.nv button'), tb = $(el, '.tb'), bd = $(el, '.bd');
        const go = i => { nb.forEach((b, j) => b.classList.toggle('on', j === i)); tb.textContent = T[i]; bd.innerHTML = W[i].map(w => '<i style="width:' + w + '%"></i>').join(''); replay(bd, 'up'); };
        nb.forEach((b, i) => b.addEventListener('click', () => go(i)));
        go(0);
        const hr = $(el, '.hr');
        hr.addEventListener('click', e => { e.stopPropagation(); hr.classList.toggle('on'); });
      }
    },
    {
      ko: '텍스트와 아이콘 버튼', en: 'Text button vs Icon button', hint: 'hover',
      desc: '텍스트 버튼은 할 일을 글자로 분명히 말하고, 아이콘 버튼은 자리를 아껴요. 중요하거나 낯선 행동은 텍스트, 하트·공유처럼 익숙한 건 아이콘이에요.',
      prompt: '글쓰기 화면 아래에는 텍스트 버튼을, 게시물 위에는 아이콘 버튼을 구분해서 만들어줘. 텍스트 버튼은 높이 40px, 모서리 10px로 "저장하기"(파란 채움)와 "취소"(글자만)를 놓아줘. 아이콘 버튼은 36px 원형 터치 영역 안에 20px 하트·공유·더보기 아이콘을 두고, 마우스를 올리면 연회색 원 배경과 함께 아래에 "좋아요" 같은 툴팁을 150ms 뒤에 띄워줘. 하트는 누르면 빨갛게 채워지며 튀게 해줘. 아이콘 버튼에는 반드시 aria-label을 넣어줘.',
      html: `<div class="pr"><div class="sd"><p class="lb">텍스트 버튼<em>뜻이 분명해요</em></p><button class="tx p">저장하기</button><button class="tx g">취소</button></div>
        <div class="sd b"><p class="lb">아이콘 버튼<em>자리를 아껴요</em></p><div class="ib"><button aria-label="좋아요" data-t="좋아요" class="ht">${I.heart}</button><button aria-label="공유하기" data-t="공유하기">${I.share}</button><button aria-label="더보기" data-t="더보기">${I.more}</button></div><small class="nt">글자가 없어서 툴팁이 필요해요</small></div></div>`,
      css: PAIR + `& .tx{height:36px;border:0;border-radius:10px;font-size:12.5px;font-weight:700;transition:background .2s,transform .15s}
        & .tx:active{transform:scale(.96)}
        & .tx.p{background:var(--blue);color:#fff}
        & .tx.p:hover{background:#1b64da}
        & .tx.g{background:none;color:var(--ink2)}
        & .tx.g:hover{background:var(--bg)}
        & .tx.dn{background:var(--green)}
        & .ib{display:flex;justify-content:space-between;margin-top:4px}
        & .ib button{position:relative;width:34px;height:34px;border:0;border-radius:50%;background:none;padding:7px;color:var(--ink2);transition:background .15s}
        & .ib button:hover{background:var(--bg)}
        & .ib svg{width:100%;height:100%;display:block}
        & .ib button::after{content:attr(data-t);position:absolute;top:calc(100% + 4px);left:50%;transform:translate(-50%,-3px);background:var(--ink);color:#fff;font-size:10px;font-weight:600;white-space:nowrap;padding:3px 6px;border-radius:5px;opacity:0;pointer-events:none;transition:opacity .15s .15s,transform .15s .15s;z-index:2}
        & .ib button:hover::after{opacity:1;transform:translate(-50%,0)}
        & .ht.on{color:var(--red)}
        & .ht.on svg{fill:var(--red);animation:%k-pop .35s cubic-bezier(.3,1.6,.5,1)}
        & .nt{font-size:10px;color:var(--sub2);margin-top:auto}
        @keyframes %k-pop{0%{transform:scale(.6)}}`,
      init(el) {
        const p = $(el, '.tx.p');
        p.addEventListener('click', () => { p.textContent = '저장했어요'; p.classList.add('dn'); UX.after(() => { p.textContent = '저장하기'; p.classList.remove('dn'); }, 1000); });
        const h = $(el, '.ht');
        h.addEventListener('click', () => { const on = h.classList.toggle('on'); h.setAttribute('aria-pressed', on); });
      }
    },
    {
      ko: '스켈레톤과 스피너', en: 'Skeleton vs Spinner', hint: 'hover',
      desc: '스켈레톤은 곧 나올 화면 모양을 회색 상자로 미리 그리고, 스피너는 짧은 작업 동안 돌아요. 목록·카드 로딩은 스켈레톤, 저장·전송은 스피너예요.',
      prompt: '로딩 표시를 상황에 맞게 두 가지로 만들어줘. 화면 첫 로딩에는 스켈레톤을 써서 실제 레이아웃과 같은 자리에 40px 원형 아바타와 높이 10px 회색 막대 2~3개(모서리 5px)를 그리고, 왼쪽에서 오른쪽으로 1.2초마다 흐르는 반짝임을 줘. 버튼을 눌러 저장·전송하는 짧은 작업에는 20px 스피너(2.5px 테두리, 0.7초 1회전)를 써줘. 데이터가 오면 300ms 페이드로 실제 내용으로 바꾸고, 로딩 영역에는 aria-busy="true"를 걸어줘.',
      html: `<div class="pr"><div class="sd"><p class="lb">스켈레톤<em>모양을 아는 화면</em></p><div class="sk"><div class="ph"><i class="av"></i><div><i class="l1"></i><i class="l2"></i></div></div><i class="l3"></i><i class="l4"></i></div><div class="rl"><i class="av2">🐻</i><div><b>곰돌이</b><small>방금 전</small></div></div><p class="rt">오늘 산책 다녀왔어요!</p></div>
        <div class="sd b"><p class="lb">스피너<em>짧은 작업</em></p><div class="sp"><i class="sn"></i><span class="st">전송 대기</span></div></div></div>`,
      css: PAIR + `& .sd{position:relative}
        & .sk{display:flex;flex-direction:column;gap:6px;transition:opacity .3s}
        & .ph{display:flex;gap:6px;align-items:center}
        & .ph>div{flex:1;display:flex;flex-direction:column;gap:5px}
        & .sk i{display:block;border-radius:5px;background:linear-gradient(90deg,#eef0f3 30%,#f8f9fa 50%,#eef0f3 70%);background-size:300% 100%}
        &.hov .sk i{animation:%k-sh 1.2s linear infinite}
        & .sk .av{width:28px;height:28px;border-radius:50%;flex:none}
        & .l1{height:8px;width:80%}
        & .l2{height:8px;width:50%}
        & .l3{height:8px;width:100%}
        & .l4{height:8px;width:70%}
        & .rl,& .rt{position:absolute;left:10px;right:10px;opacity:0;transition:opacity .3s}
        & .rl{top:48px;display:flex;gap:6px;align-items:center}
        & .rt{top:86px;margin:0;font-size:11px;color:var(--ink2)}
        & .av2{width:28px;height:28px;border-radius:50%;background:#ffe9c9;display:grid;place-items:center;font-style:normal;font-size:15px}
        & .rl b{display:block;font-size:11.5px}
        & .rl small{font-size:9.5px;color:var(--sub)}
        & .dn .sk{opacity:0}
        & .dn .rl,& .dn .rt{opacity:1}
        & .sp{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px}
        & .sn{width:24px;height:24px;border-radius:50%;border:2.5px solid var(--violet-soft);border-top-color:var(--violet)}
        &.hov .sn{animation:%k-spin .7s linear infinite}
        & .dn .sn{animation:none;border-color:var(--green);background:var(--green)}
        & .st{font-size:11px;font-weight:700;color:var(--ink2)}
        & .dn .st{color:var(--green)}
        @keyframes %k-sh{from{background-position:100% 0}to{background-position:0 0}}
        @keyframes %k-spin{to{transform:rotate(360deg)}}`,
      enter(el) {
        const sd = $$(el, '.sd'), st = $(el, '.st');
        st.textContent = '보내는 중…';
        el._t = setTimeout(() => { sd.forEach(s => s.classList.add('dn')); st.textContent = '보냈어요 ✓'; }, 1800);
      },
      leave(el) { clearTimeout(el._t); $$(el, '.sd').forEach(s => s.classList.remove('dn')); $(el, '.st').textContent = '전송 대기'; }
    },
    {
      ko: '모달과 풀스크린', en: 'Modal vs Full-screen sheet', hint: 'click',
      desc: '모달은 가운데 작은 창으로 짧게 묻고, 풀스크린 시트는 화면을 통째로 덮어 긴 작업을 해요. 버튼 두 개로 끝나면 모달, 입력이 많으면 풀스크린이에요.',
      prompt: '짧은 확인에는 모달을, 긴 입력에는 풀스크린 시트를 구분해서 만들어줘. 모달은 폭 280px, 모서리 16px 흰 상자를 화면 가운데 띄우고 뒤에 검정 40% 딤을 깔며 0.95배에서 1배로 200ms 동안 커지게 해줘. 버튼은 "취소/삭제" 두 개야. 풀스크린 시트는 아래에서 위로 350ms cubic-bezier(.2,.8,.2,1)로 화면 전체를 덮고, 상단에 닫기(×)와 제목, 완료 버튼을 둬줘. 둘 다 열릴 때 포커스를 안으로 옮기고 Esc로 닫히게, 모달은 role="dialog"와 aria-modal="true"를 넣어줘.',
      html: `<div class="pr">
        <div class="col"><div class="ph a"><div class="ln"><i></i><i></i><i></i></div><button class="op">삭제</button><div class="dim"></div><div class="md" role="dialog" aria-modal="true"><b>삭제할까요?</b><span>되돌릴 수 없어요</span><div class="bt"><button class="cl">취소</button><button class="cl r">삭제</button></div></div></div><p class="lb">모달<em>가운데 작은 창</em></p></div>
        <div class="col"><div class="ph b"><div class="ln"><i></i><i></i><i></i></div><button class="op v">글쓰기</button><div class="fs" role="dialog"><div class="hd"><button class="cl" aria-label="닫기">${I.x}</button><b>새 글</b><button class="cl ok">완료</button></div><i class="in"></i><i class="in t"></i></div></div><p class="lb">풀스크린<em>화면 전체를 덮어요</em></p></div></div>`,
      css: `& .pr{display:flex;gap:18px}
        & .col{display:flex;flex-direction:column;align-items:center;gap:6px}
        & .ph{position:relative;width:104px;height:150px;border-radius:16px;background:#fff;box-shadow:0 4px 16px rgba(0,0,0,.06);overflow:hidden;padding:12px 10px}
        & .ln{display:flex;flex-direction:column;gap:6px}
        & .ln i{display:block;height:8px;border-radius:4px;background:var(--bg)}
        & .ln i:nth-child(2){width:70%}
        & .op{position:absolute;left:10px;right:10px;bottom:10px;height:28px;border:0;border-radius:8px;background:var(--red);color:#fff;font-size:11.5px;font-weight:700}
        & .op.v{background:var(--violet)}
        & .dim{position:absolute;inset:0;background:rgba(0,0,0,.4);opacity:0;pointer-events:none;transition:opacity .2s}
        & .md{position:absolute;left:8px;right:8px;top:50%;transform:translateY(-50%) scale(.95);background:#fff;border-radius:12px;padding:10px 8px 8px;display:flex;flex-direction:column;align-items:center;gap:2px;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s cubic-bezier(.2,.8,.2,1)}
        & .md b{font-size:11.5px}
        & .md span{font-size:9.5px;color:var(--sub)}
        & .md .bt{display:flex;gap:4px;width:100%;margin-top:6px}
        & .md .bt button{flex:1;height:24px;border:0;border-radius:6px;background:var(--bg);font-size:10.5px;font-weight:700;color:var(--ink2)}
        & .md .bt .r{background:var(--red);color:#fff}
        & .a.open .dim{opacity:1;pointer-events:auto}
        & .a.open .md{opacity:1;transform:translateY(-50%) scale(1);pointer-events:auto}
        & .fs{position:absolute;inset:0;background:#fff;padding:8px 8px;transform:translateY(100%);transition:transform .35s cubic-bezier(.2,.8,.2,1);display:flex;flex-direction:column;gap:7px}
        & .b.open .fs{transform:none}
        & .fs .hd{display:flex;align-items:center;justify-content:space-between}
        & .fs .hd b{font-size:11.5px}
        & .fs .hd button{border:0;background:none;padding:0;font-size:10.5px;font-weight:700;color:var(--violet)}
        & .fs .hd button[aria-label]{width:16px;height:16px;color:var(--ink)}
        & .fs .hd svg{width:100%;height:100%;display:block}
        & .in{display:block;height:22px;border-radius:6px;border:1px solid var(--line)}
        & .in.t{height:60px}
        & .lb{margin:0;font-size:12px;font-weight:800;text-align:center}
        & .lb em{display:block;font-style:normal;font-size:10px;font-weight:600;color:var(--blue)}`,
      init(el) {
        $$(el, '.ph').forEach(ph => {
          $(ph, '.op').addEventListener('click', () => ph.classList.add('open'));
          $$(ph, '.cl').forEach(c => c.addEventListener('click', () => ph.classList.remove('open')));
          const dim = $(ph, '.dim'); if (dim) dim.addEventListener('click', () => ph.classList.remove('open'));
        });
        el.addEventListener('keydown', e => { if (e.key === 'Escape') $$(el, '.ph').forEach(p => p.classList.remove('open')); });
      }
    },
    {
      ko: '핸들과 스크롤바', en: 'Handle vs Scrollbar', hint: 'drag',
      desc: '핸들은 바텀시트 위 작은 막대로 끌어서 시트 크기를 바꾸고, 스크롤바는 긴 내용의 현재 위치를 알려줘요. 크기를 바꾸면 핸들, 내용을 훑으면 스크롤바예요.',
      prompt: '바텀시트에는 핸들을, 긴 목록에는 스크롤바를 구분해서 넣어줘. 핸들은 시트 맨 위 가운데에 36x4px, 모서리 2px 회색 막대이고, 잡아 끌면 시트 높이가 손가락을 따라 바뀌며 놓으면 가까운 높이(30%/60%/90%)로 300ms cubic-bezier(.2,.8,.2,1) 동안 붙게 해줘. 터치 영역은 막대보다 넓게 44px로 잡아줘. 스크롤바는 6px 폭, 모서리 3px의 얇은 회색 썸으로 스크롤할 때만 진해지게 하고, 핸들에는 role="slider"와 aria-label="시트 높이 조절"을 넣어줘.',
      html: `<div class="pr">
        <div class="col"><div class="ph a"><div class="ln"><i></i><i></i><i></i><i></i></div><div class="sh"><div class="hd" role="slider" tabindex="0" aria-label="시트 높이 조절"><i class="gb"></i></div><b>필터</b><i class="r"></i><i class="r"></i><i class="r"></i></div></div><p class="lb">핸들<em>끌어서 크기 조절</em></p></div>
        <div class="col"><div class="ph b"><div class="sc">${Array.from({ length: 16 }, (_, i) => '<div class="it"><i></i>항목 ' + (i + 1) + '</div>').join('')}</div></div><p class="lb">스크롤바<em>위치를 알려줘요</em></p></div></div>`,
      css: `& .pr{display:flex;gap:18px}
        & .col{display:flex;flex-direction:column;align-items:center;gap:6px}
        & .ph{position:relative;width:104px;height:150px;border-radius:16px;background:#fff;box-shadow:0 4px 16px rgba(0,0,0,.06);overflow:hidden}
        & .a{background:#e9ecef}
        & .a .ln{padding:12px 10px;display:flex;flex-direction:column;gap:6px}
        & .a .ln i{display:block;height:8px;border-radius:4px;background:#fff}
        & .sh{position:absolute;left:0;right:0;bottom:0;height:80px;background:#fff;border-radius:14px 14px 0 0;box-shadow:0 -4px 12px rgba(0,0,0,.08);padding:0 10px;display:flex;flex-direction:column;gap:5px}
        & .sh.sn{transition:height .3s cubic-bezier(.2,.8,.2,1)}
        & .hd{height:22px;display:grid;place-items:center;cursor:grab;touch-action:none;outline:none;flex:none}
        & .hd:active{cursor:grabbing}
        & .gb{display:block;width:30px;height:4px;border-radius:2px;background:var(--sub2);transition:background .2s,width .2s}
        &.hov .gb{background:var(--blue);animation:%k-nudge 1.4s ease-in-out infinite}
        & .hd.dg .gb{width:38px;animation:none}
        & .hd:focus-visible .gb{box-shadow:0 0 0 3px var(--blue-soft)}
        & .sh b{font-size:11.5px}
        & .sh .r{display:block;height:8px;border-radius:4px;background:var(--bg);flex:none}
        & .sc{height:100%;overflow-y:auto;padding:6px 4px 6px 8px;scrollbar-width:thin;scrollbar-color:var(--sub2) transparent}
        & .sc::-webkit-scrollbar{width:6px}
        & .sc::-webkit-scrollbar-thumb{background:var(--sub2);border-radius:3px}
        & .sc::-webkit-scrollbar-thumb:hover{background:var(--violet)}
        & .sc::-webkit-scrollbar-track{background:transparent}
        & .it{display:flex;align-items:center;gap:6px;height:24px;font-size:10.5px;color:var(--ink2)}
        & .it i{width:14px;height:14px;border-radius:4px;background:var(--violet-soft)}
        & .lb{margin:0;font-size:12px;font-weight:800;text-align:center}
        & .lb em{display:block;font-style:normal;font-size:10px;font-weight:600;color:var(--blue)}
        @keyframes %k-nudge{0%,100%{transform:none}50%{transform:translateY(-3px)}}`,
      init(el) {
        const sh = $(el, '.sh'), hd = $(el, '.hd'), ph = $(el, '.ph.a');
        const SNAP = [45, 90, 135];
        let h = 80;
        const set = v => { h = Math.max(30, Math.min(145, v)); sh.style.height = h + 'px'; hd.setAttribute('aria-valuenow', Math.round(h / 150 * 100)); };
        hd.addEventListener('pointerdown', e => {
          e.preventDefault(); hd.setPointerCapture(e.pointerId); hd.classList.add('dg'); sh.classList.remove('sn');
          const top = ph.getBoundingClientRect().bottom;
          const mv = ev => set(top - ev.clientY + 11);
          const up = () => {
            hd.classList.remove('dg'); sh.classList.add('sn');
            set(SNAP.reduce((a, b) => Math.abs(b - h) < Math.abs(a - h) ? b : a));
            hd.removeEventListener('pointermove', mv); hd.removeEventListener('pointerup', up); hd.removeEventListener('pointercancel', up);
          };
          hd.addEventListener('pointermove', mv); hd.addEventListener('pointerup', up); hd.addEventListener('pointercancel', up);
        });
        hd.addEventListener('keydown', e => {
          const i = SNAP.indexOf(h);
          if (e.key === 'ArrowUp') { e.preventDefault(); sh.classList.add('sn'); set(SNAP[Math.min(2, (i < 0 ? 0 : i) + 1)]); }
          if (e.key === 'ArrowDown') { e.preventDefault(); sh.classList.add('sn'); set(SNAP[Math.max(0, (i < 0 ? 1 : i) - 1)]); }
        });
        sh.classList.add('sn'); set(90);
      }
    }
  ]);
})();
