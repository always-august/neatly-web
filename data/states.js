/* 상태 · 빈 화면 · 로딩 · 진행 · 피드백 · 심리 */
(function () {
  /* ---------- 공통 도우미 ---------- */
  // css 안의 $ 는 데모 루트(.d-<id>-<n>)로, KF 는 keyframes 접두어(<id><n>)로 바뀌어요.
  var BASE =
    '$ button{border:0;background:none;padding:0;margin:0;font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '$ .ph{width:150px;height:180px;border-radius:18px;background:var(--white);box-shadow:0 4px 16px rgba(0,0,0,.06);position:relative;overflow:hidden;display:flex;flex-direction:column;padding:14px 12px}' +
    '$ .bx{width:220px;height:180px;border-radius:16px;background:var(--white);box-shadow:0 4px 16px rgba(0,0,0,.06);position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:14px;text-align:center}' +
    '$ .bt{background:var(--blue);color:#fff;font-weight:700;font-size:12px;border-radius:10px;padding:8px 14px;transition:transform .15s,background .2s,opacity .2s;white-space:nowrap}' +
    '$ .bt:hover{background:#1b64da}' +
    '$ .bt:active{transform:scale(.96)}' +
    '$ .bt.gh{background:var(--bg);color:var(--ink2)}' +
    '$ .bt.gh:hover{background:var(--line)}' +
    '$ .h{font-weight:800;font-size:13px;color:var(--ink);letter-spacing:-.02em;line-height:1.35}' +
    '$ .s{font-size:11px;color:var(--sub);line-height:1.45}' +
    '$ .sk{background:linear-gradient(90deg,#eef0f3 25%,#f8f9fa 50%,#eef0f3 75%);background-size:200% 100%;border-radius:6px;animation:KF-sh 1.2s linear infinite}' +
    '$ .spn{display:inline-block;width:14px;height:14px;border-radius:50%;border:2px solid rgba(255,255,255,.35);border-top-color:#fff;animation:KF-rot .7s linear infinite;vertical-align:-2px}' +
    '$ .spn.b{border-color:var(--blue-soft);border-top-color:var(--blue)}' +
    '@keyframes KF-sh{from{background-position:200% 0}to{background-position:-200% 0}}' +
    '@keyframes KF-rot{to{transform:rotate(360deg)}}' +
    '@keyframes KF-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}' +
    '@keyframes KF-pop{0%{transform:scale(.4);opacity:0}60%{transform:scale(1.12);opacity:1}100%{transform:scale(1)}}';

  function prep(id, arr, extra) {
    arr.forEach(function (it, i) {
      var s = '.d-' + id + '-' + (i + 1), k = id.replace(/-/g, '') + (i + 1);
      it.css = (BASE + (extra || '') + (it.css || '')).replace(/\$/g, s).replace(/KF/g, k);
    });
    return arr;
  }
  // 타이머 묶음: later 로 건 것은 clr 한 번에 정리
  function later(el, fn, ms) { (el._ts = el._ts || []).push(setTimeout(fn, ms)); }
  function clr(el) { (el._ts || []).forEach(clearTimeout); el._ts = []; clearInterval(el._iv); el._iv = null; }
  function q(el, s) { return el.querySelector(s); }
  function qa(el, s) { return Array.prototype.slice.call(el.querySelectorAll(s)); }
  function on(el, s, ev, fn) { qa(el, s).forEach(function (n) { n.addEventListener(ev, fn); }); }

  var P = {
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    wifiOff: '<path d="M2 8.5a15 15 0 0 1 4-2.4M10.5 5a15 15 0 0 1 11.5 3.5M5 12.5a10 10 0 0 1 4.3-2.3M19 12.5a10 10 0 0 0-3-1.9M8.5 16a5 5 0 0 1 7 0"/><path d="M12 19.5h.01"/><path d="M3 3l18 18"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5h.01"/>',
    trash: '<path d="M4 7h16M9 7V4.5h6V7M6 7l1 13h10l1-13"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5h.01"/>',
    refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v4.5h-4.5"/>',
    file: '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5"/>',
    box: '<path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5l9 4.5 9-4.5M12 12v9"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.9l-5.3 2.7 1-5.8-4.2-4.1 5.9-.9z"/>',
    gift: '<rect x="4" y="9" width="16" height="11" rx="2"/><path d="M3 9h18M12 9v11M12 9c-2-4-6-4-6-1.5S12 9 12 9zM12 9c2-4 6-4 6-1.5S12 9 12 9z"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    home: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    chev: '<path d="M9 6l6 6-6 6"/>'
  };
  function ic(name, s, sw) {
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[name] + '</svg>';
  }

  /* =========================================================
     1) 화면 상태
     ========================================================= */
  UX.items('screen-state', prep('screen-state', [
    {
      ko: '처음 열 때', en: 'First launch / Onboarding', hint: 'hover',
      desc: '앱을 처음 연 사람에게 핵심 가치를 2~3장으로 소개하는 화면이에요. 가입이나 권한 요청 전에 왜 써야 하는지 알려줄 때 써요.',
      prompt: '브랜드 쇼핑몰 앱을 처음 열 때 보여줄 온보딩 화면을 만들어줘. 슬라이드 3장에 각각 일러스트(64px 둥근 사각형), 굵은 제목(16px), 회색 설명(13px)을 가운데 정렬하고, 아래에 페이지 점과 "다음" 버튼(높이 52px, 파란색)을 둬줘. 슬라이드는 가로로 넘기며 400ms cubic-bezier(.2,.8,.2,1)로 움직이고, 현재 점은 18px 알약 모양으로 늘어나게 해줘. 마지막 장에서는 버튼 글자를 "시작하기"로 바꾸고, 오른쪽 위에 "건너뛰기"를 넣어줘. 한 번 본 사람에게는 다시 보여주지 않게 localStorage에 기록해줘.',
      html: '<div class="ph"><div class="vw"><div class="tr">' +
        '<div class="sl"><div class="art a1"><i></i></div><b>새 컬렉션을 먼저 만나요</b><span>신상품 소식을 가장 빠르게</span></div>' +
        '<div class="sl"><div class="art a2"><i></i></div><b>첫 구매 쿠폰 드려요</b><span>가입하면 바로 10% 할인</span></div>' +
        '<div class="sl"><div class="art a3"><i></i></div><b>지금 시작해 볼까요?</b><span>가입은 1분이면 충분해요</span></div>' +
        '</div></div><div class="dots"><i class="on"></i><i></i><i></i></div><button class="bt go">다음</button></div>',
      css: '$ .ph{padding:16px 0 12px}' +
        '$ .vw{overflow:hidden;flex:1}' +
        '$ .tr{display:flex;width:300%;height:100%;transition:transform .45s cubic-bezier(.2,.8,.2,1)}' +
        '$ .sl{width:33.333%;display:flex;flex-direction:column;align-items:center;text-align:center;gap:3px;padding:2px 8px}' +
        '$ .sl b{font-size:12px;font-weight:800;letter-spacing:-.02em}' +
        '$ .sl span{font-size:10px;color:var(--sub)}' +
        '$ .art{width:58px;height:58px;border-radius:18px;margin:6px 0 10px;position:relative;display:grid;place-items:center}' +
        '$ .art i{width:24px;height:24px;border-radius:50%;background:rgba(255,255,255,.9)}' +
        '$ .a1{background:linear-gradient(135deg,#3182f6,#8fc1ff)}' +
        '$ .a2{background:linear-gradient(135deg,#03b26c,#8be0b9)}' +
        '$ .a2 i{border-radius:6px}' +
        '$ .a3{background:linear-gradient(135deg,#7c5cff,#c3b3ff)}' +
        '$ .a3 i{border-radius:4px;transform:rotate(45deg)}' +
        '$ .dots{display:flex;gap:4px;justify-content:center;margin:6px 0 9px}' +
        '$ .dots i{width:5px;height:5px;border-radius:9px;background:var(--line);transition:width .3s,background .3s}' +
        '$ .dots i.on{width:14px;background:var(--blue)}' +
        '$ .go{margin:0 12px}',
      init: function (el) {
        el._n = 0;
        el._set = function (n) {
          el._n = n;
          q(el, '.tr').style.transform = 'translateX(' + (-n * 33.333) + '%)';
          qa(el, '.dots i').forEach(function (d, i) { d.classList.toggle('on', i === n); });
          q(el, '.go').textContent = n === 2 ? '시작하기' : '다음';
        };
        q(el, '.go').addEventListener('click', function () { el._set((el._n + 1) % 3); });
      },
      enter: function (el) { el._iv = setInterval(function () { el._set((el._n + 1) % 3); }, 1500); },
      leave: function (el) { clr(el); el._set(0); }
    },
    {
      ko: '불러오는 중', en: 'Loading state', hint: 'hover',
      desc: '데이터를 받아오는 동안 화면이 멈춘 게 아니라는 걸 알려주는 상태예요. 1초 넘게 걸리는 모든 첫 진입 화면에 필요해요.',
      prompt: '목록 화면의 불러오는 중 상태를 만들어줘. 헤더는 그대로 보여주고, 본문 가운데에 28px 원형 스피너(파란색, 0.8초에 한 바퀴)와 "불러오는 중이에요" 문구(13px 회색)를 세로로 놓아줘. 데이터가 오면 스피너는 200ms 동안 사라지고 목록 줄이 80ms 간격으로 아래에서 6px 올라오며 나타나게 해줘. 300ms 안에 끝나면 스피너를 아예 보여주지 말고, 10초가 넘으면 "조금 오래 걸리고 있어요" 문구로 바꿔줘. 스피너에는 aria-busy와 role="status"를 넣어줘.',
      html: '<div class="ph"><div class="hd">알림</div>' +
        '<div class="ld"><span class="spn b"></span>불러오는 중이에요</div>' +
        '<div class="ls">' +
        '<div class="rw"><i class="av"></i><div><b>주문 접수 32,000원</b><span>방금 전</span></div></div>' +
        '<div class="rw"><i class="av g"></i><div><b>배송이 시작됐어요</b><span>1시간 전</span></div></div>' +
        '<div class="rw"><i class="av v"></i><div><b>쿠폰 3,000원 도착</b><span>어제</span></div></div>' +
        '<div class="rw"><i class="av"></i><div><b>리뷰 적립금 500원</b><span>2일 전</span></div></div>' +
        '</div></div>',
      css: '$ .hd{font-weight:800;font-size:14px;margin-bottom:10px}' +
        '$ .ld{position:absolute;inset:40px 0 0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;font-size:11px;color:var(--sub)}' +
        '$ .ld .spn{width:24px;height:24px;border-width:3px}' +
        '$ .ls{display:flex;flex-direction:column;gap:6px}' +
        '$ .rw{display:flex;gap:8px;align-items:center;opacity:0}' +
        '$ .rw b{display:block;font-size:11px;font-weight:700}' +
        '$ .rw span{font-size:10px;color:var(--sub)}' +
        '$ .av{width:24px;height:24px;border-radius:50%;background:var(--blue-soft);flex:none}' +
        '$ .av.g{background:#e3f7ee}' +
        '$ .av.v{background:#f0ecff}' +
        '$.hov .ld{animation:KF-out .25s 1.3s forwards}' +
        '$.hov .rw{animation:KF-in .4s cubic-bezier(.2,.8,.2,1) 1.5s forwards}' +
        '$.hov .rw:nth-child(2){animation-delay:1.58s}' +
        '$.hov .rw:nth-child(3){animation-delay:1.66s}' +
        '$.hov .rw:nth-child(4){animation-delay:1.74s}' +
        '@keyframes KF-out{to{opacity:0;transform:scale(.9)}}'
    },
    {
      ko: '일부만 불러옴', en: 'Partial state', hint: 'click',
      desc: '화면의 일부는 보이고 나머지는 아직 불러오거나 실패한 상태예요. 한 덩어리가 실패해도 전체를 막지 않고 그 칸만 다시 시도하게 할 때 써요.',
      prompt: '상품 목록의 일부만 불러온 상태를 만들어줘. 불러온 줄은 썸네일(32px, 모서리 8px)과 이름·가격을 보여주고, 아직 오는 줄은 같은 크기의 스켈레톤이 1.2초 주기로 반짝이게 해줘. 실패한 줄은 같은 높이를 유지한 채 회색 배경에 "불러오지 못했어요"와 작은 "다시 시도" 버튼을 넣어줘. 다시 시도를 누르면 그 줄만 스켈레톤으로 바뀌었다가 결과로 바뀌게 하고, 다른 줄은 그대로 둬줘. 줄 높이가 바뀌지 않게 해서 레이아웃이 흔들리지 않게 해줘.',
      html: '<div class="ph"><div class="hd">추천 상품</div>' +
        '<div class="rw ok"><i class="th"></i><div class="tx"><b>무선 이어폰</b><span>39,000원</span></div></div>' +
        '<div class="rw ok"><i class="th t2"></i><div class="tx"><b>머그컵</b><span>12,000원</span></div></div>' +
        '<div class="rw r3 sk-s"><i class="th t3"></i><div class="tx"><b>미니 가습기</b><span>29,000원</span></div><div class="skl"><i class="sk a"></i><div><i class="sk b"></i><i class="sk c"></i></div></div></div>' +
        '<div class="rw r4 er-s"><i class="th t4"></i><div class="tx"><b>캠핑 의자</b><span>45,000원</span></div><div class="skl"><i class="sk a"></i><div><i class="sk b"></i><i class="sk c"></i></div></div>' +
        '<div class="er"><span>불러오지 못했어요</span><button class="rt">다시 시도</button></div></div>' +
        '</div>',
      css: '$ .hd{font-weight:800;font-size:14px;margin-bottom:8px}' +
        '$ .rw{height:34px;display:flex;align-items:center;gap:8px;margin-bottom:5px;position:relative}' +
        '$ .th{width:28px;height:28px;border-radius:8px;background:linear-gradient(135deg,#cfe3ff,#8fc1ff);flex:none}' +
        '$ .t2{background:linear-gradient(135deg,#ffe5b4,#ffc342)}' +
        '$ .t3{background:linear-gradient(135deg,#d9f4e7,#7fd8ae)}' +
        '$ .t4{background:linear-gradient(135deg,#e8e1ff,#ab98ff)}' +
        '$ .tx b{display:block;font-size:11px;font-weight:700}' +
        '$ .tx span{font-size:10px;color:var(--sub)}' +
        '$ .skl,$ .er{position:absolute;inset:0;display:none;align-items:center;gap:8px;background:var(--white)}' +
        '$ .skl .a{width:28px;height:28px;border-radius:8px;flex:none}' +
        '$ .skl div{display:flex;flex-direction:column;gap:5px}' +
        '$ .skl .b{width:60px;height:8px}' +
        '$ .skl .c{width:38px;height:8px}' +
        '$ .sk-s .skl{display:flex}' +
        '$ .er-s .er{display:flex;justify-content:space-between;background:var(--bg);border-radius:8px;padding:0 6px 0 8px;font-size:10px;color:var(--ink2)}' +
        '$ .rt{background:var(--white);color:var(--blue);font-weight:700;font-size:10px;padding:4px 7px;border-radius:6px;box-shadow:0 1px 3px rgba(0,0,0,.06)}' +
        '$ .rt:hover{background:var(--blue-soft)}' +
        '$ .ok .tx{animation:KF-in .35s cubic-bezier(.2,.8,.2,1)}',
      init: function (el) {
        var r3 = q(el, '.r3'), r4 = q(el, '.r4');
        el._reset = function () { clr(el); r3.className = 'rw r3 sk-s'; r4.className = 'rw r4 er-s'; };
        q(el, '.rt').addEventListener('click', function () {
          r4.className = 'rw r4 sk-s';
          later(el, function () { r4.className = 'rw r4 ok'; }, 1000);
        });
      },
      enter: function (el) { later(el, function () { q(el, '.r3').className = 'rw r3 ok'; }, 1200); },
      leave: function (el) { el._reset(); }
    },
    {
      ko: '비어 있음', en: 'Empty state', hint: 'click',
      desc: '보여줄 데이터가 하나도 없는 상태예요. 빈 화면 대신 왜 비었는지와 다음에 할 일을 버튼 하나로 알려줄 때 써요.',
      prompt: '저장한 글 목록이 비어 있을 때의 화면을 만들어줘. 가운데에 56px 원 안에 아이콘, 그 아래 제목 "아직 저장한 글이 없어요"(15px 굵게)와 설명(13px 회색)을 8px 간격으로 놓고, 맨 아래에 "글 쓰러 가기" 파란 버튼(높이 40px, 모서리 10px)을 둬줘. 버튼을 누르면 빈 화면이 200ms 동안 사라지고 첫 항목이 위에서 나타나게 해줘. 검색 결과 없음이나 오류와 구분되도록 이 상태는 데이터 개수가 0일 때만 보여주고, 아이콘은 aria-hidden 처리해줘.',
      html: '<div class="ph"><div class="hd">저장한 글</div>' +
        '<div class="em"><div class="ico">' + ic('pen', 22) + '</div><b>아직 저장한 글이 없어요</b><span>마음에 드는 글을 저장해 보세요</span><button class="bt go">글 쓰러 가기</button></div>' +
        '<div class="ls"><div class="it"><i></i><div><b>첫 번째 글</b><span>방금 저장했어요</span></div></div></div></div>',
      css: '$ .hd{font-weight:800;font-size:14px}' +
        '$ .em{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:4px;transition:opacity .2s,transform .2s}' +
        '$ .ico{width:46px;height:46px;border-radius:50%;background:var(--blue-soft);color:var(--blue);display:grid;place-items:center;margin-bottom:6px}' +
        '$ .em b{font-size:11.5px;font-weight:800}' +
        '$ .em span{font-size:10px;color:var(--sub);margin-bottom:8px}' +
        '$ .ls{display:none;margin-top:10px}' +
        '$ .it{display:flex;gap:8px;align-items:center;background:var(--bg);border-radius:10px;padding:8px;animation:KF-in .35s cubic-bezier(.2,.8,.2,1)}' +
        '$ .it i{width:26px;height:26px;border-radius:7px;background:linear-gradient(135deg,#3182f6,#8fc1ff)}' +
        '$ .it b{display:block;font-size:11px}' +
        '$ .it span{font-size:10px;color:var(--sub)}' +
        '$.done .em{display:none}' +
        '$.done .ls{display:block}',
      init: function (el) { q(el, '.go').addEventListener('click', function () { el.classList.add('done'); }); },
      leave: function (el) { el.classList.remove('done'); }
    },
    {
      ko: '오류', en: 'Error state', hint: 'click',
      desc: '불러오기에 실패했을 때 무슨 일인지와 해결 방법을 알려주는 화면이에요. 다시 시도 버튼으로 사용자가 직접 복구할 수 있게 해줘요.',
      prompt: '데이터를 불러오지 못했을 때의 오류 화면을 만들어줘. 가운데에 빨간 느낌표 아이콘(48px 원, 옅은 빨강 배경), 제목 "불러오지 못했어요"(15px 굵게), 설명 "잠시 후 다시 시도해 주세요"(13px 회색), "다시 시도" 버튼을 세로로 놓아줘. 버튼을 누르면 버튼 안에 스피너가 돌면서 비활성화되고, 성공하면 원래 화면으로, 다시 실패하면 같은 오류 화면을 흔들림(6px, 300ms)과 함께 보여줘. 오류 코드는 작게 표시하고, 메시지는 role="alert"로 읽히게 해줘.',
      html: '<div class="ph"><div class="er"><div class="ico">' + ic('alert', 22) + '</div><b>불러오지 못했어요</b><span>잠시 후 다시 시도해 주세요</span><button class="bt go">다시 시도</button><em>오류 코드 E-502</em></div>' +
        '<div class="ok"><span class="s">내 적립금</span><b>12,500원</b><div class="row"><i></i><i></i></div><div class="row"><i></i><i class="sh"></i></div></div></div>',
      css: '$ .er{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:3px}' +
        '$ .ico{width:44px;height:44px;border-radius:50%;background:#fdecee;color:var(--red);display:grid;place-items:center;margin-bottom:6px}' +
        '$ .er b{font-size:12px;font-weight:800}' +
        '$ .er span{font-size:10px;color:var(--sub);margin-bottom:8px}' +
        '$ .er em{font-style:normal;font-size:9px;color:var(--sub2);margin-top:6px}' +
        '$ .go{min-width:84px}' +
        '$ .ok{display:none;flex-direction:column;gap:4px;animation:KF-in .35s cubic-bezier(.2,.8,.2,1)}' +
        '$ .ok b{font-size:18px;font-weight:800;margin-bottom:10px}' +
        '$ .row{display:flex;justify-content:space-between;padding:8px 0;border-top:1px solid var(--line)}' +
        '$ .row i{height:8px;width:56px;border-radius:4px;background:var(--bg)}' +
        '$ .row i.sh{width:34px}' +
        '$.done .er{display:none}' +
        '$.done .ok{display:flex}',
      init: function (el) {
        var b = q(el, '.go');
        b.addEventListener('click', function () {
          if (b.disabled) return;
          b.disabled = true; b.innerHTML = '<span class="spn"></span>';
          later(el, function () { el.classList.add('done'); b.disabled = false; b.textContent = '다시 시도'; }, 900);
        });
      },
      leave: function (el) { clr(el); el.classList.remove('done'); var b = q(el, '.go'); b.disabled = false; b.textContent = '다시 시도'; }
    },
    {
      ko: '인터넷 끊김', en: 'Offline banner', hint: 'hover',
      desc: '연결이 끊겼다는 걸 화면 위 얇은 띠로 알려주는 상태예요. 보던 내용은 그대로 두고, 다시 연결되면 알아서 사라지게 할 때 써요.',
      prompt: '네트워크가 끊겼을 때 화면 위에 내려오는 오프라인 배너를 만들어줘. 헤더 바로 아래 높이 32px 어두운 띠(#191f28)에 와이파이 끊김 아이콘과 "인터넷 연결이 끊겼어요" 문구(12px 흰색)를 넣고, 250ms 동안 위에서 미끄러져 내려오게 해줘. 끊긴 동안 본문은 그대로 두되 새로고침이 필요한 버튼만 흐리게 비활성화해줘. 다시 연결되면 띠를 초록색 "다시 연결됐어요"로 1.5초 바꾼 뒤 올려 보내줘. navigator.onLine과 online/offline 이벤트를 쓰고 띠에는 role="status"를 넣어줘.',
      html: '<div class="ph"><div class="bn">' + ic('wifiOff', 12) + '<span class="t0">인터넷 연결이 끊겼어요</span><span class="t1">다시 연결됐어요</span></div>' +
        '<div class="hd">홈</div><div class="bd"><div class="c1"><span class="s">장바구니 합계</span><b>84,000원</b></div><div class="c2"><i></i><i></i></div><div class="c2"><i></i><i></i></div><button class="bt">새로고침</button></div></div>',
      css: '$ .bn{position:absolute;left:0;right:0;top:0;height:26px;display:flex;align-items:center;justify-content:center;gap:5px;background:var(--ink);color:#fff;font-size:10px;font-weight:700;transform:translateY(-100%);transition:transform .25s cubic-bezier(.2,.8,.2,1),background .3s;z-index:2}' +
        '$ .t1{display:none}' +
        '$.off .bn{transform:none}' +
        '$.back .bn{background:var(--green)}' +
        '$.back .bn svg,$.back .t0{display:none}' +
        '$.back .t1{display:inline}' +
        '$ .hd{font-weight:800;font-size:14px;margin:4px 0 8px}' +
        '$ .bd{display:flex;flex-direction:column;gap:7px;transition:opacity .3s}' +
        '$ .c1{background:var(--bg);border-radius:10px;padding:8px}' +
        '$ .c1 b{display:block;font-size:14px;font-weight:800}' +
        '$ .c2{display:flex;justify-content:space-between}' +
        '$ .c2 i{height:8px;width:50px;border-radius:4px;background:var(--bg)}' +
        '$ .c2 i+i{width:30px}' +
        '$.off .bt{opacity:.35;pointer-events:none}',
      enter: function (el) {
        later(el, function () { el.classList.add('off'); }, 250);
        later(el, function () { el.classList.add('back'); }, 2600);
        later(el, function () { el.classList.remove('off'); }, 3900);
        later(el, function () { el.classList.remove('back'); }, 4200);
      },
      leave: function (el) { clr(el); el.classList.remove('off', 'back'); }
    },
    {
      ko: '권한 없음', en: 'No permission (403)', hint: 'click',
      desc: '로그인은 했지만 이 화면을 볼 자격이 없을 때의 상태예요. 막기만 하지 말고 누구에게 권한을 요청하면 되는지 알려줄 때 써요.',
      prompt: '접근 권한이 없을 때(403) 보여줄 화면을 만들어줘. 가운데에 자물쇠 아이콘(48px 원, 회색 배경), 작은 "403" 라벨, 제목 "볼 수 있는 권한이 없어요"(15px 굵게), 설명 "관리자에게 권한을 요청해 주세요"(13px 회색), "권한 요청하기" 버튼을 세로로 12px 간격으로 놓아줘. 버튼을 누르면 회색 "요청을 보냈어요 ✓"로 바뀌어 비활성화되고, 아래에 "승인되면 알림으로 알려드릴게요"를 띄워줘. 중복 요청은 막고, 다른 계정으로 로그인하는 링크도 함께 넣어줘.',
      html: '<div class="ph"><div class="wr"><div class="ico">' + ic('lock', 20) + '</div><em>403</em><b>볼 수 있는 권한이 없어요</b><span>관리자에게 요청해 주세요</span><button class="bt go">권한 요청하기</button><small>승인되면 알림으로 알려드릴게요</small></div></div>',
      css: '$ .wr{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:3px}' +
        '$ .ico{width:44px;height:44px;border-radius:50%;background:var(--bg);color:var(--ink2);display:grid;place-items:center;margin-bottom:4px}' +
        '$ em{font-style:normal;font-size:9px;font-weight:800;color:var(--sub);background:var(--bg);padding:1px 6px;border-radius:5px}' +
        '$ .wr b{font-size:11.5px;font-weight:800;margin-top:3px}' +
        '$ .wr span{font-size:10px;color:var(--sub);margin-bottom:8px}' +
        '$ small{font-size:9.5px;color:var(--blue);opacity:0;height:0;transition:opacity .3s;margin-top:4px}' +
        '$.sent .go{background:var(--bg);color:var(--sub);pointer-events:none}' +
        '$.sent small{opacity:1;height:auto}' +
        '$.sent .ico{background:var(--blue-soft);color:var(--blue)}',
      init: function (el) { q(el, '.go').addEventListener('click', function (e) { el.classList.add('sent'); e.currentTarget.textContent = '요청을 보냈어요 ✓'; }); },
      leave: function (el) { el.classList.remove('sent'); q(el, '.go').textContent = '권한 요청하기'; }
    },
    {
      ko: '성공', en: 'Success state', hint: 'hover',
      desc: '요청한 일이 끝났다는 걸 확실히 보여주는 결과 화면이에요. 주문, 결제, 신청처럼 결과가 중요한 일을 마친 뒤에 써요.',
      prompt: '주문 완료 후 보여줄 성공 화면을 만들어줘. 가운데에 초록 원(56px) 안의 체크 아이콘이 300ms 동안 0.4배에서 튀어나오듯 커지고, 이어서 체크 선이 400ms 동안 그려지게 해줘(stroke-dashoffset). 아래에 "주문을 완료했어요"(17px 굵게)와 상품명·결제 금액(13px 회색)을 놓고, 맨 아래에 꽉 찬 "확인" 버튼(높이 48px)을 둬줘. 결과 문구는 role="status"로 읽어주고, prefers-reduced-motion이면 애니메이션 없이 바로 보여줘.',
      html: '<div class="ph"><div class="wr"><div class="ck"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><b>주문을 완료했어요</b><span>린넨 셔츠 외 1건</span><strong>59,000원</strong></div><button class="bt">확인</button></div>',
      css: '$ .wr{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:2px}' +
        '$ .ck{width:46px;height:46px;border-radius:50%;background:var(--green);color:#fff;display:grid;place-items:center;margin-bottom:8px}' +
        '$ .ck path{stroke-dasharray:24;stroke-dashoffset:0}' +
        '$ .wr b{font-size:12.5px;font-weight:800}' +
        '$ .wr span{font-size:10px;color:var(--sub);margin-top:2px}' +
        '$ strong{font-size:15px;font-weight:800;color:var(--ink)}' +
        '$.hov .ck{animation:KF-pop .4s cubic-bezier(.3,1.4,.5,1) both}' +
        '$.hov .ck path{animation:KF-draw .4s .3s ease-out both}' +
        '$.hov .wr b,$.hov .wr span,$.hov strong{animation:KF-in .35s .5s both}' +
        '@keyframes KF-draw{from{stroke-dashoffset:24}to{stroke-dashoffset:0}}'
    },
    {
      ko: '업데이트 필요', en: 'Force update', hint: 'click',
      desc: '지금 버전으로는 더 쓸 수 없어 업데이트를 꼭 해야 하는 상태예요. 보안 문제나 서버 호환이 깨졌을 때만 쓰고, 평소에는 선택 업데이트로 충분해요.',
      prompt: '앱 강제 업데이트 화면을 만들어줘. 기존 화면 위를 검정 50% 딤으로 덮고, 아래에서 올라오는 시트(모서리 20px)에 아이콘, "새 버전이 나왔어요"(16px 굵게), "계속 쓰려면 업데이트가 필요해요"(13px 회색), 꽉 찬 "업데이트" 버튼을 넣어줘. 닫기 버튼과 딤 클릭 닫기는 막고, 버튼을 누르면 시트 안 진행바가 1.2초 동안 차오른 뒤 "최신 버전이에요"로 바뀌고 시트가 300ms 동안 내려가게 해줘. 서버에서 최소 지원 버전을 받아 비교하고, 선택 업데이트일 때는 "나중에" 버튼을 보여줘.',
      html: '<div class="ph"><div class="bg"><i></i><i></i><i></i><i></i></div><div class="dim"></div>' +
        '<div class="sh"><div class="ico">' + ic('up', 18, 2.4) + '</div><b class="t0">새 버전이 나왔어요</b><b class="t1">최신 버전이에요</b><span>계속 쓰려면 업데이트가 필요해요</span><div class="pg"><i></i></div><button class="bt go">업데이트</button></div></div>',
      css: '$ .ph{padding:0}' +
        '$ .bg{padding:14px 12px;display:flex;flex-direction:column;gap:8px}' +
        '$ .bg i{height:22px;border-radius:7px;background:var(--bg)}' +
        '$ .dim{position:absolute;inset:0;background:rgba(0,0,0,.45);transition:opacity .3s}' +
        '$ .sh{position:absolute;left:0;right:0;bottom:0;background:var(--white);border-radius:16px 16px 0 0;padding:14px 12px 12px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:2px;transition:transform .3s cubic-bezier(.2,.8,.2,1)}' +
        '$ .ico{width:34px;height:34px;border-radius:11px;background:linear-gradient(135deg,#3182f6,#7c5cff);color:#fff;display:grid;place-items:center;margin-bottom:6px}' +
        '$ .sh b{font-size:12px;font-weight:800}' +
        '$ .t1{display:none}' +
        '$ .sh span{font-size:9.5px;color:var(--sub)}' +
        '$ .pg{width:100%;height:4px;border-radius:4px;background:var(--bg);margin:8px 0;overflow:hidden}' +
        '$ .pg i{display:block;height:100%;width:0;background:var(--blue);border-radius:4px}' +
        '$ .go{width:100%}' +
        '$.ing .pg i{width:100%;transition:width 1.2s cubic-bezier(.4,0,.2,1)}' +
        '$.ing .go{opacity:.5;pointer-events:none}' +
        '$.fin .t0{display:none}' +
        '$.fin .t1{display:block;color:var(--green)}' +
        '$.gone .sh{transform:translateY(105%)}' +
        '$.gone .dim{opacity:0}',
      init: function (el) {
        q(el, '.go').addEventListener('click', function () {
          el.classList.add('ing');
          later(el, function () { el.classList.add('fin'); }, 1250);
          later(el, function () { el.classList.add('gone'); }, 2000);
        });
      },
      leave: function (el) { clr(el); el.classList.remove('ing', 'fin', 'gone'); }
    }
  ]));

  /* =========================================================
     2) 빈 화면
     ========================================================= */
  UX.items('empty', prep('empty', [
    {
      ko: '첫 사용', en: 'First use', hint: 'click',
      desc: '아직 아무것도 만들지 않은 사람이 처음 보는 빈 화면이에요. 비어 있다는 사실보다 첫 행동 하나를 권할 때 써요.',
      prompt: '메모 앱을 처음 쓰는 사람에게 보여줄 빈 화면을 만들어줘. 가운데에 종이 3장이 살짝 기울어 겹친 일러스트(도형으로, 72px 안쪽)와 파란 + 원을 놓고, 아래에 "첫 메모를 남겨보세요"(15px 굵게), 설명 한 줄(13px 회색), "메모 쓰기" 버튼(높이 40px)을 12px 간격으로 둬줘. 버튼을 누르면 빈 화면이 사라지고 새 메모 카드가 250ms 동안 아래에서 올라오며 입력 커서가 깜박이게 해줘. 일러스트는 aria-hidden 처리하고 버튼에 바로 포커스가 가게 해줘.',
      html: '<div class="bx"><div class="em"><div class="art"><i class="p1"></i><i class="p2"></i><i class="p3"></i><b>+</b></div><div class="h">첫 메모를 남겨보세요</div><div class="s">생각날 때 바로 적어두면 좋아요</div><button class="bt go">메모 쓰기</button></div>' +
        '<div class="nt"><span class="s">새 메모 · 방금 전</span><p>오늘 할 일: 장보기<i></i></p></div></div>',
      css: '$ .em{display:flex;flex-direction:column;align-items:center;gap:3px}' +
        '$ .art{position:relative;width:70px;height:58px;margin-bottom:8px}' +
        '$ .art i{position:absolute;left:14px;top:4px;width:40px;height:50px;border-radius:7px;background:var(--white);border:1.5px solid var(--line)}' +
        '$ .p1{transform:rotate(-12deg) translateX(-6px)}' +
        '$ .p2{transform:rotate(6deg) translateX(6px)}' +
        '$ .p3{background:linear-gradient(var(--line) 0 0) 8px 14px/22px 3px no-repeat,linear-gradient(var(--line) 0 0) 8px 22px/16px 3px no-repeat,var(--white)!important}' +
        '$ .art b{position:absolute;right:2px;bottom:0;width:22px;height:22px;border-radius:50%;background:var(--blue);color:#fff;font-size:15px;line-height:21px;box-shadow:0 2px 6px rgba(49,130,246,.4)}' +
        '$ .go{margin-top:10px}' +
        '$ .nt{display:none;width:100%;text-align:left;background:#fff9e6;border-radius:12px;padding:12px;animation:KF-in .3s cubic-bezier(.2,.8,.2,1)}' +
        '$ .nt p{margin:6px 0 0;font-size:13px;font-weight:700}' +
        '$ .nt p i{display:inline-block;width:1.5px;height:14px;background:var(--blue);vertical-align:-2px;margin-left:2px;animation:KF-blink 1s steps(1) infinite}' +
        '$.done .em{display:none}' +
        '$.done .nt{display:block}' +
        '@keyframes KF-blink{50%{opacity:0}}',
      init: function (el) { q(el, '.go').addEventListener('click', function () { el.classList.add('done'); }); },
      leave: function (el) { el.classList.remove('done'); }
    },
    {
      ko: '검색 결과 없음', en: 'No search results', hint: 'type',
      desc: '검색어에 맞는 결과가 하나도 없을 때의 화면이에요. 검색어를 다시 보여주고 비슷한 추천어를 건네서 막다른 길이 되지 않게 해요.',
      prompt: '검색 결과가 없을 때의 빈 화면을 만들어줘. 검색창(높이 40px, 모서리 10px, 회색 배경) 아래에, 결과가 0개면 돋보기 일러스트와 "\'검색어\'에 대한 결과가 없어요"(14px 굵게, 검색어는 파란색), "이런 검색어는 어때요?" 아래 추천어 칩 3개를 보여줘. 입력할 때마다 150ms 디바운스로 결과를 다시 거르고, 추천 칩을 누르면 검색창에 채워져 바로 검색되게 해줘. 맞춤법 오류 가능성이 있으면 "혹시 ○○을 찾으셨나요?"를 먼저 보여주고, 결과 개수는 aria-live로 읽어줘.',
      html: '<div class="bx"><label class="sb">' + ic('search', 14) + '<input value="두리안" aria-label="과일 검색" autocomplete="off"></label><div class="out" aria-live="polite"></div></div>',
      css: '$ .bx{justify-content:flex-start;padding:12px}' +
        '$ .sb{width:100%;height:32px;display:flex;align-items:center;gap:6px;background:var(--bg);border-radius:10px;padding:0 10px;color:var(--sub);flex:none}' +
        '$ .sb input{border:0;background:none;outline:none;font:inherit;font-size:12px;color:var(--ink);width:100%;min-width:0}' +
        '$ .sb:focus-within{box-shadow:0 0 0 2px var(--blue-soft)}' +
        '$ .out{width:100%;flex:1;display:flex;flex-direction:column;justify-content:center}' +
        '$ .rs{display:flex;flex-direction:column;gap:2px;text-align:left;align-self:stretch;justify-content:flex-start;height:100%;padding-top:8px}' +
        '$ .rs div{font-size:12px;padding:6px 4px;border-bottom:1px solid var(--bg);font-weight:600}' +
        '$ .rs mark{background:none;color:var(--blue)}' +
        '$ .no{display:flex;flex-direction:column;align-items:center;gap:3px;animation:KF-in .25s ease-out}' +
        '$ .mg{position:relative;width:38px;height:38px;margin-bottom:4px}' +
        '$ .mg i{position:absolute;left:2px;top:2px;width:26px;height:26px;border-radius:50%;border:3px solid var(--sub2)}' +
        '$ .mg b{position:absolute;right:2px;bottom:3px;width:12px;height:4px;border-radius:2px;background:var(--sub2);transform:rotate(45deg)}' +
        '$ .mg em{position:absolute;left:11px;top:6px;font-style:normal;font-weight:900;color:var(--sub);font-size:13px}' +
        '$ .no .h{font-size:12px}' +
        '$ .no .h span{color:var(--blue)}' +
        '$ .chips{display:flex;gap:5px;margin-top:6px}' +
        '$ .chips button{font-size:11px;font-weight:700;background:var(--blue-soft);color:var(--blue);padding:4px 9px;border-radius:99px}' +
        '$ .chips button:hover{background:#d6e8ff}',
      init: function (el) {
        var all = ['사과', '바나나', '블루베리', '딸기', '포도', '망고', '복숭아'];
        var inp = q(el, 'input'), out = q(el, '.out');
        function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
        function run() {
          var v = inp.value.trim();
          var hit = all.filter(function (f) { return !v || f.indexOf(v) > -1; });
          if (hit.length) {
            out.innerHTML = '<div class="rs">' + hit.slice(0, 4).map(function (f) { return '<div>' + (v ? esc(f).replace(esc(v), '<mark>' + esc(v) + '</mark>') : esc(f)) + '</div>'; }).join('') + '</div>';
          } else {
            out.innerHTML = '<div class="no"><div class="mg" aria-hidden="true"><i></i><em>?</em><b></b></div><div class="h">\'<span>' + esc(v) + '</span>\' 결과가 없어요</div><div class="s">이런 검색어는 어때요?</div><div class="chips"><button>망고</button><button>딸기</button><button>포도</button></div></div>';
            qa(out, '.chips button').forEach(function (b) { b.addEventListener('click', function () { inp.value = b.textContent; run(); }); });
          }
        }
        inp.addEventListener('input', run);
        el._run = run; run();
      },
      leave: function (el) { var i = q(el, 'input'); if (document.activeElement !== i) { i.value = '두리안'; el._run(); } }
    },
    {
      ko: '필터 결과 없음', en: 'No filter results', hint: 'click',
      desc: '필터를 너무 많이 걸어 결과가 0개가 된 상태예요. 어떤 조건 때문인지 보여주고, 필터 초기화 버튼 하나로 바로 돌아오게 해요.',
      prompt: '상품 목록에서 필터 결과가 0개일 때의 빈 화면을 만들어줘. 위에는 켜진 필터 칩(파란 배경, 높이 28px)들을 가로로 두고, 결과가 없으면 깔때기 일러스트와 "조건에 맞는 상품이 없어요"(14px 굵게), "필터를 줄여보세요"(12px 회색), "필터 초기화" 버튼을 보여줘. 칩을 하나씩 눌러 끌 수 있게 하고, 끌 때마다 결과가 200ms 페이드로 바로 바뀌게 해줘. 초기화를 누르면 모든 칩을 끄고 전체 목록으로 돌아가게 하고, 결과 개수는 aria-live로 알려줘.',
      html: '<div class="bx"><div class="fl"><button class="on" data-k="0">3만원 이하</button><button class="on" data-k="1">무료배송</button><button class="on" data-k="2">오늘출발</button></div><div class="out" aria-live="polite"></div></div>',
      css: '$ .bx{justify-content:flex-start;padding:12px}' +
        '$ .fl{display:flex;gap:4px;width:100%;flex:none}' +
        '$ .fl button{font-size:10.5px;font-weight:700;padding:5px 8px;border-radius:99px;background:var(--bg);color:var(--ink2);transition:background .2s,color .2s}' +
        '$ .fl button.on{background:var(--blue);color:#fff}' +
        '$ .out{flex:1;width:100%;display:flex;flex-direction:column;justify-content:center}' +
        '$ .rs{align-self:stretch;height:100%;padding-top:8px;text-align:left;animation:KF-in .2s ease-out}' +
        '$ .rs div{display:flex;justify-content:space-between;font-size:11.5px;font-weight:600;padding:6px 2px;border-bottom:1px solid var(--bg)}' +
        '$ .rs div span{color:var(--sub);font-weight:500}' +
        '$ .no{display:flex;flex-direction:column;align-items:center;gap:3px;animation:KF-in .25s ease-out}' +
        '$ .fn{width:34px;height:30px;background:var(--line);clip-path:polygon(0 0,100% 0,62% 55%,62% 100%,38% 85%,38% 55%);margin-bottom:6px}' +
        '$ .no .h{font-size:12px}' +
        '$ .no .bt{margin-top:6px;padding:6px 12px;font-size:11px}',
      init: function (el) {
        var data = [['무선 이어폰', '29,000원', 1, 1, 0], ['텀블러', '18,000원', 1, 0, 1], ['보조배터리', '45,000원', 0, 1, 1], ['양말 세트', '9,900원', 1, 1, 0]];
        var chips = qa(el, '.fl button'), out = q(el, '.out');
        function run() {
          var f = chips.map(function (c) { return c.classList.contains('on'); });
          var hit = data.filter(function (d) { return (!f[0] || d[2]) && (!f[1] || d[3]) && (!f[2] || d[4]); });
          if (hit.length) out.innerHTML = '<div class="rs">' + hit.slice(0, 3).map(function (d) { return '<div>' + d[0] + '<span>' + d[1] + '</span></div>'; }).join('') + (hit.length > 3 ? '<div><span>외 ' + (hit.length - 3) + '개</span></div>' : '') + '</div>';
          else {
            out.innerHTML = '<div class="no"><div class="fn" aria-hidden="true"></div><div class="h">조건에 맞는 상품이 없어요</div><div class="s">필터를 줄여보세요</div><button class="bt rst">필터 초기화</button></div>';
            q(out, '.rst').addEventListener('click', function () { chips.forEach(function (c) { c.classList.remove('on'); }); run(); });
          }
        }
        chips.forEach(function (c) { c.addEventListener('click', function () { c.classList.toggle('on'); run(); }); });
        el._reset = function () { chips.forEach(function (c) { c.classList.add('on'); }); run(); };
        run();
      },
      leave: function (el) { el._reset(); }
    },
    {
      ko: '오프라인', en: 'Offline empty state', hint: 'click',
      desc: '인터넷이 없어서 아무것도 보여줄 수 없을 때의 빈 화면이에요. 사용자 잘못이 아니라는 걸 알리고 다시 시도할 방법을 줄 때 써요.',
      prompt: '오프라인이라 콘텐츠를 못 불러올 때의 빈 화면을 만들어줘. 가운데에 구름 모양(원 3개를 겹친 도형)에 사선이 그어진 일러스트(64px), "인터넷에 연결되지 않았어요"(15px 굵게), "와이파이나 데이터를 확인해 주세요"(13px 회색), "다시 시도" 버튼을 세로로 놓아줘. 버튼을 누르면 버튼 안 스피너가 돌고, 연결되면 콘텐츠로 바뀌고 아니면 같은 화면을 유지해줘. 온라인으로 돌아오면 online 이벤트로 자동 재시도하고, 캐시된 콘텐츠가 있으면 빈 화면 대신 그걸 먼저 보여줘.',
      html: '<div class="bx"><div class="em"><div class="cl" aria-hidden="true"><i class="c1"></i><i class="c2"></i><i class="c3"></i><b></b></div><div class="h">인터넷에 연결되지 않았어요</div><div class="s">와이파이나 데이터를 확인해 주세요</div><button class="bt go">다시 시도</button></div>' +
        '<div class="ok"><div class="tg">연결됐어요</div><div class="rw"><i></i><span>오늘의 신상품 3개</span></div><div class="rw"><i class="g"></i><span>재입고 알림 1건</span></div><div class="rw"><i class="v"></i><span>이번 주 베스트 상품</span></div></div></div>',
      css: '$ .em{display:flex;flex-direction:column;align-items:center;gap:3px}' +
        '$ .cl{position:relative;width:64px;height:40px;margin-bottom:8px}' +
        '$ .cl i{position:absolute;background:var(--line);border-radius:50%}' +
        '$ .c1{left:6px;top:16px;width:24px;height:22px}' +
        '$ .c2{left:18px;top:4px;width:30px;height:30px}' +
        '$ .c3{left:36px;top:14px;width:24px;height:24px}' +
        '$ .cl::after{content:"";position:absolute;left:10px;right:8px;bottom:2px;height:12px;background:var(--line);border-radius:6px}' +
        '$ .cl b{position:absolute;left:30px;top:-4px;width:3px;height:48px;background:var(--sub);border-radius:2px;transform:rotate(-40deg);box-shadow:0 0 0 2px var(--white);z-index:1}' +
        '$ .go{margin-top:10px;min-width:84px}' +
        '$ .ok{display:none;width:100%;flex-direction:column;gap:7px;text-align:left;animation:KF-in .3s ease-out}' +
        '$ .tg{align-self:flex-start;font-size:10px;font-weight:700;color:var(--green);background:#e3f7ee;padding:3px 8px;border-radius:99px;margin-bottom:2px}' +
        '$ .rw{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:600}' +
        '$ .rw i{width:28px;height:28px;border-radius:8px;background:var(--blue-soft)}' +
        '$ .rw i.g{background:#e3f7ee}' +
        '$ .rw i.v{background:#f0ecff}' +
        '$.done .em{display:none}' +
        '$.done .ok{display:flex}',
      init: function (el) {
        var b = q(el, '.go');
        b.addEventListener('click', function () {
          if (b.disabled) return;
          b.disabled = true; b.innerHTML = '<span class="spn"></span>';
          later(el, function () { el.classList.add('done'); }, 900);
        });
      },
      leave: function (el) { clr(el); el.classList.remove('done'); var b = q(el, '.go'); b.disabled = false; b.textContent = '다시 시도'; }
    },
    {
      ko: '권한 필요', en: 'Permission needed', hint: 'click',
      desc: '카메라나 위치 같은 기기 권한이 없어서 기능을 못 쓸 때의 화면이에요. 시스템 팝업을 띄우기 전에 왜 필요한지 먼저 설명할 때 써요.',
      prompt: '포토 리뷰를 쓰려는데 카메라 권한이 없을 때의 빈 화면을 만들어줘. 가운데에 카메라 아이콘(56px 원, 옅은 파랑 배경), "사진을 찍으려면 카메라 권한이 필요해요"(14px 굵게), 쓰는 이유 한 줄(12px 회색), "권한 허용하기" 버튼을 놓아줘. 버튼을 누를 때만 시스템 권한 요청을 띄우고, 허용하면 카메라 화면으로 바뀌고, 거절하면 "설정에서 언제든 바꿀 수 있어요"와 설정 열기 링크를 보여줘. 이미 영구 거절한 상태라면 버튼 문구를 "설정으로 가기"로 바꿔줘.',
      html: '<div class="bx"><div class="em"><div class="ico">' + ic('camera', 22) + '</div><div class="h">사진을 찍으려면<br>카메라 권한이 필요해요</div><div class="s why">사진을 찍어 바로 리뷰에 올릴 수 있어요</div><button class="bt go">권한 허용하기</button></div>' +
        '<div class="dl"><b>\'하루마켓\'에서 카메라에<br>접근하려고 해요</b><div class="ac"><button class="no">허용 안 함</button><button class="yes">허용</button></div></div>' +
        '<div class="cam"><i class="k1"></i><i class="k2"></i><i class="k3"></i><i class="k4"></i><span>상품을 네모 안에 맞춰주세요</span><b></b></div></div>',
      css: '$ .em{display:flex;flex-direction:column;align-items:center;gap:3px}' +
        '$ .ico{width:44px;height:44px;border-radius:50%;background:var(--blue-soft);color:var(--blue);display:grid;place-items:center;margin-bottom:6px}' +
        '$ .h{font-size:12px}' +
        '$ .go{margin-top:8px}' +
        '$ .dl{position:absolute;inset:0;background:rgba(0,0,0,.4);display:none;align-items:center;justify-content:center;padding:0 22px}' +
        '$ .dl b{display:block;background:rgba(250,250,252,.98);border-radius:12px 12px 0 0;padding:14px 10px;font-size:11px;line-height:1.45}' +
        '$ .dl>*{width:100%}' +
        '$ .dl{flex-direction:column}' +
        '$ .ac{display:flex;border-top:1px solid var(--line);background:rgba(250,250,252,.98);border-radius:0 0 12px 12px;overflow:hidden}' +
        '$ .ac button{flex:1;padding:9px 0;font-size:11.5px;color:var(--blue)}' +
        '$ .ac button:hover{background:var(--bg)}' +
        '$ .ac .yes{font-weight:800;border-left:1px solid var(--line)}' +
        '$ .cam{position:absolute;inset:0;background:linear-gradient(160deg,#2b3340,#11161d);display:none;align-items:flex-end;justify-content:center;padding-bottom:14px;animation:KF-in .3s ease-out}' +
        '$ .cam i{position:absolute;width:18px;height:18px;border:2.5px solid #fff}' +
        '$ .k1{left:52px;top:28px;border-right:0!important;border-bottom:0!important;border-radius:6px 0 0 0}' +
        '$ .k2{right:52px;top:28px;border-left:0!important;border-bottom:0!important;border-radius:0 6px 0 0}' +
        '$ .k3{left:52px;bottom:52px;border-right:0!important;border-top:0!important;border-radius:0 0 0 6px}' +
        '$ .k4{right:52px;bottom:52px;border-left:0!important;border-top:0!important;border-radius:0 0 6px 0}' +
        '$ .cam span{position:absolute;top:10px;font-size:10px;color:rgba(255,255,255,.8)}' +
        '$ .cam b{width:30px;height:30px;border-radius:50%;background:#fff;box-shadow:0 0 0 3px rgba(255,255,255,.35)}' +
        '$.ask .dl{display:flex}' +
        '$.cam-on .cam{display:flex}' +
        '$.deny .why{color:var(--blue)}',
      init: function (el) {
        q(el, '.go').addEventListener('click', function () { el.classList.add('ask'); });
        q(el, '.yes').addEventListener('click', function () { el.classList.remove('ask'); el.classList.add('cam-on'); });
        q(el, '.no').addEventListener('click', function () { el.classList.remove('ask'); el.classList.add('deny'); q(el, '.why').textContent = '설정에서 언제든 바꿀 수 있어요'; q(el, '.go').textContent = '설정으로 가기'; });
      },
      leave: function (el) { el.classList.remove('ask', 'cam-on', 'deny'); q(el, '.why').textContent = '사진을 찍어 바로 리뷰에 올릴 수 있어요'; q(el, '.go').textContent = '권한 허용하기'; }
    },
    {
      ko: '모두 완료', en: 'All done / Inbox zero', hint: 'click',
      desc: '할 일을 다 끝내서 목록이 빈 상태예요. 허전한 빈 화면 대신 작은 축하로 성취감을 줄 때 써요.',
      prompt: '할 일을 모두 끝냈을 때의 빈 화면을 만들어줘. 마지막 항목을 체크하면 목록이 200ms 동안 접히고, 가운데에 해 모양 일러스트(노란 원과 짧은 선 8개)가 0.8배에서 튀어나오듯 나타나며 작은 색 점 6개가 퍼지게 해줘. 문구는 "할 일을 모두 끝냈어요"(15px 굵게)와 "오늘도 수고했어요"(13px 회색), 아래에 "새 할 일 추가" 보조 버튼을 둬줘. 축하 애니메이션은 600ms 안에 끝내고, prefers-reduced-motion이면 점 효과는 생략해줘.',
      html: '<div class="bx"><div class="ls"><div class="hd">오늘 할 일 <span>2</span></div><button class="it"><i></i>반품 택배 보내기</button><button class="it"><i></i>운동 30분</button></div>' +
        '<div class="em"><div class="sun" aria-hidden="true"><i></i><em class="f1"></em><em class="f2"></em><em class="f3"></em><em class="f4"></em><em class="f5"></em><em class="f6"></em></div><div class="h">할 일을 모두 끝냈어요</div><div class="s">오늘도 수고했어요</div><button class="bt gh add">새 할 일 추가</button></div></div>',
      css: '$ .ls{width:100%;display:flex;flex-direction:column;gap:6px;text-align:left}' +
        '$ .hd{font-weight:800;font-size:13px;margin-bottom:2px}' +
        '$ .hd span{color:var(--blue)}' +
        '$ .it{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:600;padding:9px 10px;border-radius:10px;background:var(--bg);text-align:left;transition:opacity .25s,color .2s}' +
        '$ .it:hover{background:var(--line)}' +
        '$ .it i{width:16px;height:16px;border-radius:50%;border:2px solid var(--sub2);flex:none;transition:all .2s}' +
        '$ .it.ck{color:var(--sub);text-decoration:line-through}' +
        '$ .it.ck i{background:var(--blue);border-color:var(--blue);box-shadow:inset 0 0 0 2px #fff}' +
        '$ .em{display:none;flex-direction:column;align-items:center;gap:3px}' +
        '$ .sun{position:relative;width:52px;height:52px;margin-bottom:8px;animation:KF-pop .45s cubic-bezier(.3,1.4,.5,1) both}' +
        '$ .sun i{position:absolute;inset:10px;border-radius:50%;background:var(--yellow);box-shadow:0 0 0 6px #fff3d4}' +
        '$ .sun em{position:absolute;left:24px;top:24px;width:5px;height:5px;border-radius:50%;animation:KF-burst .6s .1s ease-out both}' +
        '$ .f1{background:var(--blue);--x:-28px;--y:-14px}' +
        '$ .f2{background:var(--red);--x:28px;--y:-18px}' +
        '$ .f3{background:var(--green);--x:-30px;--y:16px}' +
        '$ .f4{background:var(--violet);--x:30px;--y:14px}' +
        '$ .f5{background:var(--blue);--x:0px;--y:-32px}' +
        '$ .f6{background:var(--yellow);--x:6px;--y:30px}' +
        '$ .add{margin-top:8px}' +
        '$.done .ls{display:none}' +
        '$.done .em{display:flex}' +
        '@keyframes KF-burst{from{transform:none;opacity:1}to{transform:translate(var(--x),var(--y));opacity:0}}',
      init: function (el) {
        var its = qa(el, '.it'), n = q(el, '.hd span');
        its.forEach(function (it) {
          it.addEventListener('click', function () {
            it.classList.toggle('ck');
            var left = its.filter(function (x) { return !x.classList.contains('ck'); }).length;
            n.textContent = left;
            if (!left) later(el, function () { el.classList.add('done'); }, 350);
          });
        });
        el._reset = function () { clr(el); el.classList.remove('done'); its.forEach(function (x) { x.classList.remove('ck'); }); n.textContent = 2; };
        q(el, '.add').addEventListener('click', el._reset);
      },
      leave: function (el) { el._reset(); }
    },
    {
      ko: '삭제 직후', en: 'Just deleted (undo)', hint: 'click',
      desc: '방금 마지막 항목을 지워서 비게 된 화면이에요. 실수일 수 있으니 되돌리기 버튼을 빈 화면 안에 크게 둘 때 써요.',
      prompt: '마지막 항목을 지운 직후의 빈 화면을 만들어줘. 항목의 휴지통 버튼을 누르면 줄이 250ms 동안 왼쪽으로 밀려 사라지고, 휴지통 일러스트(도형)와 "폴더를 휴지통으로 옮겼어요"(14px 굵게), "30일 안에 되돌릴 수 있어요"(12px 회색), "되돌리기" 버튼이 나타나게 해줘. 되돌리기를 누르면 항목이 원래 자리로 다시 들어오게 해줘. 실제 삭제는 바로 하지 말고 휴지통 이동(소프트 삭제)으로 처리하고, 되돌리기 버튼에 포커스를 옮겨줘.',
      html: '<div class="bx"><div class="ls"><div class="hd">내 폴더</div><div class="it"><i class="fd"></i><div><b>여행 사진</b><span>사진 24장</span></div><button class="del" aria-label="삭제">' + ic('trash', 15) + '</button></div></div>' +
        '<div class="em"><div class="tc" aria-hidden="true"><i class="lid"></i><i class="can"></i></div><div class="h">폴더를 휴지통으로 옮겼어요</div><div class="s">30일 안에 되돌릴 수 있어요</div><button class="bt un">되돌리기</button></div></div>',
      css: '$ .ls{width:100%;text-align:left;align-self:flex-start;height:100%}' +
        '$ .hd{font-weight:800;font-size:13px;margin-bottom:10px}' +
        '$ .it{display:flex;align-items:center;gap:9px;padding:10px;border-radius:12px;background:var(--bg);animation:KF-back .3s cubic-bezier(.2,.8,.2,1)}' +
        '$ .fd{width:30px;height:24px;border-radius:4px 7px 7px 7px;background:linear-gradient(#ffd36e,#ffc342);position:relative}' +
        '$ .it div{flex:1}' +
        '$ .it b{display:block;font-size:12px}' +
        '$ .it span{font-size:10.5px;color:var(--sub)}' +
        '$ .del{color:var(--sub);width:28px;height:28px;border-radius:8px;display:grid;place-items:center}' +
        '$ .del:hover{background:#fdecee;color:var(--red)}' +
        '$ .em{display:none;flex-direction:column;align-items:center;gap:3px;animation:KF-in .3s .1s both}' +
        '$ .tc{position:relative;width:40px;height:44px;margin-bottom:8px}' +
        '$ .lid{position:absolute;left:4px;right:4px;top:4px;height:5px;border-radius:3px;background:var(--sub2);transform-origin:left;animation:KF-lid .5s .2s both}' +
        '$ .can{position:absolute;left:8px;right:8px;top:12px;bottom:0;border-radius:3px 3px 8px 8px;background:var(--line)}' +
        '$ .un{margin-top:8px}' +
        '$.gone .ls{display:none}' +
        '$.gone .em{display:flex}' +
        '@keyframes KF-back{from{opacity:0;transform:translateX(-20px)}to{opacity:1;transform:none}}' +
        '@keyframes KF-lid{0%{transform:rotate(-25deg)}100%{transform:none}}',
      init: function (el) {
        q(el, '.del').addEventListener('click', function () { el.classList.add('gone'); q(el, '.un').focus({ preventScroll: true }); });
        q(el, '.un').addEventListener('click', function () { el.classList.remove('gone'); });
      },
      leave: function (el) { el.classList.remove('gone'); }
    },
    {
      ko: '오류 화면', en: 'Error page (404 / 500)', hint: 'click',
      desc: '없는 주소(404)나 서버 문제(500)로 페이지를 못 보여줄 때의 화면이에요. 겁주지 말고 갈 수 있는 길을 하나 열어줄 때 써요.',
      prompt: '404와 500 오류 페이지를 만들어줘. 가운데에 큰 숫자(56px, 굵기 900, 파란색)를 두되 가운데 0은 굵은 원 도형으로 바꾸고, 404는 "페이지를 찾을 수 없어요"/"홈으로 가기", 500은 "잠시 문제가 생겼어요"/"다시 시도" 버튼을 보여줘. 문구는 15px 굵게, 설명은 13px 회색으로 하고 기술 용어는 빼줘. 500은 다시 시도 시 3초 간격으로 최대 3번만 재요청하고, 두 페이지 모두 실제 HTTP 상태 코드를 내려주며 문서 제목에도 오류를 밝혀줘.',
      html: '<div class="bx"><div class="tb"><button class="on" data-c="404">404</button><button data-c="500">500</button></div><div class="big" aria-hidden="true"><span class="d1">4</span><i></i><span class="d2">4</span></div><div class="h ms">페이지를 찾을 수 없어요</div><div class="s sb">주소가 바뀌었거나 사라졌어요</div><button class="bt go">홈으로 가기</button><div class="msg"></div></div>',
      css: '$ .bx{gap:2px}' +
        '$ .tb{position:absolute;left:10px;top:10px;display:flex;background:var(--bg);border-radius:8px;padding:2px}' +
        '$ .tb button{font-size:10px;font-weight:700;color:var(--sub);padding:3px 8px;border-radius:6px}' +
        '$ .tb button.on{background:var(--white);color:var(--ink);box-shadow:0 1px 3px rgba(0,0,0,.08)}' +
        '$ .big{display:flex;align-items:center;gap:3px;font-size:42px;font-weight:900;color:var(--blue);line-height:1;margin:8px 0 6px;letter-spacing:-.04em}' +
        '$ .big i{width:30px;height:34px;border-radius:50%;border:7px solid var(--blue-soft);box-shadow:inset 0 0 0 0 var(--blue);animation:KF-wob 2.4s ease-in-out infinite}' +
        '$ .go{margin-top:8px}' +
        '$ .msg{position:absolute;bottom:8px;left:50%;transform:translate(-50%,8px);background:var(--ink);color:#fff;font-size:10.5px;font-weight:600;padding:5px 10px;border-radius:8px;opacity:0;transition:all .25s;white-space:nowrap}' +
        '$ .msg.on{opacity:1;transform:translate(-50%,0)}' +
        '@keyframes KF-wob{0%,100%{transform:rotate(0)}50%{transform:rotate(-10deg) scale(1.05)}}',
      init: function (el) {
        var c = '404', msg = q(el, '.msg');
        var T = { '404': ['4', '4', '페이지를 찾을 수 없어요', '주소가 바뀌었거나 사라졌어요', '홈으로 가기', '홈으로 이동했어요'], '500': ['5', '0', '잠시 문제가 생겼어요', '저희 쪽 문제예요. 곧 고칠게요', '다시 시도', '다시 불러오는 중이에요…'] };
        el._set = function (k) {
          c = k; var t = T[k];
          q(el, '.d1').textContent = t[0]; q(el, '.d2').textContent = t[1];
          q(el, '.ms').textContent = t[2]; q(el, '.sb').textContent = t[3]; q(el, '.go').textContent = t[4];
          qa(el, '.tb button').forEach(function (b) { b.classList.toggle('on', b.dataset.c === k); });
        };
        on(el, '.tb button', 'click', function (e) { el._set(e.currentTarget.dataset.c); });
        q(el, '.go').addEventListener('click', function () {
          msg.textContent = T[c][5]; msg.classList.add('on');
          clr(el); later(el, function () { msg.classList.remove('on'); }, 1500);
        });
      },
      leave: function (el) { clr(el); q(el, '.msg').classList.remove('on'); el._set('404'); }
    },
    {
      ko: '잠김', en: 'Locked / Paywall', hint: 'click',
      desc: '유료 회원이나 특정 조건을 갖춰야 볼 수 있는 콘텐츠를 가려둔 상태예요. 무엇이 숨어 있는지 살짝 보여줘서 열어볼 이유를 줄 때 써요.',
      prompt: '멤버십 전용 스타일 가이드를 가리는 잠김 화면을 만들어줘. 본문 첫 2줄은 그대로 보여주고, 나머지는 blur(4px)와 아래로 갈수록 흰색이 되는 그라데이션으로 가려줘. 그 위에 자물쇠 아이콘(40px 원), "멤버십 회원만 볼 수 있어요"(14px 굵게), 가격 안내(12px 회색), "7일 무료로 열어보기" 버튼을 띄워줘. 버튼을 누르면 흐림이 400ms 동안 풀리며 본문이 드러나게 해줘. 가린 본문은 서버에서 아예 보내지 않고, 스크린 리더에도 잠김 상태를 알려줘.',
      html: '<div class="bx"><div class="art"><b>이번 시즌 스타일 가이드</b><p class="o">올여름 린넨이 다시 인기인 이유는</p><div class="bl"><p>가볍고 바람이 잘 통해서 한여름에도 구김까지 멋으로 보이기 때문이에요.</p><p>다음 주에는 새 컬렉션을 먼저 공개해요.</p></div></div>' +
        '<div class="lk"><div class="ico">' + ic('lock', 16) + '</div><div class="h">멤버십 회원만 볼 수 있어요</div><div class="s">7일 무료, 이후 월 4,900원</div><button class="bt go">7일 무료로 열어보기</button></div></div>',
      css: '$ .bx{justify-content:flex-start;text-align:left;align-items:stretch}' +
        '$ .art b{font-size:13px;font-weight:800}' +
        '$ .art p{margin:6px 0 0;font-size:11.5px;line-height:1.55;color:var(--ink2)}' +
        '$ .bl{filter:blur(4px);transition:filter .45s ease}' +
        '$ .lk{position:absolute;left:0;right:0;bottom:0;top:52px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;background:linear-gradient(rgba(255,255,255,0),#fff 38%);transition:opacity .35s,transform .35s;text-align:center}' +
        '$ .ico{width:32px;height:32px;border-radius:50%;background:var(--ink);color:#fff;display:grid;place-items:center;margin:10px 0 4px}' +
        '$ .h{font-size:12px}' +
        '$ .go{margin-top:6px;padding:7px 12px;font-size:11px}' +
        '$.open .bl{filter:none}' +
        '$.open .lk{opacity:0;transform:translateY(10px);pointer-events:none}',
      init: function (el) { q(el, '.go').addEventListener('click', function () { el.classList.add('open'); }); },
      leave: function (el) { el.classList.remove('open'); }
    }
  ]));

  /* =========================================================
     3) 로딩 패턴
     ========================================================= */
  UX.items('loading', prep('loading', [
    {
      ko: '스피너', en: 'Spinner', hint: 'hover',
      desc: '빙글빙글 도는 원으로 처리 중임을 알리는 가장 기본 로딩 표시예요. 얼마나 걸릴지 모르는 짧은 대기(1~3초)에 써요.',
      prompt: '데이터를 불러오는 동안 보여줄 원형 스피너를 만들어줘. 지름 32px, 두께 3px 링에서 4분의 1만 파란색(#3182f6), 나머지는 옅은 파랑으로 하고 0.8초에 한 바퀴 linear로 돌려줘. 아래 8px 간격으로 "불러오는 중이에요"(13px 회색)를 두고, 끝나면 스피너가 200ms 동안 초록 체크로 바뀌게 해줘. 300ms 안에 끝나는 요청엔 스피너를 띄우지 말고, role="status"와 aria-label을 넣어줘.',
      html: '<div class="bx"><div class="sp"><i class="ring"></i><i class="ok">' + ic('check', 18, 3) + '</i></div><div class="s t0">불러오는 중이에요</div><div class="s t1">다 불러왔어요</div></div>',
      css: '$ .bx{gap:10px}' +
        '$ .sp{position:relative;width:36px;height:36px}' +
        '$ .ring{position:absolute;inset:0;border-radius:50%;border:3.5px solid var(--blue-soft);border-top-color:var(--blue);animation:KF-rot .8s linear infinite}' +
        '$ .ok{position:absolute;inset:0;border-radius:50%;background:var(--green);color:#fff;display:grid;place-items:center;opacity:0;transform:scale(.4)}' +
        '$ .t1{display:none;color:var(--green);font-weight:700}' +
        '$.hov .ring{animation:KF-rot .8s linear infinite,KF-hide .2s 1.8s forwards}' +
        '$.hov .ok{animation:KF-pop .35s 1.9s cubic-bezier(.3,1.4,.5,1) forwards}' +
        '$.hov .t0{animation:KF-gone 0s 1.9s forwards}' +
        '$.hov .t1{display:block;opacity:0;animation:KF-in .3s 1.95s forwards;margin-top:-22px}' +
        '@keyframes KF-hide{to{opacity:0;transform:scale(.6)}}' +
        '@keyframes KF-gone{to{opacity:0}}'
    },
    {
      ko: '스켈레톤', en: 'Skeleton screen', hint: 'hover',
      desc: '실제 내용이 들어갈 자리를 회색 뼈대로 먼저 그려두는 로딩 방식이에요. 화면 구조가 정해진 목록, 카드, 프로필에서 기다림을 짧게 느끼게 해줘요.',
      prompt: '피드 카드용 스켈레톤 로딩을 만들어줘. 실제 카드와 똑같은 크기로 원형 아바타(36px), 이름 줄(너비 40%, 높이 10px), 날짜 줄(25%), 16:9 이미지 자리, 본문 2줄(100%, 70%)을 회색(#eef0f3) 둥근 막대로 배치해줘. 왼쪽에서 오른쪽으로 1.2초 주기의 밝은 빛이 지나가게(shimmer) 하고, 데이터가 오면 300ms 크로스페이드로 진짜 내용으로 바꿔줘. 레이아웃이 밀리지 않게 크기를 고정하고, 컨테이너에 aria-busy="true"를 넣어줘.',
      html: '<div class="bx"><div class="lay sl"><div class="top"><i class="sk av"></i><div><i class="sk l1"></i><i class="sk l2"></i></div></div><i class="sk im"></i><i class="sk l3"></i><i class="sk l4"></i></div>' +
        '<div class="lay rl"><div class="top"><i class="av r"></i><div><b>오민석</b><span>3분 전</span></div></div><i class="im r"></i><p>주말에 다녀온 바다 사진이에요. 날씨가 정말 좋았어요.</p></div></div>',
      css: '$ .bx{display:block;padding:14px}' +
        '$ .lay{position:absolute;inset:14px;display:flex;flex-direction:column;gap:7px;text-align:left}' +
        '$ .top{display:flex;gap:8px;align-items:center}' +
        '$ .top div{display:flex;flex-direction:column;gap:5px}' +
        '$ .av{width:30px;height:30px;border-radius:50%!important;display:block}' +
        '$ .l1{width:64px;height:9px;display:block}' +
        '$ .l2{width:40px;height:8px;display:block}' +
        '$ .im{display:block;height:74px;border-radius:10px}' +
        '$ .l3{display:block;height:9px;width:100%}' +
        '$ .l4{display:block;height:9px;width:68%}' +
        '$ .rl{opacity:0}' +
        '$ .av.r{background:linear-gradient(135deg,#3182f6,#7c5cff)}' +
        '$ .rl b{font-size:12px}' +
        '$ .rl span{font-size:10px;color:var(--sub)}' +
        '$ .im.r{background:linear-gradient(180deg,#8fd0ff 0 55%,#3182f6 55% 70%,#ffe3a8 70%)}' +
        '$ .rl p{margin:0;font-size:11px;line-height:1.45;color:var(--ink2)}' +
        '$.hov .sl{animation:KF-gone .3s 1.2s forwards}' +
        '$.hov .rl{animation:KF-show .3s 1.2s forwards}' +
        '@keyframes KF-gone{to{opacity:0}}' +
        '@keyframes KF-show{to{opacity:1}}'
    },
    {
      ko: '진행바', en: 'Progress bar', hint: 'hover',
      desc: '얼마나 진행됐는지 막대 길이로 보여주는 로딩 표시예요. 업로드, 다운로드처럼 전체 양을 알 수 있는 작업에 써요.',
      prompt: '파일 업로드 진행바를 만들어줘. 카드 안에 파일 아이콘, 파일 이름(13px 굵게), 높이 6px 둥근 막대(배경 #f2f4f6, 채움 #3182f6)를 놓고 오른쪽에 퍼센트(13px 굵게), 아래에 "4.2MB / 12MB"(11px 회색)를 둬줘. 막대 너비는 200ms ease-out으로 부드럽게 늘고, 100%가 되면 막대가 초록으로 바뀌며 "업로드 완료"로 바꿔줘. 취소 버튼(X)도 넣고, role="progressbar"와 aria-valuenow를 갱신해줘.',
      html: '<div class="bx"><div class="top"><div class="fi">' + ic('file', 16) + '</div><div class="nm"><b>여행사진_12장.zip</b><span class="mb">4.2MB / 12MB</span></div><b class="pc">35%</b></div><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="35"><i style="width:35%"></i></div><div class="s st">올리는 중…</div></div>',
      css: '$ .bx{align-items:stretch;text-align:left;gap:10px;padding:18px}' +
        '$ .top{display:flex;align-items:center;gap:9px}' +
        '$ .fi{width:32px;height:32px;border-radius:9px;background:var(--blue-soft);color:var(--blue);display:grid;place-items:center;flex:none}' +
        '$ .nm{flex:1;min-width:0}' +
        '$ .nm b{display:block;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
        '$ .nm span{font-size:10.5px;color:var(--sub)}' +
        '$ .pc{font-size:14px;font-weight:800;font-variant-numeric:tabular-nums}' +
        '$ .bar{height:6px;border-radius:6px;background:var(--bg);overflow:hidden}' +
        '$ .bar i{display:block;height:100%;background:var(--blue);border-radius:6px;transition:width .2s ease-out,background .3s}' +
        '$.fin .bar i{background:var(--green)}' +
        '$.fin .st{color:var(--green);font-weight:700}',
      init: function (el) {
        el._set = function (p) {
          q(el, '.bar i').style.width = p + '%'; q(el, '.pc').textContent = Math.round(p) + '%';
          q(el, '.bar').setAttribute('aria-valuenow', Math.round(p));
          q(el, '.mb').textContent = (12 * p / 100).toFixed(1) + 'MB / 12MB';
          el.classList.toggle('fin', p >= 100); q(el, '.st').textContent = p >= 100 ? '업로드 완료' : '올리는 중…';
        };
      },
      enter: function (el) {
        var p = 0; el._set(0);
        el._iv = setInterval(function () { p = Math.min(100, p + 2 + Math.random() * 6); el._set(p); if (p >= 100) clearInterval(el._iv); }, 90);
      },
      leave: function (el) { clr(el); el._set(35); }
    },
    {
      ko: '진행 링', en: 'Progress ring', hint: 'hover',
      desc: '원 테두리가 차오르며 진행률을 보여주는 로딩 표시예요. 공간이 좁거나 퍼센트 숫자를 가운데 크게 보여주고 싶을 때 써요.',
      prompt: '원형 진행 링 로딩을 만들어줘. SVG로 지름 96px, 두께 8px 원을 그리고 배경 링은 #f2f4f6, 진행 링은 #3182f6에 끝을 둥글게(stroke-linecap round) 해서 12시 방향부터 시계방향으로 차오르게 해줘. 가운데에 퍼센트 숫자(22px 굵게)와 아래 "분석 중"(11px 회색)을 넣고, stroke-dashoffset을 250ms ease-out으로 바꿔줘. 100%가 되면 링이 초록으로 바뀌고 숫자 대신 체크가 나타나게 하고, role="progressbar"를 넣어줘.',
      html: '<div class="bx"><div class="rg"><svg width="96" height="96" viewBox="0 0 96 96"><circle cx="48" cy="48" r="40" class="b"/><circle cx="48" cy="48" r="40" class="f"/></svg><div class="ct"><b>72%</b><span>분석 중</span></div></div></div>',
      css: '$ .rg{position:relative;width:96px;height:96px}' +
        '$ svg{transform:rotate(-90deg)}' +
        '$ circle{fill:none;stroke-width:8}' +
        '$ .b{stroke:var(--bg)}' +
        '$ .f{stroke:var(--blue);stroke-linecap:round;stroke-dasharray:251.3;stroke-dashoffset:70.4;transition:stroke-dashoffset .25s ease-out,stroke .3s}' +
        '$ .ct{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}' +
        '$ .ct b{font-size:20px;font-weight:800;font-variant-numeric:tabular-nums;letter-spacing:-.02em}' +
        '$ .ct span{font-size:10px;color:var(--sub)}' +
        '$.fin .f{stroke:var(--green)}' +
        '$.fin .ct b{color:var(--green)}',
      init: function (el) {
        el._set = function (p) {
          q(el, '.f').style.strokeDashoffset = 251.3 * (1 - p / 100);
          q(el, '.ct b').textContent = p >= 100 ? '✓' : Math.round(p) + '%';
          q(el, '.ct span').textContent = p >= 100 ? '완료' : '분석 중';
          el.classList.toggle('fin', p >= 100);
        };
      },
      enter: function (el) {
        var p = 0; el._set(0);
        el._iv = setInterval(function () { p = Math.min(100, p + 1.5 + Math.random() * 4); el._set(p); if (p >= 100) clearInterval(el._iv); }, 80);
      },
      leave: function (el) { clr(el); el._set(72); }
    },
    {
      ko: '단계 표시', en: 'Step text loading', hint: 'hover',
      desc: '지금 무슨 일을 하는 중인지 문구를 바꿔 가며 알려주는 로딩이에요. 10초 넘게 걸리는 분석, 변환 작업에서 멈춘 것처럼 보이지 않게 해줘요.',
      prompt: '오래 걸리는 작업에 쓸 단계별 로딩 문구를 만들어줘. 가운데 아이콘 위로 "업로드 중" → "분석 중" → "완료" 문구(15px 굵게)가 바뀌고, 문구는 바뀔 때마다 위로 8px 밀려 올라가며 250ms 크로스페이드로 교체돼. 아래에는 단계 점 3개를 두고 지난 단계는 파란 체크, 현재 단계는 커지며 깜박이게 해줘. 각 단계는 서버 상태에 맞춰 넘기고, 문구 영역은 aria-live="polite"로 읽어줘.',
      html: '<div class="bx"><div class="ic"><span class="spn b"></span><i class="ok">' + ic('check', 18, 3) + '</i></div><div class="tx" aria-live="polite"><b>업로드 중</b></div><div class="s sub">파일 3개를 올리고 있어요</div><div class="st"><i class="on"></i><i></i><i></i></div></div>',
      css: '$ .bx{gap:4px}' +
        '$ .ic{width:42px;height:42px;border-radius:50%;background:var(--blue-soft);display:grid;place-items:center;margin-bottom:8px;position:relative}' +
        '$ .ic .spn{width:20px;height:20px;border-width:2.5px}' +
        '$ .ok{position:absolute;inset:0;border-radius:50%;background:var(--green);color:#fff;display:none;place-items:center;animation:KF-pop .35s cubic-bezier(.3,1.4,.5,1)}' +
        '$.fin .ok{display:grid}' +
        '$ .tx{height:20px;overflow:hidden}' +
        '$ .tx b{display:block;font-size:14px;font-weight:800;animation:KF-up .3s cubic-bezier(.2,.8,.2,1)}' +
        '$ .st{display:flex;gap:6px;margin-top:10px}' +
        '$ .st i{width:6px;height:6px;border-radius:50%;background:var(--line);transition:all .3s}' +
        '$ .st i.on{background:var(--blue);transform:scale(1.4)}' +
        '$ .st i.dn{background:var(--blue)}' +
        '@keyframes KF-up{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}',
      init: function (el) {
        var S = [['업로드 중', '파일 3개를 올리고 있어요'], ['분석 중', '내용을 꼼꼼히 읽고 있어요'], ['완료', '결과를 확인해 보세요']];
        el._set = function (n) {
          q(el, '.tx').innerHTML = '<b>' + S[n][0] + '</b>'; q(el, '.sub').textContent = S[n][1];
          qa(el, '.st i').forEach(function (d, i) { d.className = i < n || n === 2 ? 'dn' : i === n ? 'on' : ''; });
          el.classList.toggle('fin', n === 2);
        };
      },
      enter: function (el) { el._set(0); later(el, function () { el._set(1); }, 1300); later(el, function () { el._set(2); }, 2700); },
      leave: function (el) { clr(el); el._set(0); }
    },
    {
      ko: '블러업', en: 'Blur-up image', hint: 'hover',
      desc: '아주 작은 흐린 미리보기를 먼저 깔고 원본이 오면 선명하게 바꾸는 이미지 로딩이에요. 큰 사진이 많은 피드나 상세 페이지에서 빈 칸을 없애줘요.',
      prompt: '이미지 블러업 로딩을 만들어줘. 원본 대신 20px 크기 썸네일(또는 대표 색)을 같은 비율 박스에 깔고 filter: blur(12px)와 scale(1.08)로 흐리게 보여줘. 원본 이미지가 onload되면 위에 겹쳐 놓고 600ms ease-out으로 blur 0, scale 1로 선명해지게 해줘. 박스는 aspect-ratio로 크기를 미리 잡아 레이아웃이 밀리지 않게 하고, 모서리는 12px, 이미지는 loading="lazy"와 alt를 넣어줘.',
      html: '<div class="bx"><div class="im"><div class="pic"><i class="sun"></i><i class="m1"></i><i class="m2"></i><i class="sea"></i></div><span class="bd"><span class="spn"></span>불러오는 중</span></div><div class="cap"><b>제주 협재 해변</b><span class="s">3.4MB · 4032×3024</span></div></div>',
      css: '$ .bx{padding:12px;gap:8px;justify-content:flex-start}' +
        '$ .im{position:relative;width:100%;height:118px;border-radius:12px;overflow:hidden;flex:none}' +
        '$ .pic{position:absolute;inset:0;background:linear-gradient(#7cc4ff,#cfe9ff);filter:blur(12px);transform:scale(1.12);transition:filter .7s ease-out,transform .7s ease-out}' +
        '$ .pic i{position:absolute;display:block}' +
        '$ .sun{width:26px;height:26px;border-radius:50%;background:#ffe08a;right:28px;top:16px;box-shadow:0 0 0 6px rgba(255,224,138,.35)}' +
        '$ .m1{left:-10px;bottom:30px;width:120px;height:60px;background:#5aa36f;clip-path:polygon(0 100%,45% 10%,100% 100%)}' +
        '$ .m2{left:70px;bottom:30px;width:130px;height:48px;background:#3e8a5a;clip-path:polygon(0 100%,55% 0,100% 100%)}' +
        '$ .sea{left:0;right:0;bottom:0;height:34px;background:linear-gradient(#2f7fe0,#1b5fb8)}' +
        '$ .bd{position:absolute;left:8px;bottom:8px;display:flex;gap:5px;align-items:center;font-size:10px;font-weight:700;color:#fff;background:rgba(0,0,0,.35);padding:4px 8px;border-radius:99px;transition:opacity .3s}' +
        '$ .bd .spn{width:10px;height:10px;border-width:1.5px}' +
        '$ .cap{width:100%;text-align:left;display:flex;justify-content:space-between;align-items:baseline}' +
        '$ .cap b{font-size:12px}' +
        '$.hov .pic{filter:none;transform:none;transition-delay:.5s}' +
        '$.hov .bd{opacity:0;transition-delay:.5s}'
    },
    {
      ko: '낙관적 UI', en: 'Optimistic UI', hint: 'click',
      desc: '서버 응답을 기다리지 않고 성공할 거라 보고 화면부터 바꾸는 방식이에요. 좋아요처럼 거의 실패하지 않는 동작을 즉시 반응하게 만들고, 실패하면 되돌려요.',
      prompt: '좋아요 버튼을 낙관적 UI로 만들어줘. 누르는 즉시 하트를 빨간색으로 채우고 숫자를 +1 하며 하트가 150ms 동안 1.25배로 튀게 한 뒤, 뒤에서 API를 호출해줘. 응답이 성공이면 그대로 두고, 실패하면 하트와 숫자를 원래대로 되돌리면서 "좋아요를 반영하지 못했어요" 토스트를 3초 보여줘. 요청 중 연타하면 마지막 상태만 서버에 보내도록 300ms 디바운스하고, 버튼에 aria-pressed를 갱신해줘.',
      html: '<div class="bx"><div class="post"><i class="th"></i><div class="mt"><b>오늘의 노을</b><span class="s">@sunset_lover</span></div></div><div class="row"><button class="lk" aria-pressed="false">' + ic('heart', 20) + '<b class="cn">128</b></button><span class="stt"></span></div><label class="fail"><input type="checkbox"><i></i>서버 실패 가정</label><div class="tst">좋아요를 반영하지 못했어요</div></div>',
      css: '$ .bx{align-items:stretch;justify-content:flex-start;text-align:left;gap:8px;padding:14px}' +
        '$ .post{display:flex;gap:9px;align-items:center}' +
        '$ .th{width:46px;height:46px;border-radius:10px;background:linear-gradient(160deg,#ff9a76,#7c5cff);flex:none}' +
        '$ .mt b{display:block;font-size:12.5px}' +
        '$ .row{display:flex;align-items:center;gap:8px;padding:4px 0}' +
        '$ .lk{display:flex;align-items:center;gap:5px;padding:6px 10px;border-radius:99px;background:var(--bg);color:var(--sub)}' +
        '$ .lk:hover{background:var(--line)}' +
        '$ .lk b{font-size:13px;font-weight:800;color:var(--ink);font-variant-numeric:tabular-nums}' +
        '$ .lk.on{color:var(--red);background:#fdecee}' +
        '$ .lk.on svg{fill:var(--red)}' +
        '$ .lk.bump svg{animation:KF-bump .3s cubic-bezier(.3,1.6,.5,1)}' +
        '$ .lk.shake{animation:KF-shake .3s}' +
        '$ .stt{font-size:10.5px;color:var(--sub)}' +
        '$ .stt.ok{color:var(--green)}' +
        '$ .fail{display:flex;align-items:center;gap:6px;font-size:10.5px;color:var(--ink2);cursor:pointer;margin-top:auto}' +
        '$ .fail input{position:absolute;opacity:0}' +
        '$ .fail i{width:26px;height:15px;border-radius:99px;background:var(--line);position:relative;transition:background .2s}' +
        '$ .fail i::after{content:"";position:absolute;left:2px;top:2px;width:11px;height:11px;border-radius:50%;background:#fff;transition:transform .2s}' +
        '$ .fail input:checked+i{background:var(--red)}' +
        '$ .fail input:checked+i::after{transform:translateX(11px)}' +
        '$ .tst{position:absolute;left:12px;right:12px;bottom:10px;background:var(--ink);color:#fff;font-size:10.5px;font-weight:600;padding:7px 10px;border-radius:9px;opacity:0;transform:translateY(8px);transition:all .25s;pointer-events:none}' +
        '$ .tst.on{opacity:1;transform:none}' +
        '@keyframes KF-bump{50%{transform:scale(1.3)}}' +
        '@keyframes KF-shake{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}',
      init: function (el) {
        var lk = q(el, '.lk'), cn = q(el, '.cn'), st = q(el, '.stt'), fl = q(el, '.fail input'), tst = q(el, '.tst');
        var liked = false, n = 128;
        function paint() { lk.classList.toggle('on', liked); lk.setAttribute('aria-pressed', liked); cn.textContent = n; }
        el._reset = function () { clr(el); liked = false; n = 128; paint(); st.textContent = ''; st.className = 'stt'; tst.classList.remove('on'); fl.checked = false; };
        lk.addEventListener('click', function () {
          var prev = [liked, n];
          liked = !liked; n += liked ? 1 : -1; paint();
          lk.classList.remove('bump', 'shake'); void lk.offsetWidth; if (liked) lk.classList.add('bump');
          st.className = 'stt'; st.textContent = '서버에 저장 중…';
          clr(el);
          later(el, function () {
            if (fl.checked) {
              liked = prev[0]; n = prev[1]; paint(); lk.classList.add('shake');
              st.textContent = '되돌렸어요'; tst.classList.add('on');
              later(el, function () { tst.classList.remove('on'); }, 2200);
            } else { st.className = 'stt ok'; st.textContent = '저장됐어요 ✓'; }
          }, 900);
        });
      },
      leave: function (el) { el._reset(); }
    },
    {
      ko: '스트리밍 텍스트', en: 'Streaming text', hint: 'hover',
      desc: 'AI 답변처럼 완성된 글을 한 번에 주지 않고 만들어지는 대로 흘려 보여주는 방식이에요. 응답이 길어도 첫 글자가 바로 보여서 덜 기다리게 느껴요.',
      prompt: 'AI 채팅의 스트리밍 텍스트 응답을 만들어줘. 사용자 말풍선(오른쪽, 파란 배경) 아래 AI 말풍선(왼쪽, 회색 배경 #f2f4f6, 모서리 14px)에 처음 600ms는 점 3개가 차례로 튀는 입력 중 표시를 보여주고, 이후 서버에서 오는 토큰을 받는 대로 이어 붙여줘. 글 끝에는 1초 주기로 깜박이는 막대 커서를 두고, 완료되면 커서를 없애줘. 사용자가 위로 스크롤하면 자동 스크롤을 멈추고, "응답 중지" 버튼과 aria-live="polite"를 넣어줘.',
      html: '<div class="bx"><div class="me">다음 주 제주 날씨 어때?</div><div class="ai"><span class="dots"><i></i><i></i><i></i></span><span class="tx">다음 주 제주는 대체로 맑고 낮 기온은 18도 안팎이에요. 수요일엔 비 소식이 있으니 우산을 챙기세요.</span></div></div>',
      css: '$ .bx{align-items:stretch;justify-content:flex-start;gap:8px;padding:14px}' +
        '$ .me{align-self:flex-end;background:var(--blue);color:#fff;font-size:11.5px;font-weight:600;padding:7px 10px;border-radius:14px 14px 4px 14px}' +
        '$ .ai{align-self:flex-start;max-width:92%;background:var(--bg);font-size:11.5px;line-height:1.55;padding:8px 10px;border-radius:14px 14px 14px 4px;text-align:left;min-height:32px}' +
        '$ .dots{display:none;gap:3px;padding:5px 0}' +
        '$ .dots i{width:5px;height:5px;border-radius:50%;background:var(--sub);animation:KF-b 1s infinite}' +
        '$ .dots i:nth-child(2){animation-delay:.15s}' +
        '$ .dots i:nth-child(3){animation-delay:.3s}' +
        '$.typing .dots{display:flex}' +
        '$.typing .tx{display:none}' +
        '$ .tx.st::after{content:"";display:inline-block;width:2px;height:12px;background:var(--blue);margin-left:2px;vertical-align:-2px;animation:KF-blink 1s steps(1) infinite}' +
        '@keyframes KF-b{0%,60%,100%{transform:none;opacity:.5}30%{transform:translateY(-3px);opacity:1}}' +
        '@keyframes KF-blink{50%{opacity:0}}',
      init: function (el) { el._full = q(el, '.tx').textContent; },
      enter: function (el) {
        var tx = q(el, '.tx'), full = el._full, i = 0;
        tx.textContent = ''; el.classList.add('typing');
        later(el, function () {
          el.classList.remove('typing'); tx.classList.add('st');
          el._iv = setInterval(function () {
            i += 1 + Math.floor(Math.random() * 3); tx.textContent = full.slice(0, i);
            if (i >= full.length) { clearInterval(el._iv); tx.classList.remove('st'); }
          }, 45);
        }, 700);
      },
      leave: function (el) { clr(el); el.classList.remove('typing'); var tx = q(el, '.tx'); tx.classList.remove('st'); tx.textContent = el._full; }
    },
    {
      ko: '로딩 버튼', en: 'Loading button', hint: 'click',
      desc: '누른 버튼 안에서 바로 스피너를 돌려 처리 중임을 알리는 방식이에요. 결제, 저장처럼 중복 클릭을 막아야 하는 버튼에 써요.',
      prompt: '결제 버튼에 로딩 상태를 넣어줘. 버튼(높이 52px, 모서리 14px, 파란색)을 누르면 글자를 숨기고 가운데에 18px 흰색 스피너를 돌리며, 버튼 너비는 그대로 유지하고 disabled로 중복 클릭을 막아줘. 성공하면 배경이 300ms 동안 초록으로 바뀌며 "결제 완료 ✓"를 보여주고 1.5초 뒤 다음 화면으로 넘어가게 해줘. 실패하면 원래 버튼으로 돌아오고 아래에 오류 문구를 띄우고, 로딩 중에는 aria-busy="true"를 넣어줘.',
      html: '<div class="bx"><div class="sum"><span class="s">총 결제금액</span><b>32,000원</b></div><button class="bt pay"><span class="lb">32,000원 결제하기</span></button></div>',
      css: '$ .bx{gap:16px;padding:20px}' +
        '$ .sum{display:flex;flex-direction:column;gap:2px}' +
        '$ .sum b{font-size:22px;font-weight:800;letter-spacing:-.02em}' +
        '$ .pay{width:100%;height:44px;font-size:13px;border-radius:12px;display:grid;place-items:center;transition:background .3s,transform .15s}' +
        '$ .pay .spn{width:18px;height:18px}' +
        '$ .pay.ing{background:#5a9bf8;pointer-events:none}' +
        '$ .pay.ok{background:var(--green);pointer-events:none}' +
        '$ .pay.ok .lb{animation:KF-in .25s}',
      init: function (el) {
        var b = q(el, '.pay');
        el._reset = function () { clr(el); b.className = 'bt pay'; b.innerHTML = '<span class="lb">32,000원 결제하기</span>'; b.removeAttribute('aria-busy'); };
        b.addEventListener('click', function () {
          b.classList.add('ing'); b.setAttribute('aria-busy', 'true'); b.innerHTML = '<span class="spn"></span>';
          later(el, function () { b.className = 'bt pay ok'; b.removeAttribute('aria-busy'); b.innerHTML = '<span class="lb">결제 완료 ✓</span>'; }, 1400);
          later(el, el._reset, 3000);
        });
      },
      leave: function (el) { el._reset(); }
    }
  ]));

  /* =========================================================
     4) 진행 상황
     ========================================================= */
  UX.items('progress', prep('progress', [
    {
      ko: '단계 표시', en: 'Stepper', hint: 'click',
      desc: '여러 단계로 나뉜 과정에서 지금 몇 번째인지 보여주는 표시예요. 가입, 주문, 신청처럼 3~5단계짜리 흐름에 써요.',
      prompt: '3단계 스텝퍼를 만들어줘. 위에 번호 원(28px) 3개를 2px 선으로 잇고, 아래에 단계 이름(정보 입력, 결제, 완료)을 12px로 둬줘. 지난 단계는 파란 원에 흰 체크, 현재 단계는 파란 테두리와 굵은 글씨, 남은 단계는 회색으로 하고, 선은 지난 구간만 300ms 동안 파랗게 차오르게 해줘. 아래에 "이전"/"다음" 버튼을 두고 지난 단계 원을 누르면 그 단계로 돌아가게 해줘. 현재 단계에 aria-current="step"을 넣어줘.',
      html: '<div class="bx"><div class="sp"><div class="ln"><i></i></div><button class="dt" data-i="0"><i>1</i><span>정보 입력</span></button><button class="dt" data-i="1"><i>2</i><span>결제</span></button><button class="dt" data-i="2"><i>3</i><span>완료</span></button></div><div class="ms"></div><div class="ac"><button class="bt gh pv">이전</button><button class="bt nx">다음</button></div></div>',
      css: '$ .bx{gap:12px;padding:16px}' +
        '$ .sp{position:relative;display:flex;justify-content:space-between;width:100%}' +
        '$ .ln{position:absolute;left:26px;right:26px;top:12px;height:2px;background:var(--line)}' +
        '$ .ln i{display:block;height:100%;width:0;background:var(--blue);transition:width .3s cubic-bezier(.4,0,.2,1)}' +
        '$ .dt{position:relative;display:flex;flex-direction:column;align-items:center;gap:5px;width:52px;cursor:default}' +
        '$ .dt i{width:24px;height:24px;border-radius:50%;background:var(--white);border:2px solid var(--line);color:var(--sub);font-style:normal;font-size:11px;font-weight:800;display:grid;place-items:center;transition:all .25s}' +
        '$ .dt span{font-size:10px;color:var(--sub);font-weight:600}' +
        '$ .dt.cur i{border-color:var(--blue);color:var(--blue);box-shadow:0 0 0 4px var(--blue-soft)}' +
        '$ .dt.cur span{color:var(--ink);font-weight:800}' +
        '$ .dt.dn{cursor:pointer}' +
        '$ .dt.dn i{background:var(--blue);border-color:var(--blue);color:#fff}' +
        '$ .ms{font-size:12px;font-weight:700;min-height:18px}' +
        '$ .ac{display:flex;gap:6px;width:100%}' +
        '$ .ac .bt{flex:1}' +
        '$ .pv:disabled{opacity:.4;pointer-events:none}',
      init: function (el) {
        var M = ['배송 받을 정보를 입력해 주세요', '결제 수단을 골라주세요', '주문을 완료했어요'];
        var dts = qa(el, '.dt');
        el._set = function (n) {
          el._n = n;
          dts.forEach(function (d, i) {
            d.className = 'dt' + (i < n || (n === 2 && i === 2) ? ' dn' : '') + (i === n && n < 2 ? ' cur' : '');
            q(d, 'i').innerHTML = (i < n || (n === 2 && i === 2)) ? '✓' : (i + 1);
            if (i === n) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current');
          });
          q(el, '.ln i').style.width = (n * 50) + '%';
          q(el, '.ms').textContent = M[n];
          q(el, '.pv').disabled = n === 0;
          q(el, '.nx').textContent = n === 2 ? '처음으로' : '다음';
        };
        q(el, '.nx').addEventListener('click', function () { el._set(el._n === 2 ? 0 : el._n + 1); });
        q(el, '.pv').addEventListener('click', function () { if (el._n > 0) el._set(el._n - 1); });
        dts.forEach(function (d, i) { d.addEventListener('click', function () { if (i < el._n) el._set(i); }); });
        el._set(1);
      },
      leave: function (el) { el._set(1); }
    },
    {
      ko: '프로그레스 바', en: 'Progress bar', hint: 'click',
      desc: '전체 중 얼마나 왔는지 가로 막대로 보여주는 진행 표시예요. 설문, 퀴즈, 긴 폼처럼 끝이 정해진 과정에서 남은 양을 알려줘요.',
      prompt: '퀴즈 상단에 붙는 프로그레스 바를 만들어줘. 화면 맨 위에 높이 4px 막대(배경 #e5e8eb, 채움 #3182f6, 끝 둥글게)를 두고, 바로 아래에 "문제 3 / 10"(12px 회색, 현재 숫자는 파랗고 굵게)을 보여줘. "다음 문제"를 누르면 막대가 400ms cubic-bezier(.4,0,.2,1)로 늘어나고, 마지막 문제를 마치면 막대가 초록으로 바뀌며 "모두 풀었어요"가 나타나게 해줘. role="progressbar"와 aria-valuenow/aria-valuemax를 넣어줘.',
      html: '<div class="bx"><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="10"><i></i></div><div class="ct"><span>문제 <b class="n">3</b> / 10</span><span class="pc">30%</span></div><div class="qz"><b class="qt">Q. 무지개의 첫 번째 색은?</b><div class="op"><i></i><i></i></div></div><button class="bt nx">다음 문제</button></div>',
      css: '$ .bx{align-items:stretch;justify-content:flex-start;gap:8px;padding:16px;text-align:left}' +
        '$ .bar{height:5px;border-radius:5px;background:var(--line);overflow:hidden}' +
        '$ .bar i{display:block;height:100%;width:30%;background:var(--blue);border-radius:5px;transition:width .4s cubic-bezier(.4,0,.2,1),background .3s}' +
        '$ .ct{display:flex;justify-content:space-between;font-size:11px;color:var(--sub)}' +
        '$ .ct b{color:var(--blue);font-weight:800}' +
        '$ .pc{font-weight:700}' +
        '$ .qz{flex:1;display:flex;flex-direction:column;gap:6px;padding-top:4px}' +
        '$ .qt{font-size:12.5px;font-weight:800}' +
        '$ .op{display:flex;flex-direction:column;gap:5px}' +
        '$ .op i{height:16px;border-radius:6px;background:var(--bg)}' +
        '$.fin .bar i{background:var(--green)}' +
        '$.fin .ct b{color:var(--green)}',
      init: function (el) {
        var Q = ['Q. 1 + 1 은?', 'Q. 무지개는 몇 색?', 'Q. 무지개의 첫 번째 색은?', 'Q. 한국의 수도는?', 'Q. 1년은 며칠?', 'Q. 물의 끓는점은?', 'Q. 가장 큰 바다는?', 'Q. 하루는 몇 시간?', 'Q. 피아노 건반 수는?', 'Q. 마지막 문제예요!'];
        el._set = function (n) {
          el._n = n; var p = n * 10;
          q(el, '.bar i').style.width = p + '%'; q(el, '.bar').setAttribute('aria-valuenow', n);
          q(el, '.n').textContent = n; q(el, '.pc').textContent = p + '%';
          q(el, '.qt').textContent = n >= 10 ? '모두 풀었어요 🎉' : Q[n];
          q(el, '.nx').textContent = n >= 10 ? '처음부터' : '다음 문제';
          el.classList.toggle('fin', n >= 10);
        };
        q(el, '.nx').addEventListener('click', function () { el._set(el._n >= 10 ? 0 : el._n + 1); });
        el._set(3);
      },
      leave: function (el) { el._set(3); }
    },
    {
      ko: '원형 진행', en: 'Circular progress', hint: 'hover',
      desc: '원이 채워진 정도로 목표 달성률을 보여주는 표시예요. 걸음 수, 다음 회원 등급처럼 하나의 숫자 목표를 한눈에 보여줄 때 써요.',
      prompt: '오늘 걸음 수를 보여주는 원형 진행 표시를 만들어줘. SVG 원(지름 110px, 두께 10px)을 12시부터 시계방향으로 채우고, 배경 링은 #f2f4f6, 진행 링은 #3182f6에서 #7c5cff로 가는 그라데이션으로 해줘. 가운데에 "6,240"(22px 굵게)과 "/ 10,000걸음"(11px 회색)을 두고, 화면에 들어오면 0에서 목표값까지 링과 숫자가 1.2초 동안 cubic-bezier(.2,.8,.2,1)로 함께 차오르게 해줘. 100%를 넘으면 링을 초록으로 바꾸고, aria-label로 달성률을 읽어줘.',
      html: '<div class="bx"><div class="rg" aria-label="목표의 62% 달성"><svg width="104" height="104" viewBox="0 0 104 104"><defs><linearGradient id="pg3g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3182f6"/><stop offset="1" stop-color="#7c5cff"/></linearGradient></defs><circle cx="52" cy="52" r="44" class="b"/><circle cx="52" cy="52" r="44" class="f"/></svg><div class="ct"><b>6,240</b><span>/ 10,000걸음</span></div></div><div class="s lb">목표까지 <b>3,760걸음</b></div></div>',
      css: '$ .bx{gap:10px}' +
        '$ .rg{position:relative;width:104px;height:104px}' +
        '$ svg{transform:rotate(-90deg)}' +
        '$ circle{fill:none;stroke-width:10}' +
        '$ .b{stroke:var(--bg)}' +
        '$ .f{stroke:url(#pg3g);stroke-linecap:round;stroke-dasharray:276.5;stroke-dashoffset:105}' +
        '$ .ct{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}' +
        '$ .ct b{font-size:20px;font-weight:800;font-variant-numeric:tabular-nums;letter-spacing:-.02em}' +
        '$ .ct span{font-size:9.5px;color:var(--sub)}' +
        '$ .lb b{color:var(--ink)}' +
        '$.hov .f{animation:KF-fill 1.2s cubic-bezier(.2,.8,.2,1) both}' +
        '@keyframes KF-fill{from{stroke-dashoffset:276.5}to{stroke-dashoffset:105}}',
      enter: function (el) {
        var b = q(el, '.ct b'), t0 = Date.now();
        el._iv = setInterval(function () {
          var t = Math.min(1, (Date.now() - t0) / 1200), e = 1 - Math.pow(1 - t, 3);
          b.textContent = Math.round(6240 * e).toLocaleString();
          if (t >= 1) clearInterval(el._iv);
        }, 30);
      },
      leave: function (el) { clr(el); q(el, '.ct b').textContent = '6,240'; }
    },
    {
      ko: '타임라인', en: 'Order tracking timeline', hint: 'hover',
      desc: '주문이나 배송이 어느 단계까지 왔는지 세로 줄로 이어 보여주는 표시예요. 시간 순서가 중요한 배송 조회, 신청 처리 현황에 써요.',
      prompt: '배송 조회 타임라인을 만들어줘. 세로 2px 선 위에 4개 단계(주문 완료, 상품 준비, 배송 중, 배송 완료)를 점(12px)으로 두고, 오른쪽에 단계 이름(13px 굵게)과 시각(11px 회색)을 써줘. 지난 단계는 파란 점과 파란 선, 현재 단계는 점 바깥으로 1.6초 주기의 파란 물결이 퍼지게, 남은 단계는 회색으로 해줘. 상태가 바뀌면 선이 400ms 동안 아래로 차오르게 하고, 현재 단계에 aria-current="step"을 넣어줘.',
      html: '<div class="bx"><div class="hd"><b>배송 조회</b><span class="s">CJ대한통운 6821…</span></div><ol class="tl"><li><i></i><b>주문 완료</b><span>11.28 09:12</span></li><li><i></i><b>상품 준비</b><span>11.28 14:40</span></li><li><i></i><b>배송 중</b><span>11.29 08:05</span></li><li><i></i><b>배송 완료</b><span>예정 11.30</span></li></ol></div>',
      css: '$ .bx{align-items:stretch;justify-content:flex-start;text-align:left;padding:14px 16px}' +
        '$ .hd{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px}' +
        '$ .hd b{font-size:13px;font-weight:800}' +
        '$ .tl{list-style:none;margin:0;padding:0 0 0 2px}' +
        '$ .tl li{position:relative;padding:0 0 9px 20px;display:flex;justify-content:space-between;align-items:center}' +
        '$ .tl li::before{content:"";position:absolute;left:4px;top:12px;height:100%;width:2px;background:var(--line)}' +
        '$ .tl li:last-child::before{display:none}' +
        '$ .tl li::after{content:"";position:absolute;left:4px;top:12px;height:0;width:2px;background:var(--blue);transition:height .4s ease}' +
        '$ .tl li.dn::after{height:100%}' +
        '$ .tl i{position:absolute;left:0;top:3px;width:10px;height:10px;border-radius:50%;background:var(--line);z-index:1;transition:background .3s}' +
        '$ .tl b{font-size:11.5px;font-weight:700;color:var(--sub)}' +
        '$ .tl span{font-size:10px;color:var(--sub2)}' +
        '$ .tl li.dn i,$ .tl li.cur i{background:var(--blue)}' +
        '$ .tl li.dn b{color:var(--ink2)}' +
        '$ .tl li.cur b{color:var(--ink);font-weight:800}' +
        '$ .tl li.cur span{color:var(--blue);font-weight:600}' +
        '$ .tl li.cur i{animation:KF-ring 1.6s ease-out infinite}' +
        '@keyframes KF-ring{0%{box-shadow:0 0 0 0 rgba(49,130,246,.45)}100%{box-shadow:0 0 0 9px rgba(49,130,246,0)}}',
      init: function (el) {
        el._set = function (n) {
          qa(el, '.tl li').forEach(function (li, i) {
            li.className = i < n ? 'dn' : i === n ? 'cur' : '';
            if (i === n) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
          });
          q(el, '.tl li:last-child span').textContent = n === 3 ? '11.30 13:22' : '예정 11.30';
        };
        el._set(2);
      },
      enter: function (el) { var n = 0; el._set(0); el._iv = setInterval(function () { n++; el._set(n); if (n >= 3) clearInterval(el._iv); }, 800); },
      leave: function (el) { clr(el); el._set(2); }
    },
    {
      ko: '체크리스트', en: 'Onboarding checklist', hint: 'click',
      desc: '시작하며 해야 할 일을 목록으로 주고 하나씩 지워가게 하는 진행 표시예요. 첫 설정을 끝까지 하도록 이끌 때 써요.',
      prompt: '온보딩 체크리스트 카드를 만들어줘. 위에 "시작 가이드"(14px 굵게)와 "2/4 완료"(12px 파랑), 그 아래 높이 6px 진행바를 두고, 목록 4개는 원형 체크박스(18px)와 할 일 이름(13px)으로 줄 간격 10px로 배치해줘. 항목을 누르면 체크가 200ms 동안 튀며 채워지고 글자에 취소선, 진행바와 숫자가 바로 갱신되게 해줘. 모두 끝내면 카드 제목을 "모두 완료했어요 🎉"로 바꾸고, 각 항목은 role="checkbox"와 aria-checked로 만들어줘.',
      html: '<div class="bx"><div class="hd"><b class="tt">시작 가이드</b><span class="ct">2/4 완료</span></div><div class="bar"><i></i></div><div class="ls"><button class="it ck" role="checkbox" aria-checked="true"><i></i>프로필 사진 등록</button><button class="it ck" role="checkbox" aria-checked="true"><i></i>배송지 등록하기</button><button class="it" role="checkbox" aria-checked="false"><i></i>알림 켜기</button><button class="it" role="checkbox" aria-checked="false"><i></i>친구 초대하기</button></div></div>',
      css: '$ .bx{align-items:stretch;justify-content:flex-start;text-align:left;padding:14px 16px;gap:7px}' +
        '$ .hd{display:flex;justify-content:space-between;align-items:baseline}' +
        '$ .tt{font-size:13px;font-weight:800}' +
        '$ .ct{font-size:11px;color:var(--blue);font-weight:700}' +
        '$ .bar{height:5px;border-radius:5px;background:var(--bg);overflow:hidden}' +
        '$ .bar i{display:block;height:100%;width:50%;background:var(--blue);border-radius:5px;transition:width .35s cubic-bezier(.4,0,.2,1),background .3s}' +
        '$ .ls{display:flex;flex-direction:column;gap:2px;margin-top:2px}' +
        '$ .it{display:flex;align-items:center;gap:8px;font-size:11.5px;font-weight:600;padding:5px 4px;border-radius:8px;text-align:left;transition:color .2s}' +
        '$ .it:hover{background:var(--bg)}' +
        '$ .it i{width:15px;height:15px;border-radius:50%;border:2px solid var(--sub2);flex:none;display:grid;place-items:center;transition:all .2s}' +
        '$ .it.ck{color:var(--sub);text-decoration:line-through}' +
        '$ .it.ck i{background:var(--blue);border-color:var(--blue)}' +
        '$ .it.ck i::after{content:"";width:5px;height:3px;border-left:2px solid #fff;border-bottom:2px solid #fff;transform:rotate(-45deg) translate(1px,-1px)}' +
        '$ .it.pop i{animation:KF-pop .3s cubic-bezier(.3,1.5,.5,1)}' +
        '$.all .bar i{background:var(--green)}' +
        '$.all .ct{color:var(--green)}',
      init: function (el) {
        var its = qa(el, '.it');
        function upd() {
          var n = its.filter(function (x) { return x.classList.contains('ck'); }).length;
          q(el, '.ct').textContent = n + '/4 완료'; q(el, '.bar i').style.width = (n * 25) + '%';
          q(el, '.tt').textContent = n === 4 ? '모두 완료했어요 🎉' : '시작 가이드';
          el.classList.toggle('all', n === 4);
        }
        its.forEach(function (it) {
          it.addEventListener('click', function () {
            var c = it.classList.toggle('ck'); it.setAttribute('aria-checked', c);
            it.classList.remove('pop'); void it.offsetWidth; if (c) it.classList.add('pop'); upd();
          });
        });
        el._reset = function () { its.forEach(function (x, i) { x.classList.toggle('ck', i < 2); x.classList.remove('pop'); x.setAttribute('aria-checked', i < 2); }); upd(); };
      },
      leave: function (el) { el._reset(); }
    },
    {
      ko: '페이지 점', en: 'Page dots', hint: 'click',
      desc: '여러 장으로 넘기는 화면에서 지금 몇 번째 장인지 작은 점으로 보여주는 표시예요. 배너, 온보딩, 사진 슬라이드처럼 장 수가 적을 때 써요.',
      prompt: '쇼핑몰 홈의 가로 프로모션 배너 아래에 페이지 점을 만들어줘. 점은 지름 6px, 간격 6px, 회색(#d1d6db)으로 하고 현재 장의 점만 너비 18px 파란 알약 모양으로 250ms cubic-bezier(.2,.8,.2,1) 동안 늘어나게 해줘. 점을 누르면 해당 장으로 넘어가고, 배너는 4초마다 자동으로 넘기되 마우스를 올리면 멈추게 해줘. 장이 6개를 넘으면 점 대신 "3 / 8" 숫자 표시로 바꾸고, 각 점은 aria-label="3번째 슬라이드"를 가진 버튼으로 만들어줘.',
      html: '<div class="bx"><div class="vw"><div class="tr"><div class="sl s1"><b>첫 구매 10% 쿠폰</b><span>가입 후 7일까지</span></div><div class="sl s2"><b>린넨 컬렉션 공개</b><span>신상품 24종</span></div><div class="sl s3"><b>친구 초대하고 5천원</b><span>적립금으로 드려요</span></div><div class="sl s4"><b>5만원 이상 무료배송</b><span>지금 확인하기</span></div></div></div><div class="dots"><button aria-label="1번째 슬라이드" class="on"></button><button aria-label="2번째 슬라이드"></button><button aria-label="3번째 슬라이드"></button><button aria-label="4번째 슬라이드"></button></div></div>',
      css: '$ .bx{gap:12px;padding:16px}' +
        '$ .vw{width:100%;height:108px;border-radius:14px;overflow:hidden}' +
        '$ .tr{display:flex;width:400%;height:100%;transition:transform .45s cubic-bezier(.2,.8,.2,1)}' +
        '$ .sl{width:25%;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;padding:14px;color:#fff;text-align:left}' +
        '$ .sl b{font-size:14px;font-weight:800}' +
        '$ .sl span{font-size:11px;opacity:.85}' +
        '$ .s1{background:linear-gradient(135deg,#3182f6,#6aa8ff)}' +
        '$ .s2{background:linear-gradient(135deg,#03b26c,#5fd3a0)}' +
        '$ .s3{background:linear-gradient(135deg,#7c5cff,#b19dff)}' +
        '$ .s4{background:linear-gradient(135deg,#191f28,#4e5968)}' +
        '$ .dots{display:flex;gap:6px}' +
        '$ .dots button{width:7px;height:7px;border-radius:9px;background:#d1d6db;transition:width .25s cubic-bezier(.2,.8,.2,1),background .25s}' +
        '$ .dots button.on{width:20px;background:var(--blue)}',
      init: function (el) {
        var ds = qa(el, '.dots button');
        el._set = function (n) { el._n = n; q(el, '.tr').style.transform = 'translateX(' + (-25 * n) + '%)'; ds.forEach(function (d, i) { d.classList.toggle('on', i === n); }); };
        ds.forEach(function (d, i) { d.addEventListener('click', function () { el._set(i); }); });
        q(el, '.vw').addEventListener('click', function () { el._set((el._n + 1) % 4); });
        el._set(0);
      },
      leave: function (el) { el._set(0); }
    },
    {
      ko: '퍼센트 숫자', en: 'Percent counter', hint: 'hover',
      desc: '진행률을 큰 숫자로 세어 올려 보여주는 표시예요. 백업, 설치처럼 진행 자체가 주인공인 화면에서 막대보다 또렷하게 보여줘요.',
      prompt: '백업 진행률을 큰 퍼센트 숫자로 보여주는 화면을 만들어줘. 가운데에 숫자(48px, 굵기 800, tabular-nums로 폭 고정)와 작은 "%"(20px)를 두고, 아래에 "사진 1,284장 백업 중"(13px 회색)과 얇은 2px 막대를 놓아줘. 숫자는 requestAnimationFrame으로 easeOutCubic을 적용해 2초 동안 0에서 100까지 올라가게 하고, 100이 되면 숫자 색을 초록으로 바꾸며 "백업 완료"로 바꿔줘. 숫자 변경은 10% 단위로만 aria-live에 알려줘.',
      html: '<div class="bx"><div class="big"><b class="n">64</b><span>%</span></div><div class="s lb">사진 1,284장 백업 중</div><div class="ln"><i></i></div></div>',
      css: '$ .bx{gap:6px}' +
        '$ .big{display:flex;align-items:baseline;gap:2px;color:var(--ink)}' +
        '$ .n{font-size:48px;font-weight:800;letter-spacing:-.04em;font-variant-numeric:tabular-nums;line-height:1;transition:color .3s}' +
        '$ .big span{font-size:20px;font-weight:800;color:var(--sub)}' +
        '$ .ln{width:140px;height:3px;border-radius:3px;background:var(--bg);margin-top:8px;overflow:hidden}' +
        '$ .ln i{display:block;height:100%;width:64%;background:var(--blue)}' +
        '$.fin .n{color:var(--green)}' +
        '$.fin .ln i{background:var(--green)}' +
        '$.fin .lb{color:var(--green);font-weight:700}',
      init: function (el) {
        el._set = function (p) {
          q(el, '.n').textContent = Math.round(p); q(el, '.ln i').style.width = p + '%';
          el.classList.toggle('fin', p >= 100); q(el, '.lb').textContent = p >= 100 ? '백업 완료' : '사진 1,284장 백업 중';
        };
      },
      enter: function (el) {
        var t0 = Date.now();
        el._iv = setInterval(function () {
          var t = Math.min(1, (Date.now() - t0) / 2000); el._set(100 * (1 - Math.pow(1 - t, 3)));
          if (t >= 1) clearInterval(el._iv);
        }, 30);
      },
      leave: function (el) { clr(el); el._set(64); }
    },
    {
      ko: '남은 시간', en: 'Time remaining', hint: 'hover',
      desc: '끝날 때까지 얼마나 남았는지 시간으로 알려주는 표시예요. 다운로드, 동영상 변환처럼 1분 넘게 걸리는 작업에서 기다릴지 말지 정하게 해줘요.',
      prompt: '다운로드 남은 시간 표시를 만들어줘. 카드 안에 파일 이름, 높이 6px 진행바, 그 아래 왼쪽에 "약 2분 30초 남았어요"(13px 굵게), 오른쪽에 "8.4MB/s"(11px 회색)를 놓아줘. 남은 시간은 최근 5초 평균 속도로 계산해 1초마다 갱신하되, 숫자가 튀지 않게 10초 단위로 반올림하고 1분 미만이면 "곧 끝나요"로 바꿔줘. 끝나면 "다운로드 완료"와 "열기" 버튼을 보여주고, 시간 문구는 aria-live="polite"로 30초마다만 읽어줘.',
      html: '<div class="bx"><div class="top"><div class="fi">' + ic('file', 16) + '</div><div class="nm"><b>여름휴가_영상.mp4</b><span class="s">1.2GB</span></div></div><div class="bar"><i></i></div><div class="ft"><b class="tm">약 2분 30초 남았어요</b><span class="sp">8.4MB/s</span></div></div>',
      css: '$ .bx{align-items:stretch;justify-content:center;text-align:left;gap:10px;padding:18px}' +
        '$ .top{display:flex;align-items:center;gap:9px}' +
        '$ .fi{width:32px;height:32px;border-radius:9px;background:#f0ecff;color:var(--violet);display:grid;place-items:center;flex:none}' +
        '$ .nm b{display:block;font-size:12px}' +
        '$ .bar{height:6px;border-radius:6px;background:var(--bg);overflow:hidden}' +
        '$ .bar i{display:block;height:100%;width:40%;background:var(--blue);border-radius:6px;transition:width .1s linear}' +
        '$ .ft{display:flex;justify-content:space-between;align-items:baseline}' +
        '$ .tm{font-size:12.5px;font-weight:800;font-variant-numeric:tabular-nums}' +
        '$ .sp{font-size:10.5px;color:var(--sub)}' +
        '$.fin .bar i{background:var(--green)}' +
        '$.fin .tm{color:var(--green)}',
      init: function (el) {
        el._set = function (s) {
          var tot = 250, t = q(el, '.tm');
          q(el, '.bar i').style.width = (100 * (1 - s / tot)) + '%';
          el.classList.toggle('fin', s <= 0);
          if (s <= 0) t.textContent = '다운로드 완료 ✓';
          else if (s < 60) t.textContent = '곧 끝나요 · ' + s + '초';
          else t.textContent = '약 ' + Math.floor(s / 60) + '분 ' + (Math.round(s % 60 / 10) * 10) + '초 남았어요';
          q(el, '.sp').textContent = s <= 0 ? '' : (8 + Math.random()).toFixed(1) + 'MB/s';
        };
        el._set(150);
      },
      enter: function (el) { var s = 150; el._iv = setInterval(function () { s -= 2; el._set(Math.max(0, s)); if (s <= 0) clearInterval(el._iv); }, 40); },
      leave: function (el) { clr(el); el._set(150); }
    },
    {
      ko: '완료 표시', en: 'Completed mark', hint: 'hover',
      desc: '모든 단계를 끝냈다는 걸 체크 배지로 확실히 보여주는 표시예요. 과정의 마지막에 성취감을 주고 다음 행동으로 넘어가게 할 때 써요.',
      prompt: '과정을 모두 마쳤을 때의 완료 표시를 만들어줘. 가운데에 초록 원(56px) 체크 배지가 0.4배에서 1.12배를 거쳐 1배로 400ms 동안 튀어나오고, 동시에 바깥으로 옅은 초록 링이 퍼지며 사라지게 해줘. 체크 선은 그 뒤 300ms 동안 그려지고, 아래 "3단계를 모두 마쳤어요"(15px 굵게)와 단계 점 3개가 차례로 초록으로 채워지게 해줘. prefers-reduced-motion이면 정지된 완료 상태만 보여주고, role="status"로 완료를 알려줘.',
      html: '<div class="bx"><div class="bd"><i class="wave"></i><div class="ck"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div></div><div class="h">3단계를 모두 마쳤어요</div><div class="st"><i></i><i></i><i></i></div></div>',
      css: '$ .bx{gap:8px}' +
        '$ .bd{position:relative;width:56px;height:56px;margin-bottom:4px}' +
        '$ .ck{position:absolute;inset:0;border-radius:50%;background:var(--green);color:#fff;display:grid;place-items:center}' +
        '$ .ck path{stroke-dasharray:24}' +
        '$ .wave{position:absolute;inset:0;border-radius:50%;background:var(--green);opacity:0}' +
        '$ .h{font-size:13px}' +
        '$ .st{display:flex;gap:5px}' +
        '$ .st i{width:22px;height:5px;border-radius:5px;background:var(--green)}' +
        '$.hov .ck{animation:KF-pop .4s cubic-bezier(.3,1.4,.5,1) both}' +
        '$.hov .ck path{animation:KF-draw .3s .35s ease-out both}' +
        '$.hov .wave{animation:KF-wave .8s .2s ease-out}' +
        '$.hov .st i{animation:KF-fillc .25s both}' +
        '$.hov .st i:nth-child(1){animation-delay:.5s}' +
        '$.hov .st i:nth-child(2){animation-delay:.65s}' +
        '$.hov .st i:nth-child(3){animation-delay:.8s}' +
        '$.hov .h{animation:KF-in .3s .4s both}' +
        '@keyframes KF-draw{from{stroke-dashoffset:24}to{stroke-dashoffset:0}}' +
        '@keyframes KF-wave{from{transform:scale(1);opacity:.35}to{transform:scale(1.9);opacity:0}}' +
        '@keyframes KF-fillc{from{background:var(--line)}to{background:var(--green)}}'
    }
  ]));

  /* =========================================================
     5) 알림과 피드백
     ========================================================= */
  UX.items('feedback', prep('feedback', [
    {
      ko: '토스트', en: 'Toast', hint: 'click',
      desc: '화면 아래에 잠깐 떴다가 저절로 사라지는 짧은 알림이에요. "저장했어요"처럼 사용자가 따로 할 일이 없는 가벼운 결과를 알릴 때 써요.',
      prompt: '저장 결과를 알리는 토스트를 만들어줘. 화면 아래에서 24px 띄운 가운데에 어두운 반투명 박스(rgba(25,31,40,.92), 모서리 12px, 안쪽 여백 12px 16px)를 두고, 초록 체크 아이콘과 "저장했어요"(14px 흰색 굵게)를 넣어줘. 250ms 동안 아래에서 12px 올라오며 나타나고, 2초 뒤 같은 방식으로 사라지게 해줘. 연달아 누르면 쌓지 말고 타이머만 다시 시작하게 하고, role="status"와 aria-live="polite"를 넣어줘.',
      html: '<div class="ar"><div class="doc"><b>메모</b><p>내일 회의 자료 챙기기</p></div><button class="bt go">저장하기</button><div class="tst" role="status"><i>' + ic('check', 11, 3.4) + '</i>저장했어요</div></div>',
      css: '$ .ar{position:relative;width:230px;height:186px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px}' +
        '$ .doc{width:180px;background:var(--white);border-radius:14px;padding:12px;box-shadow:0 2px 10px rgba(0,0,0,.05);text-align:left}' +
        '$ .doc b{font-size:12px}' +
        '$ .doc p{margin:4px 0 0;font-size:11.5px;color:var(--ink2)}' +
        '$ .tst{position:absolute;bottom:4px;left:50%;display:flex;align-items:center;gap:6px;white-space:nowrap;background:rgba(25,31,40,.92);color:#fff;font-size:12px;font-weight:700;padding:9px 14px;border-radius:12px;opacity:0;transform:translate(-50%,12px);transition:opacity .25s,transform .25s cubic-bezier(.2,.8,.2,1);pointer-events:none}' +
        '$ .tst i{width:16px;height:16px;border-radius:50%;background:var(--green);display:grid;place-items:center}' +
        '$ .tst.on{opacity:1;transform:translate(-50%,0)}',
      init: function (el) {
        var t = q(el, '.tst');
        q(el, '.go').addEventListener('click', function () { t.classList.add('on'); clr(el); later(el, function () { t.classList.remove('on'); }, 2000); });
      },
      leave: function (el) { clr(el); q(el, '.tst').classList.remove('on'); }
    },
    {
      ko: '스낵바', en: 'Snackbar with undo', hint: 'click',
      desc: '아래에 잠깐 뜨되 "실행 취소" 같은 버튼 하나를 품은 알림이에요. 삭제나 보관처럼 되돌릴 수 있는 동작 직후에 써요.',
      prompt: '메시지 삭제 후 뜨는 스낵바를 만들어줘. 화면 아래 16px 띄운 위치에 어두운 바(#191f28, 높이 44px, 모서리 10px)를 두고 왼쪽에 "메시지를 삭제했어요"(13px 흰색), 오른쪽에 "실행 취소"(13px 굵게, 하늘색 #64a8ff) 버튼을 넣어줘. 200ms 동안 아래에서 올라오고 4초 뒤 사라지며, 그 전에 실행 취소를 누르면 지운 항목이 원래 자리로 돌아오게 해줘. 실제 삭제는 스낵바가 사라질 때 확정하고, 마우스를 올리면 타이머를 멈춰줘.',
      html: '<div class="ar"><div class="ls"><div class="it" data-i="0"><i class="av"></i><div><b>엄마</b><span>저녁 먹었어?</span></div><button class="x" aria-label="삭제">' + ic('trash', 14) + '</button></div><div class="it" data-i="1"><i class="av g"></i><div><b>택배 알림</b><span>오늘 도착 예정이에요</span></div><button class="x" aria-label="삭제">' + ic('trash', 14) + '</button></div><div class="it" data-i="2"><i class="av v"></i><div><b>오민석</b><span>주말에 볼래?</span></div><button class="x" aria-label="삭제">' + ic('trash', 14) + '</button></div></div>' +
        '<div class="sn" role="status"><span>메시지를 삭제했어요</span><button class="un">실행 취소</button></div></div>',
      css: '$ .ar{position:relative;width:230px;height:186px}' +
        '$ .ls{background:var(--white);border-radius:14px;padding:4px 10px;box-shadow:0 2px 10px rgba(0,0,0,.05)}' +
        '$ .it{display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid var(--bg);overflow:hidden;max-height:44px;transition:max-height .25s,opacity .2s,padding .25s}' +
        '$ .it:last-child{border-bottom:0}' +
        '$ .it div{flex:1;text-align:left}' +
        '$ .it b{display:block;font-size:11.5px}' +
        '$ .it span{font-size:10.5px;color:var(--sub)}' +
        '$ .av{width:26px;height:26px;border-radius:50%;background:var(--blue-soft)}' +
        '$ .av.g{background:#e3f7ee}' +
        '$ .av.v{background:#f0ecff}' +
        '$ .x{color:var(--sub2);width:26px;height:26px;border-radius:7px;display:grid;place-items:center}' +
        '$ .x:hover{color:var(--red);background:#fdecee}' +
        '$ .it.gone{max-height:0;opacity:0;padding:0;border:0}' +
        '$ .sn{position:absolute;left:0;right:0;bottom:4px;display:flex;align-items:center;justify-content:space-between;background:var(--ink);color:#fff;font-size:11.5px;padding:10px 12px;border-radius:10px;opacity:0;transform:translateY(14px);transition:all .2s cubic-bezier(.2,.8,.2,1);pointer-events:none}' +
        '$ .sn.on{opacity:1;transform:none;pointer-events:auto}' +
        '$ .un{color:#64a8ff;font-weight:800}',
      init: function (el) {
        var sn = q(el, '.sn'), last = null;
        on(el, '.x', 'click', function (e) {
          var it = e.currentTarget.closest('.it'); it.classList.add('gone'); last = it;
          sn.classList.add('on'); clr(el); later(el, function () { sn.classList.remove('on'); }, 4000);
        });
        q(el, '.un').addEventListener('click', function () { if (last) last.classList.remove('gone'); sn.classList.remove('on'); clr(el); });
      },
      leave: function (el) { clr(el); q(el, '.sn').classList.remove('on'); qa(el, '.it').forEach(function (i) { i.classList.remove('gone'); }); }
    },
    {
      ko: '배너', en: 'Dismissible banner', hint: 'click',
      desc: '화면 위쪽에 자리를 차지하고 머무르는 안내 띠예요. 새 기능 소개나 점검 공지처럼 계속 알려야 하지만 닫을 수도 있어야 할 때 써요.',
      prompt: '페이지 상단에 닫을 수 있는 안내 배너를 만들어줘. 옅은 파랑 배경(#e8f3ff), 모서리 12px, 안쪽 여백 12px 14px 박스에 왼쪽 아이콘, 제목 "재입고 알림이 생겼어요"(13px 굵게)와 설명 한 줄(12px), "자세히" 링크, 오른쪽 위 닫기(X, 24px 터치 영역)를 넣어줘. 닫으면 높이가 250ms 동안 접히며 아래 콘텐츠가 자연스럽게 올라오고, 닫은 기록을 localStorage에 저장해 다시 띄우지 않게 해줘. 경고용은 노랑, 오류용은 빨강 배경으로 변형도 만들어줘.',
      html: '<div class="bx"><div class="wr"><div class="bn"><i class="ic">' + ic('gift', 15) + '</i><div><b>재입고 알림이 생겼어요</b><span>품절 상품이 들어오면 바로 알려드려요</span><a>자세히 보기</a></div><button class="x" aria-label="배너 닫기">' + ic('x', 13, 2.4) + '</button></div></div><div class="pg"><i></i><i></i><i class="sh"></i></div><button class="bt gh again">배너 다시 보기</button></div>',
      css: '$ .bx{justify-content:flex-start;align-items:stretch;padding:12px;text-align:left}' +
        '$ .wr{display:grid;grid-template-rows:1fr;transition:grid-template-rows .25s cubic-bezier(.4,0,.2,1),opacity .2s,margin .25s;margin-bottom:10px}' +
        '$ .bn{overflow:hidden;display:flex;gap:8px;background:var(--blue-soft);border-radius:12px;padding:10px;min-height:0;position:relative}' +
        '$ .ic{color:var(--blue);flex:none;margin-top:1px}' +
        '$ .bn b{display:block;font-size:11.5px;color:var(--ink)}' +
        '$ .bn span{display:block;font-size:10px;color:var(--ink2);margin:1px 0 3px}' +
        '$ .bn a{font-size:10px;color:var(--blue);font-weight:700}' +
        '$ .x{position:absolute;right:4px;top:4px;width:24px;height:24px;border-radius:7px;color:var(--sub);display:grid;place-items:center}' +
        '$ .x:hover{background:rgba(255,255,255,.7);color:var(--ink)}' +
        '$ .pg{display:flex;flex-direction:column;gap:7px}' +
        '$ .pg i{height:12px;border-radius:5px;background:var(--bg)}' +
        '$ .pg i.sh{width:60%}' +
        '$ .again{margin-top:auto;align-self:center;opacity:0;pointer-events:none}' +
        '$.cl .wr{grid-template-rows:0fr;opacity:0;margin-bottom:0}' +
        '$.cl .bn{padding-top:0;padding-bottom:0}' +
        '$.cl .again{opacity:1;pointer-events:auto}',
      init: function (el) {
        q(el, '.x').addEventListener('click', function () { el.classList.add('cl'); });
        q(el, '.again').addEventListener('click', function () { el.classList.remove('cl'); });
      },
      leave: function (el) { el.classList.remove('cl'); }
    },
    {
      ko: '모달', en: 'Modal dialog', hint: 'click',
      desc: '화면을 어둡게 덮고 가운데에 띄워 답을 받아야만 넘어가게 하는 창이에요. 탈퇴, 삭제처럼 되돌리기 어려운 결정을 확인받을 때만 써요.',
      prompt: '회원 탈퇴를 확인하는 모달을 만들어줘. 화면을 검정 45% 딤으로 덮고, 가운데에 너비 300px 흰 박스(모서리 20px, 안쪽 여백 24px)를 0.95배에서 1배로 200ms 동안 커지며 나타나게 해줘. 제목 "정말 탈퇴할까요?"(17px 굵게), 설명 "적립금 3,200원이 사라져요"(14px 회색), 아래에 "취소"(회색)와 "탈퇴하기"(빨강) 버튼을 1:1로 나란히 둬줘. ESC와 딤 클릭으로 닫히고, 열릴 때 취소 버튼에 포커스, 포커스가 모달 밖으로 나가지 않게 가둬줘(role="dialog", aria-modal).',
      html: '<div class="ar"><div class="pg"><div class="row"><span>알림 설정</span>' + ic('chev', 14) + '</div><div class="row"><span>개인정보</span>' + ic('chev', 14) + '</div><button class="row out">회원 탈퇴</button></div><div class="dim"></div><div class="md" role="dialog" aria-modal="true"><b>정말 탈퇴할까요?</b><span>적립금 3,200원이 사라져요</span><div class="ac"><button class="bt gh no">취소</button><button class="bt yes">탈퇴하기</button></div></div><div class="res">탈퇴했어요 (데모라 괜찮아요)</div></div>',
      css: '$ .ar{position:relative;width:240px;height:190px;display:flex;align-items:center;justify-content:center;border-radius:16px;overflow:hidden}' +
        '$ .pg{width:200px;background:var(--white);border-radius:14px;padding:4px 12px;box-shadow:0 2px 10px rgba(0,0,0,.05)}' +
        '$ .row{display:flex;width:100%;justify-content:space-between;align-items:center;padding:10px 0;font-size:12px;font-weight:600;border-bottom:1px solid var(--bg);color:var(--sub2)}' +
        '$ .row span{color:var(--ink)}' +
        '$ .out{border:0;color:var(--red);font-weight:700}' +
        '$ .dim{position:absolute;inset:0;background:rgba(0,0,0,.45);opacity:0;pointer-events:none;transition:opacity .2s}' +
        '$ .md{position:absolute;width:196px;background:var(--white);border-radius:18px;padding:16px;text-align:center;opacity:0;transform:scale(.95);pointer-events:none;transition:opacity .2s,transform .2s cubic-bezier(.2,.8,.2,1)}' +
        '$ .md b{display:block;font-size:14px;font-weight:800}' +
        '$ .md span{display:block;font-size:11px;color:var(--sub);margin:4px 0 12px}' +
        '$ .ac{display:flex;gap:6px}' +
        '$ .ac .bt{flex:1}' +
        '$ .yes{background:var(--red)}' +
        '$ .yes:hover{background:#d9303e}' +
        '$ .res{position:absolute;bottom:8px;font-size:10.5px;font-weight:700;color:var(--ink2);background:var(--white);padding:5px 10px;border-radius:8px;opacity:0;transition:opacity .2s}' +
        '$.open .dim{opacity:1;pointer-events:auto}' +
        '$.open .md{opacity:1;transform:none;pointer-events:auto}' +
        '$.done .res{opacity:1}',
      init: function (el) {
        function close() { el.classList.remove('open'); }
        q(el, '.out').addEventListener('click', function () { el.classList.remove('done'); el.classList.add('open'); q(el, '.no').focus({ preventScroll: true }); });
        q(el, '.no').addEventListener('click', close);
        q(el, '.dim').addEventListener('click', close);
        q(el, '.yes').addEventListener('click', function () { close(); el.classList.add('done'); });
        el.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
      },
      leave: function (el) { el.classList.remove('open', 'done'); }
    },
    {
      ko: '바텀시트', en: 'Bottom sheet', hint: 'drag',
      desc: '화면 아래에서 올라오는 판으로 옵션이나 추가 정보를 보여주는 방식이에요. 모바일에서 손가락이 닿기 쉬운 곳에 선택지를 줄 때 써요.',
      prompt: '정렬 옵션을 고르는 바텀시트를 만들어줘. 버튼을 누르면 딤(검정 40%)과 함께 흰 시트(위 모서리 20px)가 300ms cubic-bezier(.2,.8,.2,1)로 올라오고, 맨 위에 36x4px 회색 손잡이, 그 아래 제목과 옵션 3개(높이 48px, 선택된 것은 파란 체크)를 둬줘. 시트를 아래로 끌면 손가락을 따라 내려가고, 80px 넘게 끌거나 빠르게 튕기면 닫히고 아니면 제자리로 튀어 돌아가게 해줘. 옵션을 고르면 바로 닫히고, 딤 클릭·ESC로도 닫히며 열릴 때 첫 옵션에 포커스를 줘.',
      html: '<div class="ph"><div class="hd">상품 목록</div><button class="tg"><span class="lb">추천순</span> ▾</button><div class="gr"><i></i><i></i><i></i><i></i></div><div class="dim"></div><div class="sh"><div class="hn"></div><b>정렬</b><button class="op on">추천순<i>✓</i></button><button class="op">최신순<i>✓</i></button><button class="op">낮은 가격순<i>✓</i></button></div></div>',
      css: '$ .ph{padding:12px}' +
        '$ .hd{font-weight:800;font-size:13px}' +
        '$ .tg{align-self:flex-start;font-size:11px;font-weight:700;color:var(--ink2);background:var(--bg);padding:5px 9px;border-radius:8px;margin:8px 0}' +
        '$ .gr{display:grid;grid-template-columns:1fr 1fr;gap:6px}' +
        '$ .gr i{height:46px;border-radius:9px;background:var(--bg)}' +
        '$ .dim{position:absolute;inset:0;background:rgba(0,0,0,.4);opacity:0;pointer-events:none;transition:opacity .25s}' +
        '$ .sh{position:absolute;left:0;right:0;bottom:0;background:var(--white);border-radius:16px 16px 0 0;padding:6px 12px 10px;transform:translateY(105%);transition:transform .3s cubic-bezier(.2,.8,.2,1);touch-action:none;cursor:grab}' +
        '$ .sh.drag{transition:none;cursor:grabbing}' +
        '$ .hn{width:30px;height:4px;border-radius:4px;background:var(--line);margin:0 auto 8px}' +
        '$ .sh b{display:block;font-size:12px;margin-bottom:2px}' +
        '$ .op{display:flex;justify-content:space-between;width:100%;padding:7px 2px;font-size:11.5px;font-weight:600;color:var(--ink2)}' +
        '$ .op i{font-style:normal;color:var(--blue);opacity:0}' +
        '$ .op.on{color:var(--ink);font-weight:800}' +
        '$ .op.on i{opacity:1}' +
        '$.open .dim{opacity:1;pointer-events:auto}' +
        '$.open .sh{transform:none}',
      init: function (el) {
        var sh = q(el, '.sh'), y0 = 0, dy = 0, t0 = 0, dragging = false;
        function close() { el.classList.remove('open'); sh.style.transform = ''; }
        q(el, '.tg').addEventListener('click', function () { el.classList.add('open'); });
        q(el, '.dim').addEventListener('click', close);
        qa(el, '.op').forEach(function (o) {
          o.addEventListener('click', function () {
            if (Math.abs(dy) > 4) return;
            qa(el, '.op').forEach(function (x) { x.classList.toggle('on', x === o); });
            q(el, '.lb').textContent = o.firstChild.textContent; close();
          });
        });
        sh.addEventListener('pointerdown', function (e) { dragging = true; y0 = e.clientY; dy = 0; t0 = Date.now(); sh.classList.add('drag'); sh.setPointerCapture(e.pointerId); });
        sh.addEventListener('pointermove', function (e) { if (!dragging) return; dy = Math.max(0, e.clientY - y0); sh.style.transform = 'translateY(' + dy + 'px)'; });
        function up() {
          if (!dragging) return; dragging = false; sh.classList.remove('drag');
          var v = dy / Math.max(1, Date.now() - t0);
          if (dy > 50 || v > .6) close(); else sh.style.transform = '';
          setTimeout(function () { dy = 0; }, 0);
        }
        sh.addEventListener('pointerup', up); sh.addEventListener('pointercancel', up);
      },
      leave: function (el) { el.classList.remove('open'); q(el, '.sh').style.transform = ''; }
    },
    {
      ko: '인라인 오류', en: 'Inline validation error', hint: 'type',
      desc: '입력칸 바로 아래에 무엇이 틀렸는지 알려주는 오류 문구예요. 제출 버튼을 누르기 전에 그 자리에서 고칠 수 있게 할 때 써요.',
      prompt: '이메일 입력칸에 인라인 오류 검증을 만들어줘. 라벨(12px 회색) 아래 입력칸(높이 48px, 모서리 10px, 테두리 1px #e5e8eb)을 두고, 포커스를 처음 잃은 뒤부터는 입력할 때마다 형식을 검사해줘. 틀리면 테두리를 빨강(#f04452)으로 바꾸고 아래 6px 간격에 "이메일 형식이 아니에요"(12px 빨강)를 150ms 페이드로 보여주며, 맞으면 오른쪽에 초록 체크를 띄워줘. "다음" 버튼은 유효할 때만 활성화하고, 입력칸에 aria-invalid와 aria-describedby로 오류 문구를 연결해줘.',
      html: '<div class="bx"><label class="lb" for="fb6-in">이메일</label><div class="fd"><input id="fb6-in" type="email" value="hello@example" autocomplete="off" aria-describedby="fb6-er"><i class="ok">' + ic('check', 14, 3) + '</i></div><div class="er" id="fb6-er">이메일 형식이 아니에요. 예) name@example.com</div><button class="bt nx">다음</button></div>',
      css: '$ .bx{align-items:stretch;justify-content:center;text-align:left;gap:6px;padding:18px}' +
        '$ .lb{font-size:11px;color:var(--sub);font-weight:600}' +
        '$ .fd{position:relative}' +
        '$ input{width:100%;height:40px;border:1.5px solid var(--line);border-radius:10px;padding:0 34px 0 12px;font:inherit;font-size:13px;color:var(--ink);outline:none;transition:border-color .15s,box-shadow .15s;background:var(--white)}' +
        '$ input:focus{border-color:var(--blue);box-shadow:0 0 0 3px var(--blue-soft)}' +
        '$ .ok{position:absolute;right:10px;top:12px;width:16px;height:16px;border-radius:50%;background:var(--green);color:#fff;display:none;place-items:center;animation:KF-pop .25s}' +
        '$ .er{font-size:10.5px;color:var(--red);min-height:15px;opacity:0;transition:opacity .15s}' +
        '$.bad input{border-color:var(--red)}' +
        '$.bad input:focus{box-shadow:0 0 0 3px #fdecee}' +
        '$.bad .er{opacity:1}' +
        '$.good .ok{display:grid}' +
        '$ .nx{margin-top:4px}' +
        '$ .nx:disabled{background:var(--line);color:var(--sub);pointer-events:none}',
      init: function (el) {
        var inp = q(el, 'input'), nx = q(el, '.nx');
        function v() {
          var s = inp.value.trim(), ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
          el.classList.toggle('good', ok); el.classList.toggle('bad', !ok && s.length > 0);
          inp.setAttribute('aria-invalid', !ok); nx.disabled = !ok;
        }
        inp.addEventListener('input', v); el._v = v; v();
        nx.addEventListener('click', function () { nx.textContent = '확인했어요 ✓'; });
      },
      leave: function (el) { var i = q(el, 'input'); if (document.activeElement !== i) { i.value = 'hello@example'; el._v(); q(el, '.nx').textContent = '다음'; } }
    },
    {
      ko: '툴팁', en: 'Tooltip', hint: 'click',
      desc: '작은 아이콘에 올리거나 누르면 짧은 설명이 말풍선으로 뜨는 방식이에요. 화면을 복잡하게 하지 않고 용어나 숫자의 뜻을 덧붙일 때 써요.',
      prompt: '주문서의 배송비 옆 정보 아이콘에 툴팁을 만들어줘. 16px (i) 아이콘에 마우스를 올리거나 포커스·탭하면 위쪽 8px 위치에 어두운 말풍선(#191f28, 모서리 8px, 최대 너비 200px, 12px 흰 글씨)과 아래를 가리키는 6px 꼬리를 150ms 페이드와 4px 이동으로 보여줘. 마우스가 떠난 뒤 100ms 지연 후 닫히고, 화면 가장자리에 닿으면 아래쪽으로 뒤집혀 뜨게 해줘. 아이콘은 button으로 만들고 aria-describedby로 툴팁 내용을 연결하며 ESC로 닫히게 해줘.',
      html: '<div class="bx"><div class="row"><span>상품 금액</span><b>50,000원</b></div><div class="row"><span class="lbl">배송비 <button class="ib" aria-describedby="fb7-tip" aria-label="배송비 설명">' + ic('info', 15) + '</button><span class="tp" role="tooltip" id="fb7-tip">3만원 이상 사면 무료예요.<br>그 아래는 3,000원이 붙어요.</span></span><b class="free">0원</b></div><div class="row tot"><span>결제 금액</span><b>50,000원</b></div></div>',
      css: '$ .bx{align-items:stretch;justify-content:center;text-align:left;padding:16px;gap:2px;overflow:visible}' +
        '$ .row{display:flex;justify-content:space-between;align-items:center;padding:9px 0;font-size:12px;color:var(--ink2)}' +
        '$ .row b{color:var(--ink);font-size:12.5px}' +
        '$ .free{color:var(--blue)!important}' +
        '$ .tot{border-top:1px solid var(--line);margin-top:4px;padding-top:12px}' +
        '$ .tot b{font-size:15px}' +
        '$ .lbl{position:relative;display:flex;align-items:center;gap:3px}' +
        '$ .ib{color:var(--sub2);display:grid;place-items:center;border-radius:50%;transition:color .15s}' +
        '$ .ib:hover,$ .ib:focus-visible,$.tip .ib{color:var(--blue);outline:none}' +
        '$ .tp{position:absolute;left:30px;bottom:calc(100% + 8px);width:156px;background:var(--ink);color:#fff;font-size:10.5px;line-height:1.45;padding:7px 9px;border-radius:8px;opacity:0;transform:translateY(4px);transition:opacity .15s,transform .15s;pointer-events:none;z-index:3}' +
        '$ .tp::after{content:"";position:absolute;left:44px;top:100%;border:6px solid transparent;border-top-color:var(--ink)}' +
        '$ .lbl:hover .tp,$.tip .tp{opacity:1;transform:none}',
      init: function (el) {
        q(el, '.ib').addEventListener('click', function () { el.classList.toggle('tip'); });
        el.addEventListener('keydown', function (e) { if (e.key === 'Escape') el.classList.remove('tip'); });
      },
      leave: function (el) { el.classList.remove('tip'); }
    },
    {
      ko: '코치마크', en: 'Coach mark', hint: 'click',
      desc: '화면을 어둡게 하고 한 곳만 동그랗게 비춰 기능을 하나씩 짚어주는 안내예요. 새 기능을 처음 보는 사람에게 2~4단계로 보여줄 때 써요.',
      prompt: '쇼핑몰 앱을 처음 쓰는 사람을 위한 코치마크 가이드를 만들어줘. 화면 전체를 검정 55%로 덮되 안내할 요소만 box-shadow: 0 0 0 9999px로 구멍을 뚫어 밝게 보여주고, 구멍은 요소보다 6px 크게, 모서리 12px로 해줘. 옆에 흰 말풍선(모서리 12px)에 설명 한 줄, "1/3" 단계 표시, "다음" 버튼을 두고, 다음을 누르면 구멍이 350ms cubic-bezier(.2,.8,.2,1)로 다음 요소로 미끄러져 이동하게 해줘. 마지막엔 "시작하기"로 끝내고, "건너뛰기"와 ESC로 언제든 닫히며 본 기록을 저장해줘.',
      html: '<div class="ph"><div class="sr t0">' + ic('search', 12) + '<span>검색</span></div><div class="ca t1"><span class="s">장바구니</span><b>84,000원</b></div><button class="st">처음이신가요? 둘러보기 →</button><div class="tb t2"><i>' + ic('home', 15) + '</i><i>' + ic('star', 15) + '</i><i>' + ic('user', 15) + '</i></div>' +
        '<div class="spot"></div><div class="bub"><p class="tx"></p><div class="ac"><span class="ix"></span><button class="sk2">건너뛰기</button><button class="bt nx">다음</button></div></div></div>',
      css: '$ .ph{padding:12px 10px 0}' +
        '$ .sr{display:flex;align-items:center;gap:5px;height:26px;background:var(--bg);border-radius:8px;padding:0 8px;font-size:10px;color:var(--sub)}' +
        '$ .ca{margin-top:10px;background:var(--blue-soft);border-radius:10px;padding:9px}' +
        '$ .ca b{display:block;font-size:14px;font-weight:800;color:var(--ink)}' +
        '$ .st{margin-top:8px;font-size:10px;font-weight:700;color:var(--blue);text-align:left;padding:4px 2px}' +
        '$ .st:hover{text-decoration:underline}' +
        '$ .tb{margin-top:auto;display:flex;justify-content:space-around;border-top:1px solid var(--bg);padding:7px 0 9px;color:var(--sub)}' +
        '$ .tb i{display:grid}' +
        '$ .spot{position:absolute;border-radius:10px;box-shadow:0 0 0 9999px rgba(0,0,0,.55);opacity:0;pointer-events:none;transition:all .35s cubic-bezier(.2,.8,.2,1)}' +
        '$ .bub{position:absolute;left:8px;right:8px;background:var(--white);border-radius:11px;padding:8px;opacity:0;pointer-events:none;transition:all .35s cubic-bezier(.2,.8,.2,1);box-shadow:0 4px 14px rgba(0,0,0,.15)}' +
        '$ .tx{margin:0 0 6px;font-size:10.5px;font-weight:700;line-height:1.4;text-align:left}' +
        '$ .ac{display:flex;align-items:center;gap:4px}' +
        '$ .ix{font-size:9.5px;color:var(--blue);font-weight:800;margin-right:auto}' +
        '$ .sk2{font-size:9.5px;color:var(--sub);padding:3px}' +
        '$ .nx{padding:4px 8px;font-size:10px;border-radius:7px}' +
        '$.cm .spot,$.cm .bub{opacity:1;pointer-events:auto}',
      init: function (el) {
        var S = ['여기서 원하는 상품을 찾을 수 있어요', '담아둔 상품을 한눈에 봐요', '아래 탭으로 화면을 옮겨 다녀요'];
        var ph = q(el, '.ph'), sp = q(el, '.spot'), bb = q(el, '.bub');
        el._go = function (n) {
          el._n = n;
          var t = q(el, '.t' + n), pr = ph.getBoundingClientRect(), r = t.getBoundingClientRect();
          var k = pr.width / ph.offsetWidth || 1;
          var x = (r.left - pr.left) / k, y = (r.top - pr.top) / k, w = r.width / k, h = r.height / k;
          sp.style.left = (x - 4) + 'px'; sp.style.top = (y - 4) + 'px'; sp.style.width = (w + 8) + 'px'; sp.style.height = (h + 8) + 'px';
          if (y + h > 110) { bb.style.top = 'auto'; bb.style.bottom = (180 - y + 10) + 'px'; } else { bb.style.bottom = 'auto'; bb.style.top = (y + h + 10) + 'px'; }
          q(el, '.tx').textContent = S[n]; q(el, '.ix').textContent = (n + 1) + '/3';
          q(el, '.nx').textContent = n === 2 ? '시작하기' : '다음';
        };
        function end() { el.classList.remove('cm'); }
        q(el, '.st').addEventListener('click', function () { el.classList.add('cm'); el._go(0); });
        q(el, '.nx').addEventListener('click', function () { if (el._n >= 2) end(); else el._go(el._n + 1); });
        q(el, '.sk2').addEventListener('click', end);
        el.addEventListener('keydown', function (e) { if (e.key === 'Escape') end(); });
      },
      leave: function (el) { el.classList.remove('cm'); }
    },
    {
      ko: '뱃지', en: 'Badge', hint: 'click',
      desc: '아이콘 모서리에 붙어 새 알림 개수를 알려주는 작은 표시예요. 확인하지 않은 알림, 장바구니 수량처럼 쌓이는 숫자를 보여줄 때 써요.',
      prompt: '알림 종 아이콘에 개수 뱃지를 만들어줘. 24px 아이콘 오른쪽 위에 빨간(#f04452) 알약 뱃지(높이 18px, 최소 너비 18px, 흰 테두리 2px, 11px 굵은 숫자)를 겹쳐 두고, 숫자가 늘 때마다 200ms 동안 1.3배로 튀게 해줘. 99를 넘으면 "99+"로 줄이고, 0이면 뱃지를 0.5배로 줄이며 사라지게 해줘. 아이콘을 누르면 읽음 처리로 0이 되게 하고, 버튼의 aria-label을 "알림 3개"처럼 숫자와 함께 갱신해줘.',
      html: '<div class="bx"><div class="tp"><b>홈</b><button class="bl" aria-label="알림 3개">' + ic('bell', 24) + '<span class="bg">3</span></button></div><div class="ls"><i></i><i></i></div><div class="ac"><button class="bt add">새 알림 받기</button><button class="bt gh many">+97</button></div><div class="s ht">종을 누르면 모두 읽음 처리돼요</div></div>',
      css: '$ .bx{align-items:stretch;justify-content:flex-start;padding:14px;gap:10px}' +
        '$ .tp{display:flex;justify-content:space-between;align-items:center}' +
        '$ .tp b{font-size:15px;font-weight:800}' +
        '$ .bl{position:relative;color:var(--ink2);width:36px;height:36px;border-radius:10px;display:grid;place-items:center}' +
        '$ .bl:hover{background:var(--bg)}' +
        '$ .bg{position:absolute;left:20px;top:2px;height:18px;min-width:18px;padding:0 5px;border-radius:99px;background:var(--red);color:#fff;font-size:10.5px;font-weight:800;line-height:14px;border:2px solid #fff;transition:transform .2s cubic-bezier(.3,1.5,.5,1),opacity .2s}' +
        '$ .bg.bump{animation:KF-bump .25s cubic-bezier(.3,1.5,.5,1)}' +
        '$ .bg.zero{transform:scale(.5);opacity:0}' +
        '$ .ls{display:flex;flex-direction:column;gap:6px}' +
        '$ .ls i{height:20px;border-radius:7px;background:var(--bg)}' +
        '$ .ac{display:flex;gap:6px}' +
        '$ .add{flex:1}' +
        '$ .ht{text-align:center;font-size:10px}' +
        '@keyframes KF-bump{50%{transform:scale(1.3)}}',
      init: function (el) {
        var b = q(el, '.bg'), bl = q(el, '.bl');
        el._set = function (n, bump) {
          el._n = n; b.textContent = n > 99 ? '99+' : n; b.classList.toggle('zero', n === 0);
          bl.setAttribute('aria-label', '알림 ' + n + '개');
          if (bump) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
        };
        q(el, '.add').addEventListener('click', function () { el._set(el._n + 1, true); });
        q(el, '.many').addEventListener('click', function () { el._set(el._n + 97, true); });
        bl.addEventListener('click', function () { el._set(0); });
        el._set(3);
      },
      leave: function (el) { el._set(3); }
    }
  ]));

  /* =========================================================
     6) 편향과 심리 유도 — 마우스를 올리면 적용 전 → 후
     ========================================================= */
  var PSY =
    '$ .lab{position:absolute;left:8px;top:8px;z-index:5;font-size:10.5px;font-weight:800;padding:3px 8px;border-radius:99px;background:var(--white);color:var(--sub);box-shadow:0 1px 4px rgba(0,0,0,.06);transition:all .2s}' +
    '$.hov .lab{background:var(--blue);color:#fff}' +
    '$:not(.hov) .o1{display:none!important}' +
    '$.hov .o0{display:none!important}' +
    '$.hov .o1{animation:KF-in .3s cubic-bezier(.2,.8,.2,1)}' +
    '$ .pc{width:200px;background:var(--white);border-radius:16px;box-shadow:0 4px 16px rgba(0,0,0,.06);padding:14px;text-align:left;display:flex;flex-direction:column;gap:6px}' +
    '$ .pr{display:flex;gap:10px;align-items:center}' +
    '$ .im{width:44px;height:44px;border-radius:11px;flex:none}' +
    '$ .nm{font-size:12px;font-weight:700;color:var(--ink2)}' +
    '$ .pz{font-size:17px;font-weight:800;letter-spacing:-.02em}' +
    '$ .buy{width:100%;margin-top:2px}';
  var LAB = '<div class="lab"><span class="o0">적용 전</span><span class="o1">적용 후</span></div>';

  UX.items('psychology', prep('psychology', [
    {
      ko: '앵커링', en: 'Anchoring effect', hint: 'hover',
      desc: '처음 본 숫자가 기준점이 되어 뒤의 숫자를 판단하게 되는 심리예요. 정가를 먼저 보여주면 할인가가 싸게 느껴져요. 실제로 판 적 없는 부풀린 정가는 쓰면 안 돼요.',
      prompt: '상품 가격에 앵커링 효과를 정직하게 적용해줘. 가격 영역에 실제 최근 30일 판매가였던 정가를 13px 회색 취소선으로 먼저 보여주고, 그 옆에 할인율(15px 굵게 빨강 #f04452), 아래 줄에 할인가(20px 굵게)를 놓아줘. 정가는 실제로 그 가격에 판 기록이 있을 때만 표시하고, 정가 옆 (i)를 누르면 "최근 30일 판매가 기준"이라는 근거를 보여줘. 스크린 리더에는 "정가 429,000원, 16% 할인, 359,000원"처럼 읽히게 해줘.',
      html: LAB + '<div class="pc"><div class="pr"><i class="im" style="background:linear-gradient(135deg,#f2f4f6,#d1d6db)"></i><div><div class="nm">무선 이어폰 프로</div><div class="o1 og"><s>429,000원</s></div><div class="row"><b class="o1 dc">16%</b><span class="pz">359,000원</span></div></div></div><button class="bt buy">구매하기</button></div>',
      css: '$ .og{font-size:11px;color:var(--sub2);margin-top:2px}' +
        '$ .row{display:flex;gap:5px;align-items:baseline}' +
        '$ .dc{font-size:16px;font-weight:800;color:var(--red)}'
    },
    {
      ko: '손실 회피', en: 'Loss aversion', hint: 'hover',
      desc: '같은 크기라도 얻는 기쁨보다 잃는 아픔을 더 크게 느끼는 심리예요. "받을 수 있어요"보다 "사라져요"가 더 움직여요. 가짜 마감이나 겁주기는 피해야 해요.',
      prompt: '쿠폰 안내에 손실 회피를 정직하게 적용해줘. 쿠폰 카드(모서리 14px)에 "5,000원 쿠폰이 오늘 자정에 사라져요"(14px 굵게)를 쓰고, 그 아래 실제 만료 시각까지 남은 시간을 HH:MM:SS로 1초마다 줄여(13px 빨강, tabular-nums) 보여줘. 오른쪽에 "지금 쓰기" 버튼을 두고, 만료 시각은 서버의 실제 값만 쓰며 새로고침해도 다시 늘어나지 않게 해줘. 마감이 지나면 카드를 회색으로 바꾸고, 타이머는 aria-live를 꺼서 매초 읽지 않게 해줘.',
      html: LAB + '<div class="pc"><div class="cp"><i>' + ic('gift', 18) + '</i><div><b class="o0">5,000원 쿠폰을 받을 수 있어요</b><b class="o1">5,000원 쿠폰이 오늘 자정에 사라져요</b><span class="o0 s">3만원 이상 구매 시</span><span class="o1 tm">23:59:12 남음</span></div></div><button class="bt buy">지금 쓰기</button></div>',
      css: '$ .cp{display:flex;gap:9px;align-items:center;background:var(--blue-soft);border-radius:12px;padding:10px}' +
        '$ .cp i{color:var(--blue);display:grid}' +
        '$ .cp b{display:block;font-size:12px;line-height:1.35}' +
        '$ .tm{font-size:11px;font-weight:800;color:var(--red);font-variant-numeric:tabular-nums}' +
        '$.hov .cp{background:#fdecee}' +
        '$.hov .cp i{color:var(--red)}',
      enter: function (el) {
        var s = 23 * 3600 + 59 * 60 + 12, t = q(el, '.tm');
        function p(n) { return (n < 10 ? '0' : '') + n; }
        el._iv = setInterval(function () { s--; t.textContent = p(Math.floor(s / 3600)) + ':' + p(Math.floor(s % 3600 / 60)) + ':' + p(s % 60) + ' 남음'; }, 1000);
      },
      leave: function (el) { clr(el); q(el, '.tm').textContent = '23:59:12 남음'; }
    },
    {
      ko: '기본값 효과', en: 'Default effect', hint: 'hover',
      desc: '미리 골라져 있는 선택지를 사람들이 그대로 두는 경향이에요. 가장 알맞은 걸 기본으로 두면 고민을 덜어줘요. 비싼 옵션이나 동의를 몰래 골라두면 안 돼요.',
      prompt: '요금제 선택 화면에 기본값 효과를 정직하게 적용해줘. 요금제 카드 3개(높이 48px, 모서리 12px)를 세로로 두고, 사용자 대다수에게 맞는 "스탠다드"를 미리 선택된 상태(파란 테두리 2px, 체크)로 보여주며 오른쪽에 "가장 많이 써요" 작은 태그를 달아줘. 다른 카드를 누르면 바로 선택이 옮겨가게 하고, 하단 버튼에 선택한 요금과 금액을 함께 보여줘. 유료 추가 옵션이나 마케팅 동의는 절대 미리 체크하지 말고, 라디오 그룹(role="radiogroup")으로 만들어줘.',
      html: LAB + '<div class="pc"><div class="pl"><span>베이직</span><b>4,900원</b></div><div class="pl st"><span>스탠다드 <em class="o1">가장 많이 써요</em></span><b>9,900원</b></div><div class="pl"><span>프리미엄</span><b>14,900원</b></div><button class="bt buy"><span class="o0">요금제를 골라주세요</span><span class="o1">스탠다드로 시작하기</span></button></div>',
      css: '$ .pc{gap:5px}' +
        '$ .pl{display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-radius:10px;border:1.5px solid var(--line);font-size:11.5px;font-weight:600;transition:all .2s}' +
        '$ .pl b{font-size:11.5px}' +
        '$ .pl em{font-style:normal;font-size:9px;font-weight:800;color:var(--blue);background:var(--blue-soft);padding:1px 5px;border-radius:5px;margin-left:3px}' +
        '$.hov .pl.st{border-color:var(--blue);background:var(--blue-soft);box-shadow:inset 0 0 0 1px var(--blue)}' +
        '$ .buy .o0{opacity:.7}' +
        '$:not(.hov) .buy{background:var(--line);color:var(--sub)}'
    },
    {
      ko: '사회적 증거', en: 'Social proof', hint: 'hover',
      desc: '다른 사람들이 고른 걸 보고 나도 안심하고 따라가는 심리예요. 구매 수, 후기, 별점이 망설임을 줄여줘요. 숫자를 부풀리거나 가짜 후기를 쓰면 안 돼요.',
      prompt: '상품 상세에 사회적 증거를 정직하게 적용해줘. 가격 아래에 겹친 프로필 원 3개(20px, -6px 겹침)와 "이번 주 1,240명이 구매했어요"(12px, 숫자는 굵게)를 두고, 그 옆에 별점 4.8과 후기 수(12px 회색)를 놓아줘. 숫자는 실제 집계 데이터만 쓰고 1,000 이상은 천 단위 쉼표로, 10명 미만이면 문구를 숨겨줘. 후기 수를 누르면 후기 목록으로 이동하게 하고, 별점은 aria-label="별점 5점 만점에 4.8점"으로 읽혀줘.',
      html: LAB + '<div class="pc"><div class="pr"><i class="im" style="background:linear-gradient(135deg,#ffe5b4,#ffc342)"></i><div><div class="nm">유기농 그래놀라 1kg</div><div class="pz">18,900원</div></div></div><div class="o1 sp"><span class="av"><i></i><i></i><i></i></span><span><b>1,240명</b>이 이번 주 구매</span></div><div class="o1 rt">★ 4.8 <span>후기 862개</span></div><button class="bt buy">장바구니 담기</button></div>',
      css: '$ .sp{display:flex;align-items:center;gap:6px;font-size:11px;color:var(--ink2)}' +
        '$ .sp b{color:var(--ink)}' +
        '$ .av{display:flex}' +
        '$ .av i{width:18px;height:18px;border-radius:50%;border:2px solid #fff;margin-left:-6px;background:linear-gradient(135deg,#8fc1ff,#3182f6)}' +
        '$ .av i:first-child{margin-left:0;background:linear-gradient(135deg,#ffd0a8,#ff9a76)}' +
        '$ .av i:last-child{background:linear-gradient(135deg,#c3b3ff,#7c5cff)}' +
        '$ .rt{font-size:11px;font-weight:800;color:#ff9f0a}' +
        '$ .rt span{color:var(--sub);font-weight:500;text-decoration:underline}'
    },
    {
      ko: '희소성', en: 'Scarcity', hint: 'hover',
      desc: '얼마 남지 않았다고 하면 더 가치 있게 느끼는 심리예요. 실제 재고가 적을 때 알려주면 놓치기 전에 결정하게 도와줘요. 재고를 거짓으로 줄여 보이면 안 돼요.',
      prompt: '상품 카드에 희소성 표시를 정직하게 적용해줘. 실제 재고가 5개 이하일 때만 가격 아래에 "재고 3개 남았어요"(12px 굵게 빨강)와 남은 비율을 보여주는 높이 4px 막대(빨강, 너비 = 재고/초기재고)를 표시해줘. 재고 수는 서버 실시간 값으로 30초마다 갱신하고, 0이 되면 버튼을 "품절"로 바꿔 비활성화하며 "재입고 알림 받기"를 보여줘. 깜박임 같은 과한 효과는 쓰지 말고, 재고 문구는 색 말고도 아이콘으로 구분되게 해줘.',
      html: LAB + '<div class="pc"><div class="pr"><i class="im" style="background:linear-gradient(135deg,#d9f4e7,#03b26c)"></i><div><div class="nm">한정판 텀블러 500ml</div><div class="pz">32,000원</div></div></div><div class="o1 sc"><span>⚠ 재고 <b>3개</b> 남았어요</span><div class="bar"><i></i></div></div><div class="o0 s">무료배송 · 내일 도착</div><button class="bt buy">구매하기</button></div>',
      css: '$ .sc{display:flex;flex-direction:column;gap:4px;font-size:11px;font-weight:700;color:var(--red)}' +
        '$ .bar{height:4px;border-radius:4px;background:#fdecee;overflow:hidden}' +
        '$ .bar i{display:block;height:100%;width:12%;background:var(--red);border-radius:4px}' +
        '$.hov .bar i{animation:KF-sh2 .6s cubic-bezier(.2,.8,.2,1)}' +
        '@keyframes KF-sh2{from{width:100%}to{width:12%}}'
    },
    {
      ko: '프레이밍', en: 'Framing effect', hint: 'hover',
      desc: '같은 사실이라도 어떻게 말하느냐에 따라 다르게 받아들이는 심리예요. "5% 실패"보다 "95% 성공"이 더 안심돼요. 중요한 위험은 숨기지 말고 함께 알려야 해요.',
      prompt: '상품 상세의 사이즈 추천 안내에 프레이밍 효과를 정직하게 적용해줘. 결과 카드에 큰 숫자 "95%"(28px 굵게 초록)와 "가 사이즈에 만족했어요"(13px)를 긍정형으로 보여주고, 그 아래 근거(집계 기간, 구매자 수)를 11px 회색으로 붙여줘. 같은 데이터를 원형 막대(지름 48px)로 함께 보여주고, 교환 시 왕복 배송비 같은 중요한 조건은 접지 말고 같은 카드 안에 12px로 꼭 적어줘. 숫자는 실제 구매·교환 기록만 쓰고 집계 기준을 밝혀줘.',
      html: LAB + '<div class="pc"><div class="nm">린넨 셔츠 사이즈 추천</div><div class="fr"><div class="rg"><svg width="46" height="46" viewBox="0 0 46 46"><circle cx="23" cy="23" r="19" class="b"/><circle cx="23" cy="23" r="19" class="f"/></svg></div><div><div class="o0"><b class="bn red">5%</b><span>는 사이즈를 교환했어요</span></div><div class="o1"><b class="bn grn">95%</b><span>가 사이즈에 만족했어요</span></div></div></div><div class="s">최근 6개월 구매자 1.2만 명 기준</div><button class="bt buy">내 사이즈 찾기</button></div>',
      css: '$ .fr{display:flex;align-items:center;gap:10px}' +
        '$ .rg svg{transform:rotate(-90deg);display:block}' +
        '$ circle{fill:none;stroke-width:6}' +
        '$ .b{stroke:var(--bg)}' +
        '$ .f{stroke:var(--red);stroke-linecap:round;stroke-dasharray:119.4;stroke-dashoffset:113.4;transition:stroke-dashoffset .5s cubic-bezier(.2,.8,.2,1),stroke .3s}' +
        '$.hov .f{stroke:var(--green);stroke-dashoffset:6}' +
        '$ .bn{display:block;font-size:24px;font-weight:900;letter-spacing:-.03em;line-height:1.1}' +
        '$ .red{color:var(--red)}' +
        '$ .grn{color:var(--green)}' +
        '$ .fr span{font-size:11px;color:var(--ink2)}'
    },
    {
      ko: '선택 과부하', en: 'Choice overload', hint: 'hover',
      desc: '고를 게 너무 많으면 오히려 아무것도 못 고르는 심리예요. 3개 안팎으로 줄이고 하나를 추천하면 결정이 쉬워져요. 전체 보기는 열어둬야 해요.',
      prompt: '선물 고르기 화면에 선택 과부하를 줄이는 설계를 적용해줘. 12개 상품을 한꺼번에 늘어놓지 말고, 조건에 맞는 3개만 카드(높이 56px, 간격 8px)로 보여주되 가장 잘 맞는 1개에 "추천" 태그와 파란 테두리를 달아줘. 아래에 "12개 모두 보기" 텍스트 버튼을 두어 펼치면 200ms 동안 나머지가 나타나게 해줘. 추천 기준(예: "후기 많은 순")을 한 줄로 밝히고, 사용자가 정렬 기준을 바꿀 수 있게 해줘.',
      html: LAB + '<div class="pc ch"><div class="nm">3만원대 선물</div><div class="o0 g12"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="o1 g3"><div class="op rc"><i style="background:linear-gradient(135deg,#ffe5b4,#ffc342)"></i><span>핸드크림 세트</span><em>추천</em></div><div class="op"><i style="background:linear-gradient(135deg,#cfe3ff,#8fc1ff)"></i><span>무드등</span></div><div class="op"><i style="background:linear-gradient(135deg,#e8e1ff,#ab98ff)"></i><span>향초</span></div><a>12개 모두 보기</a></div></div>',
      css: '$ .ch{height:170px}' +
        '$ .g12{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;flex:1}' +
        '$ .g12 i{border-radius:7px;background:var(--bg);position:relative}' +
        '$ .g12 i:nth-child(3n+1){background:#e8f3ff}' +
        '$ .g12 i:nth-child(4n+2){background:#fff3d4}' +
        '$ .g12 i:nth-child(5n){background:#f0ecff}' +
        '$ .g3{display:flex;flex-direction:column;gap:5px}' +
        '$ .op{display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:10px;border:1.5px solid var(--line);font-size:11.5px;font-weight:700}' +
        '$ .op i{width:22px;height:22px;border-radius:6px}' +
        '$ .op span{flex:1}' +
        '$ .op em{font-style:normal;font-size:9px;font-weight:800;color:#fff;background:var(--blue);padding:2px 6px;border-radius:5px}' +
        '$ .op.rc{border-color:var(--blue);background:var(--blue-soft)}' +
        '$ .g3 a{font-size:10px;color:var(--sub);text-align:center;text-decoration:underline;margin-top:1px}'
    },
    {
      ko: '피크엔드 법칙', en: 'Peak-end rule', hint: 'hover',
      desc: '경험 전체보다 가장 좋았던 순간과 마지막 순간으로 기억하는 심리예요. 끝 화면을 기분 좋게 만들면 전체 인상이 좋아져요. 끝에 추가 결제를 끼워 넣으면 역효과예요.',
      prompt: '결제 완료 화면에 피크엔드 법칙을 적용해줘. 결제가 끝나면 초록 체크(56px)가 400ms 동안 튀어나오고 작은 색 점 8개가 600ms 동안 퍼지게 한 뒤, "결제 완료!"(17px 굵게)와 함께 "이번 결제로 3,200원 아꼈어요"처럼 사용자에게 실제로 좋은 사실 한 줄을 초록으로 보여줘. 마지막 버튼은 "확인" 하나만 두고 추가 구매 유도는 넣지 말아줘. 애니메이션은 1초 안에 끝내고 prefers-reduced-motion을 지켜줘.',
      html: LAB + '<div class="pc pk"><div class="o0 plain"><b>결제가 완료되었습니다.</b><span>주문번호 20261201-0042</span></div><div class="o1 joy"><div class="ck">' + ic('check', 22, 3) + '<i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i><i class="c5"></i><i class="c6"></i></div><b>결제 완료!</b><span class="sv">쿠폰으로 3,200원 아꼈어요</span></div><button class="bt buy">확인</button></div>',
      css: '$ .pk{height:160px;justify-content:space-between}' +
        '$ .plain{flex:1;display:flex;flex-direction:column;justify-content:center;gap:4px}' +
        '$ .plain b{font-size:12px;font-weight:600;color:var(--ink2)}' +
        '$ .plain span{font-size:10px;color:var(--sub)}' +
        '$ .joy{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}' +
        '$ .ck{position:relative;width:40px;height:40px;border-radius:50%;background:var(--green);color:#fff;display:grid;place-items:center;margin-bottom:5px;animation:KF-pop .4s cubic-bezier(.3,1.4,.5,1) both}' +
        '$ .ck i{position:absolute;left:18px;top:18px;width:5px;height:5px;border-radius:50%;animation:KF-burst .7s .15s ease-out both}' +
        '$ .c1{background:var(--blue);--x:-30px;--y:-12px}' +
        '$ .c2{background:var(--yellow);--x:30px;--y:-16px}' +
        '$ .c3{background:var(--red);--x:-26px;--y:18px}' +
        '$ .c4{background:var(--violet);--x:28px;--y:16px}' +
        '$ .c5{background:var(--blue);--x:4px;--y:-30px}' +
        '$ .c6{background:var(--yellow);--x:-6px;--y:28px}' +
        '$ .joy b{font-size:14px;font-weight:800}' +
        '$ .sv{font-size:11px;font-weight:700;color:var(--green)}' +
        '@keyframes KF-burst{from{transform:none;opacity:1}to{transform:translate(var(--x),var(--y));opacity:0}}'
    },
    {
      ko: '자이가르닉 효과', en: 'Zeigarnik effect', hint: 'hover',
      desc: '끝내지 못한 일이 더 오래 마음에 걸리는 심리예요. "80% 완성"처럼 진행률을 보여주면 마저 끝내고 싶어져요. 끝없이 새 과제를 만들어 붙잡아 두면 안 돼요.',
      prompt: '프로필 설정 카드에 자이가르닉 효과를 적용해줘. 카드 왼쪽에 원형 진행 링(지름 44px, 두께 5px, 파랑)과 가운데 "80%"(12px 굵게)를 두고, 오른쪽에 "프로필 80% 완성"(14px 굵게)과 "사진만 추가하면 끝나요"(12px 회색)를 놓아줘. 남은 항목은 실제로 1~2개일 때만 이렇게 보여주고, 누르면 그 항목 입력 화면으로 바로 이동하게 해줘. 카드에는 닫기(X)를 둬서 7일 동안 다시 보이지 않게 하고, 100%가 되면 축하 문구 후 카드를 없애줘.',
      html: LAB + '<div class="pc"><div class="o0 plain"><i class="av">' + ic('user', 18) + '</i><div><b>프로필 설정하기</b><span class="s">정보를 입력해 주세요</span></div></div><div class="o1 zg"><div class="rg"><svg width="44" height="44" viewBox="0 0 44 44"><circle cx="22" cy="22" r="18" class="b"/><circle cx="22" cy="22" r="18" class="f"/></svg><b>80%</b></div><div><b>프로필 80% 완성</b><span class="s">사진만 추가하면 끝나요</span></div></div><div class="o1 ls"><span class="d">✓ 이름</span><span class="d">✓ 연락처</span><span class="d">✓ 관심사</span><span class="t">○ 사진</span></div><button class="bt buy"><span class="o0">시작하기</span><span class="o1">사진 추가하고 끝내기</span></button></div>',
      css: '$ .plain,$ .zg{display:flex;align-items:center;gap:10px}' +
        '$ .av{width:40px;height:40px;border-radius:50%;background:var(--bg);color:var(--sub);display:grid;place-items:center;flex:none}' +
        '$ .plain b,$ .zg b{display:block;font-size:12.5px;font-weight:800}' +
        '$ .rg{position:relative;width:44px;height:44px;flex:none}' +
        '$ .rg svg{transform:rotate(-90deg);display:block}' +
        '$ .rg b{position:absolute;inset:0;display:grid;place-items:center;font-size:10.5px!important;color:var(--blue)}' +
        '$ circle{fill:none;stroke-width:5}' +
        '$ .b{stroke:var(--bg)}' +
        '$ .f{stroke:var(--blue);stroke-linecap:round;stroke-dasharray:113.1;stroke-dashoffset:22.6;animation:KF-r .8s cubic-bezier(.2,.8,.2,1)}' +
        '$ .ls{display:flex;flex-wrap:wrap;gap:4px}' +
        '$ .ls span{font-size:9.5px;font-weight:700;padding:2px 6px;border-radius:6px}' +
        '$ .ls .d{color:var(--sub);background:var(--bg)}' +
        '$ .ls .t{color:var(--blue);background:var(--blue-soft)}' +
        '@keyframes KF-r{from{stroke-dashoffset:113.1}}'
    }
  ], PSY));
})();
