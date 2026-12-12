/* UI UX 가이드 — 앱 뼈대
   데이터 파일은 UX.items('카테고리id', [...]) 로 항목을 등록합니다. */
(function () {
  'use strict';

  const SIDES = {
    ui: {
      label: 'UI', en: 'User Interface', ko: '눈에 보이는 것',
      desc: '버튼, 카드, 아이콘, 배치처럼 화면을 이루는 재료예요. "무엇을, 어떤 모양으로 보여줄까"에 답해요.'
    },
    ux: {
      label: 'UX', en: 'User Experience', ko: '쓰면서 겪는 것',
      desc: '흐름, 기다림, 피드백, 움직임처럼 쓰는 동안 느끼는 경험이에요. "어떻게 느끼고 움직이게 할까"에 답해요.'
    },
    sample: {
      label: 'SAMPLE', en: 'Samples', ko: '바로 쓰는 조합',
      desc: 'UI와 UX를 조합한 작은 샘플이에요.'
    }
  };

  // [id, 이름, 영문, 한 줄 소개]
  const META = [
    { side: 'ui', group: '스타일과 배치', cats: [
      ['style', '디자인 스타일', 'Design styles', '같은 버튼도 스타일에 따라 전혀 다른 옷을 입어요.'],
      ['layout', '화면 배치', 'Layouts', '무엇을 어디에 놓을지가 디자인의 첫 결정이에요.'],
      ['spacing', '간격 이름', 'Spacing', '여백에도 이름이 있어요. 이름을 알면 "좀 띄워줘" 대신 정확히 말할 수 있어요.'],
    ]},
    { side: 'ui', group: '컴포넌트', cats: [
      ['cards', '카드 모양', 'Cards', '모양은 달라도 모두 카드예요. 정보를 한 덩어리로 묶어 보여줘요.'],
      ['list', '목록', 'Lists', '같은 데이터도 보여주는 방법에 따라 읽히는 방식이 달라져요.'],
      ['menu-icons', '메뉴 아이콘', 'Menu icons', '줄 세 개, 점 세 개에도 각각 이름과 쓰임이 있어요.'],
      ['button-states', '버튼 상태', 'Button states', '버튼 하나에도 상황마다 다른 표정이 필요해요.'],
      ['form', '입력폼', 'Form controls', '입력받을 값에 맞는 도구를 고르면 실수가 줄어요.'],
      ['date', '날짜 선택', 'Date pickers', '날짜 하나 고르는 데도 상황에 맞는 방법이 따로 있어요.'],
      ['rating', '평점', 'Ratings', '별 다섯 개 말고도 마음을 숫자로 받는 방법은 많아요.'],
      ['notice', '알림 UI', 'Notices', '팝업, 배너, 리본처럼 소식을 알리는 모양에도 각각 이름이 있어요.'],
      ['confusing', '헷갈리는 UI', 'Look-alikes', '닮았지만 쓰임이 다른 짝들이에요. 언제 무엇을 쓰는지 비교해 보세요.'],
    ]},
    { side: 'ui', group: '정보 표시', cats: [
      ['indicator', '인디케이터', 'Indicators', '지금 어디에 있고 얼마나 왔는지 알려주는 작은 표시예요.'],
      ['chart', '숫자 그래프', 'Charts', '숫자는 그림으로 바꾸면 한눈에 읽혀요.'],
      ['map', '지도 화면', 'Map UI', '지도 위 점 하나, 선 하나에도 이름이 있어요.'],
    ]},
    { side: 'ux', group: '흐름과 구조', cats: [
      ['navigation', '화면 이동', 'Navigation', '사용자가 길을 잃지 않게 이동 경로를 만들어 주세요.'],
      ['login', '로그인 방식', 'Sign-in', '비밀번호 말고도 들어오는 길은 많아요.'],
      ['share', '공유', 'Sharing', '보내는 방법마다 쓰임이 조금씩 달라요.'],
      ['gesture', '제스처', 'Gestures', '손가락 하나로 할 수 있는 동작들의 이름이에요.'],
    ]},
    { side: 'ux', group: '상태와 피드백', cats: [
      ['screen-state', '화면 상태', 'Screen states', '한 화면에도 여러 상태가 있어요. 빠뜨리기 쉬운 상태까지 챙겨 보세요.'],
      ['empty', '빈 화면', 'Empty states', '비어 있는 화면도 다음 행동을 안내할 수 있어요.'],
      ['loading', '로딩 패턴', 'Loading', '기다림을 덜 지루하게 만드는 방법들이에요.'],
      ['progress', '진행 상황', 'Progress', '얼마나 남았는지 보여주면 끝까지 가요.'],
      ['feedback', '알림과 피드백', 'Feedback', '말을 거는 방법도 내용의 무게에 따라 크기가 달라요.'],
      ['complete', '완료', 'Completion', '끝났다는 걸 분명하게, 때로는 축하하듯 알려주세요.'],
    ]},
    { side: 'ux', group: '모션', cats: [
      ['easing', '움직임 곡선', 'Easing', '같은 움직임도 속도 곡선에 따라 느낌이 달라져요.'],
      ['transition', '화면 전환', 'Transitions', '화면이 바뀔 때 어디서 와서 어디로 가는지 보여주세요.'],
      ['text-motion', '텍스트 등장', 'Text motion', '글자가 나타나는 방식에도 이름이 있어요.'],
      ['scroll-motion', '스크롤 움직임', 'Scroll motion', '스크롤만 내려도 이야기가 펼쳐지게 만들 수 있어요.'],
      ['micro', '다양한 모션', 'Micro-interactions', '작은 움직임이 쓰는 맛을 만들어요.'],
    ]},
    { side: 'ux', group: '심리', cats: [
      ['psychology', '편향과 심리 유도', 'Cognitive biases', '사람의 판단은 생각보다 예측 가능해요. 알고 쓰되, 속이지는 마세요.'],
    ]},
    { side: 'sample', group: 'SAMPLE', cats: [
      ['sample', 'SAMPLE', 'Samples', '사내 업무용 웹앱에 가볍게 붙여 쓸 수 있는 작은 UI·UX 조합이에요. 프롬프트 하나로 바로 만들 수 있어요.'],
    ]},
  ];

  const HINTS = { hover: '마우스 올리기', click: '클릭', drag: '드래그', scroll: '스크롤', auto: '자동 재생', type: '입력' };

  const CATS = [];
  META.forEach(g => g.cats.forEach(c => CATS.push({ id: c[0], ko: c[1], en: c[2], intro: c[3], side: g.side, group: g.group })));
  const byId = {};
  CATS.forEach(c => { byId[c.id] = c; });

  const timers = new Set();
  const UX = window.UX = {
    data: {},
    items(id, arr) { this.data[id] = arr; },
    every(fn, ms) { const t = setInterval(fn, ms); timers.add(t); return t; },
    after(fn, ms) { const t = setTimeout(fn, ms); timers.add(t); return t; },
    start
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const pad = n => String(n).padStart(2, '0');
  const count = id => (UX.data[id] || []).length;
  const sideCount = side => CATS.filter(c => c.side === side).reduce((n, c) => n + count(c.id), 0);

  const ICON = {
    arrL: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    arrR: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    ext: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    plus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    chev: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    copy: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2.5"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
    ui: '<svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect x="5" y="7" width="26" height="22" rx="5" fill="#fff" stroke="#000" stroke-width="2"/><rect x="9" y="11" width="18" height="7" rx="2" fill="var(--key)"/><rect x="9" y="21" width="10" height="3" rx="1.5" fill="#000"/></svg>',
    ux: '<svg width="36" height="36" viewBox="0 0 36 36" fill="none"><circle cx="9" cy="18" r="4" fill="var(--key)" stroke="#000" stroke-width="2"/><circle cx="27" cy="18" r="4" fill="#fff" stroke="#000" stroke-width="2"/><path d="M13 18h10" stroke="#000" stroke-width="2" stroke-dasharray="2 3" stroke-linecap="round"/><path d="m20 14 4 4-4 4" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    copyBig: '<svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect x="13" y="12" width="17" height="19" rx="4" fill="var(--key)" stroke="#000" stroke-width="2"/><path d="M8 24V9a4 4 0 0 1 4-4h11" stroke="#000" stroke-width="2" stroke-linecap="round"/></svg>'
  };

  /* ---------- 공통 ---------- */
  let toastT;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => el.classList.remove('show'), 1800);
  }

  function copyText(text) {
    const fallback = () => {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      ta.remove();
      return ok ? Promise.resolve() : Promise.reject();
    };
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).catch(fallback);
    return fallback();
  }

  const buildPrompt = item => `${item.prompt}\n\n(UI 이름: ${item.ko} / ${item.en})`;

  /* ---------- 사이드바 (현재 UI 또는 UX만) ---------- */
  const openGroups = new Set();
  function renderSide(side, activeId) {
    const el = $('#side');
    const cur = side || (location.hash.match(/^#\/(sample|sites|skill)/) || [])[1] || '';
    const mainNav = `<nav class="side-main" aria-label="주요 메뉴">${[['ui', 'UI'], ['ux', 'UX'], ['sample', 'SAMPLE'], ['sites', 'REFERENCE'], ['skill', 'Skill.md']].map(([k, t]) => `<a href="#/${k}" class="${k === cur ? 'on' : ''}">${t}</a>`).join('')}</nav>`;
    if (!side) { el.innerHTML = mainNav; document.body.classList.add('no-side'); return; }
    if (side === 'skill') {
      document.body.classList.remove('no-side');
      el.innerHTML = mainNav + `<a class="side-top ${activeId ? '' : 'on'}" href="#/skill">Skill.md 둘러보기</a>
        <div class="side-group open"><div class="side-links">${SKILL_PAGES.map(p => `<a class="side-link ${p[0] === activeId ? 'on' : ''}" href="#/skill/${p[0]}">${p[1]}</a>`).join('')}</div></div>`;
      return;
    }
    document.body.classList.remove('no-side');
    const active = activeId && byId[activeId];
    if (active) openGroups.add(side + active.group);
    let html = mainNav + `<a class="side-top ${activeId ? '' : 'on'}" href="#/${side}">${SIDES[side].label} 둘러보기</a>`;
    META.filter(g => g.side === side).forEach(g => {
      const key = side + g.group, open = openGroups.has(key);
      html += `<div class="side-group ${open ? 'open' : ''}" data-key="${esc(key)}">
        <button class="side-group-btn" type="button" aria-expanded="${open}">${g.group}${ICON.chev}</button>
        <div class="side-links">`;
      g.cats.forEach(c => {
        html += `<a class="side-link ${c[0] === activeId ? 'on' : ''}" href="#/c/${c[0]}">${c[1]}</a>`;
      });
      html += `</div></div>`;
    });
    el.innerHTML = html;
    $$('.side-group-btn', el).forEach(btn => btn.addEventListener('click', () => {
      const g = btn.parentElement, key = g.dataset.key;
      const open = !g.classList.contains('open');
      g.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      open ? openGroups.add(key) : openGroups.delete(key);
    }));
  }

  /* ---------- 카드 ---------- */
  function cardHTML(cat, item, i, showCat) {
    const hint = HINTS[item.hint || 'hover'] || item.hint;
    return `<article class="card">
      <div class="stage">
        <div class="demo d-${cat.id}-${i + 1}"></div>
        <span class="hint">${esc(hint)}</span>
      </div>
      <div class="meta">
        ${showCat ? `<a class="from" href="#/c/${cat.id}">${SIDES[cat.side].label} · ${cat.ko}</a>` : ''}
        <h3 class="card-ttl"><span class="card-num">${pad(i + 1)}</span>${esc(item.ko)}</h3>
        <div class="card-en">${esc(item.en)}</div>
        <p class="desc">${esc(item.desc)}</p>
      </div>
      <div class="actions">
        <button class="copy" type="button">${ICON.copy}<span>프롬프트 복사</span></button>
        <button class="peek" type="button" aria-expanded="false">보기</button>
      </div>
      <pre class="prompt" hidden>${esc(buildPrompt(item))}</pre>
    </article>`;
  }

  function mountCards(container, list, showCat) {
    container.innerHTML = list.map(x => cardHTML(x.cat, x.item, x.i, showCat)).join('');
    $$('.card', container).forEach((card, k) => {
      const { item } = list[k];
      const demo = $('.demo', card);
      try {
        demo.innerHTML = item.html;
        if (item.init) item.init(demo);
      } catch (e) {
        console.error(item.ko, e);
        demo.innerHTML = '<span style="color:#888;font-size:13px">데모를 불러오지 못했어요</span>';
      }
      const enter = () => {
        if (demo.classList.contains('hov')) return;
        demo.classList.add('hov');
        try { item.enter && item.enter(demo); } catch (e) { console.error(e); }
      };
      const leave = () => {
        if (!demo.classList.contains('hov')) return;
        demo.classList.remove('hov');
        try { item.leave && item.leave(demo); } catch (e) { console.error(e); }
      };
      card.addEventListener('mouseenter', enter);
      card.addEventListener('mouseleave', leave);
      card.addEventListener('touchstart', enter, { passive: true });

      const copyBtn = $('.copy', card), label = $('span', copyBtn);
      copyBtn.addEventListener('click', () => {
        copyText(buildPrompt(item)).then(() => {
          copyBtn.classList.add('done');
          label.textContent = '복사했어요';
          toast(`'${item.ko}' 프롬프트를 복사했어요`);
          setTimeout(() => { copyBtn.classList.remove('done'); label.textContent = '프롬프트 복사'; }, 1600);
        }).catch(() => toast('복사하지 못했어요. 보기를 눌러 직접 복사해 주세요'));
      });
      const peek = $('.peek', card), pre = $('.prompt', card);
      peek.addEventListener('click', () => {
        pre.hidden = !pre.hidden;
        peek.textContent = pre.hidden ? '보기' : '닫기';
        peek.setAttribute('aria-expanded', String(!pre.hidden));
      });
    });
  }

  /* ---------- 페이지 ---------- */
  function renderHome(main) {
    const P = n => `<div class="hv-card"><i class="hv-bone hv-img g${n}"></i><b class="hv-bone">${['린넨 셔츠', '세라믹 머그', '울 머플러'][n]}</b><em class="hv-bone">${['39,000원', '18,000원', '52,000원'][n]}</em></div>`;
    main.innerHTML = `<section class="home-hero">
        <div class="hero-copy">
          <img class="hero-logo" src="assets/logo-glass.png" alt="" width="120" height="60">
          <h1>비개발자를 위한<br>UI 가이드</h1>
          <p class="sub">아직도 <span class="ask"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.2 6.3L20.5 10l-6.3 2.2L12 18.5l-2.2-6.3L3.5 10l6.3-1.7z"/></svg>예쁘게 만들어줘<i class="ask-send" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg></i></span>라고 하시나요?<br>기본적인 화면 요소를 이해하면 AI가 한 번에 알아들어요.</p>
          <p class="sub">간단한 UI/UX 패턴을 모았어요.</p>
          <div class="hero-cta">
            <a class="cta-btn btn-key" href="#/ui">시작하기</a>
          </div>
          <p class="hero-note"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg><span>본 가이드는 업무에 필요한 웹앱을 AI로 만들 때 참고하는 가이드예요.<br>실제 고객향 화면과 경험은 PO, PD와 논의해 주세요.</span></p>
        </div>
        <div class="hv" aria-hidden="true">
          <div class="hv-win">
            <div class="hv-bar"><i></i><i></i><i></i><span>haru.shop</span></div>
            <div class="hv-page">
              <div class="hv-slot hv-nav" data-n="내비게이션 바"><b class="hv-bone">하루마켓</b><span class="hv-bone">신상품</span><span class="hv-bone">베스트</span><span class="hv-bone">세일</span><i class="hv-bone hv-cart"></i></div>
              <div class="hv-slot" data-n="히어로 배너"><div class="hv-bone hv-banner"><small>WINTER SALE</small><strong>최대 30% 할인</strong></div></div>
              <div class="hv-slot hv-chips" data-n="칩 필터"><span class="hv-bone on">전체</span><span class="hv-bone">아우터</span><span class="hv-bone">리빙</span><span class="hv-bone">잡화</span></div>
              <div class="hv-slot hv-grid" data-n="상품 카드">${P(0)}${P(1)}${P(2)}</div>
            </div>
            <div class="hv-prompt"><i class="hv-ai"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.2 6.3L20.5 10l-6.3 2.2L12 18.5l-2.2-6.3L3.5 10l6.3-1.7z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/></svg></i><div class="hv-field"><span class="hv-vague"></span><span class="hv-names"></span></div><i class="hv-send"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg></i></div>
          </div>
        </div>
      </section>`;
    heroLoop(main.querySelector('.hv'));
  }

  // 히어로: 스켈레톤 → 하나씩 채워지며 이름표가 붙는 루프
  function heroLoop(hv) {
    if (!hv) return;
    const slots = [...hv.querySelectorAll('.hv-slot')];
    const names = hv.querySelector('.hv-names');
    const vague = hv.querySelector('.hv-vague');
    const TXT = '예쁘게 만들어줘';
    const run = () => {
      hv.classList.remove('named', 'typed');
      vague.textContent = '';
      [...TXT].forEach((ch, i) => UX.after(() => { vague.textContent += ch; }, 150 + i * 90));
      UX.after(() => hv.classList.add('typed'), 150 + TXT.length * 90);
      slots.forEach(s => s.classList.remove('on'));
      names.innerHTML = '';
      UX.after(() => hv.classList.add('named'), 1500);
      slots.forEach((s, i) => UX.after(() => {
        s.classList.add('on');
        names.insertAdjacentHTML('beforeend', `<em>${s.dataset.n}</em>`);
      }, 1700 + i * 650));
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      vague.textContent = TXT;
      hv.classList.add('named', 'typed');
      slots.forEach(s => { s.classList.add('on'); names.insertAdjacentHTML('beforeend', `<em>${s.dataset.n}</em>`); });
      return;
    }
    run();
    UX.every(run, 7600);
  }

  const UI_SKEL = `<div class="us" aria-hidden="true">
      <div class="us-bar"><i></i><i></i><i></i></div>
      <div class="us-page">
        <div class="us-part us-nav" data-n="아이콘"><b class="us-b" style="width:54px"></b><span><i class="us-b us-ic"></i><i class="us-b us-ic"></i><i class="us-b us-ic"></i></span></div>
        <div class="us-cols">
          <div class="us-part us-card" data-n="카드"><i class="us-b us-img"></i><b class="us-b" style="width:70%"></b><b class="us-b" style="width:45%"></b></div>
          <div class="us-part us-list" data-n="목록">${'<div class="us-row"><i class="us-b us-dot"></i><b class="us-b"></b></div>'.repeat(4)}</div>
        </div>
        <div class="us-part us-form" data-n="입력폼"><b class="us-b us-input"></b></div>
        <div class="us-part us-btns" data-n="버튼"><b class="us-b us-btn us-k"></b><b class="us-b us-btn"></b></div>
      </div>
    </div>`;

  const UX_FLOW = `<div class="us xf" aria-hidden="true">
      <div class="us-bar"><i></i><i></i><i></i></div>
      <div class="xf-page">
        <div class="xf-s xf-s1">
          <b class="xf-t">내 요청</b>
          ${'<div class="xf-row"><i></i><b></b><s></s></div>'.repeat(3)}
          <span class="xf-btn">새 요청 만들기<i class="xf-rip"></i></span>
        </div>
        <div class="xf-s xf-s2">
          <b class="us-b" style="width:40%;height:14px"></b>
          <b class="us-b" style="height:70px;border-radius:12px"></b>
          <b class="us-b" style="width:80%"></b><b class="us-b" style="width:60%"></b>
          <b class="us-b" style="height:34px;border-radius:10px;margin-top:6px"></b>
        </div>
        <div class="xf-s xf-s3">
          <b class="xf-t">새 요청</b>
          <div class="xf-in xf-a"><span>제목</span><b>노트북 교체 신청</b></div>
          <div class="xf-in xf-b"><span>담당</span><b>오민석</b></div>
          <span class="xf-btn xf-k">저장하기</span>
        </div>
        <div class="xf-toast">✓ 저장했어요</div>
        <span class="xf-tag xf-w1">화면 이동</span><span class="xf-tag xf-w2">로딩</span><span class="xf-tag xf-w3">모션</span><span class="xf-tag xf-w4">피드백</span>
      </div>
      <div class="xf-steps"><span class="xf-w1">이동</span><i></i><span class="xf-w2">로딩</span><i></i><span class="xf-w3">모션</span><i></i><span class="xf-w4">피드백</span></div>
    </div>`;

  function renderSideIndex(main, side) {
    const s = SIDES[side];
    let html = `<article class="doc wide">
        <div class="idx-head">
          <div>
            <h1>${s.label}<small class="h1-sub">(${s.en})</small></h1>
            <p class="lead">${s.desc.split(/(?<=[.?!]["”]?)\s+/).concat('카테고리를 골라 패턴을 체험해 보세요.').join('<br>')}</p>
          </div>
          ${side === 'ui' ? UI_SKEL : side === 'ux' ? UX_FLOW : ''}
        </div>
        <div class="grp">`;
    META.filter(g => g.side === side).forEach(g => {
      const n = g.cats.reduce((t, c) => t + count(c[0]), 0);
      html += `<a class="grp-box" href="#/c/${g.cats[0][0]}">
          <div class="grp-top"><h2>${g.group}</h2><span class="grp-go">${ICON.arrR}</span></div>
          <p class="grp-cats">${g.cats.map(c => `<span>${c[1]}</span>`).join('')}</p>
          <p class="grp-n">카테고리 ${g.cats.length}개 · 패턴 ${n}개</p>
        </a>`;
    });
    html += `</div>${more('카테고리와 패턴은')}</article>`;
    main.innerHTML = html;
  }

  function renderCat(main, id) {
    const cat = byId[id];
    const items = UX.data[id] || [];
    const sameSide = CATS.filter(c => c.side === cat.side);
    const idx = sameSide.indexOf(cat), prev = sameSide[idx - 1], next = sameSide[idx + 1];
    main.innerHTML = `<article class="doc wide">
        ${cat.side === 'sample' ? '' : `<div class="crumb"><a href="#/${cat.side}">${SIDES[cat.side].label}</a><span>/</span>${cat.group}</div>`}
        <h1>${cat.ko}</h1>
        <p class="lead">${cat.intro}${idx === 0 ? '<br>카드에 마우스를 올려 체험하고, 마음에 드는 패턴의 프롬프트를 복사하세요.' : ''}</p>
        <div class="grid${cat.side === 'sample' ? ' big' : ''}"></div>
        ${more(cat.side === 'sample' ? '샘플은' : `${cat.ko} 패턴은`)}
        <nav class="pager">
          ${prev ? `<a class="pv" href="#/c/${prev.id}" aria-label="이전: ${prev.ko}"><i class="pg-ic">${ICON.arrL}</i><span><small>이전</small>${prev.ko}</span></a>` : ''}
          ${next ? `<a class="nx" href="#/c/${next.id}" aria-label="다음: ${next.ko}"><span><small>다음</small>${next.ko}</span><i class="pg-ic">${ICON.arrR}</i></a>` : ''}
        </nav>
      </article>`;
    const grid = $('.grid', main);
    if (!items.length) { grid.innerHTML = '<p class="empty-note">준비 중이에요.</p>'; return; }
    mountCards(grid, items.map((item, i) => ({ cat, item, i })), false);
  }

  function renderSearch(main, q) {
    const ql = q.toLowerCase();
    const list = [];
    CATS.forEach(cat => (UX.data[cat.id] || []).forEach((item, i) => {
      const hay = [item.ko, item.en, item.desc, cat.ko, cat.en].join(' ').toLowerCase();
      if (hay.includes(ql)) list.push({ cat, item, i });
    }));
    main.innerHTML = `<article class="doc wide">
        <div class="crumb">검색</div>
        <h1>'${esc(q)}' 검색 결과 ${list.length}개</h1>
        <div class="grid"></div>
      </article>`;
    const grid = $('.grid', main);
    if (!list.length) { grid.innerHTML = '<p class="empty-note">다른 이름으로 찾아보세요. 한글·영문 모두 돼요.</p>'; return; }
    mountCards(grid, list.slice(0, 60), true);
  }

  const SITES = [
    ['21st.dev', 'https://21st.dev/', '21st', '버튼, 히어로, 가격표 같은 완성도 높은 컴포넌트를 AI 프롬프트째로 복사해 바로 쓰고 싶을 때 봐요.'],
    ['getdesign.md', 'https://getdesign.md/', 'getdesign', 'AI가 만드는 화면이 매번 제각각일 때, 색·글꼴·간격 기준을 담은 DESIGN.md를 받아 AI에게 건네줘요.'],
    ['Design Spells', 'https://designspells.com/', 'designspells', '기능은 다 만들었고, 작은 인터랙션으로 완성도와 재미를 더하고 싶을 때 아이디어를 얻어요.'],
    ['Pinterest', 'https://kr.pinterest.com/', 'pinterest', '만들기 전에 원하는 분위기, 색감, 레이아웃 이미지를 모아 무드보드를 만들 때 봐요.'],
    ['Wall of Portfolios', 'https://www.wallofportfolios.in/', 'wallofportfolios', '팀 소개나 결과물 모음처럼 무언가를 보여주는 페이지의 구성과 레이아웃을 참고할 때 봐요.']
  ];

  const more = what => `<p class="more-note">${ICON.plus}<span>${what} 계속 추가될 예정이에요.</span></p>`;

  const SKILL_PAGES = [
    ['install', '설치하기', '내 컴퓨터, 팀 전체, claude.ai 중 맞는 방법으로 설치해요.'],
    ['usage', '쓰는 법', '그냥 요청하기, 명령으로 패턴만 받기, 이름 물어보기.'],
    ['about', '들어 있는 것', '스킬 구성과 쓰기 전에 알아 둘 점이에요.'],
    ['md', 'SKILL.md 전문', 'Claude가 실제로 읽는 스킬 본문이에요.']
  ];

  function renderSkill(main, sub) {
    const code = (t, label) => `<div class="sk-code"><pre>${esc(t)}</pre><button class="sk-copy" type="button" data-copy="${esc(t)}" aria-label="${label} 복사">${ICON.copy}<span>복사</span></button></div>`;
    const page = SKILL_PAGES.find(p => p[0] === sub);
    let body = '';

    if (!page) {
      body = `<article class="doc wide sk">
        <div class="idx-head">
          <div>
            <h1>Skill.md<small class="h1-sub">(basic-ui-ux)</small></h1>
            <p class="lead">이 가이드를 Claude에서 스킬로 쓰는 방법이에요.<br>설치해 두면 "예쁘게 만들어줘" 같은 요청을 Claude가 알아서 패턴 이름과 구현 기준으로 바꿔요.<br>아래에서 필요한 메뉴를 골라 보세요.</p>
            <p class="hero-note"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg><span>이 스킬은 웹을 처음부터 만들어 주지 않아요.<br>이미 만든 화면을 패턴 기준에 맞게 다듬고 개선하는 역할만 해요.</span></p>
          </div>
          <div class="sk-chat sk-demo">
            <div class="sk-bub me">신청 내역 화면 만들어줘. 로딩 중일 때 예쁘게 보여주고, 저장되면 알려줘.</div>
            <div class="sk-bub ai"><b>이렇게 만들게요.</b>
              <ul><li><em>스켈레톤 / Skeleton</em> 불러오는 동안 회색 뼈대를 보여줘요.</li><li><em>토스트 / Toast</em> 저장되면 "저장했어요"를 2초 띄워요.</li></ul></div>
          </div>
        </div>
        <div class="grp">${SKILL_PAGES.map(p => `<a class="grp-box" href="#/skill/${p[0]}">
            <div class="grp-top"><h2>${p[1]}</h2><span class="grp-go">${ICON.arrR}</span></div>
            <p class="grp-desc">${p[2]}</p>
          </a>`).join('')}</div>
        ${more('스킬 기능은')}
      </article>`;
    } else {
      const i = SKILL_PAGES.indexOf(page), prev = SKILL_PAGES[i - 1], next = SKILL_PAGES[i + 1];
      let content = '';
      if (sub === 'install') content = `<div class="sk-steps">
            <div class="sk-step"><div><h3><span class="sk-n">A</span>Claude Code · 내 컴퓨터에만</h3>
              <p>스킬 파일을 내려받아 압축을 풀고, <code>basic-ui-ux</code> 폴더를 아래 위치에 넣어요. 새 세션부터 바로 써요.</p>
              <a class="cta-btn btn-key sk-dl" href="assets/basic-ui-ux-skill.zip" download="basic-ui-ux-skill.zip">스킬 zip 내려받기</a>
              ${code('~/.claude/skills/basic-ui-ux/', '설치 경로')}</div></div>
            <div class="sk-step sk-soon"><div><h3><span class="sk-n">B</span>Claude Code · 사내 플러그인<span class="sk-badge">준비 중</span></h3>
              <p>플러그인으로 설치하면 명령 한 줄로 최신 패턴을 받고, 패턴만 바로 뽑아 주는 명령도 함께 쓸 수 있어요.</p>
              <p class="sk-muted">지금은 A 방법으로 설치해 주세요. 준비되면 여기에 설치 방법을 안내할게요.</p></div></div>
            <div class="sk-step"><div><h3><span class="sk-n">C</span>claude.ai</h3>
              <p>설정 → 기능(Capabilities) → 스킬에서 내려받은 zip을 그대로 올려요.</p></div></div>
          </div>`;
      if (sub === 'usage') content = `<div class="sk-use">
            <div><h3>그냥 요청하기</h3><p>화면을 만들거나 고쳐 달라고 하면 스킬이 알아서 켜져요. 모호하게 말해도 괜찮아요.</p>
              ${code('그 왜 옆에서 스르륵 나오는 메뉴 넣어줘', '예시 요청')}</div>
            <div class="sk-soon"><h3>명령으로 패턴만 받기<span class="sk-badge">준비 중</span></h3><p>코드 없이 패턴 후보와 바로 붙여 넣을 프롬프트만 받는 명령이에요. 사내 플러그인이 준비되면 쓸 수 있어요.</p>
              <p class="sk-muted">지금은 "코드는 쓰지 말고 이름이랑 만드는 법만 알려줘"라고 덧붙여 요청하면 같은 결과를 받아요.</p></div>
            <div><h3>이름 물어보기</h3><p>헷갈리는 UI의 이름과 차이를 물어봐요.</p>
              ${code('칩이랑 태그 차이가 뭐야?', '예시 질문')}</div>
          </div>`;
      if (sub === 'about') content = `<table class="sk-tb"><tbody>
            <tr><th>스킬 <code>basic-ui-ux</code></th><td>작업 순서, 모호한 말 → 패턴 표, 기본 디자인 기준(하늘색 키 컬러, Pretendard)</td></tr>
            <tr><th>패턴 상세</th><td>UI ${sideCount('ui')} · UX ${sideCount('ux')} · SAMPLE ${sideCount('sample')}, 이 사이트와 같은 설명과 구현 프롬프트</td></tr>
            <tr><th>사내 플러그인</th><td><span class="sk-badge">준비 중</span> 명령 한 줄 설치, 자동 업데이트, 패턴만 뽑아 주는 명령</td></tr>
          </tbody></table>
          <h2 class="sk-h2">알아 두세요</h2>
          <ul class="sk-list">
            <li>사내 업무용 웹앱을 위한 가이드예요. 실제 고객향 화면과 경험은 PO, PD와 논의해 주세요.</li>
            <li>프로젝트에 디자인 시스템이 있으면 그쪽이 먼저예요. 스킬의 색·글꼴 기준은 없을 때만 써요.</li>
            <li>사이트에 패턴이 추가되면 스킬도 같이 갱신돼요. 새 버전이 나오면 스킬 zip을 다시 내려받아 설치해 주세요.</li>
          </ul>`;
      if (sub === 'md') content = code(window.SKILL_MD || '', 'SKILL.md');
      body = `<article class="doc wide sk">
        <div class="crumb"><a href="#/skill">Skill.md</a></div>
        <h1>${page[1]}</h1>
        <p class="lead">${page[2]}</p>
        <div class="sk-body">${content}</div>
        <nav class="pager">
          ${prev ? `<a class="pv" href="#/skill/${prev[0]}" aria-label="이전: ${prev[1]}"><i class="pg-ic">${ICON.arrL}</i><span><small>이전</small>${prev[1]}</span></a>` : ''}
          ${next ? `<a class="nx" href="#/skill/${next[0]}" aria-label="다음: ${next[1]}"><span><small>다음</small>${next[1]}</span><i class="pg-ic">${ICON.arrR}</i></a>` : ''}
        </nav>
      </article>`;
    }
    main.innerHTML = body;
    $$('.sk-copy', main).forEach(b => b.addEventListener('click', () => {
      copyText(b.dataset.copy).then(() => toast('복사했어요'), () => toast('복사하지 못했어요'));
    }));
  }

  function renderSites(main) {
    main.innerHTML = `<article class="doc wide">
        <h1>REFERENCE</h1>
        <p class="lead">바이브코딩할 때 함께 열어두면 좋은 사이트예요.<br>언제 보면 좋은지 한 줄씩 적어 뒀어요.</p>
        <div class="sites">${SITES.map(s => `<a class="site" href="${s[1]}" target="_blank" rel="noopener noreferrer">
            <div class="site-shot"><div class="site-bar"><i></i><i></i><i></i><span>${new URL(s[1]).host.replace(/^www\./, '')}</span></div><img src="assets/sites/${s[2]}.jpg" alt="${s[0]} 첫 화면" loading="lazy"></div>
            <div class="site-body"><h2>${s[0]}${ICON.ext}</h2><p>${s[3]}</p></div>
          </a>`).join('')}</div>
        ${more('추천 사이트는')}
      </article>`;
  }

  function setGnb(side) {
    $$('.gnb a').forEach(a => a.classList.toggle('on', a.dataset.side === side));
  }

  function route() {
    timers.forEach(t => { clearTimeout(t); clearInterval(t); });
    timers.clear();
    document.body.classList.remove('nav-open');
    const main = $('#main');
    const h = location.hash.replace(/^#\/?/, '');
    const parts = h.split('/');
    const type = parts[0], arg = decodeURIComponent(parts.slice(1).join('/'));
    const input = $('.search input');

    if (type === 's' && arg) {
      renderSide(null); setGnb(null); renderSearch(main, arg);
      return;
    }
    if (input) input.value = '';
    if (type === 'skill') {
      renderSide('skill', arg || null); setGnb('skill'); renderSkill(main, arg);
    } else if (type === 'sites') {
      renderSide(null); setGnb('sites'); renderSites(main);
    } else if (type === 'sample' || (type === 'c' && arg === 'sample')) {
      renderSide(null); setGnb('sample'); renderCat(main, 'sample');
    } else if (type === 'c' && byId[arg]) {
      const side = byId[arg].side;
      renderSide(side, arg); setGnb(side); renderCat(main, arg);
    } else if (type === 'ui' || type === 'ux') {
      renderSide(type, null); setGnb(type); renderSideIndex(main, type);
    } else {
      renderSide(null); setGnb(null); renderHome(main);
    }
    window.scrollTo(0, 0);
  }

  function start() {
    let css = '';
    Object.keys(UX.data).forEach(id => (UX.data[id] || []).forEach(it => { if (it.css) css += it.css + '\n'; }));
    const style = document.createElement('style');
    style.id = 'demo-css';
    style.textContent = css;
    document.head.appendChild(style);

    const input = $('.search input');
    input.addEventListener('input', () => {
      const q = input.value.trim();
      history.replaceState(null, '', q ? '#/s/' + encodeURIComponent(q) : '#/');
      route();
    });
    document.addEventListener('keydown', e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); input.focus(); }
      if (e.key === 'Escape' && document.activeElement === input) { input.value = ''; input.blur(); location.hash = '#/'; }
    });
    $('.menu-btn').addEventListener('click', () => document.body.classList.toggle('nav-open'));
    $('.site-scrim').addEventListener('click', () => document.body.classList.remove('nav-open'));
    window.addEventListener('hashchange', route);
    route();
  }
})();
